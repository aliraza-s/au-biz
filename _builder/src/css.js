// Site stylesheet template. $tokens are replaced with the site's theme values.
const CSS = String.raw`:root{--bg:$bg;--surface:$surface;--ink:$ink;--muted:$muted;--brand:$brand;--brand2:$brand2;--accent:$accent;--on-brand:$onBrand;--on-accent:$onAccent;--line:$line;--r:$radius;--rb:$btnRadius;--hf:$headFont;--bf:$bodyFont;--hw:$headWeight;--hbg:$headerBg;--hink:$headerInk}
*{box-sizing:border-box;margin:0}
html{scroll-behavior:smooth}
body{font-family:var(--bf);color:var(--ink);background:var(--bg);line-height:1.6;font-size:17px;-webkit-font-smoothing:antialiased;overflow-x:hidden}
img{max-width:100%;display:block}
a{color:inherit}
:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
h1,h2,h3,.hf{font-family:var(--hf);font-weight:var(--hw);line-height:1.08;letter-spacing:$headTrack;$headExtra}
.wrap{max-width:1180px;margin:0 auto;padding:0 22px}
.eyebrow{display:inline-flex;align-items:center;gap:10px;font-size:13px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;color:var(--accent);margin-bottom:14px}
.eyebrow:before{content:"";width:26px;height:3px;background:currentColor;border-radius:2px}
.dark .eyebrow,.hero .eyebrow{color:var(--accent)}
/* buttons */
.btn{display:inline-flex;align-items:center;gap:9px;padding:14px 24px;border-radius:var(--rb);font-weight:700;text-decoration:none;border:2px solid transparent;font-size:16px;transition:transform .18s,box-shadow .18s,background .18s;line-height:1.2}
.btn:hover{transform:translateY(-2px)}
.btn-main{background:var(--accent);color:var(--on-accent)}
.btn-ghost{border-color:currentColor}
.btn svg{width:18px;height:18px;flex:0 0 18px}
.btn-shadow .btn-main{box-shadow:5px 5px 0 var(--ink)}
.btn-shadow .btn-main:hover{box-shadow:7px 7px 0 var(--ink)}
.btn-shadow .dark .btn-main,.btn-shadow .hero .btn-main{box-shadow:5px 5px 0 rgba(0,0,0,.45)}
.btn-arrow .btn-main:after{content:"→";font-weight:900;transition:transform .18s}
.btn-arrow .btn-main:hover:after{transform:translateX(4px)}
/* reveal */
.js .rv-up{opacity:0;transform:translateY(22px);transition:opacity .7s ease,transform .7s ease}
.js .rv-up.in{opacity:1;transform:none}
/* top strip + header */
.top{background:var(--brand);color:var(--on-brand);font-size:14px}
.top .wrap{display:flex;justify-content:space-between;gap:12px;padding-top:8px;padding-bottom:8px;flex-wrap:wrap}
.top a{text-decoration:none;font-weight:600}
header.site{position:sticky;top:0;z-index:20;background:var(--hbg);color:var(--hink);border-bottom:1px solid var(--line)}
.nav{display:flex;align-items:center;justify-content:space-between;height:76px;gap:18px}
.brandmark{display:flex;align-items:center;gap:12px;text-decoration:none;min-width:0}
.brandmark b{font-family:var(--hf);font-weight:var(--hw);font-size:21px;line-height:1.05;display:block;$headExtra}
.brandmark small{display:block;font-size:12.5px;opacity:.75;margin-top:2px}
.logo-img{width:auto;max-width:180px;object-fit:contain}
.menu{display:flex;gap:26px;align-items:center;list-style:none;padding:0}
.menu a{text-decoration:none;font-weight:600;font-size:15.5px;padding:6px 0;border-bottom:2px solid transparent}
.menu a[aria-current]{border-color:var(--accent)}
.menu .btn{padding:11px 18px;border-bottom:0}
.burger{display:none;background:none;border:0;color:inherit;padding:8px;cursor:pointer}
.burger svg{width:28px;height:28px}
.nav-phone{display:flex;align-items:center;gap:10px;text-decoration:none;font-weight:800;font-size:19px;font-family:var(--hf)}
.nav-phone svg{width:22px;height:22px}
/* nav: center */
.nav-center header.site .nav{flex-direction:column;height:auto;padding:16px 0 0;gap:10px}
.nav-center .menu{border-top:1px solid var(--line);width:100%;justify-content:center;padding:10px 0 12px;gap:32px}
.nav-center .menu .btn{display:none}
.nav-center .burger{position:absolute;right:16px;top:18px}
/* nav: pill */
.nav-pill header.site{background:transparent;border:0;top:12px;padding:12px 0}
.nav-pill .nav{background:var(--hbg);border-radius:60px;padding:0 10px 0 22px;height:68px;box-shadow:0 12px 36px rgba(0,0,0,.14);border:1px solid var(--line)}
.nav-pill .menu .btn{border-radius:40px}
/* nav: split */
.nav-split .menu{gap:4px}
.nav-split .menu a{padding:9px 14px;border-radius:40px;border:0}
.nav-split .menu a[aria-current]{background:var(--surface)}
.nav-split .menu .btn{display:none}
/* nav: stripe */
.nav-stripe header.site{border-top:6px solid var(--accent);border-bottom:0;box-shadow:0 1px 0 var(--line)}
.nav-stripe .nav{height:92px}
.nav-stripe .brandmark b{font-size:25px}
.nav-stripe .menu a[aria-current]{color:var(--accent)}
/* ---------------- hero ---------------- */
.hero{position:relative;overflow:hidden}
.hero h1{font-size:clamp(40px,6.4vw,$h1max)}
.hero .lede{font-size:clamp(18px,1.6vw,21px);max-width:44ch;margin:20px 0 30px;opacity:.9}
.hero .cta{display:flex;gap:12px;flex-wrap:wrap}
.trust{display:flex;gap:22px;flex-wrap:wrap;margin-top:30px;font-weight:600;font-size:15px}
.trust span{display:flex;align-items:center;gap:8px}
.trust i{font-style:normal;color:var(--accent)}
.hero .wrap{position:relative;z-index:2}
.decor-dots:before,.decor-blob:before,.decor-grid:before,.decor-lines:before{content:"";position:absolute;inset:0;pointer-events:none;z-index:1}
.decor-dots:before{background-image:radial-gradient(currentColor 1.4px,transparent 1.6px);background-size:26px 26px;opacity:.12;mask-image:linear-gradient(100deg,transparent 45%,#000 100%);-webkit-mask-image:linear-gradient(100deg,transparent 45%,#000 100%)}
.decor-blob:before{background:radial-gradient(closest-side,var(--accent),transparent 70%);opacity:.28;inset:auto;width:60vw;height:60vw;top:-25vw;right:-20vw}
.decor-grid:before{background-image:linear-gradient(currentColor 1px,transparent 1px),linear-gradient(90deg,currentColor 1px,transparent 1px);background-size:64px 64px;opacity:.07}
.decor-lines:before{background:repeating-linear-gradient(-45deg,currentColor 0 1px,transparent 1px 18px);opacity:.07;mask-image:linear-gradient(90deg,transparent 55%,#000);-webkit-mask-image:linear-gradient(90deg,transparent 55%,#000)}
.hero-split{background:var(--brand);color:var(--on-brand)}
.hero-split .wrap{display:grid;grid-template-columns:1.05fr .95fr;gap:52px;align-items:center;padding-top:64px;padding-bottom:72px}
.hero-split .pic{position:relative}
.hero-split .pic img{width:100%;aspect-ratio:4/4.4;object-fit:cover;border-radius:var(--r)}
.badge{position:absolute;left:-22px;bottom:28px;background:var(--surface);color:var(--ink);padding:16px 20px;border-radius:var(--r);box-shadow:0 18px 40px rgba(0,0,0,.18)}
.badge b{font-family:var(--hf);font-size:34px;display:block;line-height:1}
.badge small{color:var(--muted)}
.hero-overlay{color:#fff;min-height:min(86vh,760px);display:flex;align-items:flex-end}
.hero-overlay>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.hero-overlay:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.05) 20%,$overlay 92%)}
.hero-overlay .wrap{padding-bottom:70px;padding-top:120px;width:100%}
.hero-center{background:var(--brand);color:var(--on-brand);text-align:center;padding:70px 0 0}
.hero-center .lede{margin-left:auto;margin-right:auto}
.hero-center .cta,.hero-center .trust{justify-content:center}
.collage{display:grid;grid-template-columns:1fr 1.25fr 1fr;gap:18px;margin-top:52px;align-items:end;transform:translateY(40px)}
.collage img{width:100%;object-fit:cover;border-radius:var(--r);aspect-ratio:3/3.6;border:6px solid var(--bg)}
.collage img:nth-child(2){aspect-ratio:3/3.9}
.hero-stack{background:var(--brand);color:var(--on-brand);padding-top:64px}
.hero-stack .row{display:grid;grid-template-columns:1fr auto;gap:40px;align-items:end;margin:26px 0 46px}
.hero-stack .band{height:min(48vw,520px);width:100%;object-fit:cover}
.hero-arch{background:var(--brand2)}
.hero-arch .wrap{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center;padding-top:60px;padding-bottom:70px}
.hero-arch .pic img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:999px 999px var(--r) var(--r)}
.hero-card{overflow:visible;padding-bottom:28px}
.hero-card>img{width:100%;height:min(74vh,680px);object-fit:cover}
.hero-card .panel{background:var(--bg);color:var(--ink);max-width:620px;padding:44px 44px 40px;border-radius:var(--r);margin:-150px 0 0;box-shadow:0 30px 60px rgba(0,0,0,.18);position:relative;z-index:2}
.hero-card .panel .lede{opacity:1;color:var(--muted)}
.hero-card .wrap{padding-bottom:0}
.hero-diagonal{background:var(--brand);color:var(--on-brand);display:grid;grid-template-columns:1.05fr .95fr;min-height:min(78vh,700px)}
.hero-diagonal .txt{padding:80px 40px 80px max(22px,calc((100vw - 1180px)/2 + 22px));display:flex;flex-direction:column;justify-content:center;position:relative;z-index:2}
.hero-diagonal img{width:100%;height:100%;object-fit:cover;clip-path:polygon(14% 0,100% 0,100% 100%,0 100%)}
.hero-mosaic{background:var(--surface)}
.hero-mosaic .wrap{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center;padding-top:64px;padding-bottom:72px}
.mosaic{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.mosaic img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:var(--r)}
.mosaic img:nth-child(1){border-top-left-radius:120px}
.mosaic img:nth-child(2){transform:translateY(28px)}
.mosaic img:nth-child(3){transform:translateY(-10px)}
.mosaic img:nth-child(4){border-bottom-right-radius:120px;transform:translateY(18px)}
.hero-editorial{background:var(--bg);padding:56px 0 0}
.hero-editorial h1{font-size:clamp(44px,8vw,112px);max-width:18ch;border-top:3px solid var(--ink);padding-top:28px}
.hero-editorial .row{display:grid;grid-template-columns:1.1fr .9fr;gap:48px;align-items:end;margin-top:36px}
.hero-editorial .row img{width:100%;aspect-ratio:5/4;object-fit:cover;border-radius:var(--r)}
.hero-editorial .lede{color:var(--muted);opacity:1}
.hero-editorial .cta{margin-bottom:8px}
.hero-editorial .pad{height:64px}
.hero-frame{background:var(--surface)}
.hero-frame .wrap{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center;padding-top:72px;padding-bottom:88px}
.hero-frame .pic{position:relative;padding:0 18px 18px 0}
.hero-frame .pic img{width:100%;aspect-ratio:4/4.6;object-fit:cover;border-radius:var(--r);box-shadow:18px 18px 0 var(--accent);transform:rotate(-1.5deg)}
.hero-frame .lede{color:var(--muted);opacity:1}
/* ---------------- stats ---------------- */
.stats-strip{background:var(--surface);border-bottom:1px solid var(--line)}
.stats-strip .wrap{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr))}
.stats-strip .st{padding:26px 22px;border-left:1px solid var(--line)}
.stats-strip .st:first-child{border-left:0;padding-left:0}
.stats-strip b{display:block;font-family:var(--hf);font-size:30px;line-height:1.1}
.stats-strip small{color:var(--muted);font-weight:600}
.stats-pills{position:relative;z-index:3;margin-top:-30px}
.stats-pills .wrap{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}
.stats-pills .st{background:var(--bg);border:1px solid var(--line);box-shadow:0 14px 30px rgba(0,0,0,.12);padding:14px 22px;border-radius:60px;display:flex;align-items:center;gap:10px;font-weight:700}
.stats-pills .st b{font-family:var(--hf);font-size:22px;color:var(--brand)}
.ticker{background:var(--accent);color:var(--on-accent);overflow:hidden;white-space:nowrap;padding:14px 0;font-weight:800;font-family:var(--hf);font-size:18px;letter-spacing:.04em;text-transform:uppercase}
.ticker div{display:inline-block;animation:tick 40s linear infinite}
.ticker span{padding:0 26px}
@keyframes tick{to{transform:translateX(-50%)}}
/* ---------------- sections ---------------- */
section{padding:92px 0}
.head{max-width:680px;margin-bottom:44px}
.head.c{text-align:center;margin-left:auto;margin-right:auto}
.head h2{font-size:clamp(32px,4.2vw,52px)}
.head p{color:var(--muted);font-size:18px;margin-top:12px}
.head.row{max-width:none;display:flex;justify-content:space-between;align-items:flex-end;gap:28px;flex-wrap:wrap}
.head.row p{max-width:52ch}
.tone{background:var(--surface)}
.dark{background:var(--brand);color:var(--on-brand)}
.dark .head p{color:inherit;opacity:.85}
.darker{background:var(--brand2);color:var(--on-brand)}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.card{background:var(--bg);border-radius:var(--r);overflow:hidden;border:1px solid var(--line);display:flex;flex-direction:column;transition:transform .25s,box-shadow .25s}
.card:hover{transform:translateY(-6px);box-shadow:0 22px 44px rgba(0,0,0,.12)}
.card img{aspect-ratio:4/3;object-fit:cover;width:100%;transition:transform .6s}
.card:hover img{transform:scale(1.05)}
.card .in{padding:22px 22px 26px}
.card h3{font-size:24px;margin-bottom:8px}
.card p{color:var(--muted)}
.card .more{margin-top:14px;font-weight:700;text-decoration:none;color:var(--brand);display:inline-flex;gap:6px}
.pic-wrap{overflow:hidden}
/* services: tiles */
.tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.tile{background:var(--bg);border:1px solid var(--line);border-radius:var(--r);padding:30px 28px 28px;text-decoration:none;display:flex;flex-direction:column;gap:10px;transition:border-color .2s,transform .2s;position:relative}
.tile:hover{border-color:var(--accent);transform:translateY(-4px)}
.tile .n{font-family:var(--hf);font-size:15px;letter-spacing:.1em;color:var(--accent);font-weight:800}
.tile h3{font-size:25px}
.tile p{color:var(--muted)}
.tile .arrow{margin-top:auto;padding-top:16px;font-weight:800;color:var(--brand)}
.tone .tile{background:var(--bg)}
/* services: list */
.slist{border-top:1px solid var(--line)}
.srow{display:grid;grid-template-columns:100px 1fr auto;gap:28px;align-items:center;padding:30px 0;border-bottom:1px solid var(--line);text-decoration:none;transition:padding .2s}
.srow:hover{padding-left:12px}
.srow .n{font-family:var(--hf);font-size:52px;line-height:1;color:var(--accent)}
.srow h3{font-size:clamp(22px,2.6vw,32px);margin-bottom:6px}
.srow p{color:var(--muted)}
.srow .go{width:52px;height:52px;border-radius:50%;border:2px solid var(--line);display:grid;place-items:center;font-size:22px;transition:background .2s,color .2s}
.srow:hover .go{background:var(--brand);color:var(--on-brand);border-color:var(--brand)}
/* services: bento */
.bento{display:grid;grid-template-columns:1.3fr 1fr;grid-auto-rows:minmax(150px,auto);gap:18px}
.bento .big{grid-row:span 2;position:relative;border-radius:var(--r);overflow:hidden;min-height:420px;display:flex;align-items:flex-end;color:#fff;text-decoration:none}
.bento .big img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .7s}
.bento .big:hover img{transform:scale(1.05)}
.bento .big .in{position:relative;z-index:2;padding:30px;background:linear-gradient(transparent,rgba(0,0,0,.75));width:100%}
.bento .big h3{font-size:32px;margin-bottom:6px}
.bento .sm{display:flex;gap:18px;align-items:center;background:var(--bg);border:1px solid var(--line);border-radius:var(--r);padding:16px;text-decoration:none;transition:transform .2s,box-shadow .2s}
.bento .sm:hover{transform:translateX(6px);box-shadow:0 14px 30px rgba(0,0,0,.1)}
.bento .sm img{width:118px;height:118px;object-fit:cover;border-radius:calc(var(--r)/1.4);flex:0 0 118px}
.bento .sm h3{font-size:21px;margin-bottom:4px}
.bento .sm p{color:var(--muted);font-size:15.5px}
/* services: side */
.side{display:grid;grid-template-columns:1fr 1fr;gap:22px}
.side .sm{display:flex;gap:20px;align-items:stretch;background:var(--bg);border:1px solid var(--line);border-radius:var(--r);overflow:hidden;text-decoration:none;transition:transform .2s,box-shadow .2s}
.side .sm:hover{transform:translateY(-4px);box-shadow:0 18px 36px rgba(0,0,0,.1)}
.side .sm img{width:170px;object-fit:cover;flex:0 0 170px}
.side .sm div{padding:22px 22px 22px 0}
.side .sm h3{font-size:22px;margin-bottom:6px}
.side .sm p{color:var(--muted);font-size:15.5px}
/* services: alt rows */
.altrows{display:grid;gap:30px}
.altrow{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center;background:var(--bg);border:1px solid var(--line);border-radius:var(--r);overflow:hidden;text-decoration:none}
.altrow:nth-child(even) .pic-wrap{order:2}
.altrow img{width:100%;height:100%;min-height:300px;object-fit:cover;transition:transform .6s}
.altrow:hover img{transform:scale(1.04)}
.altrow .in{padding:36px 40px 36px 0}
.altrow:nth-child(even) .in{padding:36px 0 36px 40px}
.altrow h3{font-size:30px;margin-bottom:8px}
.altrow p{color:var(--muted)}
/* why */
.split{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center}
.split img{width:100%;aspect-ratio:5/4;object-fit:cover;border-radius:var(--r)}
.split.rev img{order:2}
.split h2{font-size:clamp(32px,4vw,48px);margin-bottom:16px}
.split p+p{margin-top:12px}
.ticks{list-style:none;padding:0;margin-top:22px;display:grid;gap:12px}
.ticks li{display:flex;gap:12px;align-items:flex-start}
.ticks li:before{content:"";flex:0 0 22px;height:22px;margin-top:2px;border-radius:50%;background:var(--accent) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6 12l4 4 8-8' fill='none' stroke='white' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E") center/14px no-repeat}
.why-dark .grid{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center}
.numbox{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.numbox div{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);border-radius:var(--r);padding:22px}
.numbox b{display:block;font-family:var(--hf);font-size:30px;color:var(--accent);margin-bottom:6px}
.stackimg{position:relative;padding:0 40px 40px 0}
.stackimg img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:var(--r)}
.stackimg img+img{position:absolute;width:55%;right:0;bottom:0;border:8px solid var(--bg);box-shadow:0 20px 40px rgba(0,0,0,.18)}
.why-band{position:relative;color:#fff;overflow:hidden}
.why-band>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.why-band:before{content:"";position:absolute;inset:0;background:$overlay;opacity:.92}
.why-band .wrap{position:relative;z-index:2;text-align:center;max-width:900px}
.why-band h2{font-size:clamp(32px,4.4vw,54px);margin-bottom:14px}
.why-band .ticks{grid-template-columns:1fr 1fr;text-align:left;margin-top:34px;gap:16px 36px}
/* gallery */
.gallery{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:220px;gap:14px}
.gallery img{width:100%;height:100%;object-fit:cover;border-radius:var(--r);transition:transform .5s}
.gallery img:hover{transform:scale(1.03)}
.gallery img:nth-child(1){grid-row:span 2;grid-column:span 2}
.gstrip{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 0 18px;scrollbar-width:thin}
.gstrip img{flex:0 0 min(360px,78vw);aspect-ratio:4/5;object-fit:cover;border-radius:var(--r);scroll-snap-align:start}
.ggrid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.ggrid img{aspect-ratio:1;width:100%;object-fit:cover;border-radius:var(--r);transition:transform .5s,filter .5s}
.ggrid img:hover{transform:scale(1.03)}
.gtilt{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;align-items:start}
.gtilt img{aspect-ratio:4/5;width:100%;object-fit:cover;border-radius:var(--r)}
.gtilt img:nth-child(3n+2){transform:translateY(36px)}
.gtilt{padding-bottom:36px}
/* reviews */
.reviews{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.rv{background:var(--bg);border-radius:var(--r);padding:28px;border:1px solid var(--line);display:flex;flex-direction:column;gap:14px}
.dark .rv{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.14)}
.rv .st{color:#F2B01E;letter-spacing:2px}
.rv p{font-size:17.5px}
.rv footer{margin-top:auto;font-size:14px;opacity:.75;display:flex;align-items:center;gap:8px}
.g{width:18px;height:18px}
.score{display:flex;align-items:center;gap:16px;margin-bottom:36px;flex-wrap:wrap}
.score b{font-family:var(--hf);font-size:58px;line-height:1}
.rslider{display:flex;gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;padding:6px 0 20px;scrollbar-width:thin}
.rslider .rv{flex:0 0 min(420px,84vw);scroll-snap-align:start;position:relative;padding-top:54px}
.rslider .rv:before{content:"“";position:absolute;top:8px;left:24px;font-family:var(--hf);font-size:88px;line-height:1;color:var(--accent);opacity:.9}
.rfeat{display:grid;grid-template-columns:1.2fr .8fr;gap:48px;align-items:start}
.rfeat .bigq{font-family:var(--hf);font-size:clamp(26px,3.2vw,40px);line-height:1.25;position:relative;padding-top:36px}
.rfeat .bigq:before{content:"“";position:absolute;top:-24px;left:-6px;font-size:110px;line-height:1;color:var(--accent);opacity:.9}
.rfeat .who{margin-top:18px;opacity:.8;font-size:15px;display:flex;gap:8px;align-items:center}
.rfeat .list{display:grid;gap:14px}
.rfeat .list .rv{padding:18px 20px;gap:8px}
.rfeat .list .rv p{font-size:15.5px}
.rlight{display:grid;grid-template-columns:1fr 1fr;gap:22px}
.rlight .rv{border-left:5px solid var(--accent);border-radius:0 var(--r) var(--r) 0;background:var(--bg)}
/* cta */
.ctaband{background:var(--accent);color:var(--on-accent);padding:64px 0}
.ctaband .wrap{display:flex;justify-content:space-between;align-items:center;gap:28px;flex-wrap:wrap}
.ctaband h2{font-size:clamp(28px,3.6vw,44px);max-width:20ch}
.ctaband .btn-main{background:var(--brand);color:var(--on-brand)}
.ctadark{background:var(--brand2);color:var(--on-brand);padding:90px 0;text-align:center}
.ctadark h2{font-size:clamp(28px,3.4vw,40px);opacity:.9}
.ctadark .big{font-family:var(--hf);font-size:clamp(40px,7vw,86px);display:block;text-decoration:none;margin:14px 0 26px;color:var(--accent);line-height:1}
.ctadark .cta{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
.ctacard{padding:0 0 92px}
.ctacard .box{background:var(--brand);color:var(--on-brand);border-radius:calc(var(--r) * 1.4);padding:56px;display:grid;grid-template-columns:1.3fr .7fr;gap:36px;align-items:center;position:relative;overflow:hidden}
.ctacard .box:after{content:"";position:absolute;width:420px;height:420px;border-radius:50%;background:var(--accent);opacity:.18;right:-140px;top:-160px}
.ctacard h2{font-size:clamp(28px,3.6vw,46px);position:relative;z-index:2}
.ctacard .cta{display:flex;flex-direction:column;gap:12px;position:relative;z-index:2}
.ctacard .btn{justify-content:center}
/* hours */
.info{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:start}
.hours{width:100%;border-collapse:collapse}
.hours td{padding:12px 0;border-bottom:1px solid var(--line)}
.hours td+td{text-align:right;font-weight:600}
.map{width:100%;height:380px;border:0;border-radius:var(--r);filter:saturate(.9)}
.icards{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-bottom:28px}
.icard{background:var(--bg);border:1px solid var(--line);border-radius:var(--r);padding:26px;display:flex;flex-direction:column;gap:8px}
.icard .ic{width:46px;height:46px;border-radius:50%;background:var(--brand);color:var(--on-brand);display:grid;place-items:center;margin-bottom:8px}
.icard .ic svg{width:20px;height:20px}
.icard h3{font-size:21px}
.icard .hours td{padding:7px 0;font-size:15px}
.mapbg{position:relative}
.mapbg .map{height:560px;border-radius:0}
.mapbg .float{position:absolute;top:50%;transform:translateY(-50%);left:max(22px,calc((100vw - 1180px)/2 + 22px));background:var(--bg);padding:34px;border-radius:var(--r);box-shadow:0 24px 50px rgba(0,0,0,.2);max-width:420px;width:calc(100% - 44px)}
.mapbg .float h2{font-size:30px;margin-bottom:10px}
/* faq */
.faq details{border-bottom:1px solid var(--line);padding:18px 0}
.faq summary{font-weight:700;cursor:pointer;font-size:18px;list-style:none;display:flex;justify-content:space-between;gap:16px}
.faq summary::-webkit-details-marker{display:none}
.faq summary:after{content:"+";font-size:24px;line-height:1;color:var(--accent)}
.faq details[open] summary:after{content:"–"}
.faq p{margin-top:10px;color:var(--muted)}
.faq-grid{display:grid;grid-template-columns:.8fr 1.2fr;gap:56px;align-items:start}
/* page heads */
.pagehead{background:var(--brand);color:var(--on-brand);padding:76px 0 64px;position:relative;overflow:hidden}
.pagehead h1{font-size:clamp(38px,5.6vw,68px)}
.pagehead p{font-size:19px;opacity:.88;max-width:52ch;margin-top:14px}
.pagehead .wrap{position:relative;z-index:2}
.pagehead.image{color:#fff;padding:110px 0 80px}
.pagehead.image>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.pagehead.image:after{content:"";position:absolute;inset:0;background:$overlay;opacity:.88}
.pagehead.light{background:var(--surface);color:var(--ink);padding:70px 0 54px}
.pagehead.light h1:after{content:"";display:block;width:72px;height:5px;background:var(--accent);margin-top:20px;border-radius:3px}
.pagehead.light p{color:var(--muted);opacity:1}
.crumbs{font-size:14px;opacity:.75;margin-bottom:14px}
.crumbs a{text-decoration:none}
.svc-row{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center;padding:44px 0;border-bottom:1px solid var(--line)}
.svc-row:nth-child(even) .svc-pic{order:2}
.svc-row img{width:100%;aspect-ratio:16/11;object-fit:cover;border-radius:var(--r)}
.svc-row h2{font-size:clamp(28px,3.4vw,40px);margin-bottom:12px}
.contact-grid{display:grid;grid-template-columns:1.1fr .9fr;gap:52px;align-items:start}
form.book{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:32px;display:grid;gap:16px}
form.book label{font-weight:600;font-size:14.5px;display:grid;gap:6px}
form.book input,form.book select,form.book textarea{font:inherit;padding:13px 14px;border:1px solid var(--line);border-radius:calc(var(--r)/2 + 2px);background:var(--bg);color:var(--ink);width:100%}
form.book .two{display:grid;grid-template-columns:1fr 1fr;gap:14px}
form.book button{font:inherit;font-weight:700;background:var(--brand);color:var(--on-brand);border:0;padding:16px;border-radius:var(--rb);cursor:pointer;font-size:17px}
.hide{position:absolute;left:-9999px}
.contact-card{display:grid;gap:18px}
.contact-card a.line,.contact-card .line{display:flex;gap:14px;align-items:center;text-decoration:none;padding:18px;border:1px solid var(--line);border-radius:var(--r);background:var(--bg)}
.contact-card .ic{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:var(--brand);color:var(--on-brand);flex:0 0 44px}
.contact-card .ic svg{width:20px;height:20px}
.contact-card b{display:block}
.contact-card small{color:var(--muted)}
/* footer */
footer.foot{background:$footBg;color:$footInk;padding:64px 0 28px;font-size:15.5px}
.fgrid{display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;gap:36px}
.foot h4{font-family:var(--hf);font-size:18px;margin-bottom:12px;color:$footHead}
.foot ul{list-style:none;padding:0;display:grid;gap:8px}
.foot a{text-decoration:none}
.foot a:hover{text-decoration:underline}
.soc{display:flex;gap:10px;margin-top:16px}
.soc a{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;border:1px solid currentColor;opacity:.85}
.soc svg{width:18px;height:18px}
.legal{border-top:1px solid rgba(255,255,255,.14);margin-top:44px;padding-top:22px;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font-size:14px;opacity:.85}
.legal .heart{color:#ff5a6e}
.foot.simple{text-align:center}
.foot.simple .brandmark{justify-content:center}
.foot.simple .fl{display:flex;gap:26px;justify-content:center;flex-wrap:wrap;margin:22px 0 6px;font-weight:600}
.foot.simple .soc{justify-content:center}
.foot.simple .legal{justify-content:center;text-align:center}
.foot.bold .bigname{font-family:var(--hf);font-size:clamp(40px,7vw,96px);line-height:.95;margin-bottom:34px;color:$footHead;$headExtra}
.foot.bold .fgrid{grid-template-columns:1fr 1fr 1fr;border-top:1px solid rgba(255,255,255,.14);padding-top:34px}
.mbar{display:none}
/* ---------------- responsive ---------------- */
@media (max-width:960px){
 .menu{display:none;position:absolute;left:0;right:0;top:76px;background:var(--hbg);flex-direction:column;align-items:stretch;padding:12px 22px 22px;gap:4px;border-bottom:1px solid var(--line)}
 .menu.open{display:flex}
 .menu a{padding:12px 0}
 .burger{display:block}
 .nav-phone{display:none}
 .nav-center header.site .nav{flex-direction:row;height:76px;padding:0}
 .nav-center .menu{border:0;padding:12px 22px 22px}
 .nav-center .burger{position:static}
 .nav-pill .menu{top:76px;left:0;right:0;border-radius:24px;box-shadow:0 12px 36px rgba(0,0,0,.14)}
 .nav-pill header.site{padding:0;top:8px}
 .nav-stripe .nav{height:80px}
 .nav-stripe .menu{top:80px}
 .nav-split .menu a[aria-current]{background:none;border-bottom:2px solid var(--accent);border-radius:0}
 .nav-split .menu .btn,.nav-center .menu .btn{display:inline-flex}
 .hero-split .wrap,.hero-arch .wrap,.hero-mosaic .wrap,.hero-frame .wrap,.hero-editorial .row,.split,.info,.contact-grid,.svc-row,.why-dark .grid,.rfeat,.faq-grid,.altrow,.bento,.side,.ctacard .box{grid-template-columns:1fr;gap:34px}
 .split.rev img{order:0}
 .svc-row:nth-child(even) .svc-pic{order:0}
 .altrow:nth-child(even) .pic-wrap{order:0}
 .altrow .in,.altrow:nth-child(even) .in{padding:0 28px 28px}
 .altrow img{min-height:240px}
 .bento .big{grid-row:auto;min-height:320px}
 .cards,.reviews,.tiles,.rlight{grid-template-columns:1fr 1fr}
 .fgrid,.foot.bold .fgrid{grid-template-columns:1fr 1fr}
 .hero-stack .row{grid-template-columns:1fr}
 .badge{left:12px}
 .hero-diagonal{grid-template-columns:1fr}
 .hero-diagonal img{clip-path:none;height:340px}
 .hero-diagonal .txt{padding:56px 22px}
 .icards{grid-template-columns:1fr}
 .stats-strip .st{padding:18px 16px}
 .ctacard .cta{flex-direction:row;flex-wrap:wrap}
 .mapbg .float{position:static;transform:none;max-width:none;width:auto;margin:-80px 22px 0;position:relative;z-index:2}
 .mapbg .map{height:380px}
}
@media (max-width:640px){
 body{font-size:16.5px}
 section{padding:64px 0}
 .top .hide-m{display:none}
 .cards,.reviews,.fgrid,.foot.bold .fgrid,.tiles,.rlight{grid-template-columns:1fr}
 .gallery{grid-template-columns:1fr 1fr;grid-auto-rows:150px}
 .ggrid,.gtilt{grid-template-columns:1fr 1fr}
 .gtilt img:nth-child(3n+2){transform:none}
 .gtilt img:nth-child(2n){transform:translateY(28px)}
 .collage{grid-template-columns:1fr 1fr;transform:translateY(30px)}
 .collage img:nth-child(3){display:none}
 .hero-split .wrap{padding-top:40px;padding-bottom:52px}
 .hero-overlay{min-height:640px}
 .hero-card{overflow:visible;padding-bottom:28px}
.hero-card>img{height:52vh}
 .hero-card .panel{padding:28px 22px;margin-top:-70px}
 .hero-editorial h1{font-size:clamp(40px,11vw,64px)}
 .mosaic img:nth-child(1){border-top-left-radius:60px}
 .mosaic img:nth-child(4){border-bottom-right-radius:60px}
 .srow{grid-template-columns:1fr;gap:8px}
 .srow .go{display:none}
 .srow .n{font-size:34px}
 .stats-strip .st{border-left:0;padding:14px 0;border-top:1px solid var(--line)}
 .stats-strip .st:first-child{border-top:0}
 .stats-strip .wrap{grid-template-columns:1fr 1fr}
 .stats-pills{margin-top:16px}
 .numbox{grid-template-columns:1fr}
 .why-band .ticks{grid-template-columns:1fr}
 .side .sm img{width:110px;flex-basis:110px}
 .side .sm div{padding:16px 16px 16px 0}
 .ctacard .box{padding:34px 26px}
 .ctacard .cta{flex-direction:column}
 .bento .sm img{width:84px;height:84px;flex-basis:84px}
 form.book .two{grid-template-columns:1fr}
 .mbar{display:grid;grid-template-columns:1fr 1fr;position:fixed;left:0;right:0;bottom:0;z-index:30;box-shadow:0 -6px 20px rgba(0,0,0,.12)}
 .mbar a{padding:15px;text-align:center;font-weight:700;text-decoration:none}
 .mbar a:first-child{background:var(--brand);color:var(--on-brand)}
 .mbar a:last-child{background:var(--accent);color:var(--on-accent)}
 footer.foot{padding-bottom:84px}
}
@media (prefers-reduced-motion:reduce){*{scroll-behavior:auto!important;transition:none!important;animation:none!important}.js .rv-up{opacity:1;transform:none}}
`;

export function css(theme) {
  let out = CSS;
  const keys = Object.keys(theme).sort((a, b) => b.length - a.length);
  for (const k of keys) {
    const v = theme[k];
    if (["string", "number"].includes(typeof v)) out = out.split("$" + k).join(String(v));
  }
  return out;
}
