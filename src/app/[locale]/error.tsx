'use client'

import { ErrorPage } from '@/views/error/ui/error-page'

export default function RouteError({
	retry
}: {
	error: unknown
	retry: () => void
}) {
	return <ErrorPage retry={retry} />
}
