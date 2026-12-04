// The preview website as React components. Rendered to static HTML at build time
// (server.jsx) and hydrated in the browser (client.jsx).
import { useEffect, useState } from "react";
import { img, isDark, stars, fmtRating, ORDERS, PAGES, YEAR } from "./util.js";
import { Phone, Pin, Clock, Cal, Fb, Ig, Burger, G, Logo } from "./svg.jsx";

/* ------------------------------------------------------------------ small parts */

const Eyebrow = ({ s, text }) => (s._L.eyebrow ? <div className="eyebrow">{text}</div> : null);

const Hours = ({ s, style }) => (
  <table className="hours" style={style}>
    <tbody>
      {s.hours.map(([d, h]) => (
        <tr key={d}><td>{d}</td><td>{h}</td></tr>
      ))}
    </tbody>
  </table>
);

const MapFrame = ({ s, lazy = true }) => (
  <iframe
    className="map"
    title={`Map showing ${s.name}`}
    loading={lazy ? "lazy" : undefined}
    src={`https://maps.google.com/maps?q=${encodeURIComponent(s.mapQuery)}&z=13&output=embed`}
  />
);

const CtaButtons = ({ s }) => (
  <div className="cta">
    <a className="btn btn-main" href="contact.html"><Cal />{s.ctaLabel}</a>
    <a className="btn btn-ghost" href={`tel:${s.phoneIntl}`}><Phone />{s.phone}</a>
  </div>
);

function ReviewCards({ s, n = 6 }) {
  return s.reviews.slice(0, n).map((r, i) => (
    <article className="rv" key={i}>
      <div className="st" aria-label="5 stars">★★★★★</div>
      <p>“{r.text}”</p>
      <footer>{(r.src ?? "Google") === "Google" ? <G /> : null}<span>{r.who ?? "Google review"}</span></footer>
    </article>
  ));
}

function Badge({ s }) {
  if (s.rating) {
    return (
      <div className="badge">
        <b>{fmtRating(s.rating)} <span style={{ color: "#F2B01E", fontSize: 22 }}>★</span></b>
        <small>{s.reviewCount} {s.ratingSource ?? "Google"} reviews</small>
      </div>
    );
  }
  if (s.badge) return <div className="badge"><b>{s.badge[0]}</b><small>{s.badge[1]}</small></div>;
  return null;
}

