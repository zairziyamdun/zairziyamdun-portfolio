#!/usr/bin/env node
/**
 * PreToolUse hook: перед `gh pr create` проверяет, что для коммита есть
 * отчёт /pre-pr-review не хуже READY WITH WARNINGS, а перед `git push` в
 * main — напоминает, что main меняется только через PR.
 *
 * Не запрещает, а спрашивает (permissionDecision: ask): решение остаётся за
 * человеком, обязательные проверки делает CI. Ошибка самого хука — молча
 * пропустить, чтобы не мешать работе.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'

const READY = ['READY', 'READY WITH WARNINGS']

function git(cwd, args) {
	try {
		return execFileSync('git', args, {
			cwd,
			encoding: 'utf8',
			stdio: ['ignore', 'pipe', 'ignore']
		}).trim()
	} catch {
		return null
	}
}

function ask(reason) {
	process.stdout.write(
		JSON.stringify({
			hookSpecificOutput: {
				hookEventName: 'PreToolUse',
				permissionDecision: 'ask',
				permissionDecisionReason: reason
			}
		})
	)
	process.exit(0)
}

function main() {
	const input = JSON.parse(readFileSync(0, 'utf8') || '{}')
	if (input.tool_name !== 'Bash') return
	const command = String(input.tool_input?.command ?? '')
	const cwd = input.cwd || process.cwd()
	const root = git(cwd, ['rev-parse', '--show-toplevel'])
	if (!root) return

	if (/\bgit\s+push\b/.test(command)) {
		const branch = git(root, ['rev-parse', '--abbrev-ref', 'HEAD'])
		const toMain =
			/\bmain\b/.test(command) ||
			(branch === 'main' && !/\s\S+:\S+/.test(command))
		if (toMain)
			ask(
				'Пуш в main: по AGENTS.md main меняется только через PR. Пушить всё равно?'
			)
		return
	}

	if (!/\bgh\s+pr\s+create\b/.test(command)) return
	const sha = git(root, ['rev-parse', 'HEAD'])
	if (!sha) return
	const commonDir = path.resolve(
		root,
		git(root, ['rev-parse', '--git-common-dir'])
	)
	const statusFile = path.join(commonDir, 'pre-pr', sha, 'status.json')
	const short = sha.slice(0, 10)

	if (!existsSync(statusFile))
		ask(
			`Для коммита ${short} нет отчёта /pre-pr-review (docs/PR-POLICY.md). Запустить его перед PR или создать PR без него?`
		)
	const saved = JSON.parse(readFileSync(statusFile, 'utf8'))
	if (READY.includes(saved.status)) return
	ask(
		`Отчёт /pre-pr-review для ${short}: ${saved.status} (${path.join(path.dirname(statusFile), 'report.md')}). Создать PR всё равно?`
	)
}

try {
	main()
} catch {
	// Сломанный хук не должен мешать работе — CI проверит PR в любом случае.
}
