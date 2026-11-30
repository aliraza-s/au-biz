// Shared helpers (used on the server at build time and in the browser).
export const YEAR = 2026;

const IMG_EXT = /\.(jpg|jpeg|png|webp|svg)$/i;

/** Unsplash photo id -> sized URL. Local paths (img/hero.jpg) pass through. */
export function img(id, w = 1400) {
  if (id.includes("/") || IMG_EXT.test(id)) return id;
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
}

export function isDark(hex) {
  const h = hex.replace("#", "");
  if (h.length !== 6) return true;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  return 0.299 * r + 0.587 * g + 0.114 * b < 150;
}

export function stars(r) {
  // Python round(): banker's rounding on .5 — ratings here are x.0–x.9, so Math.round matches except x.5
  const full = Math.round(r) - (r % 1 === 0.5 && Math.round(r) % 2 === 1 ? 1 : 0);
  return "★".repeat(full) + "☆".repeat(5 - full);
}

export const ORDERS = {
  A: ["services", "why", "gallery", "reviews", "hours"],
  B: ["why", "services", "reviews", "gallery", "faq", "hours"],
  C: ["services", "reviews", "why", "gallery", "faq", "hours"],
  D: ["services", "gallery", "why", "reviews", "hours", "faq"],
  E: ["why", "services", "gallery", "reviews", "faq", "hours"],
  F: ["services", "why", "reviews", "faq", "gallery", "hours"],
};

export const PAGES = [
  ["index.html", "Home"],
  ["services.html", "Services"],
  ["about.html", "About"],
  ["contact.html", "Contact"],
];

/** Rating as shown on the site: 5 -> "5.0", 4.7 -> "4.7". */
export const fmtRating = (r) => (Number.isInteger(r) ? r.toFixed(1) : String(r));
