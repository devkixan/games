// Single source of game data shared by the site theme and the public games API
// (`/api/games.json`). Keep it free of Vite-only imports so `config.ts` can load it.

export interface CatalogGame {
  /** Stable id used by the games to find themselves in the API. Never change it. */
  id: string
  name: string
  /** Site folder, e.g. `/paper-boat/`. */
  prefix: string
  /** One line shown on the Kixan home page and in cross-promo ads. */
  tagline: string
  /** Square app icon under `public/`, 512 x 512 PNG. Required once the game is released. */
  icon?: string
  accentColor: string
  titleColor?: string
  heroImage?: string
  trailerVideoId?: string
  trailerAspectRatio?: number
  android?: { packageId: string; storeUrl?: string }
  ios?: { bundleId: string; storeUrl?: string }
  /** In development: has its own pages but stays off the home page, studio nav and games API. */
  upcoming?: boolean
  /** For players aged 18+: stays on the site but off the games API, so other games don't promote it. */
  adultsOnly?: boolean
}

export const studio = {
  name: 'Kixan',
  logo: '/kixan-logo.svg',
  username: '@devKixan',
  youtube: 'https://www.youtube.com/@devKixan',
}

export const catalog: CatalogGame[] = [
  {
    id: 'paper-boat',
    name: 'Paper Boat: River Rush',
    prefix: '/paper-boat/',
    tagline: 'A little paper boat. An endless river. How far will you go?',
    icon: '/paper-boat/app-icon.png',
    accentColor: '#79aee0',
    titleColor: '#4f86b8',
    heroImage: '/paper-boat/blog/getting-started.png',
    trailerVideoId: 'enE6CutfrLE',
    android: {
      packageId: 'kixan.paperboatriverrush',
      storeUrl: 'https://play.google.com/store/apps/details?id=kixan.paperboatriverrush',
    },
    ios: { bundleId: 'kixan.paperboatriverrush' },
  },
  {
    id: 'classic-90s-snake-game',
    name: 'Classic 90s Snake Game',
    prefix: '/classic-90s-snake-game/',
    tagline: 'The classic 90s snake, back for another round.',
    icon: '/classic-90s-snake-game/app-icon.png',
    accentColor: '#8fa866',
    titleColor: '#5f7d3a',
    trailerVideoId: 'yqsold2lR20',
    android: {
      packageId: 'com.ki5an.classic90ssnake',
      storeUrl: 'https://play.google.com/store/apps/details?id=com.ki5an.classic90ssnake&hl=en',
    },
    ios: { bundleId: 'com.ki5an.classic90ssnake' },
  },
  {
    id: 'blockstack-skybound',
    name: 'Block Stack: Skybound',
    prefix: '/blockstack-skybound/',
    tagline: 'One tap. One block. Build your tower skyward.',
    icon: '/blockstack-skybound/app-icon.png',
    accentColor: '#d9825e',
    titleColor: '#91340f',
    trailerVideoId: 'wXeOFvCaLQU',
    android: {
      packageId: 'blockstack.skybound',
      storeUrl: 'https://play.google.com/store/apps/details?id=blockstack.skybound&hl=en',
    },
    ios: { bundleId: 'blockstack.skybound' },
  },
  {
    id: 'sheru-bhai-royal-heist',
    name: 'Sheru Bhai: Royal Heist',
    prefix: '/sheru-bhai-royal-heist/',
    tagline: 'Sneak in. Grab the treasure. Don\'t wake Sheru Bhai.',
    icon: '/sheru-bhai-royal-heist/app-icon.png',
    accentColor: '#d9a441',
    titleColor: '#b5761f',
    android: { packageId: 'dev.sheruheist.game' },
    ios: { bundleId: 'dev.sheruheist.game' },
    upcoming: true,
  },
  {
    id: 'sheru-bhai-underworld',
    name: 'The Sheru Bhai Life Simulator',
    prefix: '/sheru-bhai-underworld/',
    tagline: 'Experience life as Sheru Bhai in a 3D open world.',
    icon: '/sheru-bhai-underworld/app-icon.png',
    accentColor: '#e6c176',
    titleColor: '#c49955',
    trailerVideoId: '_wTkEoKWg7o',
    android: {
      packageId: 'com.kixan.sherubhai.underworld',
      storeUrl: 'https://play.google.com/store/apps/details?id=com.kixan.sherubhai.underworld',
    },
    adultsOnly: true,
  },
  {
    id: 'ar-battleground',
    name: 'AR Battleground',
    prefix: '/ar-battleground/',
    tagline: 'Your world is the battleground.',
    accentColor: '#4fc9d6',
    titleColor: '#1f9fb0',
    upcoming: true,
  },
  {
    id: 'the-biker',
    name: 'The Biker',
    prefix: '/the-biker/',
    tagline: 'Pick your bike. Ride the roads and the hills.',
    accentColor: '#f26b29',
    titleColor: '#d9561a',
    heroImage: '/the-biker/blog/first-ride.png',
    upcoming: true,
  },
]

/** Body of `/api/games.json`. `url` turns a site path into an absolute URL. */
export function gamesApi(url: (path: string) => string) {
  return {
    version: 1,
    studio: { name: studio.name, logo: url(studio.logo), website: url('/'), youtube: studio.youtube },
    games: catalog.filter((game) => !game.upcoming && !game.adultsOnly).map((game) => ({
      id: game.id,
      name: game.name,
      text: game.tagline,
      icon: url(game.icon!),
      website: url(`${game.prefix}index.html`),
      color: game.accentColor,
      android: game.android ? { packageId: game.android.packageId, storeUrl: game.android.storeUrl ?? null } : null,
      ios: game.ios ? { bundleId: game.ios.bundleId, storeUrl: game.ios.storeUrl ?? null } : null,
    })),
  }
}
