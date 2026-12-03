# Preview site builder (Node.js + React)

Each business has one JSON config in `sites/<slug>.json`. The builder renders every page with React at
build time (prerendered HTML) and adds a small React bundle that hydrates it in the browser
(mobile menu, scroll reveal and the quote form run in React).

```
cd _builder
npm ci                                  # once
node build.mjs                          # rebuild every site
node build.mjs sites/<slug>.json ...    # rebuild only these sites
```

Each site is written to `../<slug>/`: `index.html`, `services.html`, `about.html`, `contact.html`,
`thanks.html`, `style.css` and `assets/app-*.js`. Commit those folders — GitHub Pages serves the repo root
at `https://aliraza-s.github.io/au-biz/<slug>/`. `node_modules/` and `.build/` are git-ignored.

- Components: `src/App.jsx` (pages and sections), styles: `src/css.js`, logo icons: `src/icons.js`.
- Layout options (`theme.layout`) are listed at the top of `build.mjs`.
- Real photos and logo: put them in `../<slug>/img/` (`logo.png`, `hero.jpg`, `about.jpg`, `about2.jpg`,
  `gallery-1.jpg` … `gallery-6.jpg`, `svc-<service id>.jpg`) and rebuild that site.
- The daily routine is described in `DAILY.md`.
