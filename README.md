# Green Award website

The new public website for Green Award. The design follows the client's feedback on the three homepage options (see `../Green-Award-Feedback-Review-and-Final-Design.pdf`):

- The **header** combines Options 2 and 3: a light top bar, a prominent logo, mega menus and an **Apply** button.
- The **programme panels** come from Option 3.
- The **audience cards** come from Option 2.
- The **mission band** comes from Option 1; the homepage **News** section (lead story plus four, no filters) from Option 3.
- The provider **world map** is new.

## Stack

- Next.js 16 (App Router, Turbopack, Cache Components). Every page is prerendered, and URL-dependent parts stream inside `<Suspense>`.
- React 19, TypeScript, Tailwind CSS v4.
- shadcn/ui (Radix, `nova` preset) with lucide icons.
- d3-geo, topojson-client and world-atlas build the dotted world map **on the server**, so no map data ships to the browser.

## Run it

```powershell
npm install
npm run dev -- -p 3030
```

Other commands: `npm run build` (production build), `npm run lint`.

| Environment variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public address, used for canonical URLs, the sitemap and robots.txt (default `http://localhost:3030`) |
| `NEWSLETTER_WEBHOOK_URL` | Optional. The newsletter form POSTs `{ email }` here. Without it, the form says sign-up is not connected yet. |

## How the code is organised

Each layer has one job, so the content can later move to a CMS without touching any component.

```
src/
  types/content.ts     Content model: pages, blocks, programmes, news, providers, documents
  content/             Static, typed content (the stand-in for a CMS)
  config/site.ts       Site-wide settings: contact details, portals, languages
  lib/
    content.ts         Data-access layer (server-only). This is the one place to swap in a CMS.
    routes.ts          Every valid path, derived from content (used by the sitemap and the proxy)
    news.ts, providers.ts, format.ts   Pure logic: filtering, sorting, formatting
    search.ts          Site search over all content (server-only)
    geo/               Map projection and land dots (server-only)
    icons.ts           Icon name -> component registry, so content stays serialisable
    actions/           Server Actions (newsletter)
  components/
    ui/                shadcn primitives (only button.tsx has brand variants added)
    layout/            Header, top bar, mega menu, mobile menu, footer
    shared/            Section, headings, page hero, action links, skeleton
    home/              Homepage sections
    content/           Block renderer, the blocks and the inner-page template
    news/, providers/, map/   Feature components (cards, explorers, map)
  app/[lang]/          Routes, one tree for every language. Pages only fetch data through lib/ and compose components.
  i18n/                Locales, translation catalogs, translator, localised Link and metadata
  proxy.ts             Maps URLs to languages and returns a real 404 for unknown paths
```

### Pages are made of blocks

An inner page (`content/pages.ts`) is a list of typed **blocks**: rich text, features, steps, levels, documents, FAQ, news feed, provider map, call to action, and so on.

`components/content/block-renderer.tsx` maps each block to its component. To add a new kind of section:

1. Extend the `Block` union.
2. Write the component.
3. Add a `case` to the renderer. TypeScript flags any missing case.

All Inland programmes share one template (`app/inland/programmes/[slug]`). Adding a programme to `content/programmes.ts` creates its page, its switcher card and its documents.

### Documents, providers and benefits come from greenaward.org

- `npm run downloads:update` copies the public documents to `public/documents` and lists them in `content/downloads.json`. New versions on greenaward.org appear after running it again.
- `npm run directory:update` copies the incentive providers, certificate holders, both lists of benefits and the logos (`content/directory.json`, `public/images/logos`). Names and email addresses of contact persons are left out, because this repository is public.
- `npm run missing:update` runs both.

## Languages

The site is available in English, Dutch, German and French. English keeps unprefixed URLs (`/seagoing`); the others are prefixed (`/nl/seagoing`, `/de/seagoing`, `/fr/seagoing`). The EN · NL · DE · FR switch in the top bar opens the same page in the other language.

How it works:

