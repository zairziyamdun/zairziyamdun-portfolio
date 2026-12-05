'use client'

import { useEffect, useState } from 'react'
import { type SectionKey, sections } from '@/shared/config/site'
import { usePathname } from '@/shared/i18n/navigation'

/** Блок главной, который сейчас в зоне чтения; на страницах кейсов — проекты. */
export function useActiveSection(): SectionKey | null {
	const pathname = usePathname()
	const [visible, setVisible] = useState<SectionKey>('profile')
	const onOverview = pathname === '/'

	useEffect(() => {
		if (!onOverview) return
		const observer = new IntersectionObserver(
			entries => {
				for (const entry of entries)
					if (entry.isIntersecting) setVisible(entry.target.id as SectionKey)
			},
			{ rootMargin: '-35% 0px -60% 0px' }
		)
		for (const id of sections) {
			const element = document.getElementById(id)
			if (element) observer.observe(element)
		}
		return () => observer.disconnect()
	}, [onOverview])

	if (onOverview) return visible
	if (pathname.startsWith('/projects/')) return 'projects'
	return null
}
