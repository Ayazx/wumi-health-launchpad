# Wumi Health hybrid website

The public Wumi Health site: Home, Security, About, Contact, Request demo and a 404 page. It combines the text motion and restraint of Wumi Preview Offline with the illustrations and product demos of the refined Wumi Launchpad.

## Run it

Node 20 or newer.

```sh
npm ci
npm run build        # writes dist/
npm run preview      # serves dist/ at http://localhost:4173
```

`npm run dev` starts the Vite dev server with reloading.

To look at the site without installing anything, open `dist-portable/index.html` in a browser. That copy uses relative links, so it also works from a sub-folder or a plain static host. Rebuild it with `npm run portable` after `npm run build`.

## Check it

```sh
npm test             # 7 build tests: routes, redirects, shared header and footer, asset URLs
npm run typecheck    # both TypeScript configs
```

The browser checks (accessibility, interactions, text motion, frame timing) live in the package's `qa/` folder, next to this one.

## Where things are

| Path | What it holds |
|---|---|
| `public/home.html`, `security.html`, `about.html`, `contact.html`, `request-demo.html`, `404.html` | The six pages, as plain HTML |
| `public/assets/shell-header.html`, `shell-footer.html`, `shell.css`, `shell.js` | The shared header and footer, design tokens, theme switch |
| `public/assets/theme.js` | Runs first: applies the saved theme and decides whether motion is allowed |
| `public/assets/type-motion.js`, `type-motion.css` | All text motion: word rise, line masks, row wipe, block rise, rolling phrase, verb marquee |
| `public/assets/home-polish.css`, `home-motion.js`, `hero-optics.css` | Home layout and the pointer-following spiral |
| `public/assets/consent-demo.*`, `product-demo.*`, `rails-demo.*`, `patient-phone.*` | The interactive product demos. All data is fictional |
| `public/assets/secondary.css`, `secondary.js`, `security-polish.*` | Security, About, Contact and Request demo |
| `public/fonts/` | Geist, Geist Mono and Inter with their licences (SIL Open Font License 1.1) |
| `vite.config.ts` | Injects the shared header and footer, stamps asset URLs, writes the routes and redirects |
| `scripts/portable.mjs` | Builds `dist-portable/` |
| `src/`, `supabase/` | The React app and edge functions that already shipped with the Launchpad. Unchanged |

## Text motion in one paragraph

Mark a heading group with `data-entry` and its heading with `data-words` for the page-entry word rise. Use `data-masklines` on a section heading (each `<br>` becomes its own line mask), `data-rise` on a block, and `data-wipe` on a row. Hidden start states apply only while `theme.js` has set `data-tm` on the root element, which it does only when JavaScript is running and the visitor has not asked for reduced motion. Without it every page is complete at rest.

## Forms

- **Contact** prepares an email draft in the page. Nothing is sent by the site.
- **Request demo** posts to the intake function only on the production domain. Anywhere else it shows a preview of the request and sends nothing, so local testing cannot create real inquiries.

## Configuration

`.env.example` and `supabase/functions/.env.example` list the variable names the React app and edge functions read. The marketing pages need none of them.

## Deploying

This copy has not been deployed. `vercel.json` carries the same routes and redirects as the build, so the project deploys as a static Vite site.
