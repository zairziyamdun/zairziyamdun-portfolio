'use client'

import { useEffect, useState } from 'react'
import { type SectionKey, sections } from '@/shared/config/site'
import { usePathname } from '@/shared/i18n/navigation'

/** Раздел главной в зоне чтения; на hero — ни один, в каталоге и кейсах — работы. */
export function useActiveSection(): SectionKey | null {
	const pathname = usePathname()
	const [visible, setVisible] = useState<SectionKey | null>(null)
	const onOverview = pathname === '/'

	useEffect(() => {
		if (!onOverview) return
		const observer = new IntersectionObserver(
			entries => {
				for (const entry of entries) {
					if (!entry.isIntersecting) continue
					const id = entry.target.id
					setVisible(
						(sections as readonly string[]).includes(id)
							? (id as SectionKey)
							: null
					)
				}
			},
			{ rootMargin: '-35% 0px -60% 0px' }
		)
		for (const id of ['top', ...sections]) {
			const element = document.getElementById(id)
			if (element) observer.observe(element)
		}
		return () => observer.disconnect()
	}, [onOverview])

	if (onOverview) return visible
	if (pathname === '/projects' || pathname.startsWith('/projects/'))
		return 'work'
	return null
}
