// UI icons as React components.
import { ICONS } from "./icons.js";

const line = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2 };

export const Phone = () => (
  <svg {...line}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>
);
export const Pin = () => (
  <svg {...line}><path d="M12 22s7-6.1 7-12a7 7 0 0 0-14 0c0 5.9 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></svg>
);
export const Clock = () => (
  <svg {...line}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
);
export const Cal = () => (
  <svg {...line}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
);
export const Fb = () => (
  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8V6.3c0-.8.2-1.3 1.4-1.3H17V2h-2.6C11.3 2 10 3.6 10 6.1V8H8v3h2v11h4V11h2.7l.4-3H14z" /></svg>
);
export const Ig = () => (
  <svg {...line}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
);
export const Burger = () => (
  <svg {...line}><path d="M3 6h18M3 12h18M3 18h18" /></svg>
);
export const G = () => (
  <svg className="g" viewBox="0 0 48 48">
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
    <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A11.9 11.9 0 0 1 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
  </svg>
);

/** The business logo: uploaded logo image if there is one, otherwise the generated icon mark. */
export function Logo({ s, size = 44 }) {
  const t = s.theme;
  if (s._logo) {
    return <img className="logo-img" src={s._logo} alt={`${s.name} logo`} style={{ height: size + 4 }} />;
  }
  return (
    <svg className="logo-mark" width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" style={{ "--logo-ink": t.logoBg }}>
      <rect width="32" height="32" rx={t.logoRadius ?? 9} fill={t.logoBg} />
      <g style={{ color: t.logoFg }} transform="translate(4 4) scale(.75)" dangerouslySetInnerHTML={{ __html: ICONS[t.icon] }} />
    </svg>
  );
}

/** Favicon data URI built from the same icon. */
export function faviconHref(s) {
  const t = s.theme;
  if (s._logo && !s._logo.endsWith(".svg")) return s._logo;
  const inner = ICONS[t.icon].split("currentColor").join(t.logoFg).split("var(--logo-ink)").join(t.logoBg);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="${t.logoRadius ?? 9}" fill="${t.logoBg}"/><g style="color:${t.logoFg}" transform="translate(4 4) scale(.75)">${inner}</g></svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}
