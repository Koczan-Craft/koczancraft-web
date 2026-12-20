# koczancraft-web

The Koczan Craft web monorepo — a growing portfolio of small, self-contained static
sites, **one folder per subdomain**. Each folder deploys as its own Vercel project, and
every push to `main` auto-deploys the affected sites.

> **Org:** `Koczan-Craft` (GitHub) · **Owner:** Michal Koczan
> Bilingual (EN / 日本語) throughout, matching the house style.

## Layout

```
koczancraft-web/
├─ koczancraft.com/                    → https://koczancraft.com
│  ├─ index.html                       brand home: Leather Craft + an Apps teaser (white/premium)
│  └─ assets/  (ig/, mtg-icon.png, …)  self-hosted images
├─ apps.koczancraft.com/               → https://apps.koczancraft.com
│  ├─ index.html                       apps hub: one card per app, grows + categories (white/premium)
│  ├─ privacy.html                     policy index: one row per app → that app's own policy
│  └─ assets/  (mtg-icon.png, recipetune-icon.png, …)
├─ mtgdraftcompanion.koczancraft.com/  → https://mtgdraftcompanion.koczancraft.com
│  ├─ index.html                       MTG Draft Companion app landing (dark/gold)
│  ├─ privacy.html                     canonical privacy policy (store links here)
│  └─ icon.png
├─ recipetune.koczancraft.com/         → https://recipetune.koczancraft.com
│  ├─ index.html                       RecipeTune app landing (coral/near-white, EN + 日本語)
│  ├─ privacy.html                     canonical privacy policy (store links here)
│  ├─ CONTENT-BRIEF.md                 content/design brief the page was built from
│  └─ icon.png, assets/
└─ <new-site>/  (future)               → https://<sub>.koczancraft.com
```

## Short URLs (`koczancraft.com/<app>`)
Every site is also served under a path on the brand domain. `koczancraft.com/vercel.json`
**proxies** (rewrites, so the address bar keeps the short URL) to each subdomain project:

| Short URL (use this everywhere)                     | Served from                                        |
|-----------------------------------------------------|----------------------------------------------------|
| `https://www.koczancraft.com/apps/`                 | `apps.koczancraft.com`                             |
| `https://www.koczancraft.com/apps/privacy`          | `apps.koczancraft.com/privacy.html`                |
| `https://www.koczancraft.com/recipetune/`           | `recipetune.koczancraft.com`                       |
| `https://www.koczancraft.com/recipetune/privacy`    | `recipetune.koczancraft.com/privacy.html`          |
| `https://www.koczancraft.com/mtgdraftcompanion/`    | `mtgdraftcompanion.koczancraft.com`                |
| `https://www.koczancraft.com/mtgdraftcompanion/privacy` | `mtgdraftcompanion.koczancraft.com/privacy.html` |

- **Subdomains stay live.** Older store listings and shipped binaries point at them, and
  per-domain files must stay at their root: `app-ads.txt`, `mtgdraftcompanion…/.well-known/assetlinks.json`.
- **Trailing slash matters.** Pages use relative paths (`icon.png`, `assets/…`), so `/recipetune`
  redirects to `/recipetune/`. Keep in-page links relative so they work on both hosts.
- **Cross-site links** use the absolute `https://www.koczancraft.com/<app>/` form, since a page
  may be viewed on its subdomain. `www` is the primary host (apex redirects to it).
- **Adding an app:** add a `/<app>` redirect + `/<app>/privacy` and `/<app>/:path*` rewrites
  to `koczancraft.com/vercel.json`.
- **Language URLs:** every page takes a trailing `/en` or `/jp` that opens it in that language,
  e.g. `/recipetune/jp`, `/recipetune/privacy/jp`, `/apps/privacy/en`. Each subdomain's
  `vercel.json` maps `/en`, `/jp`, `/privacy`, `/privacy/en|jp` (and `/privacy/<asset>` → `/<asset>`
  so relative paths resolve). Pages read the language from the *last* path segment
  (`langFromPath()`), which wins over `?lang=` (still honoured for older links), saved choice and
  browser. The EN/日本語 toggle rewrites the URL to the pinned form (`pinLangInUrl()`), and
  cross-site links tagged `data-langbase` get `/en|/jp` appended, so the language carries over.

