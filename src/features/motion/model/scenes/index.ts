import type { Scene } from '../types'
import { aboutScene } from './about'
import { capabilitiesScene } from './capabilities'
import { contactScene } from './contact'
import { experienceScene } from './experience'
import { featuredScene } from './featured'
import { heroScene } from './hero'
import { workScene } from './work'

/** Сцена по значению data-scene секции. */
export const scenes: Record<string, Scene> = {
	hero: heroScene,
	featured: featuredScene,
	work: workScene,
	capabilities: capabilitiesScene,
	experience: experienceScene,
	about: aboutScene,
	contact: contactScene
}
