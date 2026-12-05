#!/usr/bin/env node
/**
 * Факты и проверки для /pre-pr-review. Оценку кода делает агент; скрипт
 * собирает diff, считает размеры, запускает проверки и не даёт сохранить
 * отчёт со статусом лучше, чем позволяют проверки.
 *
 *   collect [--base main]        факты о ветке и план проверок
 *   run <id>                     запустить проверку (check | build)
 *   mark <id> <STATUS> <причина> ENV_ERROR или PRE_EXISTING для упавшей
 *   status                       таблица проверок и допустимый статус
 *   save-report -                отчёт из stdin → report.md + status.json
 *
 * Результаты лежат в <git-common-dir>/pre-pr/<sha>/ — общие для worktree.
 */
import { execFileSync, spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const STATUSES = ['BLOCKED', 'INCOMPLETE', 'READY WITH WARNINGS', 'READY']
const CHECKS = {
	check: { command: 'pnpm check', title: 'Типы + Biome + Vitest' },
	build: { command: 'pnpm build', title: 'Прод-сборка' }
}

const git = (...args) =>
	execFileSync('git', args, {
		encoding: 'utf8',
		stdio: ['ignore', 'pipe', 'ignore']
	}).trim()
const tryGit = (...args) => {
	try {
		return git(...args)
	} catch {
		return null
	}
}

const root = git('rev-parse', '--show-toplevel')
const sha = git('rev-parse', 'HEAD')
const commonDir = path.resolve(root, git('rev-parse', '--git-common-dir'))
const dir = path.join(commonDir, 'pre-pr', sha)
mkdirSync(dir, { recursive: true })

const readJson = (file, fallback) =>
	existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : fallback
const writeJson = (file, value) =>
	writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`)
const factsFile = path.join(dir, 'facts.json')
const resultsFile = path.join(dir, 'results.json')

function globToRegExp(glob) {
	const source = glob
		.replace(/[.+^${}()|[\]\\]/g, '\\$&')
		.replace(/\*\*\//g, '«DIRS»')
		.replace(/\*\*/g, '«ANY»')
		.replace(/\*/g, '[^/]*')
		.replaceAll('«ANY»', '.*')
		.replaceAll('«DIRS»', '(?:.*/)?')
	return new RegExp(`^${source}$`)
}
const matches = (file, glob) => globToRegExp(glob).test(file)

function collect(args) {
	const baseIndex = args.indexOf('--base')
	const base = baseIndex >= 0 ? args[baseIndex + 1] : 'main'
	const branch = git('rev-parse', '--abbrev-ref', 'HEAD')
	const baseRef = tryGit('rev-parse', '--verify', '--quiet', `origin/${base}`)
		? `origin/${base}`
		: base
	const mergeBase = git('merge-base', 'HEAD', baseRef)
	const commits = git('log', '--format=%h %s', `${mergeBase}..HEAD`)
		.split('\n')
		.filter(Boolean)
	const bodies = git('log', '--format=%B%x00', `${mergeBase}..HEAD`)
	const behind = Number(git('rev-list', '--count', `HEAD..${baseRef}`))
	const numstat = git('diff', '--numstat', `${mergeBase}..HEAD`)
		.split('\n')
		.filter(Boolean)
		.map(line => {
			const [added, deleted, file] = line.split('\t')
			return { file, added: Number(added) || 0, deleted: Number(deleted) || 0 }
		})
	const uncommitted = git('status', '--porcelain').split('\n').filter(Boolean)

	const findings = []
	if (branch === base)
		findings.push({
			severity: 'BLOCKER',
			id: 'GIT-1',
			text: `Работа идёт прямо в \`${base}\` — нужна отдельная ветка`
		})
	if (/co-authored-by|generated with \[?claude|🤖/i.test(bodies))
		findings.push({
			severity: 'BLOCKER',
			id: 'GIT-1',
			text: 'В сообщениях коммитов есть атрибуция ИИ (Co-Authored-By / Claude)'
		})

	const limits = readJson(
		path.join(root, '.claude/skills/pre-pr-review/size-limits.json'),
		{ exclude: [], rules: [] }
	)
	for (const { file } of numstat) {
		if (!existsSync(path.join(root, file))) continue
		if (limits.exclude.some(glob => matches(file, glob))) continue
		const rule = limits.rules.find(r => matches(file, r.match))
		if (!rule) continue
		const lines = readFileSync(path.join(root, file), 'utf8').split('\n').length
		if (rule.block && lines > rule.block)
			findings.push({
				severity: 'BLOCKER',
				id: 'SIZE-1',
				text: `${file}: ${lines} строк > ${rule.block} (${rule.name})`
			})
		else if (lines > rule.warn)
			findings.push({
				severity: 'WARNING',
				id: 'SIZE-1',
				text: `${file}: ${lines} строк > ${rule.warn} (${rule.name})`
			})
	}

	const facts = {
		branch,
		base,
		baseRef,
		sha,
		mergeBase,
		behind,
		commits,
		files: numstat,
		uncommitted,
		findings,
		plan: Object.keys(CHECKS)
	}
	writeJson(factsFile, facts)

	const added = numstat.reduce((sum, f) => sum + f.added, 0)
	const deleted = numstat.reduce((sum, f) => sum + f.deleted, 0)
	console.log(`Ветка: ${branch} → ${base} (${baseRef})`)
	console.log(
		`HEAD: ${sha.slice(0, 10)} · merge-base: ${mergeBase.slice(0, 10)}`
	)
	console.log(`Отставание от ${base}: ${behind}`)
	console.log(`\nКоммиты (${commits.length}):`)
	for (const c of commits) console.log(`  ${c}`)
	console.log(`\nФайлы (${numstat.length}, +${added} / −${deleted}):`)
	for (const f of numstat) console.log(`  +${f.added} −${f.deleted}  ${f.file}`)
	console.log(`\nНезакоммиченное: ${uncommitted.length ? '' : 'нет'}`)
	for (const u of uncommitted) console.log(`  ${u}`)
	console.log(`\nДетерминированные находки: ${findings.length ? '' : 'нет'}`)
	for (const f of findings) console.log(`  ${f.severity} ${f.id}: ${f.text}`)
	console.log(`\nПлан проверок: ${facts.plan.join(', ')}`)
	console.log(`Результаты: ${dir}`)
}

