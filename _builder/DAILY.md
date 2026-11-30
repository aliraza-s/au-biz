# Daily preview run (instructions for Claude)

Goal: every day, have 5 NEW preview websites live by 10am Australian (Sydney) time.
Each run FINDS 5 new Australian local businesses that have NO website, adds them to the Google Sheet
"AU Leads – Master Tracker" (Drive file id 1w7IjqXy6khEPR9OfoEJ9K0KNIl8HWfrwwzecnLM7nrI, tab "Leads"),
builds their sites in this repo (aliraza-s/au-biz, branch main; GitHub Pages publishes to
https://aliraza-s.github.io/au-biz/<slug>/) and records them in the sheet.
Never send WhatsApp messages, emails or any outreach — Ali sends them himself.

## 1. Find 5 new leads (no website)
- Trades: plumbers, painters, electricians, roofing, removalists/moving, cleaning, and other local trades
  (fencing, concreting, landscaping, mowing, pest control, tree services, handyman, glaziers, mechanics…).
  Mix trades and states; prefer regional towns (smaller businesses are less likely to have a site).
- Read the whole Leads sheet first and skip any business already in it (any Status, incl. "Not interested").
- Find candidates with Google Places search ("<trade> <town> <state>"), then VERIFY EACH ONE, one by one:
  WebSearch the exact name + town (and name + facebook/instagram), and check directory profiles
  (SureQuote, Yellow Pages, Localsearch, Top4, TradeRefer, Birdeye…), which usually show a "website" field.
  Reject the business if ANY own website/domain turns up (even a basic or dead-looking one).
  Keep it only if all you find is Google, Facebook/Instagram and directories.
- Prefer a mobile number (04xx xxx xxx) — only mobiles can get WhatsApp; landlines (02/03/07/08) cannot.
  A landline-only lead is allowed only if nothing better is found, and say so in "Website status".
- Prefer businesses with a few real Google reviews (needed for the site content).
- Append the 5 rows to the sheet (next empty rows), filling by HEADER NAME:
  Niche, State, Business name, Town, Phone, Email, Contact (owner first name if known), Facebook,
  Website status (e.g. "No site (Facebook + directories only)"), Status = "New".

## 2. Research details
For each: Google Places for rating, review count, hours, address and 4–6 real review excerpts;
web/directory profiles for services, owner first name, email, socials.
Never invent prices, awards, licences, staff names or services. Only use what a source says.
Ratings rule: show the star rating only if it is 4.5★ or higher with no pattern of bad reviews;
otherwise omit "rating"/"reviewCount" from the JSON and only show the good reviews (reviewsSub "From Google reviews.").

## 3. Build (Node.js + React)
The sites are built with **React** (Node.js + Vite): every page is prerendered with React at build time and
hydrated in the browser (menu, scroll reveal and the quote form run in React). Do NOT hand-write HTML and do not
use any other generator.
- Once per run: `cd _builder && npm ci` (Node 18+).
- Write _builder/sites/<slug>.json by copying the structure of an existing JSON file in that folder.
  slug = business name + town, lowercase-hyphenated (e.g. hp-roofing-gympie).
- Every site must look DIFFERENT: new palette, Google Font pair, logo icon (see _builder/src/icons.js; add a simple
  SVG icon there if none suits), and set theme.layout (options in the comment at the top of _builder/build.mjs:
  nav, hero, stats, services, why, gallery, reviews, hours, cta, footer, pagehead, decor, btn, order, eyebrow).
  Run `grep -h '"hero"\|"services"\|"nav"' _builder/sites/*.json | sort | uniq -c` and pick combinations the
  5 sites of the day don't share with each other or with recent sites of the same trade.
- Components live in _builder/src/App.jsx (pages + sections), styles in _builder/src/css.js. Change those only if a
  site genuinely needs something new, and then rebuild ALL sites (`node build.mjs`) so every site stays in sync.
- Photos: real photos beat stock — if <slug>/img/ exists the build uses it. Otherwise Unsplash IDs that match the
  trade, found by WebFetch of https://unsplash.com/s/photos/<keyword>; use only IDs from images.unsplash.com
  (never plus.unsplash.com).
- Footer credit is automatic ("Developed with ❤ by Mr. Developer" -> gemprogrammers.com).
- Build: `cd _builder && node build.mjs sites/<slug1>.json sites/<slug2>.json ...` → writes ../<slug>/ with
  index/services/about/contact/thanks.html, style.css and assets/app-*.js (the React bundle). Commit all of it
  (node_modules and _builder/.build are git-ignored).
- Check: serve the repo root (`python3 -m http.server 8765` from the repo root) and open each page with Playwright
  (executablePath /opt/pw-browsers/chromium) at 390px and 1366px: no console errors from the site's own JS
  (hydration errors = something differs between server and browser render), no horizontal overflow, burger menu
  opens on mobile. Screenshot index + contact + services (force `.rv-up{opacity:1}` because of scroll animations)
  and fix any broken layout.

## 4. Publish and record
- One commit ("Add previews: <names>") and push to main.
- Update the 5 sheet rows by HEADER NAME (read row 1 first): "Preview folder" = slug,
  "Site built on" = today's date like "30 Nov 2026", "Status" = "Site built".
  Never touch the formula columns (Follow-up due, Preview link, Message to send, WhatsApp, Google Maps — their
  ARRAYFORMULAs live in row 2) or the site address cell W1.
- After GitHub Pages deploys (~1 min), check every page of the 5 sites returns 200.

## 5. Final message
Short, casual Roman Urdu: the 5 businesses, trade/town, and their live links; flag any lead with a hidden
rating or a landline-only number.
