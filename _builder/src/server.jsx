// Build-time entry: renders a page of a site to an HTML string.
import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import { css } from "./css.js";
import { faviconHref } from "./svg.jsx";
import { img } from "./util.js";

export { css };

const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function schema(s) {
  const d = {
    "@context": "https://schema.org", "@type": s.schemaType ?? "LocalBusiness", name: s.name, telephone: s.phoneIntl,
    address: { "@type": "PostalAddress", streetAddress: s.street ?? "", addressLocality: s.suburb, addressRegion: s.state, postalCode: s.postcode ?? "", addressCountry: "AU" },
    areaServed: s.area,
  };
  if (s.rating) d.aggregateRating = { "@type": "AggregateRating", ratingValue: s.rating, reviewCount: s.reviewCount };
  return d;
}

const META = {
  index: (s) => [`${s.name} | ${s.seoTitle}`, s.metaDesc],
  services: (s) => [`Services | ${s.name}`, `${s.name} services: ${s.services.map((x) => x.title).join(", ")}.`],
  about: (s) => [`About | ${s.name}`, s.metaDesc],
  contact: (s) => [`Contact | ${s.name}`, `Contact ${s.name}: call ${s.phone} or send a booking request.`],
  thanks: (s) => [`Thank you | ${s.name}`, "Request received."],
};

/** Full HTML document for one page; `assets` = { js } file names inside <slug>/assets/. */
export function renderPage(s, page, assets) {
  const [title, desc] = META[page](s);
  const body = renderToString(<App site={s} page={page} />);
  const json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
  return `<!doctype html>
<html lang="en-AU" class="nav-${s._L.nav} btn-${s._L.btn}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta name="generator" content="React">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${img(s.images.hero, 1200)}">
<link rel="icon" href="${faviconHref(s)}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?${s.theme.fontsQuery}&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css">
<script>document.documentElement.classList.add('js')</script>
<script type="application/ld+json">${json(schema(s))}</script>
<script type="module" src="assets/${assets.js}"></script>
</head>
<body>
<div id="root" data-page="${page}">${body}</div>
<script type="application/json" id="site-data">${json(s)}</script>
</body>
</html>
`;
}
