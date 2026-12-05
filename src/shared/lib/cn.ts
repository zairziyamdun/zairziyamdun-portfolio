import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Склеивает классы и снимает конфликты Tailwind: последний побеждает. */
export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs))
}
