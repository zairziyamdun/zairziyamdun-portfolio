import { defineConfig, devices } from '@playwright/test'

const PORT = 3100
const baseURL = `http://localhost:${PORT}`

/**
 * E2E гоняются на прод-сборке: dev-сервер компилирует страницы на лету и
 * ведёт себя иначе, чем сайт у посетителя.
 */
export default defineConfig({
	testDir: './e2e',
	testMatch: '**/*.e2e.ts',
	fullyParallel: true,
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 1 : 0,
	reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
	use: {
		baseURL,
		locale: 'ru-RU',
		trace: 'retain-on-failure'
	},
	projects: [
		{
			name: 'chromium',
			use: { ...devices['Desktop Chrome'] }
		}
	],
	webServer: {
		// В CI сборка уже сделана предыдущим шагом — вторая заняла бы минуту впустую.
		command: process.env.E2E_SKIP_BUILD
			? `pnpm start --port ${PORT}`
			: `pnpm build && pnpm start --port ${PORT}`,
		url: `${baseURL}/ru`,
		// Недействительный токен перекрывает .env.local: тесты формы не пишут в настоящий чат.
		env: { TELEGRAM_BOT_TOKEN: 'e2e-invalid-token', TELEGRAM_CHAT_ID: '0' },
		reuseExistingServer: !process.env.CI,
		timeout: 240_000
	}
})
