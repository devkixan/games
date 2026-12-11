import type { IconifyIcon } from '@iconify/vue'
import blockStackLogo from './assets/block-stack-logo-light.svg'
import snakeLogo from './assets/snake-logo-light.svg'
import paperBoatLogo from './assets/paper-boat-logo-light.svg'
import sheruHeistLogo from './assets/sheru-heist-logo.png'
import sheruUnderworldLogo from './assets/sheru-underworld-logo.png'
import { catalog, studio } from '../catalog'

export interface NavLink {
  label: string
  href: string
  icon?: IconifyIcon
}

export interface Game {
  name: string
  prefix: string
  /**
   * Per-game accent used for links, focus ring and current-page underline.
   * Must reach 4.5:1 contrast on --color-paper (#000000). See design-guidelines skill.
   */
  accentColor: string
  /** Giant hero title colour. Large display only: must reach 3:1 on #000000. */
  titleColor?: string
  logo?: string
  /** One line shown on the Kixan home page. */
  tagline?: string
  homeHref?: string
  /** In development: kept off the Kixan home page and studio navigation. */
  upcoming?: boolean
  /** Placeholder artwork for games without a YouTube background. */
  heroImage?: string
  trailerVideoId?: string
  /** Source video width / height, used to cover the hero without letterboxing. */
  trailerAspectRatio?: number
  downloads?: { appStore?: string; googlePlay?: string }
  links: NavLink[]
  footerLinks?: NavLink[]
}

// Each game's Markdown files contain a list of links. Vite loads them at build
// time so the same configuration is available during SSR and client navigation.
const navigationFiles = import.meta.glob('/**/navigations.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const footerFiles = import.meta.glob('/**/footer.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

function readLinks(files: Record<string, string>, path: string): NavLink[] | undefined {
  const content = files[path]
  if (content === undefined) return undefined
  return content.split(/\r?\n/).flatMap((line, index) => {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) return []
    const match = trimmed.match(/^- \[([^\]]+)\]\(([^\s)]+)\)$/)
    if (!match) throw new Error(`Invalid link in ${path} on line ${index + 1}`)
    return [{ label: match[1], href: match[2] }]
  })
}

export { studio }

const logos: Record<string, string> = {
  'paper-boat': paperBoatLogo,
  'classic-90s-snake-game': snakeLogo,
  'blockstack-skybound': blockStackLogo,
  'sheru-bhai-royal-heist': sheruHeistLogo,
  'sheru-bhai-underworld': sheruUnderworldLogo,
}

export const games: Game[] = catalog.map((game) => ({
  name: game.name,
  prefix: game.prefix,
  accentColor: game.accentColor,
  titleColor: game.titleColor,
  logo: logos[game.id],
  tagline: game.tagline,
  homeHref: `${game.prefix}index.html`,
  upcoming: game.upcoming,
  heroImage: game.heroImage,
  trailerVideoId: game.trailerVideoId,
  trailerAspectRatio: game.trailerAspectRatio,
  downloads: { appStore: game.ios?.storeUrl, googlePlay: game.android?.storeUrl },
  links: readLinks(navigationFiles, `${game.prefix}navigations.md`) ?? [],
  footerLinks: readLinks(footerFiles, `${game.prefix}footer.md`),
}))

/** Released games, shown on the Kixan home page and in the studio navigation. */
export const releasedGames = games.filter((game) => !game.upcoming)
