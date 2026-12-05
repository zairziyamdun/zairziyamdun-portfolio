import { notFound } from 'next/navigation'

/** Любой неизвестный путь внутри локали — локализованная 404 в оболочке. */
export default function CatchAll() {
	notFound()
}