function run([id]) {
	const check = CHECKS[id]
	if (!check) fail(`Неизвестная проверка: ${id}`)
	const log = path.join(dir, `${id}.log`)
	const started = Date.now()
	const result = spawnSync(check.command, {
		cwd: root,
		shell: true,
		encoding: 'utf8',
		maxBuffer: 64 * 1024 * 1024
	})
	writeFileSync(log, `${result.stdout ?? ''}\n${result.stderr ?? ''}`)
	const status = result.status === 0 ? 'PASS' : 'FAIL'
	const results = readJson(resultsFile, {})
	results[id] = {
		status,
		seconds: Math.round((Date.now() - started) / 1000),
		log
	}
	writeJson(resultsFile, results)
	console.log(`${id}: ${status} (${results[id].seconds} с) — лог ${log}`)
}

function mark([id, status, ...reason]) {
	if (!CHECKS[id]) fail(`Неизвестная проверка: ${id}`)
	if (!['ENV_ERROR', 'PRE_EXISTING'].includes(status))
		fail('mark ставит только ENV_ERROR или PRE_EXISTING; PASS ставит run')
	if (!reason.length) fail('Нужна причина')
	const results = readJson(resultsFile, {})
	results[id] = { ...results[id], status, note: reason.join(' ') }
	writeJson(resultsFile, results)
	console.log(`${id}: ${status} — ${results[id].note}`)
}

function allowedStatus() {
	const facts = readJson(factsFile, null)
	if (!facts) fail('Сначала collect')
	const results = readJson(resultsFile, {})
	let rank = STATUSES.indexOf('READY')
	const lower = status => {
		rank = Math.min(rank, STATUSES.indexOf(status))
	}
	if (facts.uncommitted.length) lower('INCOMPLETE')
	for (const f of facts.findings)
		lower(f.severity === 'BLOCKER' ? 'BLOCKED' : 'READY WITH WARNINGS')
	for (const id of facts.plan) {
		const status = results[id]?.status ?? 'NOT RUN'
		if (status === 'FAIL') lower('BLOCKED')
		else if (status === 'NOT RUN' || status === 'ENV_ERROR') lower('INCOMPLETE')
		else if (status === 'PRE_EXISTING') lower('READY WITH WARNINGS')
	}
	return { facts, results, allowed: STATUSES[rank] }
}

function status() {
	const { facts, results, allowed } = allowedStatus()
	console.log('| Проверка | Результат | Время | Примечание |')
	console.log('| --- | --- | --- | --- |')
	for (const id of facts.plan) {
		const r = results[id] ?? { status: 'NOT RUN' }
		const time = r.seconds != null ? `${r.seconds} с` : '—'
		console.log(
			`| ${CHECKS[id].title} (\`${id}\`) | ${r.status} | ${time} | ${r.note ?? ''} |`
		)
	}
	console.log(`\nДопустимый статус: ${allowed}`)
}

function saveReport() {
	const report = readFileSync(0, 'utf8')
	const found = report.match(
		/\*\*Статус:\*\*\s*(READY WITH WARNINGS|READY|BLOCKED|INCOMPLETE)/
	)
	if (!found) fail('В отчёте нет строки «**Статус:** …»')
	const { allowed } = allowedStatus()
	if (STATUSES.indexOf(found[1]) > STATUSES.indexOf(allowed))
		fail(`Статус ${found[1]} лучше допустимого ${allowed} — исправь статус`)
	writeFileSync(path.join(dir, 'report.md'), report)
	writeJson(path.join(dir, 'status.json'), {
		sha,
		status: found[1],
		savedAt: new Date().toISOString()
	})
	console.log(`Отчёт сохранён: ${path.join(dir, 'report.md')}`)
}

function fail(message) {
	console.error(message)
	process.exit(1)
}

const [command, ...args] = process.argv.slice(2)
const commands = {
	collect: () => collect(args),
	run: () => run(args),
	mark: () => mark(args),
	status,
	'save-report': saveReport
}
if (!commands[command]) fail(`Команды: ${Object.keys(commands).join(', ')}`)
commands[command]()