**Three-tier flow:** the brand home (`koczancraft.com`) has a Leather Craft section + an Apps
teaser → the Apps teaser links to the **apps hub** (`apps.koczancraft.com`) → each app card in
the hub links to that app's own landing (e.g. `mtgdraftcompanion.koczancraft.com`).

**Adding an app:** add a card to `apps.koczancraft.com/index.html` (copy the MTG `.app-card`).
Group cards under `<h2 class="cat-title">` blocks when categories are wanted. If the app gets its
own landing, add a folder for its subdomain too.

The MTG landing is **canonical here** now (moved out of the app repo's `docs/landing/`) so all
web pages live in one place. The app repo's old copy is superseded — edit the page **here**.

## How it's connected & automated
- **Brand home → apps:** `koczancraft.com` has an MTG Draft Companion card (with the app icon)
  that links to `mtgdraftcompanion.koczancraft.com`. The MTG page footer links back to
  `koczancraft.com`. New portfolio pieces just add a card + a folder.
- **Auto-deploy:** each folder is its own Vercel project (Root Directory = folder). Push to
  `main` → Vercel rebuilds the affected project automatically. No build step (static).

## Add a new site
1. Create a folder `mysite/` with an `index.html` (copy `koczancraft.com/` as a starting point —
   it already has the EN/JA toggle + premium base styles).
2. In Vercel: **New Project → import this repo → Root Directory = `mysite`**, framework **Other**.
3. Add the subdomain to that Vercel project (see DNS below).

## DNS (domain registered on Vercel)
`koczancraft.com`'s nameservers are Vercel's, so DNS is managed there.
- **Apex `koczancraft.com`** → assign to the `koczancraft.com` project.
- **Subdomains** (`mtgdraftcompanion`, future `leather`, …) → add the subdomain to the relevant
  Vercel project; Vercel creates the record automatically.

## House style
- One HTML file per site, CSS + JS inline (no bundler, no deps beyond Google Fonts).
- `data-i18n` keys + an `I18N` dictionary + the `applyLang()` toggle for EN/日本語.
- White/premium for the brand home; each app can carry its own theme (the MTG page is dark/gold).

## Privacy policies
**Each app owns its own policy, on its own subdomain**, reachable at the short
`www.koczancraft.com/<app>/privacy` URL — that is what its store listing should point at, and it's the only place that app's data handling is described. Never write one shared policy:
the apps differ (MTG shares data with your playgroup and uses analytics; RecipeTune shares nothing
and uses none), and a merged policy would be wrong for both.

`www.koczancraft.com/apps/privacy` is the **index** — one row per app, linking out to each
policy. Every site's footer links to that one stable URL, so adding an app never means editing
footers:

```
koczancraft.com  ─┐
apps hub         ─┼─→ apps.koczancraft.com/privacy.html ─┬─→ mtgdraftcompanion…/privacy.html
(future sites)   ─┘   (index, one row per app)           └─→ recipetune…/privacy.html
```

**Adding an app:** add one `<a class="policy" data-policy="…">` block to the index, and write that
app's own `privacy.html`. Nothing else changes. The index appends `/en|/jp` to each outbound
link, so the language carries over — every app policy reads it via `langFromPath()` (and still
honours the older `?lang=en|ja`).

**Keeping a policy true:** a policy describes what that app's *shipped binary* does. When an app's
ads/analytics/data handling changes, update its `privacy.html` in the same change — and remember
the store data-safety / privacy-label forms must match the binary too (those cannot over-disclose,
even where a policy safely could).

## Development workflow

[AGENTS.md](AGENTS.md) defines the implementation and review roles by date, plus checks before pushing. Claude Code imports it through CLAUDE.md.