- Every route lives under `app/[lang]`. `src/proxy.ts` maps public URLs onto it, redirects `/en/...` to the unprefixed URL, and sends unknown paths to a real 404.
- Translations are gettext-style catalogs keyed by the English text, in `src/i18n/messages/`:
  - `ui/<locale>.json`: interface text (buttons, filters, labels). These are also sent to the browser.
  - `content/<locale>.json`: page copy (pages, programmes, news, navigation). These stay on the server.
  - `untranslatable.json`: names and places that stay as they are.
- The content layer (`lib/content.ts`) reads the locale with `next/root-params` and returns translated content, so components never need a `lang` prop. Links use `@/i18n/link`, which keeps visitors in their language.
- A missing translation falls back to English, so an incomplete catalog never breaks a page.
- Each page sets its canonical URL and `hreflang` alternates, and the sitemap lists every language.

Changing text:

```powershell
npm run i18n:check
```

This lists any English text without a translation, and catalog entries whose English text no longer exists. `npm run i18n:check -- --write` adds the missing entries (empty) for translators to fill in.

**The current Dutch, German and French texts are a first translation. A native speaker at Green Award should review them before launch.**

## Routes

| Path | Notes |
| --- | --- |
| `/` | Homepage |
| `/seagoing`, `/seagoing/[slug]` | Overview, certification process, requirements & tariffs, GHG labels, services for ports |
| `/inland`, `/inland/[slug]` | Overview, certification levels, requirements & tariffs (in four languages), CO₂ Registration Portal |
| `/inland/programmes/[slug]` | Inland Navigation, River Cruise Vessels, River Cruise Terminals |
| `/incentive-providers`, `/incentive-providers/how-to-join` | About the network, eligibility and incentives; how to join |
| `/incentive-providers/directory` | Map and list with sector, type, country, criteria and text filters. `?provider=<id>` opens one provider. |
| `/certified-ships` | All certified ships and vessels, searchable. `?sector=inland` opens the inland vessels, `?sector=holders` the companies. |
| `/apply/[form]` | `seagoing`, `inland`, `incentive-provider`, `co2-portal`. `/apply/inland?programme=river-cruise-vessels` preselects a programme. |
| `/organisation`, `/organisation/[slug]` | About, governing boards, team, careers |
| `/news`, `/news/[slug]` | One News & Media page. Type and sector filters are kept in the URL, so links like `/news?type=insight` work. |
| `/contact`, `/search`, `/legal/[slug]` | Contact details and form (`?subject=inland`), site search, sample legal texts |

## Before launch: content still to supply

These are placeholders, not bugs:

- **Figures**: the numbers on the homepage, Seagoing, Inland and Incentive Providers are not labelled on the pages. Green Award must still confirm them and the wording for levels and Platinum Labels.
- **Forms** (`content/forms.ts`): the application and contact forms work on screen but send nothing. Connect them in `components/forms/application-form.tsx`, then remove the preview notice.
- **Newsletter**: connect `NEWSLETTER_WEBHOOK_URL`.
- **Certified ships** (`content/certified.json`): the full public lists of greenaward.org. Run `npm run ships:update` to refresh them; private owners are not named. The Dutch type codes `mbs.`, `ips.` and `rvb.` are shown as hopper and passenger vessels: have Green Award confirm this.
- **Providers** (`content/directory.json`): the full public lists of greenaward.org. Countries come from the address, or from the place on the map.
- **Portal and login links** go to the platforms in use today: `config/site.ts` → `portals`.
- **Document files**: have Green Award confirm that the versions on greenaward.org are the right ones.
- **Legal texts** (`content/legal.ts`) are sample drafts.
- **Translation review**: the NL, DE and FR texts need checking by native speakers (see Languages).
- **Team photos** (`public/images/team`) come from greenaward.org. Cora Bayens-Bosman has no photo there.
- **Photos** added in December 2026 come from greenaward.org. Confirm that they may be reused. `river-cruise-landing-stage.jpg` is from Unsplash (photo qDxWjphPaKo, Unsplash License).
- **News text**: the articles use headlines from the design files with short summary bodies. Replace them with the real articles.
