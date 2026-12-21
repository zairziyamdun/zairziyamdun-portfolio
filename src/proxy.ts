import { NextRequest, NextResponse } from 'next/server'
import createMiddleware from 'next-intl/middleware'
import { isUnknownCasePath } from '@/entities/project/model/case-path'
import { routing } from '@/shared/i18n/routing'

const handleI18n = createMiddleware(routing)

export default function proxy(request: NextRequest) {
	if (!isUnknownCasePath(request.nextUrl.pathname)) return handleI18n(request)

	// Адрес в браузере не меняется: тот же путь отдаёт локализованную 404
	// через catch-all `[...rest]`, и статус 404 выставляется до стриминга.
	const prefix = request.nextUrl.pathname.split('/')[1]
	const url = request.nextUrl.clone()
	url.pathname = `/${prefix}/projects-not-found`
	const response = handleI18n(new NextRequest(url, request))
	// Для префиксов, совпадающих с локалью (`/ru`, `/en`), next-intl не
	// переписывает путь сам — без явного rewrite ушёл бы исходный адрес.
	return response.headers.has('x-middleware-rewrite')
		? response
		: NextResponse.rewrite(url, { headers: response.headers })
}

export const config = {
	// Всё, кроме API, служебных путей Next, файлов с расширением и картинок
	// превью: Next ссылается на них по коду локали (`/kk`), а не по префиксу
	// адреса (`/kz`), и next-intl увёл бы такой запрос в 404.
	matcher: '/((?!api|_next|_vercel|.*\\..*|[^/]+/opengraph-image).*)'
}