function Score({ s, top }) {
  if (!s.rating) return null;
  return (
    <div className="score" style={top ? { marginTop: 34 } : { marginBottom: 36 }}>
      <b>{fmtRating(s.rating)}</b>
      <div>
        <div style={{ color: "#F2B01E", fontSize: 22, letterSpacing: 2 }}>{stars(s.rating)}</div>
        <div>{s.reviewCount} reviews on {s.ratingSource ?? "Google"}</div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ header / footer */

function Header({ s, cur }) {
  const L = s._L;
  const [open, setOpen] = useState(false);
  const showTop = !["pill", "stripe"].includes(L.nav);
  return (
    <>
      {showTop && (
        <div className="top"><div className="wrap">
          <span className="hide-m">{s.topline}</span>
          <span><a href={`tel:${s.phoneIntl}`}>Call {s.phone}</a></span>
        </div></div>
      )}
      <header className="site"><div className="wrap nav">
        <a className="brandmark" href="index.html"><Logo s={s} /><span><b>{s.short}</b><small>{s.tag}</small></span></a>
        <button className="burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(!open)}><Burger /></button>
        <ul className={"menu" + (open ? " open" : "")} id="menu">
          {PAGES.map(([h, n]) => (
            <li key={h}><a href={h} aria-current={h === cur ? "page" : undefined}>{n}</a></li>
          ))}
          <li><a className="btn btn-main" href="contact.html">{s.ctaLabel}</a></li>
        </ul>
        {L.nav === "split" && <a className="nav-phone" href={`tel:${s.phoneIntl}`}><Phone />{s.phone}</a>}
      </div></header>
    </>
  );
}

function Footer({ s }) {
  const L = s._L;
  const soc = (
    <div className="soc">
      {s.facebook && <a href={s.facebook} aria-label="Facebook" rel="noopener"><Fb /></a>}
      {s.instagram && <a href={s.instagram} aria-label="Instagram" rel="noopener"><Ig /></a>}
    </div>
  );
  const svc = s.services.slice(0, 5).map((sv) => <li key={sv.id}><a href={`services.html#${sv.id}`}>{sv.title}</a></li>);
  const contact = (
    <div><h4>Contact</h4><ul>
      <li><a href={`tel:${s.phoneIntl}`}>{s.phone}</a></li>
      <li>{s.addressLine}</li>
      <li><a href="contact.html">{s.ctaLabel}</a></li>
    </ul></div>
  );
  const brand = <a className="brandmark" href="index.html"><Logo s={s} size={40} /><span><b>{s.short}</b><small>{s.tag}</small></span></a>;
  let body;
  if (L.footer === "simple") {
    body = (
      <>
        {brand}
        <p style={{ margin: "18px auto 0", opacity: 0.85, maxWidth: "46ch" }}>{s.footerBlurb}</p>
        <div className="fl">
          {PAGES.map(([h, n]) => <a key={h} href={h}>{n}</a>)}
          <a href={`tel:${s.phoneIntl}`}>{s.phone}</a>
        </div>
        <p style={{ opacity: 0.8 }}>{s.addressLine}</p>
        {soc}
      </>
    );
  } else if (L.footer === "bold") {
    body = (
      <>
        <div className="bigname">{s.name}</div>
        <div className="fgrid">
          <div><p style={{ opacity: 0.85, maxWidth: "34ch" }}>{s.footerBlurb}</p>{soc}</div>
          <div><h4>Services</h4><ul>{svc}</ul></div>
          {contact}
        </div>
      </>
    );
  } else {
    body = (
      <div className="fgrid">
        <div>{brand}<p style={{ marginTop: 16, opacity: 0.85, maxWidth: "34ch" }}>{s.footerBlurb}</p>{soc}</div>
        <div><h4>Services</h4><ul>{svc}</ul></div>
        <div><h4>Hours</h4><ul>{s.hours.map(([d, h]) => <li key={d}>{d}: {h}</li>)}</ul></div>
        {contact}
      </div>
    );
  }
  return (
    <>
      <footer className={`foot ${L.footer}`}><div className="wrap">
        {body}
        <div className="legal">
          <span>© {YEAR} {s.name}. All rights reserved.</span>
          <span>Developed with <span className="heart" aria-label="love">❤</span> by <a href="https://gemprogrammers.com" rel="noopener"><b>Mr. Developer</b></a></span>
        </div>
      </div></footer>
      <div className="mbar"><a href={`tel:${s.phoneIntl}`}>Call now</a><a href="contact.html">{s.ctaLabel}</a></div>
    </>
  );
}

/* ------------------------------------------------------------------ home blocks */

function Hero({ s }) {
  const L = s._L, i = s.images, h = s.hero, v = L.hero;
  const Title = ({ style }) =>
    h.titleHtml ? <h1 style={style} dangerouslySetInnerHTML={{ __html: h.titleHtml }} /> : <h1 style={style}>{h.title}</h1>;
  const trust = <div className="trust">{h.trust.map((x) => <span key={x}><i>✔</i>{x}</span>)}</div>;
  const eb = <Eyebrow s={s} text={s.tag} />;
  const lede = <p className="lede">{h.lede}</p>;
  const cta = <CtaButtons s={s} />;
  const dec = L.decor !== "none" && !["overlay", "card", "diagonal"].includes(v) ? ` decor-${L.decor}` : "";
  const heroImg = (w = 1400, extra = {}) => <img src={img(i.hero, w)} alt={i.heroAlt} fetchPriority="high" {...extra} />;

  switch (v) {
    case "split":
      return (
        <div className={`hero hero-split${dec}`}><div className="wrap">
          <div>{eb}<Title />{lede}{cta}{trust}</div>
          <div className="pic">{heroImg()}<Badge s={s} /></div>
        </div></div>
      );
    case "overlay":
      return (
        <div className="hero hero-overlay">{heroImg(2000)}<div className="wrap">
          {eb}<Title style={{ maxWidth: "16ch" }} />{lede}{cta}{trust}
        </div></div>
      );
    case "center": {
      const g = i.gallery;
      return (
        <div className={`hero hero-center${dec}`}><div className="wrap">
          {eb}<Title style={{ maxWidth: "15ch", margin: "0 auto" }} />{lede}{cta}{trust}
          <div className="collage">
            <img src={img(g[0], 700)} alt="" />
            <img src={img(i.hero, 900)} alt={i.heroAlt} />
            <img src={img(g[1], 700)} alt="" />
          </div>
        </div></div>
      );
    }
    case "stack":
      return (
        <div className={`hero hero-stack${dec}`}>
          <div className="wrap">
            {eb}<Title />
            <div className="row"><p className="lede" style={{ margin: 0 }}>{h.lede}</p>{cta}</div>
            {trust}<div style={{ height: 34 }} />
          </div>
          {heroImg(2000, { className: "band" })}
        </div>
      );
    case "arch":
      return (
        <div className={`hero hero-arch${dec}`} style={isDark(s.theme.brand2) ? { color: "var(--on-brand)" } : undefined}>
          <div className="wrap">
            <div>{eb}<Title />{lede}{cta}{trust}</div>
            <div className="pic">{heroImg()}</div>
          </div>
        </div>
      );
    case "card":
      return (
        <div className="hero hero-card">{heroImg(2000)}<div className="wrap"><div className="panel">
          {eb}<Title style={{ fontSize: "clamp(34px,4.6vw,58px)" }} />{lede}{cta}{trust}
        </div></div></div>
      );
    case "diagonal":
      return (
        <div className={`hero hero-diagonal${dec}`}>
          <div className="txt">{eb}<Title />{lede}{cta}{trust}</div>
          {heroImg(1600)}
        </div>
      );
    case "mosaic": {
      const g = i.gallery;
      return (
        <div className={`hero hero-mosaic${dec}`}><div className="wrap">
          <div>{eb}<Title /><p className="lede" style={{ color: "var(--muted)", opacity: 1 }}>{h.lede}</p>{cta}{trust}</div>
          <div className="mosaic">{[i.hero, g[0], g[1], g[2]].map((p, n) => <img key={n} src={img(p, 700)} alt="" />)}</div>
        </div></div>
      );
    }
    case "editorial":
      return (
        <div className={`hero hero-editorial${dec}`}><div className="wrap">
          <div className="eyebrow">{s.tag}</div><Title />
          <div className="row"><div>{lede}{cta}{trust}</div>{heroImg(1100)}</div>
          <div className="pad" />
        </div></div>
      );
    case "frame":
      return (
        <div className={`hero hero-frame${dec}`}><div className="wrap">
          <div>{eb}<Title />{lede}{cta}{trust}</div>
          <div className="pic">{heroImg()}</div>
        </div></div>
      );
    default:
      throw new Error("unknown hero " + v);
  }
}

function Stats({ s }) {
  const L = s._L, v = L.stats;
  if (v === "none") return null;
  const centerFix = L.hero === "center";
  if (v === "ticker") {
    const items = [...s.services.map((sv) => sv.title), `Servicing ${s.area}`];
    const run = (k) => items.map((x, n) => [<span key={`${k}a${n}`}>{x}</span>, <span key={`${k}b${n}`} aria-hidden="true">✦</span>]);
    return (
      <div className="ticker" aria-label="Services" style={centerFix ? { marginTop: 60 } : undefined}>
        <div>{run(1)}{run(2)}</div>
      </div>
    );
  }
  const st = [];
  if (s.rating) st.push([`${fmtRating(s.rating)}★`, `${s.reviewCount} ${s.ratingSource ?? "Google"} reviews`]);
  else if (s.badge) st.push([s.badge[0], s.badge[1]]);
  const STOP = new Set(["in", "on", "the", "and", "to", "a", "of", "for", "we", "us", "your", "you", "call", "no"]);
  const toks = (x) => new Set(x.toLowerCase().split(/\s+/).filter((w) => w.length > 1).map((w) => w.replace(/^[★.,&]+|[★.,&]+$/g, "")).filter((w) => !STOP.has(w)));
  const dup = (x) => {
    const tx = toks(x);
    return st.some(([a, b]) => [...toks(a + " " + b)].some((w) => tx.has(w)));
  };
  for (const x of s.hero.trust.slice(0, 3)) {
    if (x.includes("★") && s.rating) continue;
    if (dup(x)) continue;
    st.push([x, ""]);
  }
  const cells = st.slice(0, 4);
  if (v === "strip") {
    return (
      <div className="stats-strip" style={centerFix ? { paddingTop: 60 } : undefined}><div className="wrap">
        {cells.map(([a, b]) => <div className="st" key={a}><b>{a}</b>{b ? <small>{b}</small> : null}</div>)}
      </div></div>
    );
  }
  return (
    <div className="stats-pills" style={centerFix ? { marginTop: 60 } : undefined}><div className="wrap">
      {cells.map(([a, b]) => (
        <div className="st" key={a}>{b ? <><b>{a}</b><span>{b}</span></> : <span>✔ {a}</span>}</div>
      ))}
    </div></div>
  );
}

function Services({ s, tone, sx }) {
  const v = s._L.services, svcs = s.services;
  const row = ["list", "tiles"].includes(v);
  const hd = row ? (
    <div className="head row"><div><Eyebrow s={s} text="What we do" /><h2>{s.servicesHead}</h2></div><p>{s.servicesSub}</p></div>
  ) : (
    <div className={"head" + (v === "cards" ? " c" : "")}><Eyebrow s={s} text="What we do" /><h2>{s.servicesHead}</h2><p>{s.servicesSub}</p></div>
  );
  let more = <p style={{ marginTop: 34 }}><a className="btn btn-ghost" href="services.html">See all services</a></p>;
  let body;
  if (v === "cards") {
    body = <div className="cards">{svcs.slice(0, 3).map((sv) => (
      <article className="card rv-up" key={sv.id}>
        <div className="pic-wrap"><img src={img(sv.img, 800)} alt={sv.title} loading="lazy" /></div>
        <div className="in"><h3>{sv.title}</h3><p>{sv.short}</p><a className="more" href={`services.html#${sv.id}`}>Learn more →</a></div>
      </article>
    ))}</div>;
    more = <p style={{ marginTop: 34, textAlign: "center" }}><a className="btn btn-ghost" href="services.html">See all services</a></p>;
  } else if (v === "tiles") {
    body = <div className="tiles">{svcs.slice(0, 6).map((sv, n) => (
      <a className="tile rv-up" href={`services.html#${sv.id}`} key={sv.id}><span className="n">0{n + 1}</span><h3>{sv.title}</h3><p>{sv.short}</p><span className="arrow">Learn more →</span></a>
    ))}</div>;
    more = null;
  } else if (v === "list") {
    body = <div className="slist">{svcs.slice(0, 6).map((sv, n) => (
      <a className="srow rv-up" href={`services.html#${sv.id}`} key={sv.id}><span className="n">0{n + 1}</span><div><h3>{sv.title}</h3><p>{sv.short}</p></div><span className="go">→</span></a>
    ))}</div>;
    more = null;
  } else if (v === "bento") {
    const [first, ...rest] = svcs;
    body = (
      <div className="bento">
        <a className="big rv-up" href={`services.html#${first.id}`}><img src={img(first.img, 1200)} alt="" loading="lazy" /><div className="in"><h3>{first.title}</h3><p>{first.short}</p></div></a>
        {rest.slice(0, 4).map((sv) => (
          <a className="sm rv-up" href={`services.html#${sv.id}`} key={sv.id}><img src={img(sv.img, 400)} alt="" loading="lazy" /><div><h3>{sv.title}</h3><p>{sv.short}</p></div></a>
        ))}
      </div>
    );
  } else if (v === "side") {
    body = <div className="side">{svcs.slice(0, 4).map((sv) => (
      <a className="sm rv-up" href={`services.html#${sv.id}`} key={sv.id}><img src={img(sv.img, 500)} alt="" loading="lazy" /><div><h3>{sv.title}</h3><p>{sv.short}</p></div></a>
    ))}</div>;
  } else {
    body = <div className="altrows">{svcs.slice(0, 3).map((sv) => (
      <a className="altrow rv-up" href={`services.html#${sv.id}`} key={sv.id}>
        <div className="pic-wrap"><img src={img(sv.img, 1000)} alt="" loading="lazy" /></div>
        <div className="in"><h3>{sv.title}</h3><p>{sv.long}</p><p style={{ marginTop: 14, fontWeight: 700, color: "var(--brand)" }}>Learn more →</p></div>
      </a>
    ))}</div>;
  }
  return <section className={tone} style={sx}><div className="wrap">{hd}{body}{more}</div></section>;
}

function Why({ s, tone, v, sx }) {
  const i = s.images;
  const ticks = <ul className="ticks">{s.why.map((x) => <li key={x}>{x}</li>)}</ul>;
  const btn = <p style={{ marginTop: 26 }}><a className="btn btn-main" href="about.html">About {s.ownerOrUs}</a></p>;
  const eb = <Eyebrow s={s} text={s.ownerOrUs === "us" ? "Why choose us" : `Why ${s.ownerOrUs}`} />;
  if (v === "dark") {
    return (
      <section className="dark why-dark" style={sx}><div className="wrap grid">
        <div className="rv-up">{eb}<h2 style={{ fontSize: "clamp(32px,4vw,48px)", marginBottom: 16 }}>{s.whyHead}</h2><p style={{ opacity: 0.9 }}>{s.whyText}</p>{btn}</div>
        <div className="numbox rv-up">{s.why.slice(0, 4).map((x, n) => <div key={x}><b>0{n + 1}</b>{x}</div>)}</div>
      </div></section>
    );
  }
  if (v === "band") {
    return (
      <section className="why-band" style={sx}>
        <img src={img(i.about, 2000)} alt="" loading="lazy" />
        <div className="wrap rv-up">
          {eb}<h2>{s.whyHead}</h2><p style={{ fontSize: 19, opacity: 0.92 }}>{s.whyText}</p>{ticks}
          <p style={{ marginTop: 34 }}><a className="btn btn-main" href="about.html">About {s.ownerOrUs}</a></p>
        </div>
      </section>
    );
  }
  if (v === "stackimg") {
    return (
      <section className={tone} style={sx}><div className="wrap split">
        <div className="rv-up">{eb}<h2>{s.whyHead}</h2><p>{s.whyText}</p>{ticks}{btn}</div>
        <div className="stackimg rv-up"><img src={img(i.about, 1000)} alt={i.aboutAlt} loading="lazy" /><img src={img(i.about2, 700)} alt="" loading="lazy" /></div>
      </div></section>
    );
  }
  return (
    <section className={tone} style={sx}><div className={"wrap split" + (v === "splitR" ? " rev" : "")}>
      <img className="rv-up" src={img(i.about, 1100)} alt={i.aboutAlt} loading="lazy" />
      <div className="rv-up">{eb}<h2>{s.whyHead}</h2><p>{s.whyText}</p>{ticks}{btn}</div>
    </div></section>
  );
}

function Gallery({ s, tone, sx }) {
  const v = s._L.gallery, g = s.images.gallery;
  const hd = <div className={"head" + (v === "grid" ? " c" : "")}><Eyebrow s={s} text="Our work" /><h2>{s.galleryHead}</h2><p>{s.gallerySub}</p></div>;
  let body;
  if (v === "strip") body = <div className="gstrip">{g.slice(0, 6).map((p) => <img key={p} src={img(p, 800)} alt="" loading="lazy" />)}</div>;
  else if (v === "grid") body = <div className="ggrid">{g.slice(0, 6).map((p) => <img key={p} className="rv-up" src={img(p, 800)} alt="" loading="lazy" />)}</div>;
  else if (v === "tilt") body = <div className="gtilt">{g.slice(0, 6).map((p) => <img key={p} className="rv-up" src={img(p, 800)} alt="" loading="lazy" />)}</div>;
  else body = <div className="gallery">{g.slice(0, 5).map((p) => <img key={p} src={img(p, 900)} alt="" loading="lazy" />)}</div>;
  return <section className={tone} style={sx}><div className="wrap">{hd}{body}</div></section>;
}

function Reviews({ s, v, sx }) {
  if (!s.reviews?.length) return null;
  const hd = (
    <div className="head"><Eyebrow s={s} text="Reviews" /><h2>{s.reviewsHead}</h2>{s.reviewsSub ? <p>{s.reviewsSub}</p> : null}</div>
  );
  if (v === "slider") return <section className="tone" style={sx}><div className="wrap"><Score s={s} />{hd}<div className="rslider"><ReviewCards s={s} /></div></div></section>;
  if (v === "featured") {
    const [r0, ...rest] = s.reviews;
    return (
      <section className="dark" style={sx}><div className="wrap">{hd}<div className="rfeat">
        <div className="rv-up">
          <div className="bigq">{r0.text}</div>
          <div className="who">{(r0.src ?? "Google") === "Google" ? <G /> : null}{r0.who ?? "Google review"} · ★★★★★</div>
          <Score s={s} top />
        </div>
        <div className="list rv-up">{rest.slice(0, 3).map((r, n) => (
          <article className="rv" key={n}><div className="st">★★★★★</div><p>“{r.text}”</p><footer><span>{r.who ?? "Google review"}</span></footer></article>
        ))}</div>
      </div></div></section>
    );
  }
  if (v === "light") return <section className="tone" style={sx}><div className="wrap"><Score s={s} />{hd}<div className="rlight"><ReviewCards s={s} n={4} /></div></div></section>;
  return <section className="dark" style={sx}><div className="wrap"><Score s={s} />{hd}<div className="reviews"><ReviewCards s={s} /></div></div></section>;
}

const FaqList = ({ items }) => items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>);

function Faq({ s, tone, sx }) {
  return (
    <section className={tone} style={sx}><div className="wrap faq-grid">
      <div className="rv-up">
        <Eyebrow s={s} text="FAQ" />
        <h2 style={{ fontSize: "clamp(30px,3.8vw,46px)" }}>Common questions</h2>
        <p style={{ color: "var(--muted)", marginTop: 12 }}>Can't find what you need? Call {s.phone}.</p>
        <p style={{ marginTop: 22 }}><a className="btn btn-ghost" href="services.html">All services &amp; FAQs</a></p>
      </div>
      <div className="faq rv-up"><FaqList items={s.faq.slice(0, 4)} /></div>
    </div></section>
  );
}

function HoursBlock({ s, tone, sx }) {
  const v = s._L.hours;
  const btns = (
    <p style={{ marginTop: 26, display: "flex", gap: 12, flexWrap: "wrap" }}>
      <a className="btn btn-main" href="contact.html">{s.ctaLabel}</a>
      <a className="btn btn-ghost" href={`tel:${s.phoneIntl}`}>{s.phone}</a>
    </p>
  );
  if (v === "cards") {
    return (
      <section className={tone} style={sx}><div className="wrap">
        <div className="head"><Eyebrow s={s} text="Find us" /><h2>Hours &amp; location</h2></div>
        <div className="icards">
          <div className="icard rv-up"><span className="ic"><Phone /></span><h3>{s.landline ? "Call" : "Call or text"}</h3><a href={`tel:${s.phoneIntl}`} style={{ textDecoration: "none", fontWeight: 700, fontSize: 20 }}>{s.phone}</a><small style={{ color: "var(--muted)" }}>{s.topline}</small></div>
          <div className="icard rv-up"><span className="ic"><Pin /></span><h3>Where we work</h3><p>{s.addressLine}</p><small style={{ color: "var(--muted)" }}>{s.areaText}</small></div>
          <div className="icard rv-up"><span className="ic"><Clock /></span><h3>Hours</h3><Hours s={s} /></div>
        </div>
        <MapFrame s={s} />
      </div></section>
    );
  }
  if (v === "mapbg") {
    return (
      <div className="mapbg"><MapFrame s={s} lazy={false} />
        <div className="float rv-up"><Eyebrow s={s} text="Find us" /><h2>Hours &amp; location</h2><p style={{ color: "var(--muted)" }}>{s.areaText}</p><Hours s={s} style={{ marginTop: 14 }} />{btns}</div>
      </div>
    );
  }
  return (
    <section className={tone} style={sx}><div className="wrap info">
      <div className="rv-up">
        <div className="head" style={{ marginBottom: 24 }}><Eyebrow s={s} text="Find us" /><h2>Hours &amp; location</h2><p>{s.areaText}</p></div>
        <Hours s={s} />{btns}
      </div>
      <MapFrame s={s} />
    </div></section>
  );
}

function CtaBlock({ s }) {
  const v = s._L.cta;
  if (v === "dark") {
    return (
      <div className="ctadark" style={!isDark(s.theme.brand2) ? { background: "var(--brand)" } : undefined}><div className="wrap">
        <h2>{s.bandText}</h2>
        <a className="big" href={`tel:${s.phoneIntl}`}>{s.phone}</a>
        <div className="cta"><a className="btn btn-main" href="contact.html">{s.ctaLabel}</a><a className="btn btn-ghost" href={`tel:${s.phoneIntl}`}>Call now</a></div>
      </div></div>
    );
  }
  if (v === "card") {
    return (
      <section className="ctacard"><div className="wrap"><div className="box rv-up">
        <div><h2>{s.bandText}</h2><p style={{ opacity: 0.85, marginTop: 10, position: "relative", zIndex: 2 }}>{s.contactSub}</p></div>
        <CtaButtons s={s} />
      </div></div></section>
    );
  }
  return <div className="ctaband"><div className="wrap"><h2>{s.bandText}</h2><a className="btn btn-main" href="contact.html">{s.ctaLabel}</a></div></div>;
}

/* ------------------------------------------------------------------ pages */

function Home({ s }) {
  const L = s._L;
  const blocks = [];
  let toneI = 0;
  let firstPad = L.hero === "center" && L.stats === "none";
  const heroDark = ["split", "overlay", "center", "stack", "diagonal"].includes(L.hero) || (L.hero === "arch" && isDark(s.theme.brand2));
  let prevDark = heroDark && ["none", "pills"].includes(L.stats);
  for (const k of ORDERS[L.order]) {
    const tone = toneI % 2 ? "tone" : "";
    let isSection = true;
    let sx;
    const takePad = () => { if (firstPad && isSection) { firstPad = false; return { paddingTop: 130 }; } return undefined; };
    if (k === "services") {
      sx = takePad(); blocks.push(<Services key={k} s={s} tone={tone} sx={sx} />); toneI++; prevDark = false;
    } else if (k === "why") {
      let v = L.why;
      if (prevDark && ["dark", "band"].includes(v)) v = v === "dark" ? "stackimg" : "splitR";
      sx = takePad(); blocks.push(<Why key={k} s={s} tone={tone} v={v} sx={sx} />); toneI++; prevDark = ["dark", "band"].includes(v);
    } else if (k === "gallery") {
      sx = takePad(); blocks.push(<Gallery key={k} s={s} tone={tone} sx={sx} />); toneI++; prevDark = false;
    } else if (k === "reviews") {
      let v = L.reviews;
      if (prevDark && ["cards", "featured"].includes(v)) v = v === "cards" ? "light" : "slider";
      isSection = !!s.reviews?.length;
      sx = takePad(); blocks.push(<Reviews key={k} s={s} v={v} sx={sx} />);
      prevDark = ["cards", "featured"].includes(v);
      toneI = ["slider", "light"].includes(v) ? 0 : 1;
    } else if (k === "faq") {
      sx = takePad(); blocks.push(<Faq key={k} s={s} tone={tone} sx={sx} />); toneI++; prevDark = false;
    } else if (k === "hours") {
      isSection = L.hours !== "mapbg";
      sx = takePad(); blocks.push(<HoursBlock key={k} s={s} tone={tone} sx={sx} />); toneI++; prevDark = false;
    }
  }
  return <main><Hero s={s} /><Stats s={s} />{blocks}<CtaBlock s={s} /></main>;
}

function PageHead({ s, title, sub, crumb }) {
  const v = s._L.pagehead;
  const inner = (
    <div className="wrap">
      <div className="crumbs"><a href="index.html">Home</a> / {crumb}</div>
      <h1>{title}</h1><p>{sub}</p>
    </div>
  );
  if (v === "image") return <div className="pagehead image"><img src={img(s.images.hero, 2000)} alt="" />{inner}</div>;
  return <div className={`pagehead ${v}`}>{inner}</div>;
}

function ServicesPage({ s }) {
  return (
    <main>
      <PageHead s={s} title={s.servicesHead} sub={s.servicesSub} crumb="Services" />
      <section style={{ paddingTop: 30 }}><div className="wrap">
        {s.services.map((sv) => (
          <div className="svc-row" id={sv.id} key={sv.id}>
            <div className="svc-pic rv-up"><img src={img(sv.img, 1100)} alt={sv.title} loading="lazy" /></div>
            <div className="rv-up">
              <h2>{sv.title}</h2><p>{sv.long}</p>
              <ul className="ticks">{(sv.points ?? []).map((p) => <li key={p}>{p}</li>)}</ul>
              <p style={{ marginTop: 24 }}><a className="btn btn-main" href="contact.html">{s.ctaLabel}</a></p>
            </div>
          </div>
        ))}
      </div></section>
      <section className="tone"><div className="wrap" style={{ maxWidth: 860 }}>
        <div className="head"><Eyebrow s={s} text="FAQ" /><h2>Common questions</h2></div>
        <div className="faq"><FaqList items={s.faq} /></div>
      </div></section>
      <CtaBlock s={s} />
    </main>
  );
}

function AboutPage({ s }) {
  const i = s.images;
  return (
    <main>
      <PageHead s={s} title={s.aboutHead} sub={s.aboutSub} crumb="About" />
      <section><div className="wrap split">
        <div className="rv-up">
          {s.aboutParas.map((p) => <p key={p}>{p}</p>)}
          <p style={{ marginTop: 26 }}><a className="btn btn-main" href="contact.html">{s.ctaLabel}</a></p>
        </div>
        <img className="rv-up" src={img(i.about2, 1100)} alt={i.aboutAlt} loading="lazy" />
      </div></section>
      <section className="tone"><div className="wrap">
        <div className="head"><Eyebrow s={s} text="Our approach" /><h2>{s.valuesHead}</h2></div>
        <div className="tiles">{s.values.map(([a, b], n) => (
          <article className="tile rv-up" style={{ cursor: "default" }} key={a}><span className="n">0{n + 1}</span><h3>{a}</h3><p>{b}</p></article>
        ))}</div>
      </div></section>
      {s.reviews?.length ? (
        <section className="dark"><div className="wrap">
          <div className="head"><Eyebrow s={s} text="Reviews" /><h2>{s.reviewsHead}</h2></div>
          <div className="reviews"><ReviewCards s={s} n={3} /></div>
        </div></section>
      ) : null}
      <section><div className="wrap"><div className="gallery">
        {i.gallery.slice(1, 6).map((g) => <img key={g} src={img(g, 900)} alt="" loading="lazy" />)}
      </div></div></section>
      <CtaBlock s={s} />
    </main>
  );
}

function sendRequest(e, s) {
  e.preventDefault();
  const f = e.currentTarget;
  const lines = [`Hi ${s.short}, booking request:`];
  new FormData(f).forEach((v, k) => {
    if (v) lines.push(k.charAt(0).toUpperCase() + k.slice(1).replace(/_/g, " ") + ": " + v);
  });
  const body = encodeURIComponent(lines.join("\n"));
  if (s.formEmail) {
    window.location.href = `mailto:${s.formEmail}?subject=${encodeURIComponent("Quote request")}&body=${body}`;
    return;
  }
  const sep = /iPhone|iPad|Mac/i.test(navigator.userAgent) ? "&" : "?";
  window.location.href = `sms:${s.phoneIntl}${sep}body=${body}`;
}

function ContactPage({ s }) {
  const mapq = encodeURIComponent(s.mapQuery);
  return (
    <main>
      <PageHead s={s} title={s.contactHead} sub={s.contactSub} crumb="Contact" />
      <section><div className="wrap contact-grid">
        {s.noForm ? (
          <div className="book">
            <h2 style={{ fontSize: 30 }}>{s.formHead}</h2>
            <p style={{ color: "var(--muted)" }}>{s.noFormText}</p>
            <a className="btn btn-main" href={`tel:${s.phoneIntl}`}><Phone />Call {s.phone}</a>
            {s.facebook && <a className="btn btn-ghost" href={s.facebook} rel="noopener"><Fb />Message us on Facebook</a>}
          </div>
        ) : (
          <form className="book" name={`booking-${s.slug}`} onSubmit={(e) => sendRequest(e, s)}>
            <h2 style={{ fontSize: 30 }}>{s.formHead}</h2>
            <div className="two">
              <label>Your name<input name="name" required autoComplete="name" /></label>
              <label>Phone<input name="phone" type="tel" required autoComplete="tel" /></label>
            </div>
            <div className="two">
              <label>Email<input name="email" type="email" autoComplete="email" /></label>
              <label>Suburb<input name="suburb" autoComplete="address-level2" /></label>
            </div>
            {(s.formExtra ?? []).map(([lbl, n]) => <label key={n}>{lbl}<input name={n} /></label>)}
            <label>What do you need?<select name="service">
              {s.services.map((sv) => <option key={sv.id}>{sv.title}</option>)}
              <option>Not sure yet</option>
            </select></label>
            <label>Anything we should know?<textarea name="message" rows={4} /></label>
            <button type="submit">{s.formButton}</button>
            <p className="note-sms" style={{ fontSize: 14, color: "var(--muted)" }}>
              Your {s.formEmail ? "email" : "messages"} app will open with your request ready to send. Prefer to talk? Call {s.phone}.
            </p>
          </form>
        )}
        <div className="contact-card">
          <a className="line" href={`tel:${s.phoneIntl}`}><span className="ic"><Phone /></span><span><b>{s.phone}</b><small>{s.phoneNote ?? "Call or text any time during business hours"}</small></span></a>
          {s.bookingUrl && <a className="line" href={s.bookingUrl} rel="noopener"><span className="ic"><Cal /></span><span><b>Book online</b><small>Pick a time that suits you</small></span></a>}
          <a className="line" href={`https://www.google.com/maps/search/?api=1&query=${mapq}`} rel="noopener"><span className="ic"><Pin /></span><span><b>{s.addressLine}</b><small>{s.areaShort}</small></span></a>
          <div className="line" style={{ display: "block" }}>
            <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 8 }}><span className="ic"><Clock /></span><b>Opening hours</b></div>
            <Hours s={s} />
          </div>
        </div>
      </div></section>
      <section style={{ paddingTop: 0 }}><div className="wrap"><MapFrame s={s} /></div></section>
    </main>
  );
}

function ThanksPage({ s }) {
  return (
    <main>
      <PageHead s={s} title="Thanks, we've got your request" sub={`We'll call you back shortly. Need us sooner? Ring ${s.phone}.`} crumb="Thank you" />
      <section><div className="wrap"><a className="btn btn-main" href="index.html">Back to home</a></div></section>
    </main>
  );
}

/* ------------------------------------------------------------------ app */

const PAGE_COMPONENTS = { index: Home, services: ServicesPage, about: AboutPage, contact: ContactPage, thanks: ThanksPage };

function useReveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const o = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); o.unobserve(e.target); } }),
      { rootMargin: "0px 0px -8%" }
    );
    document.querySelectorAll(".rv-up").forEach((el) => o.observe(el));
    return () => o.disconnect();
  }, []);
}

export default function App({ site, page }) {
  useReveal();
  const Page = PAGE_COMPONENTS[page];
  return (
    <>
      <Header s={site} cur={page === "thanks" ? "" : `${page}.html`} />
      <Page s={site} />
      <Footer s={site} />
    </>
  );
}
