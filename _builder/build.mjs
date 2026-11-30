#!/usr/bin/env node
/**
 * Builds the multi-page preview websites with React.
 *
 *   npm install            (once)
 *   node build.mjs                          -> builds every site in sites/*.json
 *   node build.mjs sites/<slug>.json ...    -> builds only those sites
 *
 * Each site is written to ../<slug>/ as 5 prerendered pages (index, services, about, contact, thanks)
 * + style.css + assets/<react bundle>.js. The pages are rendered with React at build time and
 * hydrated in the browser (menu, scroll reveal and the quote form run in React).
 *
 * Every site gets its own LAYOUT (theme.layout) as well as its own colours/fonts. Layout keys
 * (all optional, derived from the slug if missing):
 *   nav      bar | center | pill | split | stripe
 *   hero     split | overlay | center | stack | arch | card | diagonal | mosaic | editorial | frame
 *   stats    none | strip | pills | ticker
 *   services cards | tiles | list | bento | side | alt
 *   why      split | splitR | dark | stackimg | band
 *   gallery  bento | strip | grid | tilt
 *   reviews  cards | slider | featured | light
 *   hours    grid | cards | mapbg
 *   cta      band | dark | card
 *   footer   grid | simple | bold
 *   pagehead solid | image | light
 *   decor    none | dots | blob | grid | lines
 *   btn      flat | shadow | arrow
 *   order    A..F  (home page section order)
 *   eyebrow  true/false (small label above section headings)
 *
 * Real photos: drop files into ../<slug>/img/ and they replace the stock photos automatically:
 *   logo.png|svg|jpg  hero.jpg  about.jpg  about2.jpg  gallery-1.jpg … gallery-6.jpg  svc-<service id>.jpg
 */
import { build } from "vite";
import react from "@vitejs/plugin-react";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const OUT = path.join(HERE, ".build");
const PAGES = ["index", "services", "about", "contact", "thanks"];

const OPTIONS = {
  nav: ["bar", "center", "pill", "split", "stripe"],
  hero: ["split", "overlay", "center", "stack", "arch", "card", "diagonal", "mosaic", "editorial", "frame"],
  stats: ["none", "strip", "pills", "ticker"],
  services: ["cards", "tiles", "list", "bento", "side", "alt"],
  why: ["split", "splitR", "dark", "stackimg", "band"],
  gallery: ["bento", "strip", "grid", "tilt"],
  reviews: ["cards", "slider", "featured", "light"],
  hours: ["grid", "cards", "mapbg"],
  cta: ["band", "dark", "card"],
  footer: ["grid", "simple", "bold"],
  pagehead: ["solid", "image", "light"],
  decor: ["none", "dots", "blob", "grid", "lines"],
  btn: ["flat", "shadow", "arrow"],
  order: ["A", "B", "C", "D", "E", "F"],
};

function layout(s) {
  const t = s.theme;
  const h = createHash("md5").update(s.slug).digest();
  const L = {};
  Object.entries(OPTIONS).forEach(([k, opts], n) => { L[k] = opts[h[n] % opts.length]; });
  if (OPTIONS.hero.includes(t.hero)) L.hero = t.hero;
  L.eyebrow = Boolean(h[15] % 2);
  Object.assign(L, t.layout ?? {});
  for (const [k, opts] of Object.entries(OPTIONS)) {
    if (!opts.includes(L[k])) throw new Error(`${s.slug}: theme.layout.${k} = "${L[k]}" (options: ${opts.join(", ")})`);
  }
  return L;
}

const IMG_EXT = [".jpg", ".jpeg", ".png", ".webp", ".svg"];
function applyLocalPhotos(s) {
  const d = path.join(ROOT, s.slug, "img");
  if (!fs.existsSync(d)) return;
  const find = (stem) => {
    for (const ext of IMG_EXT) if (fs.existsSync(path.join(d, stem + ext))) return `img/${stem}${ext}`;
    return null;
  };
  const i = s.images;
  for (const k of ["hero", "about", "about2"]) i[k] = find(k) ?? i[k];
  i.gallery = i.gallery.map((g, n) => find(`gallery-${n + 1}`) ?? g);
  for (const sv of s.services) sv.img = find(`svc-${sv.id}`) ?? sv.img;
  const lg = find("logo");
  if (lg) s._logo = lg;
}

async function bundle() {
  fs.rmSync(OUT, { recursive: true, force: true });
  const common = { root: HERE, configFile: false, logLevel: "warn", plugins: [react()] };
  // 1) browser bundle (React + the site components), shared code for hydration
  await build({
    ...common,
    base: "./",
    build: {
      outDir: path.join(OUT, "client"), emptyOutDir: true, manifest: false, modulePreload: false,
      rollupOptions: { input: path.join(HERE, "src/client.jsx"), output: { entryFileNames: "app-[hash].js", chunkFileNames: "chunk-[hash].js" } },
    },
  });
  // 2) server renderer used below to prerender every page
  await build({
    ...common,
    build: { ssr: path.join(HERE, "src/server.jsx"), outDir: path.join(OUT, "server"), emptyOutDir: true, rollupOptions: { output: { entryFileNames: "server.mjs" } } },
  });
  const clientFiles = fs.readdirSync(path.join(OUT, "client")).filter((f) => f.endsWith(".js"));
  const js = clientFiles.find((f) => f.startsWith("app-"));
  const server = await import(pathToFileURL(path.join(OUT, "server", "server.mjs")).href);
  return { server, clientFiles, js };
}

function buildSite(file, { server, clientFiles, js }) {
  const s = JSON.parse(fs.readFileSync(file, "utf8"));
  s.theme.onAccent ??= "#FFFFFF";
  s._L = layout(s);
  applyLocalPhotos(s);
  const out = path.join(ROOT, s.slug);
  fs.mkdirSync(out, { recursive: true });
  for (const f of fs.readdirSync(out)) if (f.endsWith(".html")) fs.rmSync(path.join(out, f));
  const assets = path.join(out, "assets");
  fs.rmSync(assets, { recursive: true, force: true });
  fs.mkdirSync(assets);
  for (const f of clientFiles) fs.copyFileSync(path.join(OUT, "client", f), path.join(assets, f));
  fs.writeFileSync(path.join(out, "style.css"), server.css(s.theme));
  for (const p of PAGES) fs.writeFileSync(path.join(out, `${p}.html`), server.renderPage(s, p, { js }));
  const L = s._L;
  console.log("built", s.slug, ["nav", "hero", "services", "why", "gallery", "reviews", "order"].map((k) => `${k}=${L[k]}`).join(" "));
}

const args = process.argv.slice(2);
const files = args.length
  ? args.map((a) => path.resolve(process.cwd(), a))
  : fs.readdirSync(path.join(HERE, "sites")).filter((f) => f.endsWith(".json")).sort().map((f) => path.join(HERE, "sites", f));
const b = await bundle();
for (const f of files) buildSite(f, b);
