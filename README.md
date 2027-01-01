# Games

Guest-facing pages for our games, hosted at [devkixan.com](https://devkixan.com/).

## Pages

- [Kixan home](index.md) — `/index.html` (lists every game from `.vitepress/theme/navigation.ts`)

### Block Stack: Skybound

- [Home](blockstack-skybound/index.md) — `/blockstack-skybound/index.html`
- [Blog](blockstack-skybound/blog.md) — `/blockstack-skybound/blog.html`
- [Build your first tower](blockstack-skybound/blog/getting-started.md) — `/blockstack-skybound/blog/getting-started.html`

- [Privacy policy](blockstack-skybound/privacy-policy.md) — `/blockstack-skybound/privacy-policy.html`
- [Terms of use](blockstack-skybound/terms-of-use.md) — `/blockstack-skybound/terms-of-use.html`
- [Contact](blockstack-skybound/contact.md) — `/blockstack-skybound/contact.html`

### Classic 90s Snake Game

- [Home](classic-90s-snake-game/index.md) — `/classic-90s-snake-game/index.html`
- [Blog](classic-90s-snake-game/blog.md) — `/classic-90s-snake-game/blog.html`
- [Back for another round](classic-90s-snake-game/blog/getting-started.md) — `/classic-90s-snake-game/blog/getting-started.html`

- [Privacy policy](classic-90s-snake-game/privacy-policy.md) — `/classic-90s-snake-game/privacy-policy.html`
- [Terms of use](classic-90s-snake-game/terms-of-use.md) — `/classic-90s-snake-game/terms-of-use.html`
- [Contact](classic-90s-snake-game/contact.md) — `/classic-90s-snake-game/contact.html`

### Paper Boat: River Rush

- [Home](paper-boat/index.md) — `/paper-boat/index.html`
- [Blog](paper-boat/blog.md) — `/paper-boat/blog.html`
- [Your first trip down the river](paper-boat/blog/getting-started.md) — `/paper-boat/blog/getting-started.html`
- [Privacy policy](paper-boat/privacy-policy.md) — `/paper-boat/privacy-policy.html`
- [Terms of use](paper-boat/terms-of-use.md) — `/paper-boat/terms-of-use.html`
- [Contact](paper-boat/contact.md) — `/paper-boat/contact.html`

### Sheru Bhai: Royal Heist

In development (Godot project: `../sheru-heist`). No blog yet. The privacy
policy and terms describe the planned release (AdMob ads, local progress);
recheck them against the release build.

- [Home](sheru-bhai-royal-heist/index.md) — `/sheru-bhai-royal-heist/index.html`
- [Privacy policy](sheru-bhai-royal-heist/privacy-policy.md) — `/sheru-bhai-royal-heist/privacy-policy.html`
- [Terms of use](sheru-bhai-royal-heist/terms-of-use.md) — `/sheru-bhai-royal-heist/terms-of-use.html`
- [Contact](sheru-bhai-royal-heist/contact.md) — `/sheru-bhai-royal-heist/contact.html`

### The Sheru Bhai Life Simulator

Released on Google Play; the iOS version is in development. Kept out of the
games API (`adultsOnly`) so games for younger players don't promote it. The privacy
policy and terms describe the planned release (AdMob banner and rewarded ads,
local coin balance, 18+ audience); recheck them against the release build.

- [Home](sheru-bhai-underworld/index.md) — `/sheru-bhai-underworld/index.html`
- [Privacy policy](sheru-bhai-underworld/privacy-policy.md) — `/sheru-bhai-underworld/privacy-policy.html`
- [Terms of use](sheru-bhai-underworld/terms-of-use.md) — `/sheru-bhai-underworld/terms-of-use.html`
- [Contact](sheru-bhai-underworld/contact.md) — `/sheru-bhai-underworld/contact.html`

### AR Battleground

Upcoming (Godot project: `../ar-battleground`; hidden from the home page,
navigation and games API). No logo or blog yet. The privacy policy and terms
describe the planned release (AdMob banner, interstitial and rewarded ads,
camera AR through ARKit and ARCore with images processed on the device, local
coins and themes, 18+ audience), checked against the scaffold on December 18,
2026; recheck them once the AR plugin and real gameplay land.

- [Home](ar-battleground/index.md) — `/ar-battleground/index.html`
- [Privacy policy](ar-battleground/privacy-policy.md) — `/ar-battleground/privacy-policy.html`
- [Terms of use](ar-battleground/terms-of-use.md) — `/ar-battleground/terms-of-use.html`
- [Contact](ar-battleground/contact.md) — `/ar-battleground/contact.html`

### The Biker

Upcoming (Godot project: `../the-biker`; hidden from the home page, navigation
and games API). No logo or contact form yet; contact is by email only. The
privacy policy and terms describe the planned release (a few AdMob ads, local
riding record and settings, no accounts, 18+ audience). Local saving was checked
against the scaffold on December 27, 2026; AdMob was not integrated yet. Recheck
them once the ads, consent choices, professions and story land.

- [Home](the-biker/index.md) — `/the-biker/index.html`
- [Blog](the-biker/blog.md) — `/the-biker/blog.html`
- [Your first ride](the-biker/blog/getting-started.md) — `/the-biker/blog/getting-started.html`
- [Privacy policy](the-biker/privacy-policy.md) — `/the-biker/privacy-policy.html`
- [Terms of use](the-biker/terms-of-use.md) — `/the-biker/terms-of-use.html`
- [Contact](the-biker/contact.md) — `/the-biker/contact.html`

Add new guest-facing pages and their routes to this list when they are created.

Game headers show Home, Blog and Contact. Privacy policy and terms of use remain
in each game's footer. Every game home has a full-width, viewport-filling artwork
hero, progressive blur toward the bottom-left, consistent top navigation, store
placeholders and a Watch on YouTube control. Set `heroImage` and optional `trailerVideoId`
in `.vitepress/theme/navigation.ts`; games without a video show “Watch on YouTube — Coming soon.” Snake uses YouTube video `yqsold2lR20` as a muted, looping background;
`trailerAspectRatio` controls how the video fills the hero. A small Pause video /
Play video control pauses and resumes the same YouTube player in place. Video
backgrounds have no fallback image; `heroImage` is used only for games without
a video. Visitors who prefer reduced motion start with autoplay off. The Watch on YouTube control links directly to the video on YouTube.

Each blog is a static Markdown listing (`<game>/blog.md`)
with articles in `<game>/blog/`. The listing builds cards from article frontmatter
at build time. Add a Markdown article with `blog: true`, `pageTitle`, `description`,
`date` (quoted ISO date), `author`, `image`, `imageAlt`, `imageWidth`, `imageHeight`
and `caption`; include `<BlogArticleIntro />` inside the article for its byline,
breadcrumb and figure. Images live under `public/<game>/blog/` and reuse the
original game artwork. Blog stays highlighted while reading an article.

SEO metadata includes canonical URLs, Open Graph/Twitter cards, article JSON-LD
and breadcrumbs. A sitemap is generated at build time. `SITE_URL` is the full
production site root (defaults to `https://devkixan.com/`); deployment
sets it from the GitHub Pages URL. `SITE_BASE` controls the path used by local
links and assets. All article content and card links are rendered in static HTML.

Paper Boat's pages describe the publisher-confirmed worldwide release for players
aged 13 and over: AdMob banner (home and results screens), between-run
interstitial and rewarded ads with UMP consent and in-game Ad privacy choices; no
leaderboards (ranked mode was retired), game accounts, real-money purchases, App
Tracking Transparency prompt, or separate analytics/crash reporting; local progress
without developer backup; and indefinite support-message retention, subject to
deletion requests and law. Pages were checked against the app source (including
its staged AdMob integration) on November 24, 2026. Before publishing, verify the release
build, SDKs and any mediation partners, consent controls, platform disclosures,
and delivery of support/privacy requests through the supplied form against them.

## Crawlers

`public/robots.txt` blocks everything except what it allows: pages, styles, scripts,
images, `sitemap.xml` and `app-ads.txt`. JSON read by the game apps (`/api/`,
`version.json`) and `whats-new/` images stay blocked; the apps are unaffected. If
pages start using a new file type outside `/assets/`, add an `Allow` rule for it.
The files stay public, so never put secrets in them.

## Version manifests

Each game's `public/<game>/version.json` contains the latest `android` and `ios`
version strings and a shared update message:

```json
{
  "android": "1.1.1",
  "ios": "1.1.1",
  "message": {
    "heading": "Update available",
    "toast": "A new version is available. Update now!",
    "description": "A new version is available. Update to get the latest improvements."
  }
}
```

Edit `message.heading` and `message.description` to customize the update prompt.
Edit `message.toast` to customize the update toast text.
Game clients must read these fields to display the message and should use their
default copy if the message or any field is missing or empty.

## What's new API

`public/api/whats-new/<game>.json` lists what each version brought, served at
`/api/whats-new/<game>.json`. The Sheru Bhai Life Simulator reads it once per launch and
shows it under Settings > What's new. To announce an update, add a release:

```json
{
  "version": "1.0.1",
  "title": "The lab update",
  "content": "## Sheru's secret lab\nStep into the **power pod** to unlock the web.\n\n![The power pod](https://devkixan.com/sheru-bhai-underworld/whats-new/lab.webp)"
}
```

- `version` must match the app's version. Players on an older version do not see it.
  The newest 5 releases are shown.
- `title` is plain text, up to 60 characters.
- `content` takes 4000 characters and 80 lines (10 to 20 lines read best), with
  `**bold**`, `## ` headings, `- ` lists, `[words](https://...)` links and
  `![words](https://devkixan.com/...)` pictures on a line of their own.
- Pictures go under `public/<game>/whats-new/`: WebP, 640 x 360, at most 512 KB,
  showing gameplay, one or two per release. The game caches them by URL, so give a
  changed picture a new file name.

`npm test` checks these limits.
