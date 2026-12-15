/* Design System Hub — renders every page from window.HUB (hub-data.js) */
{
const D = window.HUB;
/* Default page order for the Library (and everything listed from it): 1 nav, 2 hero, 3 banners, 4 body and content blocks, 5 forms, 6 footer. A component can set slot: "nav" | "hero" | "banner" | "body" | "form" | "footer" to override the name match; order inside a slot keeps the data order. */
const SLOTS = ["nav", "hero", "banner", "body", "form", "footer"];
const cmpSlot = c => SLOTS.includes(c.slot) ? c.slot : /header|nav(igation)?\b/i.test(c.name) ? "nav" : /\bhero\b/i.test(c.name) ? "hero" : /banner/i.test(c.name) ? "banner" : /footer/i.test(c.name) ? "footer" : /\bforms?( fields| block)?$/i.test(c.name) ? "form" : "body";
if (Array.isArray(D.components)) D.components = D.components.map((c, i) => [c, i]).sort((a, b) => SLOTS.indexOf(cmpSlot(a[0])) - SLOTS.indexOf(cmpSlot(b[0])) || a[1] - b[1]).map(x => x[0]);
/* load-in motion runs once, on first paint; later re-renders don't replay it */
document.documentElement.classList.add("boot"); setTimeout(() => document.documentElement.classList.remove("boot"), 1800);
const words = (t, sep) => String(t ?? "").split(" ").map((w, i) => `<span class="w" style="--d:${i}">${String(w).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]))}</span>`).join(sep);
const $ = s => document.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const KEY = "hub-state-v1";

/* ---------- state ---------- */
let saved = {};
try { saved = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) {}
const S = { view: saved.view || "admin", status: saved.status || {}, approvals: saved.approvals || { ...(D.approvals || {}) }, collapsed: !!saved.collapsed, space: "brand", smv: D.sitemap.current, /* always open on the current (latest) sitemap version; picking an older one only lasts for the visit */ logo: {}, swFmt: "HEX", hier: "d", trait: 0, face: 0, size: 72, dl: "grid", acc: {}, smView: saved.smView === "list" ? "list" : "map", smRedir: !!saved.smRedir, smZoom: 1, smEdits: saved.smEdits || {}, ptForm: null, ptEdited: Array.isArray(saved.pageTypes), smColsA: saved.smColsA || null, smColsB: saved.smColsB || null, smPrev: null, smColl: saved.smColl || {}, tEdit: null, typeEdited: Array.isArray(saved.typeScale) };
const TS0 = JSON.parse(JSON.stringify(D.type.scale)), TC0 = JSON.parse(JSON.stringify(D.type.scaleCfg || {}));
if (S.typeEdited) { D.type.scale = saved.typeScale; if (saved.typeCfg) D.type.scaleCfg = saved.typeCfg; }
const PT0 = JSON.parse(JSON.stringify(D.pageTypes || []));
if (S.ptEdited) D.pageTypes = saved.pageTypes;
/* system decisions pushed from Proportion (themes, banners, home cover); kept in this browser until copied into hub-data.js */
const SYS0 = JSON.parse(JSON.stringify({ themes: D.themes, bannerColours: D.bannerColours, homeHero: (D.home || {}).hero }));
if (saved.sys) { if (Array.isArray(saved.sys.themes)) D.themes = saved.sys.themes; if (Array.isArray(saved.sys.bannerColours)) D.bannerColours = saved.sys.bannerColours; if (saved.sys.homeHero && D.home) D.home.hero = saved.sys.homeHero; }
S.sysEdited = !!saved.sys;
const PR0 = JSON.parse(JSON.stringify(D.proportion)); S.propEdited = Array.isArray(saved.proportion); if (S.propEdited) D.proportion = saved.proportion;
/* sitemap edits are kept per version in this browser until copied into hub-data.js */
const SM0 = JSON.parse(JSON.stringify(D.sitemap.versions));
Object.entries(S.smEdits).forEach(([k, v]) => { if (D.sitemap.versions[k] && Array.isArray(v)) D.sitemap.versions[k].pages = v; else delete S.smEdits[k]; });
const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ view: S.view, status: S.status, approvals: S.approvals, collapsed: S.collapsed, smv: S.smv, smView: S.smView, smRedir: S.smRedir, smEdits: S.smEdits, pageTypes: S.ptEdited ? D.pageTypes : undefined, smColsA: S.smColsA, smColsB: S.smColsB, typeScale: S.typeEdited ? D.type.scale : undefined, typeCfg: S.typeEdited ? D.type.scaleCfg : undefined, smColl: S.smColl, proportion: S.propEdited ? D.proportion : undefined, sys: S.sysEdited ? { themes: D.themes, bannerColours: D.bannerColours, homeHero: (D.home || {}).hero } : undefined })); } catch (e) {} };

/* ---------- colour helpers ---------- */
const C = Object.fromEntries(D.colours.map(c => [c.id, c]));
const hex = id => id === "image" ? "#474747" : (C[id] ? C[id].hex : id);
const rgbA = h => { h = h.replace("#", ""); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
const lum = h => { const [r, g, b] = rgbA(h).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
const ratio = (a, b) => { const x = lum(hex(a)), y = lum(hex(b)); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
/* text colour on a colour: a colour can set "on" in the data to override the contrast pick (e.g. white on a bright red that optically reads better) */
const on = id => C[id] && C[id].on ? hex(C[id].on) : ratio(id, "#FFFFFF") >= ratio(id, "#141414") ? "#FFFFFF" : "#141414";
const grade = r => r >= 7 ? "AAA" : r >= 4.5 ? "AA" : r >= 3 ? "AA large" : "Fail";
const cmyk = h => { const [r, g, b] = rgbA(h).map(v => v / 255); const k = 1 - Math.max(r, g, b); if (k >= 1) return "0, 0, 0, 100"; return [r, g, b].map(v => Math.round((1 - v - k) / (1 - k) * 100)).concat(Math.round(k * 100)).join(", "); };
const fmtC = (h, f) => f === "RGB" ? rgbA(h).join(", ") : f === "CMYK" ? cmyk(h) : h.toUpperCase();
const pDate = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const fmt = s => pDate(s).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" });
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const get = path => path.split(".").reduce((o, k) => o && o[k], D);

/* ---------- logo ---------- */
const markSvg = (fill = "currentColor") => `<svg viewBox="0 0 40 40" aria-hidden="true"><path fill="${fill}" fill-rule="evenodd" d="M12 2h16a10 10 0 0 1 10 10v16a10 10 0 0 1-10 10H12A10 10 0 0 1 2 28V12A10 10 0 0 1 12 2zM20 12a8 8 0 1 0 0 16a8 8 0 1 0 0-16z"/></svg>`;
/* sidebar icon: favicon, then the logo file fitted into the square, then the sample mark */
const sideMark = () => { const L = D.logo || {}, src = L.favicon || L.src; return src ? `<span class="mark img${L.favicon ? " fav" : ""}"><img src="${esc(src)}" alt=""></span>` : `<span class="mark" style="color:${hex("core")}">${markSvg()}</span>`; };
if ((D.logo || {}).favicon) { const l = document.querySelector('link[rel~="icon"]') || document.head.appendChild(Object.assign(document.createElement("link"), { rel: "icon" })); l.href = D.logo.favicon; }
const logoFile = kind => { const L = D.logo || {}; return kind === "mark" ? (L.markSrc ? [L.markSrc, L.markRatio || 1] : null) : kind === "word" ? ((L.wordSrc || L.src) ? [L.wordSrc || L.src, L.wordSrc ? (L.wordRatio || 4) : (L.ratio || 4)] : null) : (L.src ? [L.src, L.ratio || 4] : null); };
const logo = (kind, colour, style = "", cl = "") => { const f = logoFile(kind); return f ? `<span class="lg lgi lgi-${kind} ${cl}" role="img" aria-label="${esc(D.meta.client)} logo" style="color:${colour};${style}"><i style="--lm:url('${esc(f[0])}');aspect-ratio:${f[1]}"></i></span>` : logoSample(kind, colour, style, cl); };
const logoSample = (kind, colour, style = "", cl = "") => `<span class="lg ${cl}" style="color:${colour};${style}">${kind !== "word" ? markSvg() : ""}${kind !== "mark" ? esc(D.meta.logo.wordmark) : ""}</span>`;

/* ---------- pages ---------- */
const status = p => S.status[p.id] || p.status;
const visible = p => S.view === "admin" || status(p) === "published";
const ALL = D.spaces.flatMap(s => s.pages.map(p => ({ ...p, space: s.id })));
const VIS = () => ALL.filter(visible);
const findPage = id => ALL.find(p => p.id === id);
/* ---------- stage gates (strict order) ----------
   Stages run in order (D.stages). A page in a later stage stays open but faded, with a lock in the nav, until every earlier
   stage is complete: its required inputs provided (require), its listed sections approved (approve), and its core components
   Approved or Built (complete: "core"). done: true is the admin override. */
const STG = D.stages || [];
const isPh = p => !!p.placeholder || /placeholder/i.test(p.src || "");
const imgCount = () => (((D.imagery || {}).photos) || []).filter(p => p.src && !isPh(p)).length;
const REQ = {
  logo: () => (D.logo || {}).src ? [] : ["Logo › Add the primary logo file, plus a light version if the brand has one"],
  palette: () => (D.colours || []).length && (D.themes || []).length ? [] : ["Colour › Add at least a base palette, so the colour themes can be set up from it"],
  type: () => ((D.type || {}).faces || []).length && ((D.type || {}).scale || []).length ? [] : ["Typography › Add the typefaces and type scale, from the brand guidelines or chosen with Spicy Web"],
  images: n => imgCount() >= n ? [] : [`Imagery › ${imgCount()} of ${n} real photos added. Add ${n - imgCount()} more (placeholders don't count) so components are designed with real images`]
};
const apprKeys = st => (st.approve || []).flatMap(x => x.includes("/") ? [x] : ((findPage(x) || {}).sections || []).map(s => `${x}/${s.id}`));
const apprLabel = k => { const [pid, sid] = k.split("/"), p = findPage(pid), s = p && p.sections.find(x => x.id === sid); return p && s ? `${p.title} › ${s.title} needs approval` : null; };
const stgTodo = st => [
  ...(st.require || []).flatMap(r => { const [k, n] = String(r).split(":"); return REQ[k] ? REQ[k](+n || 3) : []; }),
  ...(st.complete === "images" ? REQ.images(st.min || 3) : []),
  ...(st.complete === "core" ? D.components.filter(c => c.core && !/^(approved|built)$/i.test(c.status)).map(c => `Components › ${c.name} (core) needs approval`) : []),
  ...(st.approve ? apprKeys(st).filter(k => !S.approvals[k]).map(apprLabel).filter(Boolean)
    : !st.complete && !st.require ? st.pages.flatMap(pid => { const p = findPage(pid); return p ? p.sections.filter(s => !S.approvals[`${pid}/${s.id}`]).map(s => `${p.title} › ${s.title} needs approval`) : []; }) : [])
];
const stgDone = st => !!st.done || (st.complete === "data" ? (D.colours || []).length > 0 && ((D.type || {}).faces || []).length > 0 : !stgTodo(st).length);
const lockOf = p => { const i = STG.findIndex(st => st.pages.includes(p.id)); if (i < 1) return null; const b = STG.slice(0, i).find(st => !stgDone(st)); return b ? { stage: STG[i], blocker: b, todo: stgTodo(b) } : null; };
const LOCK = '<svg class="lk" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
const lockNote = L => `<div class="locknote" role="note">${LOCK}<div><b>Complete ${esc(L.blocker.name)} first</b><p>This step builds on ${esc(L.blocker.name.toLowerCase())}, so nothing here is final yet. You can look around, but this step starts once these are done:</p><ul>${L.todo.slice(0, 8).map(t => `<li>${esc(t)}</li>`).join("")}${L.todo.length > 8 ? `<li>and ${L.todo.length - 8} more</li>` : ""}</ul></div></div>`;
const HOME = () => ({ id: "home", title: "Home", hero: "core", sections: [], ...D.home, id: "home", cover: true, space: null, status: "published" });

/* ---------- toast + copy ---------- */
let tt;
const toast = m => { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("on"), 1800); };
const copy = (text, msg) => { try { navigator.clipboard.writeText(text).then(() => toast(msg || "Copied"), () => toast("Copy blocked by the browser")); } catch (e) { toast("Copy blocked by the browser"); } };

/* ============================================================
   SIDEBAR
   ============================================================ */
const ic = {
  side: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16"/></svg>',
  search: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  dl: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/></svg>',
  arrowL: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M19 12H5m6-6-6 6 6 6"/></svg>',
  arrowR: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>',
  ext: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  x: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  link: '<svg class="lnk" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
  house: '<svg class="ai" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"/></svg>',
  chevR: '<svg class="chv" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
  menu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 8h14M5 12h14M9 16h10"/></svg>'
};

const spIc = {
  brand: '<svg class="ai" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3l2.2 5.6L20 11l-5.8 2.4L12 19l-2.2-5.6L4 11l5.8-2.4z"/></svg>',
  website: '<svg class="ai" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18"/><circle cx="6.5" cy="6.5" r=".6" fill="currentColor"/><circle cx="9" cy="6.5" r=".6" fill="currentColor"/></svg>',
  project: '<svg class="ai" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>'
};
ic.chev = '<svg class="cv" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';

/* sidebar motion: accordions opened by navigation and the current page's section list ease open; the previous list eases shut */
const EASE = "cubic-bezier(.2,.8,.2,1)", calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
let sideOpen = new Set(), sideCur = null, sideFirst = true;
const slide = (el, open, done) => {
  if (!el) return; if (calm()) { if (done) done(); return; }
  const h = el.scrollHeight; el.style.overflow = "hidden";
  const a = el.animate(open ? [{ height: "0px", opacity: 0 }, { height: h + "px", opacity: 1 }] : [{ height: h + "px", opacity: 1 }, { height: "0px", opacity: 0 }], { duration: open ? 260 : 200, easing: EASE });
  a.onfinish = () => { el.style.overflow = ""; if (done) done(); };
};
function sideMotion(cur) {
  const id = cur && cur.id ? cur.id : cur, nav = document.querySelector("#side .nav"); if (!nav) return;
  /* accordions that navigation needs open: render shut, then open on the next frame so the CSS transition runs */
  const want = Object.keys(S.acc).filter(k => S.acc[k] && !sideOpen.has(k)), shut = [...sideOpen].filter(k => !S.acc[k]);
  sideOpen = new Set(Object.keys(S.acc).filter(k => S.acc[k]));
  if (shut.length) requestAnimationFrame(() => requestAnimationFrame(() => shut.forEach(k => { const el = nav.querySelector(`[data-acc="${k}"]`); if (el) { el.closest(".acc").classList.remove("open"); el.setAttribute("aria-expanded", "false"); } })));
  if (want.length) requestAnimationFrame(() => requestAnimationFrame(() => want.forEach(k => { const el = nav.querySelector(`[data-acc="${k}"]`); if (el) { el.closest(".acc").classList.add("open"); el.setAttribute("aria-expanded", "true"); } })));
  if (!sideFirst && id !== sideCur) {
    const sub = nav.querySelector(".acc-b a.on + .sub");
    const fresh = sub && !(want.length && sub.closest(".acc") && want.includes(sub.closest(".acc").querySelector("[data-acc]").dataset.acc));
    if (fresh) slide(sub, true);
    const prev = sideCur && findPage(sideCur), link = prev && nav.querySelector(`.acc-b a[href="#${prev.id}"]:not(.on)`);
    if (false && link && prev.sections.length) { const old = document.createElement("div"); old.className = "sub"; old.innerHTML = shownSecs(prev).map(x => `<a>${esc(x.title)}</a>`).join(""); link.after(old); slide(old, false, () => old.remove()); if (calm()) old.remove(); }
  }
  sideCur = id; sideFirst = false;
}
/* sidebar logo mark: hidden on the hub home (the banner already shows the logo), slides in from the left elsewhere */
let markHidden = null, markStart = false;
/* a section with blocks but nothing to show (optional brand content not supplied) is hidden everywhere */
const shownSecs = p => p.sections.filter(s => !s.blocks.length || s.blocks.some(b => B[b.type] && String(B[b.type](b, p) || "").trim()));
function renderSide(cur) {
  const isHome = !!(cur && cur.id === "home"); markStart = markHidden === null ? isHome : markHidden;
  if (markStart !== isHome) requestAnimationFrame(() => requestAnimationFrame(() => { const h = $("#home"); if (h) h.classList.toggle("nomark", isHome); }));
  markHidden = isHome;
  if (sideFirst) sideOpen = new Set(Object.keys(S.acc).filter(k => S.acc[k])); /* sideOpen = what is visibly open right now */
  const sp = D.spaces.find(s => s.id === S.space);
  const pages = sp.pages.filter(visible);
  $("#side").innerHTML = `
  <div class="s-head"><a href="#" class="home${markStart ? " nomark" : ""}" id="home" aria-label="${esc(D.meta.hubName)} home" title="Back to hub home">${sideMark()}
    <span class="s-name"><b>${esc(D.meta.client)}</b><span>${esc(D.meta.hubName)}</span></span></a>
    <button class="ib col" id="collapse" aria-label="Hide sidebar" title="Hide sidebar">${ic.side}</button></div>
  <button class="s-search" id="openSearch" aria-label="Search"><span>Search</span>${ic.search}</button>
  <nav class="nav">${D.spaces.filter(s => s.pages.some(visible)).map(sp2 => {
    const open = sideOpen.has(sp2.id);
    const links = sp2.pages.filter(visible).map(p => {
      const st = status(p);
      const dot = S.view === "admin" && st !== "published" ? `<i class="dot ${st}" title="${st}"></i>` : "";
      const sub = ""; /* section sub-links removed (15 Dec 2026): pages are short and go straight to their content */
      const lk = lockOf(p) ? `${LOCK.replace('class="lk"', 'class="lk" ')}<span class="vh"> (locked)</span>` : "";
      return `<a href="#${p.id}" class="${cur && cur.id === p.id ? "on" : ""}${lk ? " locked" : ""}"${lk ? ` title="Locked until ${esc(lockOf(p).blocker.name)} is complete"` : ""}>${esc(p.title)}${dot}${lk}</a>${sub}`;
    }).join("") + (sp2.id === "brand" ? `<a href="#downloads" class="${cur === "downloads" ? "on" : ""}">Downloads</a>` : "");
    return `<div class="acc${open ? " open" : ""}"><button class="acc-h" data-acc="${sp2.id}" aria-expanded="${open}" aria-controls="acc-${sp2.id}">${spIc[sp2.id] || spIc.brand}<span>${esc(sp2.label)}</span>${ic.chev}</button><div class="acc-b" id="acc-${sp2.id}"><div>${links}</div></div></div>`;
  }).join("") || '<p class="upd">Nothing published here yet.</p>'}</nav>
  <div class="s-foot">
    <div class="viewas">Viewing as<div class="seg"><button data-view="admin" aria-pressed="${S.view === "admin"}">Admin</button><button data-view="client" aria-pressed="${S.view === "client"}">Client</button></div></div>
    ${S.view === "admin" ? (n => `<button class="btn-s pcbtn${n ? " has" : ""}" id="pcOpen" type="button">Pending Changes (${n})</button>`)(pcCount()) : ""}
    <div class="upd">${updLink()}</div>
  </div>`;
  sideMotion(cur);
}

/* ============================================================
   BLOCKS
   ============================================================ */
const B = {};
B.list = b => { const items = b.items || get(b.src) || []; return `<div class="nlist">${items.map((it, i) => `<div><i>${String(i + 1).padStart(2, "0")}</i><span><b>${esc(it.t)}</b>${esc(it.d || "")}</span></div>`).join("")}</div>`; };

const LT = { full: "Primary logo", word: "Wordmark", mark: "Brand mark" };
const logoTile = (kind, mode) => {
  const ground = mode === "white" ? hex("core-deep") : "#FFFFFF"; /* coloured and black logos sit on white by default */
  const colour = mode === "black" ? "#141414" : mode === "white" ? "#FFFFFF" : hex("core");
  return `<div class="tile ${kind === "full" ? "tall" : ""}" data-lt="${kind}" style="background:${ground};${mode === "white" ? "" : "box-shadow:inset 0 0 0 1px var(--line)"}">
    <div class="tt tog">${["colour", "black", "white"].map(m => `<button data-lm="${m}" aria-pressed="${m === mode}">${m[0].toUpperCase() + m.slice(1)}</button>`).join("")}</div>
    ${kind === "full" && mode === "colour" && (D.logo || {}).colourSrc ? `<span class="lg lgi lgi-full" role="img" aria-label="${esc(D.meta.client)} logo"><img src="${esc(D.logo.colourSrc)}" alt="" style="aspect-ratio:${D.logo.ratio || 4}"></span>` : logo(kind, kind === "mark" && mode === "colour" && (D.logo || {}).colourSrc ? hex("accent") : colour)}<span class="tl" style="${mode === "white" ? "color:#fffc" : ""}">${LT[kind]}</span></div>`;
};
/* When the wordmark would show the same file as the primary logo (no separate wordSrc), drop it: primary logo and mark sit 50/50 */
B.logos = () => { const L = D.logo || {}, sameWord = L.src && !L.wordSrc; return sameWord ? `<div class="grid g2 logos-wrap">${logoTile("full", S.logo.full || "colour")}${logoTile("mark", S.logo.mark || "colour")}</div>` : `<div class="grid logos-wrap">${logoTile("full", S.logo.full || "colour")}<div class="grid g2 st">${logoTile("word", S.logo.word || "colour")}${logoTile("mark", S.logo.mark || "colour")}</div></div>`; };
B.clearspace = () => D.logo && D.logo.clearspace ? `<div class="tile tall" style="background:#FFFFFF;box-shadow:inset 0 0 0 1px var(--line)"><span class="csbox">${logo("full", hex("core"), "font-size:1em")}</span><span class="tl">Primary logo</span></div>
  <p class="cap">${esc(D.logo.clearspace)}${D.logo.minSize ? `<span>Minimum size: ${esc(D.logo.minSize)}</span>` : ""}</p>` : "";
B.logoGrounds = () => { const L = D.logo || {}, fs = "font-size:clamp(20px,2.4vw,30px)", tiles = [];
  /* a ground is a colour id, or [ground, logo colour] to set the logo colour; otherwise light grounds get Black, dark grounds White */
  L.grounds.forEach(gg => { const g = Array.isArray(gg) ? gg[0] : gg, dark = on(g) === "#FFFFFF", fg = Array.isArray(gg) && gg[1] ? hex(gg[1]) : dark ? "#FFFFFF" : ratio("core", g) >= 3 ? hex("core") : hex("core-deep"), lab = `color:${dark ? "#fffc" : "#141414aa"}`, two = L.colourSrc && (g === "white" || g === "mist");
    tiles.push(`<div class="tile" style="background:${hex(g)}">${two ? `<span class="lg lgi lgi-full" role="img" aria-label="${esc(D.meta.client)} logo" style="${fs}"><img src="${esc(L.colourSrc)}" alt="" style="aspect-ratio:${L.ratio || 4}"></span>` : logo("full", fg, fs)}<span class="tl" style="${lab}">${two ? "Colour logo" : "Logo"} on ${esc(C[g].name)}</span></div>`);
    if (g === "accent" && logoFile("word")) tiles.push(`<div class="tile" style="background:${hex(g)}">${logo("word", fg, fs)}<span class="tl" style="${lab}">Wordmark on ${esc(C[g].name)}</span></div>`); });
  return `<div class="grid ${tiles.length % 4 === 0 ? "g4" : "g3"}">${tiles.join("")}</div>`; };
B.misuse = () => {
  if (!D.logo || !D.logo.showMisuse) return ""; /* hidden unless the brand guide supplies misuse rules */
  const m = [["Don't stretch it", "transform:scaleX(1.5)"], ["Don't rotate it", "transform:rotate(-14deg)"], ["Don't recolour it", `color:${hex("accent")}!important`], ["Don't add effects", "filter:drop-shadow(4px 6px 4px #0007)"], ["Don't outline it", "", "outline"], ["Don't let it fade out", "opacity:.2"]];
  return `<div class="grid g3">${m.map(([t, s, cl]) => `<div class="tile" style="overflow:hidden">${logo("full", hex("core"), "font-size:clamp(18px,2.2vw,28px);" + s, cl)}<svg style="position:absolute;inset:0;width:100%;height:100%" preserveAspectRatio="none" viewBox="0 0 100 100"><path d="M20 78 80 22" stroke="var(--mute)" stroke-width=".4" vector-effect="non-scaling-stroke"/></svg><span class="tl">${t}</span></div>`).join("")}</div>`;
};

B.swatches = () => `<div class="bar"><div class="tog" data-g="swFmt">${["HEX", "RGB", "CMYK"].map(f => `<button data-v="${f}" aria-pressed="${f === S.swFmt}">${f}</button>`).join("")}</div></div>
  ${(() => { const G = [...new Set(D.colours.map(c => c.group || ""))], L = c => lum(c.hex); /* group heading, then one row per colour family, lightest to darkest */
    return G.map(g => { const inG = D.colours.filter(c => (c.group || "") === g), F = [...new Set(inG.map(c => c.family || c.id))];
      return `${g && G.length > 1 ? `<h4 class="swg">${esc(g)}</h4>` : ""}${F.map(f => `<div class="swrow">${inG.filter(c => (c.family || c.id) === f).sort((a, b) => L(b) - L(a)).map(c => `<button class="sw" data-copy="${esc(fmtC(c.hex, S.swFmt))}" style="background:${c.hex};color:${on(c.id)};${ratio(c.hex, "#FFFFFF") < 1.1 ? "box-shadow:inset 0 0 0 1px #0000001a" : ""}"><span><b>${esc(c.name)}</b></span><small>${fmtC(c.hex, S.swFmt)}</small></button>`).join("")}</div>`).join("")}`; }).join(""); })()}
  ${S.swFmt === "CMYK" ? '<p class="cap"><span>CMYK is converted from the hex value, so treat it as a starting point. Use the printer\'s values where they\'re supplied.</span></p>' : ""}`;
/* proportion: drag a divider to trade share between neighbours, or type a value to override it; saved in this browser */
const propTotal = () => D.proportion.reduce((s, p) => s + (+p.pct || 0), 0);
const propNote = () => { const t = Math.round(propTotal() * 10) / 10; return `<p class="prop-note"><span class="${t === 100 ? "" : "warn"}">Total ${t}%${t === 100 ? "" : " (should add up to 100%)"}</span>${S.propEdited ? '<button class="btn-s" id="propReset">Reset</button>' : ""}${S.view === "admin" ? '<button class="btn-k" id="propPush">Push to design system</button>' : ""}${S.view === "admin" && S.sysEdited ? '<button class="btn-s" id="sysReset">Undo pushed changes</button>' : ""}</p>`; };
B.proportion = () => `<div class="propw"><div class="prop">${D.proportion.map((p, i) => `<div data-pi="${i}" class="${S.propMove === i ? "pmov" : ""}" title="Drag to reorder" style="flex:${Math.max(+p.pct || 0, .0001)};background:${hex(p.id)};color:${on(p.id)};${p.id === "white" ? "box-shadow:inset 0 0 0 1px #0001" : ""}"><span>${esc(C[p.id].name)}</span><label class="prop-v"><input type="number" class="prop-n" data-pn="${i}" value="${p.pct}" min="0" max="100" step="1" aria-label="${esc(C[p.id].name)} percentage" style="width:${String(p.pct).length + 0.15}ch">%</label>${i < D.proportion.length - 1 ? `<i class="prop-h" data-ph="${i}" title="Drag to resize" aria-hidden="true"></i>` : ""}</div>`).join("")}</div>${propNote()}</div>`;
const propRefresh = () => { const w = document.querySelector(".propw"); if (!w) return; w.querySelectorAll(".prop > div").forEach((el, i) => { const p = D.proportion[i]; el.style.flex = Math.max(+p.pct || 0, .0001); const n = el.querySelector(".prop-n"); if (n && document.activeElement !== n) { n.value = p.pct; n.style.width = (String(p.pct).length + 0.15) + "ch"; } }); const nt = w.querySelector(".prop-note"); if (nt) nt.outerHTML = propNote(); };
let propDrag = null, propMv = null;
/* ---------- Push proportions to the design system (60-30-10) ----------
   The proportion list ranks colours by how often they appear. From it:
   dominant = the most-used light colour (page background), the next light colour = secondary light background,
   accent tier = the least-used colours that together make up about 10% (calls to action, links, highlights),
   supporting tier = everything else (page banners, home cover). Every proposal is checked for contrast before it is offered. */
const isLight = id => on(id) === "#141414";
const sysDerive = () => {
  const P = D.proportion.filter(p => C[p.id] && +p.pct > 0), out = {};
  const lights = P.filter(p => isLight(p.id)).map(p => p.id);
  let acc = [], sum = 0; for (let i = P.length - 1; i >= 0 && sum < 10; i--) { acc.push(P[i].id); sum += +P[i].pct; }
  const bgL = lights[0] || "white", bgL2 = lights[1] || bgL;
  const support = P.map(p => p.id).filter(id => id !== bgL && !acc.includes(id));
  const pickFill = bg => acc.find(id => ratio(id, bg) >= 3); /* button fill: 3:1 against its ground */
  const pickText = bg => acc.find(id => ratio(id, bg) >= 4.5) || [...acc].reverse().find(id => ratio(id, bg) >= 4.5);
  const btnText = (fill, cur) => ratio(cur, fill) >= 4.5 ? cur : (["core-deep", "core", "white", "ink"].filter(id => C[id]).sort((x, y) => ratio(y, fill) - ratio(x, fill))[0]);
  out.themes = D.themes.map(t => { const n = JSON.parse(JSON.stringify(t));
    if (t.id === "light") n.bg = bgL; if (t.id === "light-2") n.bg = bgL2;
    const g = n.bg === "image" ? "#474747" : n.bg, f = pickFill(g); if (f) n.primary = [f, btnText(f, t.primary[1])];
    const l = pickText(g); if (l) { n.link = l; n.highlight = l; }
    return n; });
  out.bannerColours = support.length ? support : [...(D.bannerColours || [])];
  out.homeHero = out.bannerColours[0];
  return out;
};
/* one card per decision: a small slice of UI rendered with the before or the after values */
const sysCard = (kind, v, key) => {
  if (kind === "theme") { const t = v, bg = t.bg === "image" ? "linear-gradient(150deg,#9a9a9a,#555)" : hex(t.bg);
    return `<div class="theme ui sysprev" style="${uiVars(t)};background:${bg};color:${hex(t.text)}"><h4 style="color:${hex(t.heading)}">${esc(t.name)}</h4><p class="one">Body text with a <a class="ilink" data-noop href="#colour">link</a> and a <span class="hl" style="color:${hex(t.highlight)}">highlight</span>.</p><div class="bt">${uiBtn("primary", "Default", "Primary", "sm").replace(/^<button type="button"/, "<span").replace(/<\/button>$/, "</span>")}${uiBtn("secondary", "Default", "Secondary", "sm").replace(/^<button type="button"/, "<span").replace(/<\/button>$/, "</span>")}</div></div>`; }
  if (kind === "banners") return `<div class="sysban">${v.map((id, i) => `<div style="background:${hex(id)};color:${on(id)}"><b>${esc((ALL[i + 1] || {}).title || "Page")}</b><small>${esc(C[id].name)}</small></div>`).join("")}</div>`;
  if (kind === "home") return `<div class="syshome" style="background:${hex(v)};color:${on(v)}"><small>${esc(D.meta.client)}</small><b>${esc(D.meta.client)}<br>Design System</b><span>${esc(C[v].name)}</span></div>`;
  return "";
};
let SYS = null;
const sysOpen = () => {
  const nx = sysDerive(), items = [];
  D.themes.forEach((t, i) => { const a = nx.themes[i]; if (JSON.stringify(t) === JSON.stringify(a)) return;
    const why = []; if (t.bg !== a.bg) why.push(`background ${cname(t.bg)} → ${cname(a.bg)}`); if (t.primary.join() !== a.primary.join()) why.push(`primary button ${cname(t.primary[0])} → ${cname(a.primary[0])}`); if (t.link !== a.link) why.push(`links and highlights ${cname(t.link)} → ${cname(a.link)}`);
    items.push({ key: "theme:" + t.id, title: `${t.name} theme`, why: why.join("; "), kind: "theme", before: t, after: a, major: t.bg !== a.bg || t.primary[0] !== a.primary[0] }); });
  const bb = (D.bannerColours || []).filter(id => C[id]); if (bb.join() !== nx.bannerColours.join()) items.push({ key: "banners", title: "Page banner colours", why: "Banners use the supporting colours: everything except the page background and the accent tier.", kind: "banners", before: bb, after: nx.bannerColours, major: true });
  const hb = (D.home || {}).hero; if (hb !== nx.homeHero && C[nx.homeHero]) items.push({ key: "home", title: "Home cover", why: "The cover takes the most-used supporting colour.", kind: "home", before: hb, after: nx.homeHero, major: true });
  if (!items.length) { toast("Nothing to change: the design system already matches these proportions"); return; }
  SYS = { items, pick: Object.fromEntries(items.map(it => [it.key, null])), next: nx }; sysRender();
};
const sysRender = () => { let m = document.getElementById("sysRev"); if (!m) { m = document.createElement("div"); m.id = "sysRev"; m.className = "sysrev"; document.body.appendChild(m); }
  const n = SYS.items.length, done = Object.values(SYS.pick).filter(Boolean).length;
  m.innerHTML = `<div class="sysbox" role="dialog" aria-modal="true" aria-labelledby="sysT"><header><div><h3 id="sysT">Review ${n} change${n > 1 ? "s" : ""}</h3><p>Pushing these proportions changes the parts below. Click the version you think is better for each one.</p></div><button class="btn-s" id="sysClose" aria-label="Close">Close</button></header>
  <div class="sysl">${SYS.items.map(it => `<section class="sysi"><div class="sysh"><b>${esc(it.title)}</b>${it.major ? '<span class="sysmaj">Major</span>' : ""}<small>${esc(it.why)}</small></div><div class="sysab">${["before", "after"].map(w => `<div role="button" tabindex="0" class="sysopt${SYS.pick[it.key] === w ? " on" : ""}" data-syspick="${esc(it.key)}" data-sysw="${w}" aria-pressed="${SYS.pick[it.key] === w}"><span class="syslab">${w === "before" ? "Before (current)" : "After (from proportions)"}${SYS.pick[it.key] === w ? " ✓" : ""}</span>${sysCard(it.kind, it[w], it.key)}</div>`).join("")}</div></section>`).join("")}</div>
  <footer><span>${done} of ${n} reviewed${done < n ? " · anything left unpicked keeps its current version" : ""}</span><div><button class="btn-s" data-sysall="before">Keep all current</button><button class="btn-s" data-sysall="after">Pick all new</button><button class="btn-k" id="sysApply">Apply</button></div></footer></div>`; };
const sysClose = () => { SYS = null; const m = document.getElementById("sysRev"); if (m) m.remove(); };
document.addEventListener("click", e => {
  const t = e.target.closest && e.target.closest("#propPush,#sysClose,#sysApply,#sysReset,[data-syspick],[data-sysall]"); if (!t) { if (e.target.id === "sysRev") sysClose(); return; }
  e.preventDefault();
  if (t.id === "propPush") return sysOpen();
  if (t.id === "sysClose") return sysClose();
  if (t.id === "sysReset") { D.themes = JSON.parse(JSON.stringify(SYS0.themes)); D.bannerColours = [...(SYS0.bannerColours || [])]; if (D.home) D.home.hero = SYS0.homeHero; bannersRefresh(); S.sysEdited = false; save(); rerender(); toast("Pushed changes undone"); return; }
  if (t.dataset.sysall) { SYS.items.forEach(it => SYS.pick[it.key] = t.dataset.sysall); return sysRender(); }
  if (t.dataset.syspick) { SYS.pick[t.dataset.syspick] = t.dataset.sysw; return sysRender(); }
  if (t.id === "sysApply") { let n = 0; SYS.items.forEach(it => { if (SYS.pick[it.key] !== "after") return; n++;
      if (it.kind === "theme") { const i = D.themes.findIndex(x => "theme:" + x.id === it.key); if (i > -1) D.themes[i] = it.after; }
      if (it.kind === "banners") D.bannerColours = [...it.after];
      if (it.kind === "home" && D.home) D.home.hero = it.after; });
    const kept = SYS.items.length - n; sysClose(); if (n) { bannersRefresh(); S.sysEdited = true; save(); rerender(); } toast(n ? `${n} change${n > 1 ? "s" : ""} applied${kept ? `, ${kept} kept as before` : ""}` : "No changes applied"); }
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && SYS) sysClose(); if ((e.key === "Enter" || e.key === " ") && e.target.dataset && e.target.dataset.syspick) { e.preventDefault(); e.target.click(); } });

/* reorder: drag a colour block sideways; it swaps places live as it passes its neighbours' midpoints */
document.addEventListener("pointerdown", e => { const seg = e.target.closest && e.target.closest(".prop > div[data-pi]"); if (!seg || e.target.closest(".prop-h,.prop-n,.prop-v")) return; e.preventDefault(); propMv = { i: +seg.dataset.pi, x: e.clientX, on: false }; });
document.addEventListener("pointermove", e => { if (!propMv) return; if (!propMv.on) { if (Math.abs(e.clientX - propMv.x) < 5) return; propMv.on = true; S.propMove = propMv.i; document.body.style.cursor = "grabbing"; const w = document.querySelector(".propw"); if (w) w.outerHTML = B.proportion(); }
  const segs = [...document.querySelectorAll(".prop > div[data-pi]")]; let to = segs.findIndex(s => { const r = s.getBoundingClientRect(); return e.clientX < r.left + r.width / 2; }); if (to < 0) to = segs.length - 1; else if (to > propMv.i) to -= 1;
  if (to !== propMv.i) { const [m] = D.proportion.splice(propMv.i, 1); D.proportion.splice(to, 0, m); propMv.i = to; S.propMove = to; const w = document.querySelector(".propw"); if (w) w.outerHTML = B.proportion(); } });
document.addEventListener("pointerup", () => { if (!propMv) return; const moved = propMv.on; propMv = null; S.propMove = null; document.body.style.cursor = ""; if (moved) { S.propEdited = true; save(); const w = document.querySelector(".propw"); if (w) w.outerHTML = B.proportion(); } });
document.addEventListener("pointerdown", e => { const h = e.target.closest && e.target.closest(".prop-h"); if (!h) return; e.preventDefault(); const i = +h.dataset.ph, a = D.proportion[i], b = D.proportion[i + 1], bar = h.closest(".prop"); propDrag = { i, x: e.clientX, a0: +a.pct, b0: +b.pct, W: bar.getBoundingClientRect().width, tot: propTotal() }; h.classList.add("on"); document.body.style.cursor = "col-resize"; });
document.addEventListener("pointermove", e => { if (!propDrag) return; const d = propDrag, sum = d.a0 + d.b0, delta = Math.round((e.clientX - d.x) / d.W * d.tot), na = Math.min(sum - 1, Math.max(1, d.a0 + delta)); D.proportion[d.i].pct = na; D.proportion[d.i + 1].pct = sum - na; propRefresh(); });
document.addEventListener("pointerup", () => { if (!propDrag) return; document.querySelectorAll(".prop-h.on").forEach(h => h.classList.remove("on")); document.body.style.cursor = ""; propDrag = null; S.propEdited = true; save(); propRefresh(); });
document.addEventListener("change", e => { const n = e.target.closest && e.target.closest(".prop-n"); if (!n) return; const v = Math.max(0, Math.min(100, Math.round(+n.value * 10) / 10 || 0)); D.proportion[+n.dataset.pn].pct = v; n.value = v; S.propEdited = true; save(); propRefresh(); });
document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.classList && e.target.classList.contains("prop-n")) e.target.blur(); });
document.addEventListener("click", e => { if (e.target.id !== "propReset") return; D.proportion = JSON.parse(JSON.stringify(PR0)); S.propEdited = false; save(); const w = document.querySelector(".propw"); if (w) w.outerHTML = B.proportion(); toast("Proportions reset"); });

B.themes = () => {
  const mn = D.contrastMin;
  return `<div class="grid g2 st" style="--btn-r:${D.buttons.radius >= 999 ? "999px" : D.buttons.radius + "px"}">${D.themes.map(t => {
    const bg = t.bg === "image" ? `linear-gradient(#000000${Math.round(t.overlay * 2.55).toString(16).padStart(2, "0")},#000000${Math.round(t.overlay * 2.55).toString(16).padStart(2, "0")}),linear-gradient(150deg,#9a9a9a,#555)` : hex(t.bg);
    const base = t.bg;
    const checks = [["Heading", t.heading, mn.heading], ["Text", t.text, mn.body], ["Link", t.link, mn.body], ["Highlight", t.highlight, mn.heading], ["Button", t.primary[1], mn.heading, t.primary[0]]].map(([n, fg, min, b2]) => { const r = ratio(fg, b2 || base); return `<span class="${r < min ? "f" : ""}" title="Minimum ${min}:1">${n} ${r.toFixed(1)}:1</span>`; }).join("");
    return `<div class="theme ui" style="${uiVars(t)};background:${bg};color:${hex(t.text)}">
      
      <h4 style="color:${hex(t.heading)}">${esc(t.name)}</h4>
      <p class="one">Body text with a <a href="#colour-themes" class="ilink" data-noop>link</a> and ${t.highlightStyle === "fill" ? `a <span class="hl fill" style="background:${hex(t.highlight)};color:${on(t.highlight)}">highlight</span>` : `a <span class="hl" style="color:${hex(t.highlight)}">highlight</span>`}.</p>
      <hr class="tstk" style="border-top-color:${thStroke(t)}" title="Stroke"><div class="bt">${uiBtn("primary", "Default", "Primary", "sm")}${uiBtn("secondary", "Default", "Secondary", "sm")}${uiBtn("link", "Default", "Open link", "sm")}</div></div>`;
  }).join("")}</div><p class="cap"><span>The line under the text is each theme's stroke: the divider used to separate or group content (rules, card edges, list lines). By default it is a light line against the background, 10% black on light themes and 18% white on dark and photo themes; a theme can set its own.</span></p>`;
};
const h3Style = () => { const s = D.type.scale.find(x => x.role === "H3"), f = s && D.type.faces.find(x => x.id === s.face); if (!s || !f) return ""; const [sz, lh, ls] = s.d; return `font-family:${f.css};font-weight:${s.weight};font-size:${sz}px;line-height:${lh};letter-spacing:${ls / 100}em`; };
const ringTile = (fg, bg, x) => { const r = ratio(fg, bg); return `<div class="ring"><div class="o ${x ? "x" : ""}" style="background:${hex(bg)};${ratio(bg, "#FFFFFF") < 1.1 ? "box-shadow:inset 0 0 0 1px var(--line)" : ""}"><span style="color:${hex(fg)};${h3Style()}">Aa</span></div><span><b>${esc(C[fg] ? C[fg].name : fg)} on ${esc(C[bg] ? C[bg].name : bg)}</b><br>${r.toFixed(1)}:1 · ${grade(r)}</span></div>`; };
/* combos: one row per background, tiles stretch to fill it. Accepts { bg, fg: [...] } rows or [fg, bg] pairs (grouped by background). */
const comboRows = list => { const rows = []; (list || []).forEach(c => { if (Array.isArray(c)) { let r = rows.find(x => x.bg === c[1]); if (!r) rows.push(r = { bg: c[1], fg: [] }); r.fg.push(c[0]); } else rows.push(c); }); return rows; };
B.rings = b => b.misuse ? `<div class="grid g4">${(D.misuseCombos || []).map(([fg, bg]) => ringTile(fg, bg, true)).join("")}</div>` : `<div class="crows">${comboRows(D.combos).map(r => `<div class="crow">${r.fg.map(fg => ringTile(fg, r.bg)).join("")}</div>`).join("")}</div>`;

const faceCss = id => (D.type.faces.find(f => f.id === id) || D.type.faces[0]).css;
B.faces = () => D.type.faces.map(f => `<div class="face" style="margin-bottom:8px">
  <div class="l"><span class="label" style="margin:0">${esc(f.role)}</span><div class="big" style="font-family:${f.css}">${esc(f.family)}</div>
  <div class="meta"><div><span>Source</span>${esc(f.source)}</div><a class="btn-s" href="https://fonts.google.com/specimen/${encodeURIComponent(f.family).replace(/%20/g, "+")}" target="_blank" rel="noopener" style="margin-left:auto;text-decoration:none;display:inline-flex;gap:6px;align-items:center;align-self:end">${ic.ext}${esc(f.source)}</a></div></div>
  <div class="w">${f.weights.map(w => `<div><small>${w === 400 ? "Regular" : w === 500 ? "Medium" : w === 600 ? "Semibold" : w === 700 ? "Bold" : w}</small><em style="font-family:${f.css};font-weight:${w}">Aa</em></div>`).join("")}</div></div>`).join("");
B.tester = () => `<div class="tester"><div class="ctl"><div class="tog" data-g="face">${D.type.faces.map((f, i) => `<button data-v="${i}" aria-pressed="${i === S.face}">${esc(f.role)}</button>`).join("")}</div>
  <label for="sz" style="font-size:13px;color:var(--mute)">Size</label><input id="sz" type="range" min="16" max="160" value="${S.size}"><span id="szv" style="font-size:13px;width:44px;text-align:right">${S.size}px</span></div>
  <div class="out" id="tOut" contenteditable="true" spellcheck="false" style="font-family:${D.type.faces[S.face].css};font-size:${S.size}px">Sphinx of black quartz, judge my vow.</div></div>`;
/* modular type scale: size = base × ratio^step for every style with a step, unless that style's size is overridden */
const RATIOS = [[1.067, "Minor Second"], [1.125, "Major Second"], [1.2, "Minor Third"], [1.25, "Major Third"], [1.333, "Perfect Fourth"], [1.414, "Augmented Fourth"], [1.5, "Perfect Fifth"], [1.618, "Golden Ratio"]];
const tCfg = bp => { D.type.scaleCfg = D.type.scaleCfg || {}; return D.type.scaleCfg[bp] || (D.type.scaleCfg[bp] = { base: 16, ratio: 1.25 }); };
const tPreset = r => RATIOS.find(([v]) => Math.abs(v - r) < .0005);
const tScaleApply = () => ["d", "m"].forEach(bp => { const { base, ratio } = tCfg(bp); D.type.scale.forEach(s => { if (typeof s.step !== "number" || (s.ov && s.ov[bp])) return; const v = tVals2(s, bp); v[0] = Math.round(base * Math.pow(ratio, s.step)); s[bp] = v; }); });
const tVals2 = (s, bp) => { const v = s[bp] || [16, 1.5, 0, 0]; return [v[0], v[1], v[2], v[3] || 0]; };
const tScaleBar = () => {
  const c = tCfg(S.hier), p = tPreset(c.ratio), admin = S.view === "admin";
  if (!admin) return ""; /* client preview: the scale settings are hidden; they see the type styles only */
  return `<div class="tscale">
    <label><span>Base size</span><span class="tin"><input type="number" data-ts="base" value="${c.base}" min="8" max="40" step="1"><i>px</i></span></label>
    <label><span>Scale</span><select data-ts="preset">${RATIOS.map(([v, n]) => `<option value="${v}" ${p && p[0] === v ? "selected" : ""}>${v.toFixed(3)} – ${n}</option>`).join("")}<option value="custom" ${p ? "" : "selected"}>Custom ratio…</option></select></label>
    <label class="tsl"><span>Ratio</span><span class="tslr"><input type="number" data-ts="ratioN" min="1" max="3" step="0.001" value="${c.ratio.toFixed(3)}" aria-label="Scale ratio value"></span></label>
    <p>${S.hier === "d" ? "Desktop" : "Mobile"} scale. Every style follows it unless you override its size below.</p></div>`;
};
const tScaleSync = () => {
  const c = tCfg(S.hier), p = tPreset(c.ratio), sel = document.querySelector('[data-ts="preset"]'), rg = document.querySelector('[data-ts="ratio"]'), n = document.querySelector('[data-ts="ratioN"]');
  if (sel) sel.value = p ? String(p[0]) : "custom"; if (rg && document.activeElement !== rg) rg.value = c.ratio; if (n && document.activeElement !== n) n.value = c.ratio.toFixed(3);
  tScaleApply(); D.type.scale.forEach((s, i) => tApply(i)); S.typeEdited = true; save();
};
/* type hierarchy: editable in the admin view; values are [size px, line height, tracking %, space after px] per breakpoint */
const CASES = [["none", "As typed"], ["sentence", "Sentence case"], ["upper", "All caps"], ["title", "Title case"]];
const tCase = c => c === "upper" ? "text-transform:uppercase" : c === "title" ? "text-transform:capitalize" : "text-transform:none";
const tSample = (s, txt) => s.case === "sentence" ? (txt.charAt(0).toUpperCase() + txt.slice(1).toLowerCase()) : txt;
const tVals = s => { const v = s[S.hier] || [16, 1.5, 0, 0]; return [v[0], v[1], v[2], v[3] || 0]; };
const tFace = s => D.type.faces.find(x => x.id === s.face) || D.type.faces[0];
const tStyle = s => { const [sz, lh, ls] = tVals(s), f = tFace(s); return `font-family:${f.css};font-weight:${s.weight};font-size:${sz}px;line-height:${lh};letter-spacing:${ls / 100}em;${tCase(s.case)}`; };
const tMeta = s => { const [sz, lh, ls, ps] = tVals(s); return `${esc(tFace(s).family)} · ${s.weight}<br>${sz}px · ${lh} · ${ls}%${ps ? ` · ${ps}px after` : ""}${s.case && s.case !== "none" ? ` · ${(CASES.find(c => c[0] === s.case) || [, ""])[1].toLowerCase()}` : ""}${s.ov && s.ov[S.hier] ? ' · <em class="ovr">size overridden</em>' : typeof s.step === "number" ? " · on scale" : ""}`; };
const tEditor = (s, i) => {
  const [sz, lh, ls, ps] = tVals(s), f = tFace(s), num = (k, v, l, step, unit) => `<label><span>${l}</span><span class="tin"><input type="number" data-tf="${k}" data-ti="${i}" value="${v}" step="${step}">${unit ? `<i>${unit}</i>` : ""}</span></label>`;
  return `<div class="ted">
    <label><span>Typeface</span><select data-tf="face" data-ti="${i}">${D.type.faces.map(x => `<option value="${x.id}" ${x.id === s.face ? "selected" : ""}>${esc(x.family)}</option>`).join("")}</select></label>
    <label><span>Weight</span><select data-tf="weight" data-ti="${i}">${f.weights.map(w => `<option value="${w}" ${+w === +s.weight ? "selected" : ""}>${w}</option>`).join("")}</select></label>
    ${num("size", sz, "Size", 1, "px")}${num("lh", lh, "Line height", .05, "")}${num("ls", ls, "Letter spacing", .5, "%")}${num("ps", ps, "Paragraph spacing", 1, "px")}
    <label><span>Case</span><select data-tf="case" data-ti="${i}">${CASES.map(([k, l]) => `<option value="${k}" ${k === (s.case || "none") ? "selected" : ""}>${l}</option>`).join("")}</select></label>
    <p>Editing the ${S.hier === "d" ? "desktop" : "mobile"} values. Switch above to edit the other size.${s.ov && s.ov[S.hier] ? ` <button class="btn-s" data-tunov="${i}">Reset size to scale</button>` : typeof s.step === "number" ? " Changing the size overrides the scale for this style." : ""}</p></div>`;
};
const tText = (s, i) => S.tText && S.tText[i] != null ? S.tText[i] : tSample(s, D.type.samples[s.role] || s.role);
const tRow = (s, i) => {
  const admin = S.view === "admin", open = admin && S.tEdit === i, ps = tVals(s)[3];
  return `<div class="r${open ? " open" : ""}" data-ti="${i}"><div><b>${esc(s.role)}</b><small id="tm-${i}">${tMeta(s)}</small>${admin ? `<button class="btn-s tedit" data-tedit="${i}">${open ? "Done" : "Edit"}</button>` : ""}</div>
    <div><div class="s" id="ts-${i}" style="${tStyle(s)}">${esc(tText(s, i))}</div></div>${open ? tEditor(s, i) : ""}</div>`;
};
B.hierarchy = () => `<div class="bar" style="gap:8px">${S.view === "admin" && S.typeEdited ? '<button class="btn-s" id="tReset">Reset styles</button>' : ""}<div class="tog" data-g="hier"><button data-v="d" aria-pressed="${S.hier === "d"}">Desktop · 1440</button><button data-v="m" aria-pressed="${S.hier === "m"}">Mobile · 393</button></div></div>${tScaleBar()}
  <div class="hier">${D.type.scale.map(tRow).join("")}</div>`;
const tApply = i => {
  const s = D.type.scale[i], el = $("#ts-" + i), m = $("#tm-" + i), sp = $("#tp-" + i), ps = tVals(s)[3]; if (!s) return;
  if (el) { el.setAttribute("style", tStyle(s)); if (document.activeElement !== el) el.textContent = tText(s, i); }
  if (m) m.innerHTML = tMeta(s);
  if (sp) { sp.style.height = ps + "px"; sp.style.display = ps ? "" : "none"; sp.firstElementChild.textContent = ps + "px"; }
};

B.traits = () => { const t = D.voice.traits[S.trait]; return `<div class="voice panel" style="padding:24px"><div class="names">${D.voice.traits.map((x, i) => `<button data-trait="${i}" aria-pressed="${i === S.trait}">${esc(x.name)}</button>`).join("")}</div>
  <div class="cols"><div><small>Overview</small>${esc(t.text)}</div><div><small>We are</small>${t.are.map(esc).join("<br>")}</div><div><small>We are not</small><span style="color:var(--mute)">${t.not.map(esc).join("<br>")}</span></div></div></div>`; };
B.dodont = () => `<div class="dd">${D.voice.dodont.map(x => `<div><h5>${esc(x.label)}</h5><div class="d"><small>Do</small><p>${esc(x.do)}</p></div><div class="n"><small>Don't</small><p>${esc(x.dont)}</p></div></div>`).join("")}</div>`;
/* imagery: layout follows each image — landscape spans 2 columns, square 1, tall cropped square, PNGs centred on white or a brand colour */
B.photos = () => `<div class="ims">${D.imagery.photos.map((x, i) => {
  const p = typeof x === "string" ? { alt: x, shape: i === 0 ? "landscape" : "square" } : x, sh = p.shape || "square";
  if (p.src) return `<figure class="im" data-i="${i}"><img src="${esc(p.src)}" alt="${esc(p.alt || "")}" loading="lazy"></figure>`;
  if (sh.startsWith("png")) return ""; /* PNG slots only show once an image is added */
  const cls = sh === "png-light" ? "png light" : sh;
  return `<figure class="im ${cls}" ${sh === "png-light" ? `style="background:${hex("core-deep")}"` : ""}><div class="phx"><span><b>${sh.startsWith("png") ? "PNG" : "Photo"}</b>${esc(p.alt || "")}</span></div></figure>`;
}).join("")}</div>`;
const imHex = (r, g, b) => "#" + [r, g, b].map(v => Math.round(v).toString(16).padStart(2, "0")).join("");
const imClassify = img => {
  const fig = img.closest(".im"); if (!fig || !img.naturalWidth) return;
  const isPng = /\.png($|[?#])/i.test(img.src) || img.src.startsWith("data:image/png"), r = img.naturalWidth / img.naturalHeight;
  fig.classList.remove("landscape", "square", "tall", "png", "light"); fig.style.background = "";
  if (!isPng) { fig.classList.add(r > 1.2 ? "landscape" : r < .85 ? "tall" : "square"); return; }
  fig.classList.add("png");
  try {
    const c = document.createElement("canvas"); c.width = c.height = 40; const x = c.getContext("2d"); x.drawImage(img, 0, 0, 40, 40);
    const px = x.getImageData(0, 0, 40, 40).data; let n = 0, R = 0, G = 0, B2 = 0;
    for (let k = 0; k < px.length; k += 4) if (px[k + 3] > 40) { n++; R += px[k]; G += px[k + 1]; B2 += px[k + 2]; }
    if (!n) return; const avg = imHex(R / n, G / n, B2 / n);
    if (ratio(avg, "#FFFFFF") < 1.8) { /* too light for white: use the brand colour with the most contrast */
      const hx = D.colours.map(c => c.hex), best = hx.find(h => ratio(avg, h) >= 4.5) || hx.sort((a, b) => ratio(avg, b) - ratio(avg, a))[0]; /* first palette colour (brand colours lead) with 4.5:1 contrast */
      fig.classList.add("light"); fig.style.background = best;
    }
  } catch (e) { /* cross-origin image without CORS: keep the white background */ }
};
document.addEventListener("load", e => { if (e.target.tagName === "IMG" && e.target.closest && e.target.closest(".im")) imClassify(e.target); }, true);
/* brand graphics: files are masks, recoloured from the palette */
const gmask = (src, colour, extra = "") => `<i class="gm" style="--lm:url('${esc(src)}');background:${hex(colour)};${extra}"></i>`;
B.illustrations = () => { const G = (D.graphics || {}).illustrations || []; if (!G.length) return "";
  return G.map(il => `<div class="grid g3 st gill">${(il.grounds || [["white", "core"]]).map(([bg, fg]) => `<figure class="gtile" style="background:${hex(bg)};${ratio(bg, "#FFFFFF") < 1.1 ? "box-shadow:inset 0 0 0 1px var(--line)" : ""}">${gmask(il.src, fg)}<figcaption style="color:${on(bg) === "#FFFFFF" ? "#ffffffcc" : "var(--mute)"}">${esc(C[fg] ? C[fg].name : fg)} on ${esc(C[bg] ? C[bg].name : bg)}</figcaption></figure>`).join("")}</div>${il.alt ? `<p class="cap"><span>${esc(il.alt)}</span></p>` : ""}`).join(""); };
B.brandIcons = () => { const I = (D.graphics || {}).icons || []; if (!I.length) return "";
  return `<div class="gicons">${[["white", "core"], ["core-deep", "core-tint"]].map(([bg, fg]) => `<div class="gtile" style="background:${hex(bg)};${bg === "white" ? "box-shadow:inset 0 0 0 1px var(--line)" : ""}"><div class="gir">${I.map(x => `<span title="${esc(x.name)}">${gmask(x.src, fg, "width:56px;height:56px")}<small style="color:${on(bg) === "#FFFFFF" ? "#ffffffcc" : "var(--mute)"}">${esc(x.name)}</small></span>`).join("")}</div></div>`).join("")}</div>`; };
B.motifs = () => { const M = (D.graphics || {}).motifs || []; if (!M.length) return "";
  return `<div class="grid g3 st">${M.map(m => m.src ? `<figure class="gtile gmot" style="background:${hex(m.ground || "core-deep")}">${gmask(m.src, m.colour || "white", `opacity:${m.opacity == null ? 1 : m.opacity};position:absolute;right:-18%;bottom:-24%;width:120%;height:120%`)}<figcaption style="color:${on(m.ground || "core-deep") === "#FFFFFF" ? "#fff" : "var(--ink)"}"><b>${esc(m.name)}</b>${esc(m.use || "")}</figcaption></figure>`
    : `<figure class="gtile gph"><div class="phx"><span><b>${esc(m.name)}</b>${esc(m.use || "")}</span></div></figure>`).join("")}</div>`; };
B.video = () => `<div class="ims">${D.imagery.video.map(x => {
  const v = typeof x === "string" ? { alt: x, shape: "landscape" } : x, sh = v.shape || "landscape";
  if (v.src) return `<figure class="im ${sh}"><video src="${esc(v.src)}"${v.poster ? ` poster="${esc(v.poster)}"` : ""} controls playsinline preload="metadata" aria-label="${esc(v.alt || "")}"></video></figure>`;
  return `<figure class="im ${sh}"><div class="phx"><span><b>Video</b>${esc(v.alt || "")}</span></div></figure>`;
}).join("")}</div>`;
/* same layout rules as photos: wide video spans both columns, square or vertical sits in one */
document.addEventListener("loadedmetadata", e => { const t = e.target; if (t.tagName !== "VIDEO" || !t.videoWidth) return; const f = t.closest(".im"); if (!f) return; const r = t.videoWidth / t.videoHeight; f.classList.remove("landscape", "square", "tall"); f.classList.add(r > 1.2 ? "landscape" : r < .85 ? "tall" : "square"); }, true);

/* Theme stroke: the divider colour used to separate or group content on that theme. Set t.stroke (palette id or colour) to customise per client;
   otherwise it is a light line against the background: 10% black on light grounds, 18% white on dark or photo grounds. */
const thStroke = t => t.stroke ? (/^(#|rgb)/.test(String(t.stroke)) ? t.stroke : hex(t.stroke)) : (t.bg === "image" || lum(hex(t.bg)) < .35 ? "#ffffff2e" : "#0000001a");
const thBg = t => t.bg === "image" ? `linear-gradient(#000000${Math.round(t.overlay * 2.55).toString(16).padStart(2, "0")},#000000${Math.round(t.overlay * 2.55).toString(16).padStart(2, "0")}),linear-gradient(150deg,#9a9a9a,#555)` : hex(t.bg);
/* static date picker spec: current month, today outlined, a selected day filled in the core colour */
const dpSel = () => { const d = new Date(); d.setDate(d.getDate() + 3); return d; };
const datePicker = () => {
  const now = new Date(), sel = dpSel(), y = sel.getFullYear(), m = sel.getMonth(), first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate(), lead = (first.getDay() + 6) % 7;
  const cells = Array.from({ length: lead }, () => "<span></span>").concat(Array.from({ length: days }, (_, i) => { const d = i + 1, isT = d === now.getDate() && m === now.getMonth() && y === now.getFullYear(), isS = d === sel.getDate(), past = new Date(y, m, d) < new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return `<span class="${isS ? "sel" : ""}${isT ? " today" : ""}${past ? " past" : ""}" ${isS ? 'style="background:var(--primary,#FF001C);color:var(--primary-foreground,#fff)"' : isT ? 'style="box-shadow:inset 0 0 0 1.5px var(--primary,#FF001C)"' : ""}>${d}</span>`; }));
  return `<div class="dp" aria-hidden="true"><div class="dph"><button tabindex="-1">‹</button><b>${sel.toLocaleDateString("en-AU", { month: "long", year: "numeric" })}</b><button tabindex="-1">›</button></div><div class="dpg">${["M", "T", "W", "T", "F", "S", "S"].map(x => `<i>${x}</i>`).join("")}${cells.join("")}</div></div><small>Past dates are greyed out. Today is outlined; the chosen date is filled.</small>`;
};
/* ---------- Foundational UI (Basecoat structure, brand tokens) ----------
   Roles use Basecoat / shadcn/ui names. Every UI block renders inside .ui with these roles set as CSS variables
   for the chosen theme, so buttons, fields, badges, alerts, tabs and the components built from them all follow. */
const RB = () => D.radiusBase != null ? D.radiusBase : 8;
const radPx = r => r.v != null ? r.v : Math.max(0, RB() + (r.calc || 0));
const thOf = id => D.themes.find(x => x.id === id) || D.themes[0];
const darkBg = t => t.bg === "image" || on(t.bg) === "#FFFFFF";
const mixHex = (a, b, p) => { const A = hex(a), Bh = hex(b), c = i => Math.round(parseInt(A.substr(i, 2), 16) * p / 100 + parseInt(Bh.substr(i, 2), 16) * (1 - p / 100)); return "#" + [1, 3, 5].map(i => c(i).toString(16).padStart(2, "0")).join("").toUpperCase(); };
const ROLE_MIX = { muted: 8, "muted-foreground": 75, accent: 12, border: 20, input: 55 };
const roleOf = n => ((D.tokens || {}).roles || []).find(r => r.token === n);
const roleHex = (n, t) => { const r = roleOf(n); if (!r) return null; if (t && t.roles && t.roles[n]) return hex(t.roles[n]);
  if (r.from) { if (r.from === "bg") return t.bg === "image" ? "#474747" : hex(t.bg); const [k, i] = r.from.split("."); return hex(i != null ? t[k][+i] : t[k]); }
  if (t.id === "light" || t.id === "dark") return hex(r[t.id]);
  if (ROLE_MIX[n] != null) return mixHex(roleHex("foreground", t), roleHex("background", t), ROLE_MIX[n]);
  return hex(darkBg(t) ? r.dark : r.light); };
const UIR = ["background", "foreground", "primary", "primary-foreground", "secondary", "secondary-foreground", "muted", "muted-foreground", "accent", "accent-foreground", "destructive", "border", "input", "ring", "link", "highlight"];
const bSize = id => D.buttons.sizes.find(z => z.id === id) || D.buttons.sizes[0];
/* micro heading style: badges and other small labels default to it */
const mhVars = () => { const s = D.type.scale.find(x => x.role === "Micro heading"); if (!s) return ""; const f = tFace(s), v = tVals2(s, "d"); return `;--mh-font:${f.css};--mh-size:${Math.max(12, v[0])}px;--mh-weight:${s.weight};--mh-ls:${v[2] / 100}em;--mh-case:${s.case === "upper" ? "uppercase" : s.case === "title" ? "capitalize" : "none"}`; };
const btnVars = () => { const s = D.type.scale.find(x => x.role === "Button"); if (!s) return ""; const f = tFace(s), v = tVals2(s, "d"); return `;--btn-font:${f.css};--btn-weight:${s.weight};--btn-ls:${(v[2] || 0) / 100}em;--btn-case:${s.case === "upper" ? "uppercase" : s.case === "title" ? "capitalize" : "none"}`; };
const shapeVars = () => { const b = D.badges || {}, a = D.alerts || {}, q = D.disclosure || {}, out = [];
  if (b.radius != null) out.push(`--badge-r:${b.radius >= 999 ? "999px" : b.radius + "px"}`);
  Object.entries(b.variants || {}).forEach(([k, [bg, fg]]) => { if (bg) out.push(`--badge-${k}-bg:${hex(bg)}`); if (fg) out.push(`--badge-${k}-fg:${hex(fg)}`); });
  if (a.radius != null) out.push(`--alert-r:${a.radius}px`); if (a.titleFace) out.push(`--alert-tf:${faceCss(a.titleFace)}`);
  if (q.face) out.push(`--disc-f:${faceCss(q.face)}`); if (q.tabRadius != null) out.push(`--tab-r:${q.tabRadius}px`);
  const lk = D.links || {}; if (lk.face) out.push(`--link-f:${faceCss(lk.face)}`); if (lk.weight) out.push(`--link-w:${lk.weight}`); if (lk.navWeight) out.push(`--link-nw:${lk.navWeight}`); if (lk.navSize) out.push(`--link-ns:${lk.navSize}px`);
  return out.length ? ";" + out.join(";") : ""; };
const uiVars = t => { const d = bSize("default"), s = bSize("sm"), F = D.fields || {};
  return UIR.map(n => `--${n}:${roleHex(n, t)}`).join(";") + mhVars() + btnVars() + shapeVars() + ";" + moVars() + `;--radius:${RB()}px;--btn-r:${D.buttons.radius >= 999 ? "999px" : D.buttons.radius + "px"};--bh:${d.h}px;--bpx:${d.px || 24}px;--bt:${d.text || 16}px;--bh-sm:${s.h}px;--bpx-sm:${s.px || 18}px;--bt-sm:${s.text || 14}px;--fh:${F.h || 52}px;--ft:${F.text || 16}px;--ck:${F.check || 20}px;--sw:${F.switchW || 40}px;--swh:${F.switchH || 24}px` + accBcVars() + `;--stroke:${thStroke(t)}`; };
/* Accordion and breadcrumb tokens (Foundations): D.accordion {text, answer, weight, pad}; D.breadcrumbs {sep: "chevron" | "dash" | "slash", underline} */
const accBcVars = () => { const A = D.accordion || {}, R = D.breadcrumbs || {}, sep = { dash: "'—'", slash: "'/'" }[R.sep]; return (A.text ? `;--acc-t:${A.text}px` : "") + (A.answer ? `;--acc-at:${A.answer}px` : "") + (A.weight ? `;--acc-w:${A.weight}` : "") + (A.pad ? `;--acc-py:${A.pad}px` : "") + (sep ? `;--bc-sep:${sep};--bc-svg:none` : "") + (R.underline ? ";--bc-ul:underline" : "") + alVars(); };
/* Arrow links tokens (Foundations): D.arrowLinks { face: "mono" | "body" | "heading", text, weight, pad } */
const alVars = () => { const A = D.arrowLinks || {}, f = A.face && ((D.type || {}).faces || []).find(x => x.id === A.face); return (f ? `;--al-f:${f.css}` : "") + (A.text ? `;--al-t:${A.text}px` : "") + (A.weight ? `;--al-w:${A.weight}` : "") + (A.pad ? `;--al-py:${A.pad}px` : ""); };
const uiPick = (t, extra = "") => `<div class="bgsel">${extra}<div class="bgdd"><button class="bgbtn" data-bgopen aria-haspopup="listbox" aria-expanded="false" aria-label="Background: ${esc(t.name)}"><i style="background:${thBg(t)}"></i><span>${esc(t.name)} background</span>${ic.chev}</button>
  <div class="bglist" role="listbox" hidden>${D.themes.map(x => `<button role="option" data-btnth="${x.id}" aria-selected="${x.id === t.id}"><i style="background:${thBg(x)}"></i><span>${esc(x.name)}</span>${x.id === t.id ? '<b>✓</b>' : ""}</button>`).join("")}</div></div></div>`;
/* one background picker, shared by every UI block on the page */
const uiWrap = (kind, body, cap, pad, extra) => { const t = thOf(S.btnTheme);
  return `<div data-uiblk="${kind}">${uiPick(t, extra ? extra() : "")}<div class="ui uipanel" style="${uiVars(t)};background:${thBg(t)};${t.bg === "white" ? "box-shadow:inset 0 0 0 1px var(--line);" : ""}${pad ? "padding:" + pad : ""}">${body(t)}</div>${cap ? `<p class="cap"><span>${cap}</span></p>` : ""}</div>`; };
const uiBtn = (v, st, label, size, sty) => { const cls = st && st !== "Default" ? " is-" + st.toLowerCase() : "", a = `class="btn${cls}" data-variant="${v}"${size && size !== "default" ? ` data-size="${size}"` : ""}${sty ? ` style="${sty}"` : ""}`;
  return !st || st === "Default" ? `<button type="button" ${a}>${label}</button>` : `<span ${a}${st === "Disabled" ? ' aria-disabled="true"' : ""}>${label}</span>`; };
const btnIc = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';
B.uiBase = () => { const b = D.base || {}; if (!b.name) return "";
  return `<div class="ubase"><div><small>Base library</small><b>${esc(b.name)}${b.style ? ` · ${esc(b.style)} style` : ""}</b><span>${esc(b.note || "")}</span></div>
  <div class="ubl">${b.url ? `<a class="btn-s" href="${esc(b.url)}" target="_blank" rel="noopener">${ic.ext}Docs</a>` : ""}${b.repo ? `<a class="btn-s" href="${esc(b.repo)}" target="_blank" rel="noopener">${ic.ext}Source</a>` : ""}<span class="chip">${esc(b.licence || "")} licence</span></div></div>`; };
/* Buttons preview controls, inline with the background picker: Preview (desktop or mobile) always; Size only when the project has more than one button size (a smaller "sm" and/or larger "lg").
   A size may carry mobile values as m: { h, px, text }; without them mobile uses the desktop values. */
/* no label before the dropdown: the shown value says what it sets (e.g. "Mobile preview", "Small size · 44px") */
const ddPick = (label, key, opts, cur) => { const c = opts.find(o => o[0] === cur) || opts[0];
  return `<div class="bgdd"><button class="bgbtn bgbtn-s" data-bgopen aria-haspopup="listbox" aria-expanded="false" aria-label="${label}: ${esc(c[1])}"><span>${esc(c[1])}</span>${ic.chev}</button>
  <div class="bglist" role="listbox" hidden>${opts.map(([v, n]) => `<button role="option" data-bpick="${key}:${v}" aria-selected="${v === c[0]}"><span>${esc(n)}</span>${v === c[0] ? '<b>✓</b>' : ""}</button>`).join("")}</div></div>`; };
const bDims = (z, mob) => { const m = (mob && z.m) || {}; return { h: m.h || z.h, px: m.px || z.px || 24, text: m.text || z.text || 16 }; };
const bVarsOf = d => `--bh:${d.h}px;--bpx:${d.px}px;--bt:${d.text}px`;
const bSizesSorted = () => [...D.buttons.sizes].sort((a, b) => b.h - a.h);
const btnPickers = () => { const Z = bSizesSorted();
  return ddPick("Preview", "btnView", [["d", "Desktop preview"], ["m", "Mobile preview"]], S.btnView || "d") + (Z.length > 1 ? ddPick("Size", "btnSize", Z.map(z => [z.id, `${z.name} size · ${bDims(z, S.btnView === "m").h}px`]), S.btnSize || "default") : ""); };
B.buttons = () => uiWrap("buttons", t => {
  const mob = S.btnView === "m", multi = D.buttons.sizes.length > 1, sz = multi ? bSize(S.btnSize || "default") : bSize("default");
  const states = ["Default", "Hover", "Focus", "Disabled"], V = D.buttons.variants || [{ id: "primary", name: "Primary" }, { id: "secondary", name: "Secondary" }];
  const head = s => mob && s === "Hover" ? `<span class="h">Hover<small class="nohv-n">None on touch screens</small></span>` : `<span class="h">${s}</span>`;
  const cell = (v, s, label = "Book a call", size) => mob && s === "Hover" ? `<span class="nohv" aria-label="No hover state on mobile">–</span>` : uiBtn(v, s, label, size);
  return `<div class="ubtn"><div style="display:contents;${bVarsOf(bDims(sz, mob))}"><div class="brow"><span class="h h0"></span>${states.map(head).join("")}</div>
    ${V.map(v => `<div class="brow" title="${esc(v.use || "")}"><span class="h h0">${esc(v.name)}</span>${states.map(s => cell(v.id, s)).join("")}</div>`).join("")}
    <div class="brow" title="Icon-only actions. Square, at the chosen size."><span class="h h0">Icon only</span>${states.map(s => cell("outline", s, btnIc, "icon")).join("")}</div></div></div>`;
}, `Variants, states and markup follow Basecoat (<code>.btn</code> with <code>data-variant</code> and <code>data-size</code>). Colours come from the chosen background's theme. Size and Preview change only height, padding and text size; the styling stays the same. Mobile has no hover state, so that column is empty in the mobile preview. Disabled drops the whole button to 50% opacity. Focus is a 2px ring in the ring colour with a brand halo outside it.${moEase("bounce") ? " Primary and secondary hover swap colours and grow slightly with Bounce easing." : ""}`, "", btnPickers);
B.links = () => uiWrap("links", () => `<div class="ulinks">
  <p>Inline links sit inside paragraphs, like this <a href="#foundations" class="ilink">link to our services</a>, set in the bold weight so they stand out from the text around them.</p>
  <div class="row">${uiBtn("link", "Default", `Learn more ${btnIc}`)}${uiBtn("link", "Hover", "View all projects")}<a href="#foundations" class="nlink">Navigation link</a></div>
  <p class="cap" style="margin:0"><span>Open links are the Basecoat link button: they read as text, underline on hover and keep a full-size tap target.</span></p></div>`);
/* Breadcrumbs: Basecoat/shadcn breadcrumb (nav > ol > li, chevron separators, current page as plain text with aria-current). Trail comes from D.breadcrumbs.sample. */
const bcSep = '<li class="bc-sep" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg></li>';
const bcTrail = (items, collapse) => { const L = collapse && items.length > 3 ? [items[0], null, ...items.slice(-2)] : items;
  return `<nav aria-label="Breadcrumb"><ol class="bcrumb">${L.map((t, i) => (i ? bcSep : "") + (t === null ? '<li><span class="bc-more" aria-label="More pages">…</span></li>' : i === L.length - 1 ? `<li><span aria-current="page">${esc(t)}</span></li>` : `<li><a href="#foundations">${esc(t)}</a></li>`)).join("")}</ol></nav>`; };
B.breadcrumbs = () => { const smp = ((D.breadcrumbs || {}).sample) || ["Home", "Services", "Service name"], deep = smp.length > 3 ? smp : [smp[0], ...smp.slice(1, -1), "Category", smp[smp.length - 1]];
  return uiWrap("breadcrumbs", () => `<div class="ubc">
  <div><small class="h">Standard</small>${bcTrail(smp)}</div>
  <div><small class="h">Deep page, collapsed on mobile</small>${bcTrail(deep, true)}</div>
  <p class="cap" style="margin:0"><span>Breadcrumbs sit above the page title on every page below the top level. Earlier pages are links in the muted text colour; the current page is plain text in the body colour and is never a link. Trails longer than three steps collapse the middle steps to an ellipsis on mobile. Mark up as <code>nav aria-label="Breadcrumb"</code> with an ordered list, and add BreadcrumbList structured data.</span></p></div>`); };
const alArrow = '<svg viewBox="0 0 32 12" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M0 6h30m-5-5 5 5-5 5"/></svg>';
B.arrowlinks = () => { const L = ((D.arrowLinks || {}).sample) || ["Service one", "Service two", "Service three", "Service four"];
  return uiWrap("arrowlinks", () => `<div class="ubc"><ul class="alist" style="max-width:520px">${L.map(t => `<li><a class="alink" href="#foundations" data-noop>${esc(t)}${alArrow}</a></li>`).join("")}</ul>
  <p class="cap" style="margin:0"><span>A list of links that each open another page. The right-pointing arrow always means "go to a page", so it never sits on something that opens in place: accordions use up and down chevrons or plus and minus. Mark up as a <code>ul class="alist"</code> of <code>a class="alink"</code>; the arrow moves 4px on hover.</span></p></div>`); };
B.fields = () => uiWrap("fields", () => `<div class="uform">
  <div class="field"><label for="f1">Full name</label><input id="f1" class="input" placeholder="Jane Smith"></div>
  <div class="field"><label for="f2">Email (focused)</label><input id="f2" class="input is-focus" value="jane@example.com"></div>
  <div class="field"><label for="f3">Phone (error)</label><input id="f3" class="input" value="0400 12" aria-invalid="true" aria-describedby="f3e"><p role="alert" id="f3e">Enter a full mobile number, like 0400 123 456.</p></div>
  <div class="field"><label for="f4">Service</label><span class="selw"><select id="f4" class="select"><option>Choose a service</option><option>Service A</option></select>${ic.chev}</span><p>Descriptions sit below the field in small text.</p></div>
  <div class="field" style="grid-column:1/-1"><label for="f5">Message</label><textarea id="f5" class="textarea" placeholder="How can we help?"></textarea></div>
  <fieldset class="field fieldset"><legend>Interests (checkboxes)</legend>
    <label class="choice"><input type="checkbox" class="input" checked> Web design</label>
    <label class="choice"><input type="checkbox" class="input"> SEO</label>
    <label class="choice"><input type="checkbox" class="input" checked> Content</label>
    <label class="choice" data-disabled><input type="checkbox" class="input" disabled> Not available</label><p>Pick as many as apply.</p></fieldset>
  <fieldset class="field fieldset" role="radiogroup"><legend>Preferred contact (radio buttons)</legend>
    <label class="choice"><input type="radio" class="input" name="rc" checked> Email</label>
    <label class="choice"><input type="radio" class="input" name="rc"> Phone</label>
    <label class="choice"><input type="radio" class="input" name="rc"> SMS</label>
    <label class="choice" data-disabled><input type="radio" class="input" name="rc" disabled> Post (unavailable)</label><p>Choose one.</p></fieldset>
  <div class="field"><label for="f6">Preferred date (date picker)</label><span class="dpi"><input id="f6" class="input" value="${dpSel().toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" })}" readonly><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg></span>${datePicker()}</div>
  <div class="field"><span class="lab">Switches</span>
    <label class="choice"><input type="checkbox" role="switch" class="input" checked> Email me updates</label>
    <label class="choice"><input type="checkbox" role="switch" class="input"> Text me reminders</label>
    <label class="choice"><input type="checkbox" class="input" checked> I agree to the privacy policy</label></div></div>`,
  "Basecoat field anatomy: <code>.field</code> holds the label, control, description and an error with <code>role=\"alert\"</code>. Field borders use the input colour, which is kept at 3:1 or more against the background.");
B.badges = () => uiWrap("badges", () => { const V = [["primary", "New"], ["secondary", "Workshop"], ["outline", "6 weeks"], ["destructive", "Sold out"]];
  return `<div class="row">${V.map(([v, l]) => `<span class="badge" data-variant="${v}">${l}</span>`).join("")}<span class="badge" data-variant="outline"><i class="dot" style="background:${hex(((D.tokens.feedback || []).find(f => f.id === "success") || {}).line || "#1F7A4D")}"></i>Open</span></div>`; },
  `Primary, secondary, outline and destructive, as in Basecoat. ${(D.badges || {}).radius === 0 ? "Square corners, so they never read as the round buttons" : "Fully rounded"}${(D.badges || {}).variants ? ", filled from the secondary palette" : ""}. At least 36px tall, and set in the Micro heading style from Typography so they stay legible.`);
B.alerts = () => uiWrap("alerts", () => { const I = { success: '<path d="m5 12 5 5 9-10"/>', warning: '<path d="M12 4 2.5 20h19L12 4Zm0 6v4m0 3v.5"/>', error: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6m0 3v.5"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-9v.5"/>' };
  return `<div class="ualerts"><div class="alert">${'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + I.info + "</svg>"}<strong>Default alert</strong><p>Neutral information that sits in the flow of the page.</p></div>
  ${((D.tokens || {}).feedback || []).map(f => `<div class="alert" data-variant="${f.id}" style="background:${hex(f.bg)};color:${hex(f.fg)};border-color:${hex(f.line)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${I[f.id] || I.info}</svg><strong>${esc(f.name)}</strong><p>${esc(f.sample)}</p></div>`).join("")}</div>`; },
  "Basecoat ships default and destructive alerts. Success, warning and info are hub additions using the feedback colours from Tokens.");
/* motion tokens from the Motion page, so tabs and accordions move the way the brand says they should */
const moMs = n => ((((D.motion || {}).durations) || []).find(d => d.name.toLowerCase() === n) || {}).ms;
const moEase = n => ((((D.motion || {}).easing) || []).find(d => d.name.toLowerCase() === n) || {}).v;
const moVars = () => `--mo-fast:${moMs("fast") || 150}ms;--mo-base:${moMs("base") || 250}ms;--mo-slow:${moMs("slow") || 400}ms;--ease-std:${moEase("standard") || "ease-out"};--ease-exit:${moEase("exit") || "ease-in"};--ease-bounce:${moEase("bounce") || moEase("standard") || "ease-out"}`;
const moNote = () => `Motion: Base ${moMs("base") || 250}ms with Standard easing (<code>${esc(moEase("standard") || "ease-out")}</code>) on the way in${moEase("exit") ? `, Exit easing (<code>${esc(moEase("exit"))}</code>) on the way out` : ""}. Fast ${moMs("fast") || 150}ms for hover and colour changes. With reduced motion on, changes are instant.`;
B.tabs = () => uiWrap("tabs", () => `<div class="udisc" style="${moVars()}"><div class="tabs" data-tabs><div role="tablist" aria-label="Tab example">${["Overview", "Pricing", "Reviews"].map((x, i) => `<button type="button" role="tab" aria-selected="${!i}" data-tab="${i}">${x}</button>`).join("")}</div>
  ${["What the course covers and who it's for.", "Prices, payment plans and what's included.", "What past students say."].map((x, i) => `<div role="tabpanel"${i ? " hidden" : ""}>${x}</div>`).join("")}</div>
  <div class="tabs" data-tabs><div role="tablist" data-variant="line" aria-label="Line tab example">${["Desktop", "Mobile"].map((x, i) => `<button type="button" role="tab" aria-selected="${!i}" data-tab="${i}">${x}</button>`).join("")}</div><div role="tabpanel">Line tabs suit page-level switches.</div><div role="tabpanel" hidden>They take less visual weight than the filled bar.</div></div></div>`,
  `Tabs use Basecoat's markup: <code>role="tablist"</code> buttons and <code>role="tabpanel"</code> panels. The selected tab's fill or underline slides to its new position${moEase("bounce") ? " with Bounce easing, overshooting a touch before it settles" : ""}, and the new panel fades and rises into place. ${moNote()}`);
B.accordion = () => uiWrap("accordion", () => `<div class="udisc" style="${moVars()}"><div class="accordion">${[["How long does it take?", "Most projects run eight to twelve weeks from kickoff."], ["What does it cost?", "It depends on scope. We'll quote after a short call."], ["Can we update it ourselves?", "Yes. Every page is editable in the CMS."]].map(([q, a], i) => `<details name="faq-demo"${i ? "" : " open"}><summary>${q}${ic.chev}</summary><div>${a}</div></details>`).join("")}</div></div>`,
  `The accordion uses native <code>&lt;details&gt;</code>, so content stays readable without JavaScript and to search crawlers. Only one panel is open at a time: opening one closes the other at the same moment, with the same duration and easing, so the two read as one movement. The chevron turns with them. Duration ${moMs("base") || 250}ms, easing Standard (<code>${esc(moEase("standard") || "ease-out")}</code>) both ways. With reduced motion on, changes are instant.`);
B.disclosure = () => B.tabs() + B.accordion();
/* tab indicator: one pill/underline that slides between tabs */
const tabInd = (w, instant) => { const list = w.querySelector('[role="tablist"]'), sel = list && list.querySelector('[aria-selected="true"]'); if (!sel) return; let ind = list.querySelector(".tind"); if (!ind) { ind = document.createElement("i"); ind.className = "tind"; ind.setAttribute("aria-hidden", "true"); list.prepend(ind); instant = true; }
  if (instant) ind.style.transition = "none"; ind.style.width = sel.offsetWidth + "px"; ind.style.height = sel.offsetHeight + "px"; ind.style.transform = `translate(${sel.offsetLeft}px,${sel.offsetTop}px)`; if (instant) { ind.offsetWidth; ind.style.transition = ""; } };
const tabsInit = () => document.querySelectorAll(".ui [data-tabs]").forEach(w => tabInd(w, true));
new MutationObserver(() => requestAnimationFrame(tabsInit)).observe(document.body, { childList: true, subtree: true });
window.addEventListener("resize", tabsInit);
const reduceMo = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/* accordion: one panel open at a time. Opening one closes the other at the same moment, with the same duration and easing,
   so the two movements read as one. Duration and easing come from the Motion page (Base, Standard). */
const accAnim = (d, open, ms, ez) => { const body = d.querySelector(":scope > div"); if (!body) return; if (d._anim) { d._anim.cancel(); d._anim = null; }
  if (open) { d.open = true; d.classList.remove("closing"); }
  const h = body.scrollHeight; d.classList.toggle("closing", !open);
  const kf = [{ height: "0px", opacity: 0, paddingBottom: "0px" }, { height: h + "px", opacity: 1, paddingBottom: getComputedStyle(body).paddingBottom }];
  const an = body.animate(open ? kf : [...kf].reverse(), { duration: ms, easing: ez }); body.style.overflow = "hidden"; d._anim = an;
  an.onfinish = () => { body.style.overflow = ""; d._anim = null; if (!open) { d.open = false; d.classList.remove("closing"); } }; };
document.addEventListener("click", e => { const s = e.target.closest && e.target.closest(".ui .accordion summary"); if (!s) return; const d = s.parentElement, acc = d.closest(".accordion");
  e.preventDefault(); const opening = !d.open || d.classList.contains("closing"), others = acc ? [...acc.querySelectorAll(":scope > details")].filter(x => x !== d && x.open && !x.classList.contains("closing")) : [];
  if (reduceMo() || !Element.prototype.animate) { others.forEach(x => { x.open = false; }); d.open = opening; return; }
  const cs = getComputedStyle(d), ms = parseFloat(cs.getPropertyValue("--mo-base")) || 250, ez = cs.getPropertyValue("--ease-std").trim() || "ease-in-out";
  /* the native name attribute keeps one-open-at-a-time without JavaScript; lift it while animating so the closing panel isn't snapped shut */
  const all = acc ? [...acc.querySelectorAll(":scope > details")] : [d], nm = all.map(x => x.getAttribute("name")); all.forEach(x => x.removeAttribute("name"));
  if (opening) others.forEach(x => accAnim(x, false, ms, ez)); accAnim(d, opening, ms, ez);
  clearTimeout(acc && acc._nt); const t = setTimeout(() => all.forEach((x, k) => { if (nm[k]) x.setAttribute("name", nm[k]); }), ms + 60); if (acc) acc._nt = t; });
B.spacing = () => `<div class="sp"${C.core && !D.meta.sample ? ` style="--sp-c:${hex("core")}"` : ""}>${D.spacing.map(v => `<div><span>${v}px</span><i style="width:${v / D.spacing[D.spacing.length - 1] * 100}%"></i></div>`).join("")}</div>`;
B.radius = () => `<div class="rad">${D.radius.map(r => { const v = radPx(r); return `<div><i style="border-top-left-radius:${Math.min(v, 72)}px"></i><span><code>radius-${esc(r.name)}</code><b>${v >= 999 ? "Pill" : v + "px"}</b><small>${r.calc != null ? (r.calc ? `base ${r.calc > 0 ? "+" : "−"} ${Math.abs(r.calc)}` : "base") : "buttons, badges"}</small></span></div>`; }).join("")}</div><p class="cap"><span>Basecoat derives every radius from one base value (now ${RB()}px). Change the base and fields, cards, alerts and tabs all follow.</span></p>`;
const bpRange = b => b.max == null ? `${b.min}px and up` : `${b.min}–${b.max}px`;
B.breakpoints = () => { const bps = D.breakpoints || [], top = Math.max(1800, ...bps.map(b => (b.maxWidth || 0) + 200)), ex = D.maxWidthExceptions || [];
  /* nested, centred bands like the device-mode bar in Chrome DevTools: desktop body max-width outside, tablet inside it, mobile in the middle */
  const outer = (bps.find(b => b.maxWidth) || {}).maxWidth || top, bands = [...bps.filter(b => b.max != null).map(b => ({ n: b.name, w: b.max })), { n: (bps.find(b => b.maxWidth) || bps[bps.length - 1] || {}).name || "Desktop", w: outer, mx: true }].sort((x, y) => y.w - x.w);
  const bar = `<div class="bpbar" aria-hidden="true" style="--bp-c:${C.core && !D.meta.sample ? hex("core") : "#141414"}">${bands.map((b, k) => { const inner = bands[k + 1], pct = b.w / outer * 100, lab = esc(b.n), side = inner ? (100 - inner.w / b.w * 100) / 2 : 100;
    return `<span class="bpband" style="width:${pct}%;--o:${.35 + k * .3}"><b style="width:${side}%">${lab}</b>${inner ? `<b class="r" style="width:${side}%">${lab}</b>` : ""}</span>`; }).join("")}</div>
  <div class="bpruler" aria-hidden="true">${bands.map(b => { const h = b.w / outer * 50; return `<span style="left:${50 - h}%">${b.mx ? "" : ""}</span><span style="left:${50 + h}%"><em>${b.w}px${b.mx ? " max" : ""}</em></span>`; }).join("")}</div>`;
  const rows = bps.map(b => `<div><b>${bpRange(b)}</b><span><strong style="font-weight:500">${esc(b.name)}</strong><span class="bpfacts">${b.design ? `<em>Design at ${b.design}px</em>` : "<em>No design frame</em>"}${b.maxWidth ? `<em>Body max-width ${b.maxWidth}px</em>` : ""}</span><span style="color:var(--mute)">${esc(b.note || "")}</span></span></div>`).join("");
  const exs = ex.length ? `<h3 class="bph">Max-width exceptions</h3><p class="bpsub">Allowed to run past the body max-width. Decided client by client, so confirm them when each design system is set up.</p><div class="bp">${ex.map(x => `<div><b class="bpx">100% wide</b><span><strong style="font-weight:500">${esc(x.t)}</strong><br><span style="color:var(--mute)">${esc(x.d)}</span></span></div>`).join("")}</div>` : "";
  return `${bar}<div class="bp">${rows}</div>${exs}`; };
/* component library: each thumbnail is a live mini-render using the current design system tokens */
const cpTok = (thId) => { const h = D.type.faces[0], b = D.type.faces[1] || h, lt = (thId && D.themes.find(t => t.id === thId)) || D.themes.find(t => t.id === "light") || D.themes[0];
  return { H: h.css, B: b.css, hw: (D.type.scale.find(s => s.role === "H1") || {}).weight || 400, core: hex("core"), deep: hex("core-deep"), tint: hex("core-tint"), acc: hex("accent"), accT: hex("accent-tint"), ink: hex("ink"), mute: hex("stone"), mist: hex("mist"), p1: hex(lt.primary[0]), p1t: hex(lt.primary[1]), p2: hex(lt.secondary[0]), p2t: hex(lt.secondary[1]), r: D.buttons.radius >= 999 ? "999px" : D.buttons.radius + "px", inp: roleHex("input", lt), ring: roleHex("ring", lt), bd: roleHex("border", lt), fr: `calc(${radPx(D.radius.find(r => r.name === "md") || { calc: -2 })} / 14.4 * 1cqw)` }; };
const CP = {
  /* Long form content block: sticky anchor links left (active indicator), sections right */
  longform: k => `<div class="cv-pad" style="display:grid;grid-template-columns:28cqw 1fr;gap:3cqw;align-items:start"><div style="display:grid;gap:1.2cqw;border-left:1px solid #0002;padding-left:2cqw"><span class="cv-p" style="font-size:1.2cqw;letter-spacing:.15em;text-transform:uppercase;margin:0 0 .6cqw">On this page</span>${["About us", "Our approach", "Our story", "Our team"].map((t, i) => `<span class="cv-p" style="margin:0;font-size:1.5cqw;${i ? "" : `color:${k.ink};font-weight:600;box-shadow:-2.2cqw 0 0 -1.9cqw ${k.ink}`}">${t}</span>`).join("")}</div><div style="display:grid;gap:2.4cqw"><b class="cv-h" style="font-size:3cqw">About the business</b><span class="cv-p">A paragraph of long-form content, set in the body style.</span><span class="cv-row"><span class="cv-btn" style="background:${k.p1};color:${k.p1t}">Section action</span></span><span class="cv-ph" style="aspect-ratio:784/500">Full-width image</span><b class="cv-h" style="font-size:3cqw">Our story</b><span class="cv-p">Another section, with its own anchor.</span></div></div>`,
  /* Text block: v.width narrow|medium|wide|full, v.style h3..h6|lead|body, v.align left|center|right */
  textblock: (k, v = {}) => { const w = { narrow: 39, medium: 47, wide: 62, full: 100 }[v.width || "medium"] || 47, fs = { h3: 3.4, h4: 2.8, h5: 2.3, h6: 1.9, lead: 1.6, body: 1.35 }[v.style || "h4"] || 2.8, hd = /^h/.test(v.style || "h4"), al = v.align || "left";
    return `<div class="cv-pad" style="align-self:center;width:100%;box-sizing:border-box"><span class="${hd ? "cv-h" : "cv-p"}" style="display:block;max-width:${w}cqw;text-align:${al};font-size:${fs}cqw;line-height:${hd ? 1.25 : 1.6};margin:${al === "center" ? "0 auto" : al === "right" ? "0 0 0 auto" : "0"}">From everyday care to full plans, each step is shaped around the person in the chair and how they want to feel when they leave.</span></div>`; },
  /* Media: full-width image band. v.content: none | text | buttons; v.shade: 0-50 (% black overlay) */
  mediaband: (k, v = {}) => `<div class="cv-mband${v.shade === "grad" ? " grad" : ""}" style="--sh:${(parseInt(v.shade || "0", 10) || 0) / 100}"><span class="cv-ph">Full-width image</span>${v.content === "text" || v.content === "buttons" ? `<div class="cv-mov"><b class="cv-h" style="font-size:3.6cqw;color:#fff">A line over the image</b><span class="cv-p" style="color:#ffffffd9">One or two lines that add meaning to the image.</span>${v.content === "buttons" ? `<span class="cv-row"><span class="cv-btn" style="background:${k.p1};color:${k.p1t}">Primary action</span><span class="cv-btn" style="box-shadow:inset 0 0 0 1px #fff;color:#fff">Secondary</span></span>` : ""}</div>` : ""}</div>`,
  /* Media column: image on one side, heading, text and buttons on the other. v.side: left (default) or right */
  /* Section spacing: empty band, height from D.sectionSpace (px at 1440 wide, so cqw = px / 14.4); guide label only in the Library */
  spacer: (k, v = {}) => { const S = ((D.sectionSpace || {}).sizes) || [], z = S.find(x => x.id === (v.size || (D.sectionSpace || {}).default || "m")) || { name: "M", d: 96, m: 64 }; return `<div class="cv-spc" style="height:${(z.d / 14.4).toFixed(2)}cqw">${v.page ? "" : `<span>${esc(z.name)} · ${z.d}px</span>`}</div>`; },
  /* Map: the one stored placeholder (assets/map-placeholder.svg). The build embeds Google Maps, styled per project. */
  map: () => `<img src="assets/map-placeholder.svg" alt="Map placeholder" style="display:block;width:100%;height:100%;min-height:40cqw;object-fit:cover">`,
  media: (k, v = {}) => `<div class="cv-media${v.side === "right" ? " r" : ""}"><span class="cv-ph">Image</span><div><b class="cv-h" style="font-size:3.6cqw">A heading for this section</b><span class="cv-p">A short paragraph that explains the idea and leads to the next step.</span><span class="cv-p">A second paragraph when it needs one.</span><span class="cv-row"><span class="cv-btn" style="background:${k.p1};color:${k.p1t}">Primary action</span><span class="cv-btn" style="background:${k.p2};color:${k.p2t}">Secondary</span></span></div></div>`,
  header: (k, v) => (v || {}).state === "transparent" ? `<div class="cv-thd${(v.shade || "grad") === "grad" ? "" : " flat"}" style="--sh:${(parseInt(v.shade || "0", 10) || 0) / 100}"><span class="cv-ph">Hero image: photo the header sits over on page load</span><div class="cv-hd">${logo("full", "#fff", "font-size:2.6cqw")}<span class="cv-nav">${["Services", "About", "Projects", "Contact"].map(x => `<i>${x}</i>`).join("")}</span><span class="cv-btn" style="background:${k.p1};color:${k.p1t}">Book a call</span></div></div>` : `<div class="cv-hd" style="border-bottom:1px solid #0001">${logo("full", k.core, "font-size:2.6cqw")}<span class="cv-nav">${["Services", "About", "Projects", "Contact"].map(x => `<i>${x}</i>`).join("")}</span><span class="cv-btn" style="background:${k.p1};color:${k.p1t}">Book a call</span></div><div class="cv-pad"><span class="cv-ph" style="height:46cqw">Page content</span></div>`,
  hero: k => `<div class="cv-hero"><div><b class="cv-h" style="font-size:5.4cqw">A headline that leads the page</b><span class="cv-p">Intro paragraph that sets up the page and what to do next.</span><span class="cv-row"><span class="cv-btn" style="background:${k.p1};color:${k.p1t}">Get started</span><span class="cv-btn" style="background:${k.p2};color:${k.p2t}">Learn more</span></span></div><span class="cv-ph">Hero image</span></div>`,
  buttons: k => `<div class="cv-c"><span class="cv-row"><span class="cv-btn lg" style="background:${k.p1};color:${k.p1t}">Primary</span><span class="cv-btn lg" style="background:${k.p2};color:${k.p2t}">Secondary</span></span><span class="cv-row"><span class="cv-btn" style="background:${k.p1};color:${k.p1t}">Small</span><span class="cv-btn" style="box-shadow:inset 0 0 0 .12cqw ${k.bd};color:${k.ink}">Outline</span><span class="cv-btn" style="color:${k.ink}">Ghost</span><span class="cv-lk" style="color:${k.core}">Text link →</span></span></div>`,
  fields: k => `<div class="cv-c cv-form"><span class="cv-lab">Full name</span><span class="cv-in" style="border-color:${k.inp};border-radius:${k.fr}">Jane Smith</span><span class="cv-lab">Email</span><span class="cv-in" style="border-color:${k.ring};border-radius:${k.fr};box-shadow:0 0 0 .25cqw ${k.ring}80">jane@</span><span class="cv-row"><span class="cv-ck" style="background:${k.p1}"></span><span class="cv-p" style="margin:0">Send me updates</span></span><span class="cv-btn" style="background:${k.p1};color:${k.p1t};align-self:start">Send enquiry</span></div>`,
  card: k => `<div class="cv-cards">${[1, 2, 3].map(i => `<div class="cv-card"><span class="cv-ph" style="aspect-ratio:4/3">Image</span><b class="cv-h" style="font-size:2.6cqw">Card heading ${i}</b><span class="cv-p">Short supporting line of text.</span><span class="cv-lk" style="color:${k.core}">Read more →</span></div>`).join("")}</div>`,
  features: k => `<div class="cv-pad"><b class="cv-h" style="font-size:3.6cqw;text-align:center;display:block">Why choose us</b><div class="cv-g3">${["Fast", "Clear", "Proven"].map(x => `<div><span class="cv-ic" style="background:${k.tint};color:${k.deep}">✦</span><b class="cv-h" style="font-size:2.4cqw">${x}</b><span class="cv-p">A line explaining this benefit.</span></div>`).join("")}</div></div>`,
  stats: k => `<div class="cv-fill" style="background:${k.deep};color:#fff"><div class="cv-g3">${[["98%", "Client retention"], ["250+", "Projects"], ["12", "Years"]].map(([n, l]) => `<div style="text-align:center"><b class="cv-h" style="font-size:7cqw;color:${k.tint}">${n}</b><span class="cv-p" style="color:#fffc">${l}</span></div>`).join("")}</div></div>`,
  logos: k => `<div class="cv-c"><span class="cv-p" style="text-align:center;color:${k.mute}">Trusted by</span><span class="cv-row" style="justify-content:center;flex-wrap:wrap">${[1, 2, 3, 4, 5].map(() => `<span class="cv-ph cv-logo">Logo</span>`).join("")}</span></div>`,
  reviews: k => `<div class="cv-g4">${[1, 2, 3, 4].map(i => `<div class="cv-card" style="background:${k.mist}"><span style="color:${k.acc};font-size:2.2cqw;letter-spacing:.1em">★★★★★</span><span class="cv-p">"Great team, clear process and a site that works."</span><b class="cv-p" style="font-weight:600">Reviewer ${i}</b></div>`).join("")}</div>`,
  faq: k => `<div class="cv-pad"><b class="cv-h" style="font-size:3.6cqw">Questions</b>${["How long does it take?", "What does it cost?", "Do you offer support?", "Can we update it ourselves?"].map((q, i) => `<div class="cv-q"><span>${q}</span><b style="color:${k.core}">${i ? "+" : "−"}</b></div>${i ? "" : '<span class="cv-p" style="padding:0 0 1.4cqw">Most projects run eight to twelve weeks from kickoff.</span>'}`).join("")}</div>`,
  cta: k => `<div class="cv-fill" style="background:${k.core};color:#fff;text-align:center;display:grid;place-items:center;gap:2cqw"><b class="cv-h" style="font-size:5cqw;color:#fff">Ready to get started?</b><span class="cv-p" style="color:#fffc">Book a call and we'll take it from there.</span><span class="cv-btn lg" style="background:${hex((D.themes.find(t => t.id === "brand") || {}).primary ? D.themes.find(t => t.id === "brand").primary[0] : "white")};color:${hex((D.themes.find(t => t.id === "brand") || {}).primary ? D.themes.find(t => t.id === "brand").primary[1] : "ink")}">Book a call</span></div>`,
  article: k => `<div class="cv-pad cv-art"><span class="cv-p" style="color:${k.core};font-weight:600">News · 5 min read</span><b class="cv-h" style="font-size:4.4cqw">An article headline over two lines</b><span class="cv-p">Body copy is set for reading, with generous line height and comfortable measure for long-form content.</span><span class="cv-qt" style="border-color:${k.acc}">"A pull quote stands out from the body."</span><span class="cv-p">More body copy follows the quote and carries on down the page.</span></div>`,
  footer: k => `<div class="cv-fill" style="background:${k.deep};color:#fff;align-content:end"><div class="cv-g4">${[["Company", "About", "Careers"], ["Services", "Design", "Build"], ["Help", "Contact", "FAQ"]].map(c => `<div><b class="cv-p" style="color:#fff;font-weight:600">${c[0]}</b>${c.slice(1).map(x => `<span class="cv-p" style="color:#fffa">${x}</span>`).join("")}</div>`).join("")}<div>${logo("full", "#fff", "font-size:2.4cqw")}</div></div><span class="cv-p" style="color:#fff8;border-top:1px solid #fff2;padding-top:1.4cqw;margin-top:3cqw">© ${new Date().getFullYear()} ${esc(D.meta.client)}</span></div>`
};
const cpKind = c => c.kind || ({ "Header and navigation": "header", "Hero": "hero", "Buttons with states": "buttons", "Form fields": "fields", "Card": "card", "Feature grid": "features", "Stats": "stats", "Logo strip": "logos", "Google reviews": "reviews", "FAQ accordion": "faq", "CTA band": "cta", "Media column": "media", "Media": "mediaband", "Text block": "textblock", "Long form content block": "longform", "Map": "map", "Section spacing": "spacer", "Article body": "article", "Footer": "footer" })[c.name];
/* a component or element with preview: "components/x.html" renders that page live, scaled to fit (desktop 1440 or mobile 393 for components, 600 for elements) */
const pvFrame = (src, name, w, cls, eager) => `<div class="${cls} ${cls === "cpv" ? "cpf" : "epf"}" data-pw="${w}"><iframe src="${esc(src)}" title="${esc(name)} preview"${eager ? "" : ' loading="lazy"'} scrolling="no"></iframe></div>`;
/* Grid loading state: every thumbnail with live previews shows a shimmer shape until all previews in the grid have loaded (or 8s pass), then they all fade in together. */
const SK_SEL = ".pgtv, .cmpg:not(.cmpd) .tile, .elgt .tile";
const skInit = () => { const boxes = [...document.querySelectorAll(SK_SEL)].filter(b => !b.dataset.sk && b.querySelector("iframe")); if (!boxes.length) return;
  boxes.forEach(b => { b.dataset.sk = "1"; b.classList.add("sk"); }); const frames = boxes.flatMap(b => [...b.querySelectorAll("iframe")]); let left = frames.length, done = false;
  const reveal = () => { if (done) return; done = true; fitPv(); requestAnimationFrame(() => boxes.forEach((b, n) => { b.style.setProperty("--skd", Math.min(n, 40) * 60 + "ms"); b.classList.remove("sk"); b.classList.add("skin"); })); };
  const one = f => { if (f._skd) return; f._skd = true; if (--left <= 0) setTimeout(reveal, 120); };
  frames.forEach(f => { let ready = false; try { const d = f.contentDocument; ready = d && d.readyState === "complete" && d.location.href !== "about:blank"; } catch (e) { ready = true; } if (ready) one(f); else f.addEventListener("load", () => one(f), { once: true }); });
  setTimeout(reveal, 8000); };
const fitPv = () => document.querySelectorAll(".cpf,.epf").forEach(w => { const f = w.querySelector("iframe"); if (!f) return; const W = +w.dataset.pw || 1440; f.style.width = W + "px";
  if (w.classList.contains("tile")) { /* Library grid: fixed frame, component centred with padding; tall components run off the bottom */ const pad = Math.round(w.clientWidth * .06), inner = w.clientWidth - pad * 2, dw = w.dataset.tf === "free" ? Math.min(inner, W) : W >= 1200 ? inner : W >= 700 ? inner * .56 : inner * .32, s = dw / W; /* tablet and mobile keep device proportions inside the frame */ let h = 0; try { const d = f.contentDocument, fr = d.querySelector(".frame"); h = Math.ceil(fr ? fr.getBoundingClientRect().height : (d.body.getBoundingClientRect().height || d.body.scrollHeight)); } catch (e) {} if (!h || h < 50) h = 700;
    const fh = w.clientHeight, sh = h * s; f.style.height = h + "px"; f.style.transform = `scale(${s})`; f.style.position = "absolute"; f.style.left = Math.round((w.clientWidth - dw) / 2) + "px"; f.style.marginLeft = "0"; f.style.top = (sh <= fh - pad * 2 ? Math.round((fh - sh) / 2) : pad) + "px"; w.style.height = ""; return; }
  const s = Math.min(1, w.clientWidth / W); let h = 0; try { const d = f.contentDocument, fr = d.querySelector(".frame"); h = Math.ceil(fr ? fr.getBoundingClientRect().height : (d.body.getBoundingClientRect().height || d.body.scrollHeight)); } catch (e) {} if (!h || h < 50) h = W > 600 ? 700 : 420;
  f.style.height = h + "px"; f.style.transform = `scale(${s})`; f.style.marginLeft = Math.max(0, (w.clientWidth - W * s) / 2) + "px"; w.style.height = Math.ceil(h * s) + "px"; });
document.addEventListener("load", e => { if (e.target.tagName === "IFRAME" && e.target.closest(".cpf,.epf")) fitPv(); }, true);
addEventListener("message", e => { if (e.data && (e.data.virgoH || e.data.hubH)) fitPv(); }); /* component files post their height (hubH; virgoH kept for the Virgo files) */
/* refit previews whenever the content column changes width (sidebar collapsed or opened, panels resized), not only on window resize */
try { let rw = 0, rq = 0; new ResizeObserver(es => { const w = Math.round(es[0].contentRect.width); if (w === rw) return; rw = w; cancelAnimationFrame(rq); rq = requestAnimationFrame(fitPv); }).observe(document.getElementById("main") || document.body); } catch (e) {}
addEventListener("resize", () => { if (VIEW) document.querySelectorAll("#pview [data-pw]").forEach(w => { w.dataset.pw = document.documentElement.clientWidth; }); requestAnimationFrame(fitPv); });
/* Component variations: a component can list variants: [{ key, label, options: [[value, label], ...], default }]. Toggles sit top right of its card; the choice goes to the preview file as ?key=value, or to the built-in renderer as its second argument. */
S.cvar = S.cvar || {};
const cvOf = c => Object.fromEntries((c.variants || []).map(v => [v.key, (S.cvar[c.name] || {})[v.key] || v.default || v.options[0][0]]));
const cvQ = c => { const q = new URLSearchParams(cvOf(c)).toString(); return q ? "?" + q : ""; };
/* Theme per component (not shared): "As designed" or any theme. Device preview (Desktop / Tablet / Mobile) is shared: changing it on one card changes every card. */
S.cth = S.cth || {};
/* every component has a designed ground: c.theme (a theme id), else the first theme. The picker starts there; choosing that same theme shows the component exactly as designed (no override). */
const cthBase = c => (c.theme && D.themes.some(t => t.id === c.theme)) ? c.theme : (D.themes[0] || {}).id;
const cthOf = c => S.cth[c.name] || cthBase(c);
const cthOver = c => { const t = cthOf(c); return t !== cthBase(c) ? t : ""; };
const cthSw = id => `<i style="background:${thBg(thOf(id))}"></i>`;
const cthSel = (c, i) => { const cur = cthOf(c), t = thOf(cur); return `<div class="bgdd cthdd"><button class="bgbtn bgbtn-s" data-bgopen aria-haspopup="listbox" aria-expanded="false" aria-label="Theme for ${esc(c.name)}: ${esc(t.name)}">${cthSw(cur)}<span>${esc(t.name)}</span>${ic.chev}</button><div class="bglist" role="listbox" hidden>${D.themes.map(x => [x.id, x.name]).map(([id, n]) => `<button role="option" data-cthv="${i}|${esc(id)}" aria-selected="${id === cur}">${cthSw(id)}<span>${esc(n)}</span>${id === cur ? "<b>✓</b>" : ""}</button>`).join("")}</div></div>`; };
document.addEventListener("click", e => { const o = e.target.closest && e.target.closest("[data-cthv]"); if (!o) return; const [i, id] = o.dataset.cthv.split("|"), c = D.components[+i]; if (!c) return; S.cth[c.name] = id; const card = o.closest(".cmp"), tmp = document.createElement("div"); tmp.innerHTML = cmpCard(c, +i, cpTok()); card.replaceWith(tmp.firstElementChild); requestAnimationFrame(fitPv); });
document.addEventListener("change", e => { const sel = e.target.closest && e.target.closest("[data-cth]"); if (!sel) return; const i = +sel.dataset.cth, c = D.components[i]; if (!c) return; S.cth[c.name] = sel.value; const card = sel.closest(".cmp"), tmp = document.createElement("div"); tmp.innerHTML = cmpCard(c, i, cpTok()); card.replaceWith(tmp.firstElementChild); requestAnimationFrame(fitPv); });
/* theme an iframe preview: a small override sheet for the section ground, headings, text and buttons */
const thCss = id => { const t = thOf(id), hc = hex(t.heading), tx = hex(t.text), P = t.primary || [], Q = t.secondary || []; return `html,body,body>section,body>footer,body>div:not(.mo):not(.hero-img){background:${thBg(t)}!important}h1,h2,h3,h4,h5,h6,.h1,.h2,.h3,.h4,.h5,.h6{color:${hc}!important}p,li,summary,label,.micro,.nl,.bc,.bc a{color:${tx}!important}.btn-p,.btn-c{background:${hex(P[0])}!important;color:${hex(P[1])}!important;border-color:${hex(P[0])}!important}.btn-o,.btn-s,.btn-ow{background:transparent!important;color:${hc}!important;border-color:${hc}!important}`; };
const thApply = f => { try { const w = f.closest("[data-th]"), id = w ? w.dataset.th : "", d = f.contentDocument; if (!d || !d.head) return; let st = d.getElementById("hub-th"); if (!id) { if (st) st.remove(); if (f.contentWindow && f.contentWindow.fuiTheme) f.contentWindow.fuiTheme(""); return; } if (!st) { st = d.createElement("style"); st.id = "hub-th"; d.head.appendChild(st); } st.textContent = thCss(id); if (f.contentWindow && f.contentWindow.fuiTheme) f.contentWindow.fuiTheme(id); } catch (e) {} };
document.addEventListener("load", e => { if (e.target.tagName === "IFRAME" && e.target.closest("[data-th]")) thApply(e.target); }, true);
/* component options: every variation in one dropdown, at the left end of the card toolbar; the button shows the current choices */
/* device preview per card (S.cpv); the global Desktop / Tablet / Mobile at the top of the Library sets every card at once */
S.cpv = S.cpv || {};
const cdev = c => (S.cmpd ? S.cpv[c.name] : null) || PV; /* per-component device lives on the component page; the grid follows the global device */
const cpvTog = (c, i) => { const dv = cdev(c); return `<div class="tog pvtog" role="group" aria-label="Preview size for ${esc(c.name)}">${[["d", "Desktop"], ["t", "Tablet"], ["m", "Mobile"]].map(([v, l]) => `<button data-cpv="${i}|${v}" aria-pressed="${dv === v}">${l}</button>`).join("")}</div>`; };
document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-cpv]"); if (!b) return; const [i, v] = b.dataset.cpv.split("|"), c = D.components[+i]; if (!c) return; S.cpv[c.name] = v; const card = b.closest(".cmp"), tmp = document.createElement("div"); tmp.innerHTML = cmpCard(c, +i, cpTok()); card.replaceWith(tmp.firstElementChild); requestAnimationFrame(fitPv); });
const cvTog = (c, i) => { if (!(c.variants || []).length) return ""; const cur = cvOf(c), lab = c.variants.map(v => (v.options.find(o => o[0] === cur[v.key]) || [, ""])[1]).join(" · ");
  return `<div class="bgdd cvdd"><button class="bgbtn bgbtn-s" data-bgopen aria-haspopup="listbox" aria-expanded="false" aria-label="Options for ${esc(c.name)}: ${esc(lab)}"><span>${esc(lab)}</span>${ic.chev}</button><div class="bglist${c.variants.length > 1 ? " cvcols" : ""}" role="listbox" hidden>${c.variants.map(v => `<div class="cvg" role="group" aria-label="${esc(v.label || v.key)}"><small class="cvh">${esc(v.label || v.key)}</small>${v.options.map(([val, l]) => `<button role="option" data-cvar="${i}|${esc(v.key)}|${esc(val)}" aria-selected="${val === cur[v.key]}"><span>${esc(l)}</span>${val === cur[v.key] ? "<b>✓</b>" : ""}</button>`).join("")}</div>`).join("")}</div></div>`; };
document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-cvar]"); if (!b) return; const [i, key, val] = b.dataset.cvar.split("|"), c = D.components[+i]; if (!c) return; S.cvar[c.name] = { ...(S.cvar[c.name] || {}), [key]: val }; const card = b.closest(".cmp"), tmp = document.createElement("div"); tmp.innerHTML = cmpCard(c, +i, cpTok()); card.replaceWith(tmp.firstElementChild); requestAnimationFrame(fitPv); });
/* Library: a two-column grid that follows the global device bar; each card opens its component page (#components/<name>), which holds the options, theme and its own device toggle. */
const cmpHref = c => "#components/" + encodeURIComponent(c.name);
B.components = () => { const k = cpTok(); requestAnimationFrame(fitPv); requestAnimationFrame(skInit);
  if (S.cmpd) { const i = D.components.findIndex(c => c.name === S.cmpd), c = D.components[i]; if (c) { setTimeout(() => { const el = document.querySelector(".cmpdt"); if (el) window.scrollTo(0, el.getBoundingClientRect().top + scrollY - 24); }, 150); return `<h3 class="cmpdt"><span data-cmpname="${i}"${S.view === "admin" ? ' data-cmprn="' + i + '" title="Double-click to rename"' : ""}>${esc(c.name)}</span></h3><div class="cmpdh"><a class="btn-s" href="#components">← All components</a>${c.figma ? `<a class="btn-s" href="${esc(c.figma)}" target="_blank" rel="noopener">Open in Figma ↗</a>` : ""}</div><div class="cmpg cmpd">${cmpCard(c, i, k)}</div>`; } }
  return `<div class="bar cmpgl">${pvTog(true)}</div><div class="cmpg">${D.components.map((c, i) => cmpCard(c, i, k)).join("")}</div>`; };
const cmpCard = (c, i, k) => { const f = CP[cpKind(c)], full = !!S.cmpd; return `<div class="cmp${full ? " wide" : ""}">${full ? "" : `<a class="cmpov" href="${cmpHref(c)}" aria-label="Open ${esc(c.name)}"></a>`}${full ? `<div class="cmpt">${cvTog(c, i)}<span class="cmpsp"></span>${cthSel(c, i)}${cpvTog(c, i)}</div>` : ""}${c.preview ? pvFrame(c.preview + cvQ(c), c.name, pvW(cdev(c)), "cpv", true).replace('class="cpv cpf"', `class="cpv cpf${full ? "" : " tile"}" data-ek="cmp|${i}"${full && S.view === "admin" ? ' data-em="1"' : ""} data-th="${esc(cthOver(c))}"`) : (() => { const th = cthOf(c), t = th && thOf(th), k2 = th ? cpTok(th) : k; return `<div class="cpw ${cdev(c)}${full ? "" : " tile"}"><div class="cpv${t ? " th" : ""}${cdev(c) === "m" ? " mob" : ""}" data-k="${cpKind(c) || "x"}" style="font-family:${k.B};--hf:${k.H};--hw:${k.hw};--r:${k.r};color:${t ? hex(t.text) : k.ink}${t ? `;background:${thBg(t)};--hc:${hex(t.heading)};--tx:${hex(t.text)}` : ""}">${f ? f(k2, cvOf(c)) : `<span class="cv-ph" style="height:100%">${esc(c.name)}</span>`}</div></div>`; })()}${full ? "" : `<div class="cmpm cmpmg"><a class="cmpn" href="${cmpHref(c)}"><b data-cmpname="${i}">${esc(c.name)}</b><span aria-hidden="true">→</span></a></div>`}${full ? `<div class="cmpm"><span>${c.note ? `<small>${esc(c.note)}</small>` : ""}</span><span style="display:flex;gap:6px">${c.core ? '<span class="chip core">Core</span>' : ""}<span class="chip">${esc(c.status)}</span>${c.preview ? `<span class="chip">${copyOf(c)}</span>` : ""}</span></div>${(c.uses || []).length ? `<div class="uses"><small class="bgl">Built from</small>${c.uses.map(id => { const e = (D.elements || []).find(x => x.id === id); return e ? `<a class="chip" href="#elements">${esc(e.name)}</a>` : ""; }).join("")}</div>` : ""}` : ""}</div>`; };
/* Elements: smaller pieces extracted from components (cards, stats, review cards). One source, linked into every component that lists it in uses. */
const usedIn = id => D.components.filter(c => (c.uses || []).includes(id));
const EP = {
  card: k => `<div style="width:56cqw"><span class="ep-ph" style="aspect-ratio:4/3">Card image</span><b class="ep-h">Card heading</b><span class="ep-p">Short supporting line of text.</span><span class="ep-lk" style="color:${k.core}">Read more →</span></div>`,
  feature: k => `<div style="width:62cqw;text-align:center"><span style="display:inline-grid;place-items:center;width:12cqw;height:12cqw;border-radius:50%;background:${k.tint};color:${k.deep};font-size:5cqw">✦</span><b class="ep-h">Benefit heading</b><span class="ep-p">A line explaining this benefit.</span></div>`,
  stat: k => `<div style="position:absolute;inset:0;background:${k.deep};display:grid;place-items:center;text-align:center"><div><b class="ep-h" style="font-size:16cqw;color:${k.tint};margin:0">98%</b><span class="ep-p" style="color:#fffc">Client retention</span></div></div>`,
  review: k => `<div style="width:66cqw;background:${k.mist};border-radius:2.4cqw;padding:5cqw"><span style="color:${k.acc};font-size:4.4cqw;letter-spacing:.1em">★★★★★</span><span class="ep-p">"Great team, clear process and a site that works."</span><b class="ep-p" style="font-weight:600;color:${k.ink}">Reviewer name</b></div>`,
  faq: k => `<div style="width:80cqw"><div style="display:flex;justify-content:space-between;gap:4cqw;border-bottom:1px solid #0000001a;padding:2.6cqw 0;font-size:4cqw;font-weight:500"><span>How long does it take?</span><b style="color:${k.core}">−</b></div><span class="ep-p" style="margin-top:2.6cqw">Most projects run eight to twelve weeks from kickoff.</span></div>`,
  logo: () => `<span class="ep-ph" style="width:44cqw;height:16cqw;border-radius:999px">Client logo</span>`,
  buttons: k => `<div style="display:flex;gap:3cqw"><span class="ep-btn" style="background:${k.p1};color:${k.p1t}">Get started</span><span class="ep-btn" style="background:${k.p2};color:${k.p2t}">Learn more</span></div>`
};
/* Elements: same logic as the component Library. A two-column grid of framed tiles (preview centred on grey) with just the title; each tile opens its element page (#elements/<id>) with the note, status and where it is used. */
const elHref = e => "#elements/" + encodeURIComponent(e.id);
const elPrev = (e, k, tile) => { const f = EP[e.kind]; return e.preview ? pvFrame(e.preview, e.name, 600, "epv", true).replace('class="epv epf"', `class="epv epf${tile ? " tile" : ""}" data-tf="free"`) : `<div class="epv${tile ? " tile" : ""}" style="font-family:${k.B};--hf:${k.H};--hw:${k.hw};--r:${k.r};color:${k.ink}">${f ? f(k) : `<span class="ep-ph" style="width:60cqw;aspect-ratio:4/3">${esc(e.name)}</span>`}</div>`; };
B.elements = () => { const k = cpTok(), els = D.elements || []; requestAnimationFrame(fitPv); requestAnimationFrame(skInit);
  if (!els.length) return '<p class="cap"><span>No elements yet. They are pulled out of components once a piece repeats.</span></p>';
  if (S.eld) { const e = els.find(x => x.id === S.eld); if (e) { const u = usedIn(e.id); setTimeout(() => { const el = document.querySelector(".cmpdt"); if (el) window.scrollTo(0, el.getBoundingClientRect().top + scrollY - 24); }, 150);
    return `<h3 class="cmpdt">${esc(e.name)}</h3><div class="cmpdh"><a class="btn-s" href="#elements">← All elements</a></div><div class="elm eld" id="el-${esc(e.id)}">${elPrev(e, k, false)}<div class="cmpm"><span>${e.note ? `<small>${esc(e.note)}</small>` : ""}</span><span class="chip">${esc(e.status || "Not started")}</span></div><div class="uses"><small class="bgl">Used in</small>${u.length ? u.map(c => `<a class="chip" href="${cmpHref(c)}">${esc(c.name)}</a>`).join("") : '<span class="chip">Not used yet</span>'}</div></div>`; } }
  return `<div class="elg elgt">${els.map(e => `<div class="elm cmp" id="el-${esc(e.id)}"><a class="cmpov" href="${elHref(e)}" aria-label="Open ${esc(e.name)}"></a>${elPrev(e, k, true)}<div class="cmpm cmpmg"><a class="cmpn" href="${elHref(e)}"><b>${esc(e.name)}</b><span aria-hidden="true">→</span></a></div></div>`).join("")}</div>`; };
B.elementMatrix = () => { const els = D.elements || [], cs = D.components.filter(c => (c.uses || []).length);
  return `<div class="emx-w"><table class="emx"><thead><tr><th scope="col">Element</th>${cs.map(c => `<th scope="col">${esc(c.name)}</th>`).join("")}<th scope="col">Used</th></tr></thead><tbody>${els.map(e => `<tr><th scope="row">${esc(e.name)}</th>${cs.map(c => `<td>${(c.uses || []).includes(e.id) ? '<i class="emd" role="img" aria-label="Used"></i>' : ""}</td>`).join("")}<td>${usedIn(e.id).length}×</td></tr>`).join("")}</tbody></table></div><p class="cap"><span>Edit an element once and every component ticked in its row changes with it.</span></p>`; };

B.facts = () => `<div class="facts">${D.project.facts.map(f => `<div><small>${esc(f.k)}</small><b>${esc(f.v)}</b></div>`).join("")}</div>`;
B.keylinks = b => `<div class="klinks qlinks">${(b.items || []).map(it => {
  if (it.name) return it.url ? `<a href="${esc(it.url)}" target="_blank" rel="noopener" title="${esc(it.d || "")}"><b>${esc(it.name)}</b>${ic.chevR}</a>` : S.view === "admin" ? `<div class="ql-empty" title="Link not added yet"><b>${esc(it.name)}</b>${ic.chevR}</div>` : "";
  const pg = it.page === "downloads" ? { id: "downloads", title: "Downloads", space: "brand" } : findPage(it.page);
  if (!pg || (pg.id !== "downloads" && !visible(pg))) return "";
  return `<a href="#${pg.id}"><b>${esc(pg.title)}</b>${ic.chevR}</a>`;
}).join("")}</div>`;
B.quicklinks = b => { const admin = S.view === "admin", items = (b.items || []).filter(x => x.url || admin); return items.length ? `<div class="klinks qlinks">${items.map(x => x.url
  ? `<a href="${esc(x.url)}" target="_blank" rel="noopener"><small>Link</small><b>${esc(x.name)}</b><span>${esc(x.d || "")}</span>${ic.ext}</a>`
  : `<div class="ql-empty"><small>Not added yet</small><b>${esc(x.name)}</b><span>${esc(x.d || "")}</span></div>`).join("")}</div>` : '<div class="empty">No links added yet.</div>'; };
/* ---------- Website system pages ---------- */
const sw = v => `<i class="tsw" style="background:${hex(v)}" title="${esc(C[v] ? C[v].name + " " + hex(v) : v)}"></i>`;
const cname = v => C[v] ? C[v].name : String(v).toUpperCase();
/* primitives: every palette colour has a variable name (token); roles and exports point at it instead of repeating hex */
const tok = v => C[v] ? (C[v].token || C[v].id) : null;
const vref = v => tok(v) ? `var(--${tok(v)})` : hex(v);
const HUE_NAME = { navy: "Navy", purple: "Purple", green: "Green", amber: "Amber", coral: "Coral", sky: "Sky" };
/* hue families come from token names (red-600 → Red); grey, slate and unnumbered tokens group under Neutrals */
const hueOf = t => { const s0 = String(t), h = s0.replace(/-\d+$/, ""); return h !== s0 && !/^(grey|gray|slate|neutral|stone|zinc)$/.test(h) ? h : "neutral"; };
Object.assign(HUE_NAME, Object.fromEntries((window.HUB.colours || []).map(c => String(c.token || c.id).replace(/-\d+$/, "")).filter(h => !HUE_NAME[h]).map(h => [h, h[0].toUpperCase() + h.slice(1)])));
B.primitives = () => { const hues = [...new Set(D.colours.map(c => hueOf(tok(c.id))))].sort((x, y) => (x === "neutral") - (y === "neutral"));
  return tbl(["Colour", "Variable", "Hex", "Used for"], hues.flatMap(h => { const cs = D.colours.filter(c => hueOf(tok(c.id)) === h).sort((x, y) => lum(y.hex) - lum(x.hex));
    return [`<tr class="pfam"><th colspan="4">${HUE_NAME[h] || "Neutrals"}</th></tr>`, ...cs.map(c => `<tr><td><span class="tv"><i class="psw" style="background:${c.hex}"></i>${esc(c.name)}${c.group === "Core (locked)" ? '<small class="pcore">Core</small>' : ""}</span></td><td><code>--${esc(tok(c.id))}</code></td><td><code class="mute">${esc(c.hex.toUpperCase())}</code></td><td class="mute">${esc(c.role || "")}</td></tr>`)]; })); };
const tbl = (head, rows) => `<div class="tw"><table class="spec"><thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table></div>`;
B.roles = () => { const L = thOf("light"), K = thOf("dark");
  const cell = (n, t) => { const r = roleOf(n), v = r.from ? (r.from === "bg" ? t.bg : (([k, i]) => i != null ? t[k][+i] : t[k])(r.from.split("."))) : r[t.id === "dark" ? "dark" : "light"]; return `<span class="tv">${sw(v)}<span class="tvr"><code>${esc(tok(v) ? "--" + tok(v) : hex(v))}</code><small>${esc(cname(v))}</small></span></span>`; };
  return tbl(["Token", "On light", "On dark", "Used for"], ((D.tokens || {}).roles || []).map(r => `<tr><td><code>--${esc(r.token)}</code>${r.from ? '<small class="from">from themes</small>' : ""}</td><td>${cell(r.token, L)}</td><td>${cell(r.token, K)}</td><td class="mute">${esc(r.use)}</td></tr>`)); };
B.feedback = () => `<div class="grid g2 st">${((D.tokens || {}).feedback || []).map(f => { const r = ratio(f.fg, f.bg); return `<div class="fb" style="background:${hex(f.bg)};color:${hex(f.fg)};border-left:4px solid ${hex(f.line)}"><b>${esc(f.name)}</b><span>${esc(f.sample)}</span><small>${esc(tok(f.fg) ? "--" + tok(f.fg) : hex(f.fg))} on ${esc(tok(f.bg) ? "--" + tok(f.bg) : hex(f.bg))} · border ${esc(tok(f.line) ? "--" + tok(f.line) : hex(f.line))} · ${r.toFixed(1)}:1 · ${grade(r)}</small></div>`; }).join("")}</div>`;
const dtcg = () => {
  const col = {}; D.colours.forEach(c => { col[tok(c.id)] = { $type: "color", $value: c.hex, $description: `${c.name}${c.role ? ": " + c.role : ""}` }; });
  const ref = v => C[v] ? `{color.palette.${tok(v)}}` : hex(v);
  const role = {}, L = thOf("light"), K = thOf("dark"), rv = (r, t) => { const v = t.roles && t.roles[r.token] ? t.roles[r.token] : r.from ? (r.from === "bg" ? t.bg : (([k, i]) => i != null ? t[k][+i] : t[k])(r.from.split("."))) : r[t.id === "dark" ? "dark" : "light"]; return ref(v); };
  ((D.tokens || {}).roles || []).forEach(r => { role[r.token] = { $type: "color", $value: rv(r, L), $description: r.use, $extensions: { "hub.dark": rv(r, K) } }; });
  const rad = {}; D.radius.forEach(r => { rad[r.name] = { $type: "dimension", $value: { value: radPx(r), unit: "px" } }; });
  const bt = {}; D.buttons.sizes.forEach(z => { bt[z.id] = { height: { $type: "dimension", $value: { value: z.h, unit: "px" } }, paddingX: { $type: "dimension", $value: { value: z.px || 24, unit: "px" } }, fontSize: { $type: "dimension", $value: { value: z.text || 16, unit: "px" } } }; });
  const fb = {}; ((D.tokens || {}).feedback || []).forEach(f => { fb[f.id] = { text: { $type: "color", $value: ref(f.fg) }, background: { $type: "color", $value: ref(f.bg) }, border: { $type: "color", $value: ref(f.line) } }; });
  const sp = {}; D.spacing.forEach(v => { sp[v] = { $type: "dimension", $value: { value: v, unit: "px" } }; });
  const ty = {}; D.type.scale.forEach(s => { const f = tFace(s), [sz, lh, ls] = s.d; ty[s.role.toLowerCase().replace(/\s+/g, "-")] = { $type: "typography", $value: { fontFamily: f.family, fontWeight: s.weight, fontSize: { value: sz, unit: "px" }, lineHeight: lh, letterSpacing: { value: ls / 100, unit: "em" } } }; });
  const mo = {}; ((D.motion || {}).durations || []).forEach(d => { mo[d.name.toLowerCase()] = { $type: "duration", $value: { value: d.ms, unit: "ms" } }; });
  return JSON.stringify({ color: { palette: col, ...role, feedback: fb }, radius: rad, button: bt, spacing: sp, typography: ty, duration: mo }, null, 2);
};
/* Basecoat theme file: the same roles as CSS variables, light on :root and dark on .dark */
const roleId = (n, t) => { const r = roleOf(n); if (!r) return null; if (t && t.roles && t.roles[n]) return t.roles[n]; if (r.from) return r.from === "bg" ? t.bg : (([k, i]) => i != null ? t[k][+i] : t[k])(r.from.split(".")); return r[t.id === "dark" ? "dark" : "light"]; };
const basecoatCss = () => { const L = thOf("light"), K = thOf("dark"), blk = t => UIR.map(n => { const v = roleId(n, t); return `  --${n}: ${v && v !== "image" ? vref(v) : roleHex(n, t)};`; }).join("\n");
  const prim = D.colours.map(c => `  --${tok(c.id)}: ${c.hex.toUpperCase()}; /* ${c.name} */`).join("\n");
  const fbv = ((D.tokens || {}).feedback || []).map(f => `  --${f.id}: ${vref(f.fg)};\n  --${f.id}-background: ${vref(f.bg)};\n  --${f.id}-border: ${vref(f.line)};`).join("\n");
  return `/* ${D.meta.client}: Basecoat theme, generated by the ${D.meta.hubName} */\n/* Load after basecoat.css. Primitives hold the only hex values; roles point at them. Light grounds on :root, dark grounds on .dark */\n:root {\n  /* Primitive colours */\n${prim}\n\n  /* Roles */\n  --radius: ${RB() / 16}rem;\n${blk(L)}\n\n  /* Feedback */\n${fbv}\n}\n\n.dark {\n${blk(K)}\n}\n\n/* House sizes on top of Basecoat */\n.btn { border-radius: ${D.buttons.radius >= 999 ? "9999px" : D.buttons.radius + "px"}; }\n${D.buttons.sizes.map(z => `.btn${z.id === "default" ? ":not([data-size])" : `[data-size='${z.id}']`} { height: ${z.h}px; padding-inline: ${z.px || 24}px; font-size: ${z.text || 16}px; }`).join("\n")}\n.field > :is(input, select):not([type='checkbox'], [type='radio']), .input:not([type='checkbox'], [type='radio']) { height: ${(D.fields || {}).h || 52}px; font-size: ${(D.fields || {}).text || 16}px; }\n`; };
B.tokenExport = () => `<div class="bar" style="justify-content:flex-start;gap:8px"><button class="btn-k" id="copyTokens">Copy tokens (JSON)</button><button class="btn-s" id="copyBasecoat">Copy Basecoat theme (CSS)</button></div><pre class="tjson">${esc(dtcg().split("\n").slice(0, 28).join("\n"))}\n  …</pre>`;
B.grids = () => `<div class="grid st gvs">${((D.layout || {}).grids || []).map(g => `<div class="gv"><div class="gvf" style="aspect-ratio:${g.w}/${Math.round(g.w * (g.w > 800 ? .42 : 1.1))};padding:0 ${g.margin / g.w * 100}%"><div style="display:grid;grid-template-columns:repeat(${g.cols},1fr);column-gap:${g.gutter / g.w * 100 * (g.w / (g.w - 2 * g.margin))}%;height:100%">${Array.from({ length: g.cols }, () => "<i></i>").join("")}</div></div>
  <div class="gvm"><b>${esc(g.bp)} · ${g.w}px</b><span>${g.cols} columns · ${g.gutter}px gutters · ${g.margin}px margins${g.max ? ` · ${g.max}px max content` : ""}</span></div></div>`).join("")}</div>`;
B.containers = () => { const L = (D.layout || {}).containers || [], mx = Math.max(...L.map(c => c.w || 0), 1440);
  return `<div class="cnt">${L.map(c => `<div><span class="cb" style="width:${c.w ? c.w / mx * 100 : 100}%"><b>${esc(c.name)}</b>${c.w ? c.w + "px" : "100%"}</span><small>${esc(c.use)}</small></div>`).join("")}</div>`; };
B.rhythm = () => tbl(["Spacing", "Desktop", "Mobile", ""], ((D.layout || {}).rhythm || []).map(r => `<tr><td>${esc(r.name)}</td><td>${r.d}px</td><td>${r.m}px</td><td style="width:40%"><i class="rb" style="width:${r.d / 1.4}%"></i><i class="rb m" style="width:${r.m / 1.4}%"></i></td></tr>`)) + '<div class="legend mleg"><span><i class="rb" style="width:18px;display:inline-block"></i> Desktop</span><span><i class="rb m" style="width:18px;display:inline-block"></i> Mobile</span></div>';
/* ---------- Automatic checks, with a preview and fix for every failing colour check ----------
   A fix sets the colour on that one theme: its text colour, or a role override (t.roles). */
const A11Y_KINDS = {
  text: { min: 4.5, label: "Body text", get: t => hex(t.text), set: (t, v) => { t.text = v; }, ok: "Meets 4.5:1 (1.4.3).", bad: "Below 4.5:1 (1.4.3). Change the text colour for this theme." },
  ring: { min: 3, label: "Focus ring", get: t => roleHex("ring", t), set: (t, v) => { (t.roles = t.roles || {}).ring = v; }, ok: "Visible against the background (3:1 or more).", bad: "Under 3:1 (2.4.7), so keyboard users may lose their place." },
  input: { min: 3, label: "Field borders", get: t => roleHex("input", t), set: (t, v) => { (t.roles = t.roles || {}).input = v; }, ok: "Fields, checkboxes and radios are distinguishable (1.4.11).", bad: "Under 3:1 (1.4.11), so fields are hard to find." },
  muted: { min: 4.5, label: "Help text", get: t => roleHex("muted-foreground", t), set: (t, v) => { (t.roles = t.roles || {})["muted-foreground"] = v; }, ok: "Descriptions, captions and placeholders are readable (1.4.3).", bad: "Below 4.5:1 (1.4.3). Small text needs a darker (or lighter) colour." }
};
const tBg = t => t.bg === "image" ? "#474747" : roleHex("background", t);
const rgbOf = h => [1, 3, 5].map(i => parseInt(hex(h).substr(i, 2), 16));
const cdist = (a, b) => { const x = rgbOf(a), y = rgbOf(b), rm = (x[0] + y[0]) / 2; return Math.sqrt((2 + rm / 256) * (x[0] - y[0]) ** 2 + 4 * (x[1] - y[1]) ** 2 + (2 + (255 - rm) / 256) * (x[2] - y[2]) ** 2); };
/* recommended fix: the palette colour closest to the current one that passes */
const a11yRec = (cur, bg, min) => D.colours.filter(c => ratio(c.hex, bg) >= min).sort((x, y) => cdist(x.hex, cur) - cdist(y.hex, cur))[0];
/* read what the person typed: a palette name, token or id, a hex, or darker / lighter */
const a11yParse = (txt, from, bg, min) => { const s = String(txt || "").trim().toLowerCase(); if (!s) return { err: "Type a palette colour, a hex value, or darker / lighter." };
  const hx = /#?([0-9a-f]{6})\b/.exec(s); if (hx) return { v: "#" + hx[1].toUpperCase(), note: "A raw hex isn't a primitive. Add it to the palette if you keep it." };
  const norm = x => String(x).toLowerCase().replace(/^--/, "").replace(/[\s_-]+/g, " ").trim(), q = norm(s.replace(/^(use|try|make it|change to|swap to|set to)\s+/, ""));
  const hit = D.colours.filter(c => [c.name, c.id, c.token].some(k => k && (norm(k) === q))).concat(D.colours.filter(c => [c.name, c.token].some(k => k && norm(k).includes(q) || q.includes(norm(k || "~~"))))).find(Boolean);
  if (/darker|lighter|more contrast|less contrast/.test(s)) { const L = lum(hex(from)), dark = /darker/.test(s) || (/more contrast/.test(s) && lum(hex(bg)) > .4) || (/less contrast/.test(s) && lum(hex(bg)) <= .4);
    const pool = D.colours.filter(c => dark ? lum(c.hex) < L - .005 : lum(c.hex) > L + .005).sort((x, y) => cdist(x.hex, from) - cdist(y.hex, from)); return pool[0] ? { v: pool[0].id } : { err: `Nothing ${dark ? "darker" : "lighter"} in the palette.` }; }
  return hit ? { v: hit.id } : { err: `Couldn't match "${txt}". Try a palette name like Slate 400, a token like --navy-600, a hex like #5A6080, or darker / lighter.` }; };
const a11yPrev = (kind, t) => { const st = `${uiVars(t)};background:${t.bg === "image" ? "linear-gradient(150deg,#9a9a9a,#555)" : hex(t.bg)};color:${hex(t.text)}`;
  if (kind === "text") return `<span class="ui fxui" style="${st}"><b style="color:${hex(t.heading)}">Heading</b><span style="color:${hex(t.text)}">Body text people read for a long time, sitting on this background.</span></span>`;
  if (kind === "ring") return `<span class="ui fxui" style="${st}"><span class="btn" data-variant="secondary" style="box-shadow:0 0 0 2px ${tBg(t)},0 0 0 4px var(--ring)">Focused button</span><span style="font-size:13px">Keyboard focus</span></span>`;
  if (kind === "input") return `<span class="ui fxui" style="${st}"><span class="input fxin">Email address</span><span class="fxck"><i></i>I agree to the terms</span></span>`;
  return `<span class="ui fxui" style="${st}"><b style="font-size:14px">Company</b><span class="input fxin" style="color:var(--muted-foreground)">e.g. Your company</span><span style="color:var(--muted-foreground);font-size:13px">We'll only use this to tailor the proposal.</span></span>`; };
const FIX = {};
const a11yFixPanel = (k, c) => { const K = A11Y_KINDS[c.kind], t = D.themes.find(x => x.id === c.theme), st = FIX[k] || {}, cur = K.get(t), bg = tBg(t), rec = a11yRec(cur, bg, K.min);
  const val = st.v || (rec && rec.id); if (!val) return `<section class="fixp"><p>No palette colour reaches ${K.min}:1 on this background. Change the background instead.</p></section>`;
  const after = JSON.parse(JSON.stringify(t)); K.set(after, val); const ra = ratio(K.get(after), bg), rb = ratio(cur, bg), own = !!st.v;
  return `<section class="fixp" data-fixk="${k}"><span class="fxab"><figure><figcaption><b>Failing now</b> · ${esc(cname(Object.keys(C).find(id => hex(id) === cur) || cur))} · <span class="fxbad">${rb.toFixed(1)}:1</span></figcaption>${a11yPrev(c.kind, t)}</figure>
  <figure class="${own ? "own" : "rec"}"><figcaption><b>${own ? "Your change" : "Recommended fix"}</b> · ${esc(cname(val))}${C[val] ? ` <code>--${esc(tok(val))}</code>` : ""} · <span class="${ra >= K.min ? "fxok" : "fxbad"}">${ra.toFixed(1)}:1 ${ra >= K.min ? "passes" : "still fails"}</span></figcaption>${a11yPrev(c.kind, after)}</figure></span>
  ${st.err ? `<p class="fxerr">${esc(st.err)}</p>` : st.note ? `<p class="fxnote">${esc(st.note)}</p>` : ""}
  <span class="fxrow"><label class="fxin2"><span>What would you change?</span><input type="text" data-fixtxt="${k}" value="${esc(st.txt || "")}" placeholder="e.g. use Slate 600, #4A5170, or darker"></label><button class="btn-s" data-fixprev="${k}">Update preview</button><button class="btn-k" data-fixapply="${k}" ${ra >= K.min ? "" : "disabled"}>${own ? "Confirm and apply" : "Approve fix"}</button></span>
  <small class="fxscope">Applies to the ${esc(t.name)} theme only.</small></section>`; };
B.a11yChecks = () => {
  const out = [];
  D.themes.filter(t => t.bg !== "image").forEach(t => ["text", "ring", "input", "muted"].forEach(kind => { const K = A11Y_KINDS[kind], r = ratio(K.get(t), tBg(t)), pass = r >= K.min; out.push([pass ? "good" : "bad", `${K.label} on ${t.name}: ${r.toFixed(1)}:1`, pass ? K.ok : K.bad, pass ? null : { kind, theme: t.id }]); }));
  const order = ["text", "ring", "input", "muted"]; out.sort((x, y) => (x[3] ? order.indexOf(x[3].kind) : 0) - (y[3] ? order.indexOf(y[3].kind) : 0));
  const minB = Math.min(...D.buttons.sizes.map(z => z.h)); out.push([minB >= 44 ? "good" : minB >= 24 ? "warn" : "bad", `Smallest button is ${minB}px tall`, minB >= 44 ? "Comfortably above the 24px minimum target (2.5.8)." : minB >= 24 ? "Meets the 24px minimum; 44px is better on touch screens." : "Below the 24px minimum target size."]);
  const body = D.type.scale.find(s => s.role === "Body"); if (body) { const [sz, lh] = tVals2(body, "m"); out.push([sz >= 16 && lh >= 1.5 ? "good" : "warn", `Mobile body text: ${sz}px, line height ${lh}`, sz >= 16 && lh >= 1.5 ? "Readable size and spacing (1.4.12)." : "Aim for 16px and 1.5 line height or more."]); }
  const nBad = out.filter(o => o[3]).length;
  return `<p class="cap" style="margin:0 0 12px"><span>Target: ${esc((D.a11y || {}).standard || "WCAG 2.2 AA")}${nBad ? ` · ${nBad} colour check${nBad > 1 ? "s" : ""} failing. Open one to preview the fix.` : ""}</span></p><div class="checks" id="a11yList">${out.map(([k, t, d, fx]) => { const key = fx ? `${fx.kind}:${fx.theme}` : ""; return `<div class="${k}"><i>${k === "good" ? "✓" : "!"}</i><span class="ckb"><b style="font-weight:500">${esc(t)}</b><br><span style="color:var(--mute);font-size:14px">${esc(d)}</span></span>${fx ? `<button class="btn-s" data-fixopen="${key}" aria-expanded="${!!(FIX[key] && FIX[key].open)}">${FIX[key] && FIX[key].open ? "Hide fix" : "Review fix"}</button>` : ""}</div>${fx && FIX[key] && FIX[key].open ? a11yFixPanel(key, fx) : ""}`; }).join("")}</div>`;
};
const a11yRefresh = () => { const l = document.getElementById("a11yList"); if (!l) return; const w = document.createElement("div"); w.innerHTML = B.a11yChecks(); l.parentElement.replaceChild(w.querySelector("#a11yList"), l); };
const fxRun = k => { const [kind, th] = k.split(":"), K = A11Y_KINDS[kind], t = D.themes.find(x => x.id === th), inp = document.querySelector(`[data-fixtxt="${k}"]`), txt = inp ? inp.value : "", st = FIX[k] = { ...(FIX[k] || {}), open: true, txt };
  const base = st.v || ((a11yRec(K.get(t), tBg(t), K.min) || {}).id) || K.get(t), r = a11yParse(txt, base, tBg(t), K.min); delete st.err; delete st.note; if (r.err) st.err = r.err; else { st.v = r.v; if (r.note) st.note = r.note; } a11yRefresh(); const ni = document.querySelector(`[data-fixtxt="${k}"]`); if (ni) ni.focus(); };
document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-fixopen],[data-fixprev],[data-fixapply]"); if (!b) return; e.preventDefault();
  if (b.dataset.fixopen) { const k = b.dataset.fixopen; FIX[k] = { ...(FIX[k] || {}), open: !(FIX[k] && FIX[k].open) }; return a11yRefresh(); }
  if (b.dataset.fixprev) return fxRun(b.dataset.fixprev);
  if (b.dataset.fixapply) { const k = b.dataset.fixapply, [kind, th] = k.split(":"), K = A11Y_KINDS[kind], i = D.themes.findIndex(x => x.id === th), t = D.themes[i], st = FIX[k] || {}, v = st.v || ((a11yRec(K.get(t), tBg(t), K.min) || {}).id); if (!v) return;
    K.set(t, v); delete FIX[k]; S.sysEdited = true; save(); rerender(); toast(`${K.label} on ${t.name} now ${cname(v)}`); } });
document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.dataset && e.target.dataset.fixtxt) { e.preventDefault(); fxRun(e.target.dataset.fixtxt); } });
/* Icon set: 64 common website and system icons, drawn on a 24px grid in the Lucide style (ISC licence).
   Stroke width, line caps and joins come from D.icons, so a client's icon style restyles every icon here and in downloads. */
const icC = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}"/>`, icP = d => `<path d="${d}"/>`, icR = (x, y, w, h, rx) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
const ICON_GROUPS = [
  ["Arrows", { "arrow-right": icP("M5 12h14") + icP("m12 5 7 7-7 7"), "arrow-left": icP("m12 19-7-7 7-7") + icP("M19 12H5"), "arrow-up": icP("m5 12 7-7 7 7") + icP("M12 19V5"), "arrow-down": icP("M12 5v14") + icP("m19 12-7 7-7-7"), "chevron-right": icP("m9 18 6-6-6-6"), "chevron-left": icP("m15 18-6-6 6-6"), "chevron-down": icP("m6 9 6 6 6-6"), "chevron-up": icP("m18 15-6-6-6 6") }],
  ["Menus and controls", { menu: icP("M4 6h16M4 12h16M4 18h16"), close: icP("M18 6 6 18M6 6l12 12"), plus: icP("M5 12h14M12 5v14"), minus: icP("M5 12h14"), "more-horizontal": icC(12, 12, 1) + icC(19, 12, 1) + icC(5, 12, 1), "more-vertical": icC(12, 12, 1) + icC(12, 5, 1) + icC(12, 19, 1), search: icC(11, 11, 8) + icP("m21 21-4.3-4.3"), filter: icP("M22 3H2l8 9.46V19l4 2v-8.54L22 3z") }],
  ["Actions", { "external-link": icP("M15 3h6v6") + icP("M10 14 21 3") + icP("M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"), download: icP("M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4") + icP("m7 10 5 5 5-5") + icP("M12 15V3"), upload: icP("M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4") + icP("m17 8-5-5-5 5") + icP("M12 3v12"), share: icC(18, 5, 3) + icC(6, 12, 3) + icC(18, 19, 3) + icP("m8.59 13.51 6.83 3.98") + icP("m15.41 6.51-6.82 3.98"), copy: icR(8, 8, 14, 14, 2) + icP("M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"), edit: icP("M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z") + icP("m15 5 4 4"), trash: icP("M3 6h18") + icP("M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6") + icP("M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2") + icP("M10 11v6M14 11v6"), refresh: icP("M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8") + icP("M21 3v5h-5") + icP("M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16") + icP("M8 16H3v5") }],
  ["Alerts and status", { check: icP("M20 6 9 17l-5-5"), "check-circle": icC(12, 12, 10) + icP("m9 12 2 2 4-4"), "alert-circle": icC(12, 12, 10) + icP("M12 8v4M12 16h.01"), "alert-triangle": icP("m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3") + icP("M12 9v4M12 17h.01"), info: icC(12, 12, 10) + icP("M12 16v-4M12 8h.01"), help: icC(12, 12, 10) + icP("M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3") + icP("M12 17h.01"), "x-circle": icC(12, 12, 10) + icP("m15 9-6 6M9 9l6 6"), bell: icP("M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9") + icP("M10.3 21a1.94 1.94 0 0 0 3.4 0") }],
  ["Contact", { phone: icP("M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"), email: icR(3, 5, 18, 14, 2) + icP("m3 7 9 6 9-6"), message: icP("M7.9 20A9 9 0 1 0 4 16.1L2 22Z"), send: icP("m22 2-7 20-4-9-9-4Z") + icP("M22 2 11 13"), user: icP("M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2") + icC(12, 7, 4), users: icP("M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2") + icC(9, 7, 4) + icP("M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"), globe: icC(12, 12, 10) + icP("M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20") + icP("M2 12h20"), home: icP("m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z") + icP("M9 22V12h6v10") }],
  ["Location and date", { location: icP("M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z") + icC(12, 10, 3), map: icP("M14.1 5.55a2 2 0 0 0 1.8 0l3.66-1.83A1 1 0 0 1 21 4.62v12.76a1 1 0 0 1-.55.9l-4.55 2.27a2 2 0 0 1-1.8 0l-4.2-2.1a2 2 0 0 0-1.8 0l-3.66 1.83A1 1 0 0 1 3 19.38V6.62a1 1 0 0 1 .55-.9l4.55-2.27a2 2 0 0 1 1.8 0z") + icP("M15 5.76v15M9 3.24v15"), directions: icP("M3 11 22 2l-9 19-2-8-8-2z"), compass: icC(12, 12, 10) + icP("m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36z"), building: icR(4, 2, 16, 20, 2) + icP("M9 22v-4h6v4") + icP("M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"), calendar: icR(3.5, 5, 17, 15, 2.5) + icP("M3.5 10h17M8 3v4M16 3v4"), "date-picked": icR(3.5, 5, 17, 15, 2.5) + icP("M3.5 10h17M8 3v4M16 3v4") + icP("m9 15 2 2 4-4"), clock: icC(12, 12, 10) + icP("M12 6v6l4 2") }],
  ["Form fields", { "show-password": icP("M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0") + icC(12, 12, 3), "hide-password": icP("M9.88 9.88a3 3 0 1 0 4.24 4.24") + icP("M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68") + icP("M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61") + icP("m2 2 20 20"), lock: icR(3, 11, 18, 11, 2) + icP("M7 11V7a5 5 0 0 1 10 0v4"), card: icR(2, 5, 20, 14, 2) + icP("M2 10h20"), "at-sign": icC(12, 12, 4) + icP("M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"), attach: icP("m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"), options: icP("M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4"), "log-in": icP("M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4") + icP("m10 17 5-5-5-5") + icP("M15 12H3") }],
  ["Social and media", { facebook: icP("M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"), instagram: icR(2, 2, 20, 20, 5) + icP("M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z") + icP("M17.5 6.5h.01"), linkedin: icP("M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z") + icR(2, 9, 4, 12, 0) + icC(4, 4, 2), youtube: icP("M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17") + icP("m10 15 5-3-5-3z"), x: icP("M4 4h4.5L20 20h-4.5z") + icP("M20 4l-6.6 7.6M4 20l6.6-7.6"), tiktok: icP("M16 3v11.5a4.5 4.5 0 1 1-4.5-4.5") + icP("M16 3a5 5 0 0 0 5 5"), play: icP("M6 3l14 9-14 9z"), image: icR(3, 3, 18, 18, 2) + icC(9, 9, 2) + icP("m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21") }]
];
/* A client icon set lives in data, never in this file: D.icons.groups = [[group, { name: "<svg inner markup>" or { w, h, d, sw } }]]. { w, h, d } draws a Figma icon at its own size, centred in the 24px box. Without it, the Lucide set above is used. */
const icT = (w, h, d, sw) => `<g transform="translate(${(24 - w) / 2} ${(24 - h) / 2})"><path d="${d}"${sw ? ` stroke-width="${sw}"` : ""}/></g>`;
if (((D.icons || {}).groups || []).length) ICON_GROUPS.splice(0, ICON_GROUPS.length, ...D.icons.groups.map(([g, set]) => [g, Object.fromEntries(Object.entries(set).map(([n, v]) => [n, typeof v === "string" ? v : icT(v.w, v.h, v.d, v.sw)]))]));
const ICS = Object.assign({}, ...ICON_GROUPS.map(g => g[1]));
const icAttr = () => { const I = D.icons || {}; return `fill="none" stroke="currentColor" stroke-width="${I.stroke || 2}" stroke-linecap="${I.cap || "round"}" stroke-linejoin="${I.join || "round"}"`; };
const icSvg = (n, px, std) => `<svg ${std ? 'xmlns="http://www.w3.org/2000/svg" ' : ""}width="${px || 24}" height="${px || 24}" viewBox="0 0 24 24" ${icAttr()}${std ? "" : ' aria-hidden="true"'}>${ICS[n] || ""}</svg>`;
B.icons = () => { const I = D.icons || {};
  return `<div class="icg">${ICON_GROUPS.map(([g, set]) => Object.keys(set).map(n => `<div class="icc" title="${esc(g)}: ${esc(n)}">${icSvg(n)}<small>${esc(n)}</small><span class="icx"><button type="button" class="icb" data-icdl="${esc(n)}" aria-label="Download ${esc(n)} SVG">${ICS.download ? icSvg("download", 14) : ""}SVG</button><button type="button" class="icb" data-iccp="${esc(n)}" aria-label="Copy ${esc(n)} SVG code">Copy</button></span></div>`).join("")).join("")}</div>
  <div class="ics">${(I.sizes || []).map(z => typeof z === "number" ? { px: z } : z).sort((x, y) => y.px - x.px).map(z => `<span>${icSvg("search", z.px)}<small><b>${z.px} × ${z.px}px</b>${z.bp ? `<br>${esc(z.bp)}` : ""}${z.use ? `<br>${esc(z.use)}` : !z.bp ? "<br>Project addition" : ""}</small></span>`).join("")}</div>
  <p class="cap"><span>${esc(I.style || "")}. ${esc(I.set || "")}. Rows: ${ICON_GROUPS.map(g => g[0].toLowerCase()).join(", ")}. Hover an icon to download its SVG or copy the code.</span></p>${B.list({ items: I.rules || [] })}`; };
/* SVG download: uses the page's downloads capability where available, then a plain file link, then the clipboard */
let DLNS; try { if (window.claude && window.claude.use) window.claude.use("downloads").then(x => { DLNS = x; }, () => {}); } catch (e) {}
const icFile = n => `<?xml version="1.0" encoding="UTF-8"?>\n${icSvg(n, 24, true)}\n`;
document.addEventListener("click", async e => { const b = e.target.closest && e.target.closest("[data-icdl],[data-iccp]"); if (!b) return; e.preventDefault(); e.stopPropagation();
  const n = b.dataset.icdl || b.dataset.iccp, svg = icFile(n), fn = `${String(D.meta.client || "icon").toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${n}.svg`;
  if (b.dataset.iccp) return copy(svg, `${n}.svg code copied`);
  if (DLNS === undefined) { try { DLNS = window.claude && window.claude.use ? await Promise.race([window.claude.use("downloads"), new Promise(r => setTimeout(() => r(undefined), 1500))]) : null; } catch (err) { DLNS = null; } }
  if (DLNS) { try { await DLNS.save({ filename: fn, data: new Blob([svg], { type: "image/svg+xml" }) }); return; } catch (err) { if (err && /declin|cancel|abort/i.test(String(err.code || err.message))) return; } }
  try { const u = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" })), a2 = document.createElement("a"); a2.href = u; a2.download = fn; document.body.appendChild(a2); a2.click(); a2.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); toast(`${fn} downloaded`); } catch (err) { copy(svg, "Download blocked, so the SVG code was copied instead"); } });
B.elevation = () => `<div class="grid g4 elv">${(D.elevation || []).map(e => `<div><span style="box-shadow:${e.v}"></span><b>${esc(e.name)}</b><small>${esc(e.use)}</small></div>`).join("")}</div>`;
/* ---------- Motion: easing curves as graphs with a ball riding each curve, durations as timed fills ---------- */
const EZK = { linear: [0, 0, 1, 1], ease: [.25, .1, .25, 1], "ease-in": [.42, 0, 1, 1], "ease-out": [0, 0, .58, 1], "ease-in-out": [.42, 0, .58, 1] };
const ezPts = v => { const m = /cubic-bezier\(([^)]+)\)/.exec(v || ""); if (m) { const n = m[1].split(",").map(Number); if (n.length === 4 && n.every(x => !isNaN(x))) return n; } return EZK[String(v).trim()] || EZK.ease; };
const bz = (p1, p2, t) => 3 * (1 - t) * (1 - t) * t * p1 + 3 * (1 - t) * t * t * p2 + t * t * t;
const ezAt = (P, x) => { if (x <= 0) return 0; if (x >= 1) return 1; let lo = 0, hi = 1, t = x; for (let k = 0; k < 30; k++) { t = (lo + hi) / 2; bz(P[0], P[2], t) < x ? lo = t : hi = t; } return bz(P[1], P[3], t); };
const MG = { w: 260, h: 220, l: 34, r: 14, t: 14, b: 30 };
const mgX = x => MG.l + x * (MG.w - MG.l - MG.r), mgY = (y, lo, hi) => MG.t + (hi - y) / (hi - lo) * (MG.h - MG.t - MG.b);
const ezGraph = (P, idx) => { const lo = Math.min(0, P[1], P[3]) - .05, hi = Math.max(1, P[1], P[3]) + .05, X = mgX, Y = y => mgY(y, lo, hi);
  const pts = Array.from({ length: 61 }, (_, k) => { const t = k / 60; return `${X(bz(P[0], P[2], t)).toFixed(1)},${Y(bz(P[1], P[3], t)).toFixed(1)}`; }).join(" ");
  return `<svg class="mgr" viewBox="0 0 ${MG.w} ${MG.h}" role="img" aria-label="Easing curve from start to end, cubic-bezier(${P.join(", ")})">
    <rect x="${X(0)}" y="${Y(1)}" width="${X(1) - X(0)}" height="${Y(0) - Y(1)}" class="mgbox"/>
    ${[.25, .5, .75].map(g => `<line x1="${X(g)}" x2="${X(g)}" y1="${Y(1)}" y2="${Y(0)}" class="mggrid"/><line x1="${X(0)}" x2="${X(1)}" y1="${Y(g)}" y2="${Y(g)}" class="mggrid"/>`).join("")}
    <line x1="${X(0)}" y1="${Y(0)}" x2="${X(1)}" y2="${Y(1)}" class="mglin"/>
    <line x1="${X(0)}" y1="${Y(0)}" x2="${X(P[0])}" y2="${Y(P[1])}" class="mgh"/><line x1="${X(1)}" y1="${Y(1)}" x2="${X(P[2])}" y2="${Y(P[3])}" class="mgh"/>
    <circle cx="${X(P[0])}" cy="${Y(P[1])}" r="4" class="mgcp"/><circle cx="${X(P[2])}" cy="${Y(P[3])}" r="4" class="mgcp"/>
    <text x="${X(P[0]) + 7}" y="${Y(P[1]) + 4}" class="mgtx">P1</text><text x="${X(P[2]) + 7}" y="${Y(P[3]) + 4}" class="mgtx">P2</text>
    <polyline points="${pts}" class="mgc"/>
    <text x="${X(0)}" y="${MG.h - 8}" class="mgax">0ms</text><text x="${X(1)}" y="${MG.h - 8}" class="mgax" text-anchor="end" data-mgend="${idx}">end</text><text x="${X(.5)}" y="${MG.h - 8}" class="mgax" text-anchor="middle">Time →</text>
    <text x="${MG.l - 6}" y="${Y(0) + 4}" class="mgax" text-anchor="end">0%</text><text x="${MG.l - 6}" y="${Y(1) + 4}" class="mgax" text-anchor="end">100%</text>
    <text transform="translate(11 ${(Y(0) + Y(1)) / 2}) rotate(-90)" class="mgax" text-anchor="middle">Progress →</text>
    <line x1="${X(0)}" x2="${X(0)}" y1="${Y(0)}" y2="${Y(0)}" class="mgtime" data-mgtime="${idx}"/>
    <circle cx="${X(0)}" cy="${Y(0)}" r="7" class="mgball" data-mgball="${idx}"/>
  </svg>`; };
const moState = {}; let moEz = 0;
B.motion = () => { const M = D.motion || {}, durs = M.durations || [], eas = M.easing || [], base = durs.find(d => /base/i.test(d.name)) || durs[0] || { name: "Base", ms: 250 }, mx = Math.max(...durs.map(d => d.ms), 1);
  if (moEz >= eas.length) moEz = 0; const cards = eas.map((e, i) => [e, i]).filter(([, i]) => i === moEz).map(([e, i]) => { const P = ezPts(e.v), sel = moState[i] || base.name; const d = durs.find(x => x.name === sel) || base;
    return `<figure class="mcard" data-moi="${i}" data-mop="${P.join(",")}" data-moms="${d.ms}"><figcaption><span class="mohead">${eas.length > 1 ? `<span class="tog mtog" role="group" aria-label="Easing">${eas.map((x, k) => `<button type="button" data-moez="${k}" aria-pressed="${k === i}">${esc(x.name)}</button>`).join("")}</span>` : `<b>${esc(e.name)}</b>`}<span class="mchips" role="group" aria-label="Play ${esc(e.name)} at">${durs.map(x => `<button type="button" class="mchip" data-mochip="${i}" data-mon="${esc(x.name)}" aria-pressed="${x.name === d.name}" title="${esc(x.use || "")}">${esc(x.name)} · ${x.ms}ms</button>`).join("")}</span></span><span>${esc(e.use || "")}</span></figcaption>
      ${ezGraph(P, i)}
      <dl class="mvals"><div><dt>CSS</dt><dd><code>${esc(e.v)}</code></dd></div><div><dt>P1</dt><dd><code>(${P[0]}, ${P[1]})</code></dd></div><div><dt>P2</dt><dd><code>(${P[2]}, ${P[3]})</code></dd></div><div><dt>Playing at</dt><dd><code>${d.ms}ms</code> <span class="mdu">${esc(d.use || "")}</span></dd></div></dl><div class="mtok"><b>Tokens</b><table>${[...durs.map(x => [`--duration-${x.name.toLowerCase()}`, `${x.ms}ms`, x.use]), ...eas.map(x => [`--ease-${x.name.toLowerCase()}`, x.v, x.use])].map(([t, v, u]) => `<tr><td><code>${esc(t)}</code></td><td><code>${esc(v)}</code></td><td>${esc(u || "")}</td></tr>`).join("")}</table>${M.note ? `<p>${esc(M.note)}</p>` : ""}</div></figure>`; }).join("");
  const dur = durs.map(d => `<div class="mdur"><span class="mdl"><b>${esc(d.name)}</b><code>${d.ms}ms</code></span><span class="mdt" style="--w:${d.ms / mx * 100}%"><i data-mdfill data-moms="${d.ms}"></i></span><small>${esc(d.use || "")}</small></div>`).join("");
  return `<h3 class="moh">Easing</h3><p class="mosub">How a movement speeds up and slows down. Switch between easings with the toggle. Time runs left to right, progress bottom to top. The ball rides the curve: where the line is steep, things move fast; where it's flat, they ease off.</p>
  <div class="mcards" id="moCards" style="--mo-c:${C.core && !D.meta.sample ? hex("core") : "#141414"}">${cards}</div>

`; };
/* one animation loop drives every ball and fill on screen; reduced motion shows the end state */
let moRaf = null, moT0 = 0;
const moTick = now => { moRaf = null; const cards = document.querySelectorAll(".mcard"), fills = document.querySelectorAll("[data-mdfill]"); if (!cards.length && !fills.length) return; if (!moT0) moT0 = now;
  const rm = reduceMo(), el = now - moT0;
  cards.forEach(c => { const P = c.dataset.mop.split(",").map(Number), ms = +c.dataset.moms, cyc = ms + 5000, x = rm ? 1 : Math.min(1, (el % cyc) / ms), y = ezAt(P, x), i = c.dataset.moi, svg = c.querySelector("svg");
    const lo = Math.min(0, P[1], P[3]) - .05, hi = Math.max(1, P[1], P[3]) + .05, b = c.querySelector(`[data-mgball="${i}"]`), tl = c.querySelector(`[data-mgtime="${i}"]`), bar = c.querySelector(`[data-mgbar="${i}"]`), end = c.querySelector(`[data-mgend="${i}"]`);
    if (b) { b.setAttribute("cx", mgX(x)); b.setAttribute("cy", mgY(y, lo, hi)); } if (tl) { tl.setAttribute("x1", mgX(x)); tl.setAttribute("x2", mgX(x)); tl.setAttribute("y1", mgY(0, lo, hi)); tl.setAttribute("y2", mgY(y, lo, hi)); }
    if (bar) bar.style.left = `calc(${Math.max(-0.1, Math.min(1.1, y)) * 100}% - ${y * 14}px)`; if (end) end.textContent = ms + "ms"; });
  const E = ezPts((document.querySelector(".mdurs") || {}).dataset ? document.querySelector(".mdurs").dataset.moe : "ease"), mx = Math.max(...[...fills].map(f => +f.dataset.moms), 1), cyc = mx + 5000;
  fills.forEach(f => { const ms = +f.dataset.moms, x = rm ? 1 : Math.min(1, (el % cyc) / ms); f.style.width = `calc(var(--w) * ${ezAt(E, x).toFixed(4)})`; });
  if (!rm) moRaf = requestAnimationFrame(moTick); };
const moStart = () => { if (!moRaf && document.querySelector(".mcard,[data-mdfill]")) { moT0 = 0; moRaf = requestAnimationFrame(moTick); } };
new MutationObserver(() => moStart()).observe(document.body, { childList: true, subtree: true });
document.addEventListener("click", e => { const z = e.target.closest && e.target.closest("[data-moez]"); if (z) { e.preventDefault(); moEz = +z.dataset.moez; const w = document.getElementById("moCards"), tmp = document.createElement("div"); tmp.innerHTML = B.motion(); const n = tmp.querySelector("#moCards"); if (w && n) w.replaceWith(n); moT0 = 0; return; } });
document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-mochip]"); if (!b) return; e.preventDefault(); const i = b.dataset.mochip, c = b.closest(".mcard"), d = ((D.motion || {}).durations || []).find(x => x.name === b.dataset.mon); if (!c || !d) return;
  moState[i] = d.name; c.dataset.moms = d.ms; c.querySelectorAll("[data-mochip]").forEach(x => x.setAttribute("aria-pressed", x === b)); const v = c.querySelectorAll(".mvals code"); if (v[3]) v[3].textContent = d.ms + "ms"; const u = c.querySelector(".mdu"); if (u) u.textContent = d.use || ""; moT0 = 0; });
B.formDemo = () => { const err = ((D.tokens || {}).feedback || []).find(f => f.id === "error") || { fg: "#b3261e", bg: "#fbe1df", line: "#b3261e" };
  return `<div class="ui uipanel uform" style="${uiVars(thOf("light"))};background:var(--background);box-shadow:inset 0 0 0 1px var(--line);margin-bottom:24px"><div class="alert esum" data-variant="error" role="alert" style="grid-column:1/-1;border-width:2px;background:${hex(err.bg)};color:${hex(err.fg)};border-color:${hex(err.line)}"><strong>There's a problem</strong><p><a href="#s-forms">Enter an email address in the correct format, like name@example.com</a></p></div>
  <div class="field"><label>Full name</label><input class="input" value="Jane Smith" readonly></div><div class="field"><label>Email</label><input class="input" value="jane@" aria-invalid="true" readonly><p role="alert">Enter an email address in the correct format, like name@example.com</p></div>
  <div class="field"><label>Company <span style="font-weight:400;color:var(--muted-foreground)">(optional)</span></label><input class="input" readonly></div><div class="field" style="align-self:end">${uiBtn("primary", "Default", "Send enquiry")}</div></div>`; };
B.states = () => { const F = Object.fromEntries(((D.tokens || {}).feedback || []).map(f => [f.id, f]));
  const card = (n, body) => `<div class="stc"><small>${n}</small>${body}</div>`;
  return `<div class="grid g4">${card("Empty", `<div class="stb"><b>No events yet</b><span>New events appear here as they're announced.</span><span class="ui" style="${uiVars(thOf("light"))}">${uiBtn("secondary", "Default", "Get notified", "sm")}</span></div>`)}
  ${card("Loading", '<div class="stb sk"><i style="height:90px"></i><i style="width:70%"></i><i style="width:90%"></i><i style="width:40%"></i></div>')}
  ${card("Error", `<div class="stb" style="background:${hex((F.error || {}).bg)};color:${hex((F.error || {}).fg)}"><b>We couldn't load events</b><span>Check your connection and try again.</span><u>Try again</u></div>`)}
  ${card("Success", `<div class="stb" style="background:${hex((F.success || {}).bg)};color:${hex((F.success || {}).fg)}"><b>✓ You're booked in</b><span>We've emailed your confirmation.</span></div>`)}</div>`; };
B.labels = () => tbl(["Where", "Write", "Not"], ((D.content || {}).labels || []).map(l => `<tr><td class="mute">${esc(l.use)}</td><td><b style="font-weight:500">${esc(l.do)}</b></td><td class="mute" style="text-decoration:line-through">${esc(l.dont)}</td></tr>`));
B.errorMsgs = () => tbl(["Situation", "Message"], ((D.content || {}).errors || []).map(e => `<tr><td class="mute">${esc(e.field)}</td><td>${esc(e.msg)}</td></tr>`));
B.seoPatterns = () => tbl(["Template", "Title pattern", "Meta description pattern"], ((D.content || {}).seo || []).map(e => `<tr><td>${esc(e.tpl)}</td><td><code>${esc(e.title)}</code></td><td class="mute">${esc(e.meta)}</td></tr>`)) + `<p class="cap"><span>${esc((D.content || {}).limits || "")}</span></p>`;
B.templateMap = () => { const P = SM().pages;
  return `<div class="tmap">${(D.templates || []).map(t => { const pt = pTypes().find(x => x.name.toLowerCase() === t.name.toLowerCase()), n = pt ? P.filter(p => p.type === pt.id).length : null;
    return `<div class="tm"><div class="tmh">${pt ? `<i style="background:${pt.colour}"></i>` : '<i class="none"></i>'}<b>${esc(t.name)}</b>${t.desc ? `<span class="tmd">${esc(t.desc)}</span>` : ""}<small>${n === null ? `No sitemap template called ${esc(t.name)} yet` : `${n} page${n === 1 ? "" : "s"} in the sitemap`}</small></div><ol>${t.components.map(c => { const cp = D.components.find(x => x.name === c); return `<li><span>${esc(c)}</span><span class="chip">${esc(cp ? cp.status : "Not in library")}</span></li>`; }).join("")}</ol></div>`; }).join("")}</div>`; };
B.tracking = () => tbl(["Component", "Event", "Parameters"], (D.build || []).map(b => `<tr><td>${esc(b.component)}</td><td><code>${esc(b.event)}</code></td><td class="mute"><code>${esc(b.params)}</code></td></tr>`));
B.cmsMap = () => tbl(["Component", "Craft block", "Fields"], (D.build || []).map(b => `<tr><td>${esc(b.component)}</td><td>${esc(b.block)}</td><td class="mute"><code>${esc(b.fields)}</code></td></tr>`));
B.lifecycle = () => `<div class="lc">${(((D.governance || {}).lifecycle) || []).map((l, i) => `<div><span class="chip">${esc(l.s)}</span><small>${esc(l.d)}</small></div>`).join('<i aria-hidden="true">→</i>')}</div>`;
B.decisions = () => tbl(["Date", "Decision", "Why", "Who"], (((D.governance || {}).decisions) || []).slice().sort((a, b) => b.date.localeCompare(a.date)).map(x => `<tr><td class="mute" style="white-space:nowrap">${fmt(x.date)}</td><td><b style="font-weight:500">${esc(x.decision)}</b></td><td class="mute">${esc(x.why)}</td><td class="mute">${esc(x.who)}</td></tr>`));
/* ---------- hub home: what we need from the client ---------- */
const pDays = d => Math.round((pDate(d) - pDate(today())) / 864e5);
const pmOf = () => { const P = D.project || {}; return (P.contacts || []).find(c => c.name === P.pm) || (P.contacts || []).find(c => /project manager/i.test(c.role)) || (P.contacts || [])[0] || {}; };
const askMail = a => { const pm = pmOf(); return `mailto:${encodeURIComponent(pm.email || "")}?subject=${encodeURIComponent(`${D.meta.client}: ${a.t}`)}&body=${encodeURIComponent(`Hi ${(pm.name || "").split(" ")[0]},\n\nAbout "${a.t}":\n\n`)}`; };
const dueTag = a => { if (a.done) return `<span class="due ok">Done${a.doneDate ? ` · ${fmt(a.doneDate)}` : ""}</span>`; if (!a.due) return ""; const n = pDays(a.due);
  return n < 0 ? `<span class="due bad">Overdue · was due ${fmt(a.due)}</span>` : n === 0 ? `<span class="due warn">Due today</span>` : n <= 7 ? `<span class="due warn">Due in ${n} day${n > 1 ? "s" : ""} · ${fmt(a.due)}</span>` : `<span class="due">Due ${fmt(a.due)}</span>`; };
const askRow = a => { const pm = pmOf(), how = a.how;
  return `<article class="ask${a.done ? " done" : ""}"><div class="ask-m"><div class="ask-t">${a.done ? '<span class="tick" aria-hidden="true">✓</span>' : ""}<b>${esc(a.t)}</b>${a.done ? `<span class="due ok">Received${a.doneDate ? ` · ${fmt(a.doneDate)}` : ""}</span>` : dueTag(a)}</div>${a.d ? `<p>${esc(a.d)}</p>` : ""}${a.why ? `<p class="why"><span>Why we need it:</span> ${esc(a.why)}</p>` : ""}
    ${how && !a.done ? `<details class="howto"><summary>How to do this${how.time ? ` <small>· about ${esc(how.time)}</small>` : ""}</summary><ol>${how.steps.map(st => `<li>${esc(String(st).replace(/\{email\}/g, (D.project || {}).accessEmail || pm.email || ""))}</li>`).join("")}</ol>${how.note ? `<p class="hn">${esc(how.note)}</p>` : ""}</details>` : ""}</div>
    ${a.done ? "" : `<div class="ask-a">${a.cta && a.cta.url ? `<a class="btn-k" href="${esc(a.cta.url)}" target="_blank" rel="noopener">${esc(a.cta.label)}</a>` : ""}<a class="btn-s" href="${askMail(a)}">Email ${esc((pm.name || "the project manager").split(" ")[0])}</a></div>`}</article>`; };
B.asks = () => { const A = (D.project || {}).asks || [], open = A.filter(a => !a.done).sort((x, y) => (x.due || "9") < (y.due || "9") ? -1 : 1), done = A.filter(a => a.done);
  if (!A.length) return '<p class="empty">Nothing needed from you right now.</p>';
  return `<div class="asks">${open.concat(done).map(askRow).join("")}</div>`; }; /* one list, same row style: still needed first, then received */
/* status strip: current phase, next phase, who the project is waiting on */
B.pstatus = () => { const T = (D.project || {}).timeline || [], cur = T.find(t => t.state === "current"), nx = T.find(t => t.state === "next"), A = ((D.project || {}).asks || []).filter(a => !a.done), late = A.filter(a => a.due && pDays(a.due) < 0).length;
  return `<div class="pst"><a href="#timeline"><small>Now</small><b>${esc(cur ? cur.phase : "Not started")}</b>${cur ? `<span>Until ${fmt(cur.end)}</span>` : ""}</a><a href="#timeline"><small>Next</small><b>${esc(nx ? nx.phase : "Launch")}</b>${nx ? `<span>From ${fmt(nx.start)}</span>` : ""}</a><a href="#home" data-jump="asks" class="${late ? "late" : ""}"><small>Waiting on you</small><b>${A.length ? `${A.length} item${A.length > 1 ? "s" : ""}` : "Nothing"}</b><span>${late ? `${late} overdue` : A.length ? "None overdue" : "All caught up"}</span></a></div>`; };
const homeJobs = () => (D.home.jobs || []).length ? `<div class="jobs">${D.home.jobs.map(j => { const pg = j.page && findPage(j.page); return `<a href="${j.sec ? "#home" : j.href || (pg ? "#" + pg.id : "#")}"${j.sec ? ` data-jump="${esc(j.sec)}"` : ""}><b>${esc(j.t)}</b><span>${esc(j.d)}</span>${ic.chevR || ""}</a>`; }).join("")}${c.name === "Section spacing" ? `<label class="mkedt pgxoff"><input type="checkbox" role="switch" data-mkoff="${si}" checked><span>Spacing on</span></label>` : ""}</div>` : "";
/* ---------- Pages: mock-up pages assembled from components ----------
   Header and footer are fixed on every page; the sections between them can be reordered and re-themed.
   Edits are kept in this browser (like sitemap edits) until they are saved through Pending Changes. */
const MK_KEY = "hub-pages-v1" + (D.pagesRev ? "-" + D.pagesRev : ""); /* bump D.pagesRev when pages are rebuilt in data, so old browser edits don't hide them */
let mkSaved = {}; try { mkSaved = JSON.parse(localStorage.getItem(MK_KEY) || "{}"); } catch (e) {}
const MK0 = JSON.parse(JSON.stringify(D.mockups || []));
(D.mockups || []).forEach(m => { const sv = mkSaved[m.id]; if (Array.isArray(sv)) m.sections = sv; else if (sv && typeof sv === "object") { if (sv.sections) m.sections = sv.sections; if (sv.versions) m.versions = sv.versions; } });
/* Component names: renaming a component (admin, Library card or component page) updates it everywhere in the hub: Library, templates, pages and their saved versions, build handoff and DESIGN.md. Kept in this browser until saved through Pending Changes. */
const CN_KEY = "hub-cmp-names-v1"; let cmpNames = {}; try { cmpNames = JSON.parse(localStorage.getItem(CN_KEY) || "{}"); } catch (e) {}
const cmpRenameIn = (o, n, roots) => { const swap = a => (a || []).forEach((x, j) => { if (x === o) a[j] = n; }), secs = L => (L || []).forEach(x => { if (x && x.c === o) x.c = n; });
  roots.forEach(R => { (R.components || []).forEach(c => { if (c.name === o) { if (!c.kind && typeof cpKind === "function") { const k = cpKind(c); if (k) c.kind = k; } c.name = n; } });
    (R.templates || []).forEach(t => swap(t.components)); (R.mockups || []).forEach(m => { secs(m.sections); (m.versions || []).forEach(v => secs(v.sections)); }); (R.build || []).forEach(b => { if (b.component === o) b.component = n; }); });
  [S.cvar, S.cth, S.cpv].forEach(M => { if (M && o in M) { M[n] = M[o]; delete M[o]; } }); };
const cmpNamesApply = () => Object.entries(cmpNames).forEach(([orig, now]) => { const cur = (D.components || []).some(c => c.name === orig); if (cur) { cmpRenameIn(orig, now, [D]); MK0.forEach(m => { (m.sections || []).forEach(x => { if (x.c === orig) x.c = now; }); }); } });
cmpNamesApply();
const cmpRename = (i, name) => { const c = D.components[i]; name = String(name || "").replace(/\s+/g, " ").trim(); if (!c || !name || name === c.name) return false;
  if (D.components.some((x, j) => j !== i && x.name.toLowerCase() === name.toLowerCase())) { toast(`There's already a component called ${name}`); return false; }
  const o = c.name, orig = Object.keys(cmpNames).find(k => cmpNames[k] === o) || o; cmpRenameIn(o, name, [D]); MK0.forEach(m => (m.sections || []).forEach(x => { if (x.c === o) x.c = name; }));
  if (orig === name) delete cmpNames[orig]; else cmpNames[orig] = name; try { localStorage.setItem(CN_KEY, JSON.stringify(cmpNames)); } catch (e) {} if (S.cmpd === o) { S.cmpd = name; history.replaceState(null, "", cmpHref(c)); } toast(`Renamed to ${name} across the hub`); return true; };
document.addEventListener("dblclick", e => { const b = e.target.closest && e.target.closest("[data-cmprn]"); if (!b || S.view !== "admin" || b.isContentEditable) return; e.preventDefault(); e.stopPropagation(); const i = +b.dataset.cmprn, el = b; if (!el) return;
  el.contentEditable = "true"; el.spellcheck = false; el.focus(); const r = document.createRange(); r.selectNodeContents(el); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
  const done = ok => { el.removeEventListener("keydown", kd); el.removeEventListener("blur", bl); el.contentEditable = "false"; if (ok && cmpRename(i, el.textContent)) rerender(); else el.textContent = D.components[i].name; };
  const kd = ev => { if (ev.key === "Enter") { ev.preventDefault(); done(true); } if (ev.key === "Escape") { ev.preventDefault(); done(false); } }, bl = () => done(true);
  el.addEventListener("keydown", kd); el.addEventListener("blur", bl); }, true);
document.addEventListener("click", e => { if (e.target.closest && e.target.closest('[data-cmpname][contenteditable="true"]')) { e.preventDefault(); e.stopPropagation(); } }, true);
const mkSave = () => { try { const o = {}; (D.mockups || []).forEach(m => { const b = MK0.find(x => x.id === m.id) || {}, e = {};
  if (JSON.stringify(m.sections) !== JSON.stringify(b.sections)) e.sections = m.sections;
  if (JSON.stringify(m.versions || []) !== JSON.stringify(b.versions || [])) e.versions = m.versions;
  if (Object.keys(e).length) o[m.id] = e; }); mkSaved = o; localStorage.setItem(MK_KEY, JSON.stringify(o)); } catch (e) {} };
/* versions: snapshots saved on purpose ("Save version"). published names the version clients see; the working copy is admin-only. */
const mkVers = m => m.versions || [];
const mkLatest = m => mkVers(m)[mkVers(m).length - 1];
const mkPub = m => typeof m.published === "string" ? mkVers(m).find(v => v.v === m.published) : null;
const cmpBy = n => D.components.find(c => c.name === n);
const DEF_TH = { stats: "dark", cta: "brand", footer: "dark" };
const thTok = t => { const k = cpTok(); if (!t) return k; return { ...k, p1: hex(t.primary[0]), p1t: hex(t.primary[1]), p2: hex(t.secondary[0]), p2t: hex(t.secondary[1]), core: hex(t.link), ink: hex(t.text) }; };
/* the site header is whichever component has the header kind, whatever it is called (e.g. "Nav Bar") */
const HDR = () => ((D.components || []).find(c => cpKind(c) === "header") || {}).name || "Header and navigation";
/* Section spacing (M) sits between every pair of sections by default, so each gap can be resized or hidden with the eye toggle */
const spGap = () => ({ c: "Section spacing", v: { size: (D.sectionSpace || {}).default || "m" } });
const withGaps = L => L.reduce((o, x) => { if (o.length && o[o.length - 1].c !== "Section spacing" && x.c !== "Section spacing") o.push(spGap()); o.push(x); return o; }, []);
const mkSecs = m => (m.sections && m.sections.length) ? m.sections : withGaps(((D.templates || []).find(t => t.name === m.template) || { components: [] }).components.filter(n => n !== HDR() && n !== "Footer").map(c => ({ c })));
/* Pages are built from the Library: a component with a preview file renders that file (same variants and theme as its Library card); one without falls back to its built-in preview. Section options: { c, theme, v: { key: value } }. */
const cvDef = c => Object.fromEntries((c.variants || []).map(v => [v.key, v.default || v.options[0][0]]));
let MK_EDIT = false, VIEW = false; /* VIEW: the page opened on its own (#view/<id>), full width and live */ /* true on a page's detail view for admins (working version): sections get a toolbar and double-click editing */
const mkReal = (name, theme, m, v, cls = "", si) => { const c = cmpBy(name); if (!c || !c.preview) return ""; const vq = Object.fromEntries(Object.entries(v || {}).filter(([k]) => k !== "edits")), q = new URLSearchParams({ ...cvDef(c), ...vq, ...(si != null ? { page: "1" } : {}) }).toString(), over = theme && theme !== cthBase(c) ? theme : "", sec = si != null && m && m.id;
  const ek = sec ? ` data-ek="sec|${esc(m.id)}|${si}"${MK_EDIT ? ' data-em="1"' : ""}` : ` data-ek="cmp|${D.components.indexOf(c)}"`;
  const bar = sec && MK_EDIT ? `<div class="pgxbar"><b>${esc(name)}</b><select data-mkth="${si}" aria-label="Theme for ${esc(name)}">${D.themes.map(t => `<option value="${t.id}" ${(theme || cthBase(c)) === t.id ? "selected" : ""}>Theme: ${esc(t.name)}</option>`).join("")}</select>${(c.variants || []).map(o => { const cur = (v || {})[o.key] ?? o.default ?? o.options[0][0]; return `<select data-mksv="${si}|${esc(o.key)}" aria-label="${esc(o.label)}">${o.options.map(([val, lab]) => `<option value="${esc(val)}" ${String(cur) === String(val) ? "selected" : ""}>${esc(o.label)}: ${esc(lab)}</option>`).join("")}</select>`; }).join("")}</div>` : "";
  return `<div class="pgs pgx${cls}${bar ? " pged" : ""}" data-k="${cpKind(c) || "x"}">${bar}${pvFrame(c.preview + (q ? "?" + q : ""), name, VIEW ? document.documentElement.clientWidth : pvW(), "cpv", true).replace('class="cpv cpf"', `class="cpv cpf" data-th="${esc(over)}"${ek}`)}</div>`; };
const mkHead = m => { const first = mkSecs(m)[0], c = first && cmpBy(first.c), img = !!(c && (first.theme || c.theme) === "image" && !(first.v && first.v.bg && first.v.bg !== "image")), st = m.header || (img ? "transparent" : "filled");
  return mkReal(HDR(), null, m, { state: st, bare: "1" }, st === "transparent" ? " pghd" : "") || mkSection(HDR(), "light", m); };
const mkSection = (name, theme, m, v, si) => { const real = mkReal(name, theme, m, v, "", si); if (real) return real; const c = cmpBy(name), kind = c ? cpKind(c) : null, f = kind && CP[kind];
  const t = D.themes.find(x => x.id === (theme || DEF_TH[kind] || "light")) || D.themes[0], k = thTok(t), img = t.bg === "image";
  const bg = img ? `linear-gradient(#000000${Math.round((t.overlay ?? 40) * 2.55).toString(16).padStart(2, "0")},#000000${Math.round((t.overlay ?? 40) * 2.55).toString(16).padStart(2, "0")}),linear-gradient(160deg,#9a9a9a,#5e5e5e)` : hex(t.bg);
  let inner = f ? f(k, { ...(c ? cvDef(c) : {}), ...(v || {}), page: "1" }) : `<div class="cv-pad"><span class="cv-ph" style="height:22cqw">${esc(name)}</span></div>`;
  if (kind === "header") inner = inner.split('<div class="cv-pad">')[0] + (m && m.subnav && m.subnav.length ? `<div class="cv-sub">${m.subnav.map((x, i) => `<i${i ? "" : ' class="on"'}>${esc(x)}</i>`).join("")}</div>` : "");
  return `<div class="pgs" data-k="${kind || "x"}" style="background:${bg};--tx:${hex(t.text)};--hc:${hex(t.heading)};color:${hex(t.text)}"><div class="cpv" data-k="${kind || "x"}" style="font-family:${k.B};--hf:${k.H};--hw:${k.hw};--r:${k.r}">${inner}</div></div>`; };
/* preview width: desktop or mobile (393px). Mobile reuses the same sections with stacked layouts; the frame is laid out wide and zoomed down so type keeps mobile proportions. */
let PV = "d"; try { PV = ({ m: "m", t: "t" })[localStorage.getItem("hub-pv")] || "d"; } catch (e) {}
/* preview widths: desktop and mobile come from the design widths; tablet is the bottom of the tablet range (768) */
const pvW = (pv = PV) => { const B = D.breakpoints || [], g = n => B.find(b => b.name.toLowerCase() === n) || {}; return pv === "m" ? (g("mobile").design || 393) : pv === "t" ? (g("tablet").design || g("tablet").min || 768) : (g("desktop").design || 1440); };
const pvTog = (tab) => `<div class="tog pvtog" role="group" aria-label="Preview size"><button data-pv="d" aria-pressed="${PV === "d" || (!tab && PV === "t")}">Desktop</button>${tab ? `<button data-pv="t" aria-pressed="${PV === "t"}">Tablet</button>` : ""}<button data-pv="m" aria-pressed="${PV === "m"}">Mobile</button></div>`;
document.addEventListener("click", e => { const b = e.target.closest("[data-pv]"); if (!b) return; PV = b.dataset.pv; if (S.cpv) S.cpv = {}; /* the global device resets every card */ try { localStorage.setItem("hub-pv", PV); } catch (er) {} rerender(); });
const mkFrame = m => { const real = [...mkSecs(m).map(x => x.c), "Footer"].some(n => (cmpBy(n) || {}).preview); if (real) requestAnimationFrame(fitPv); return real ? `<div class="pgf pgreal">${mkFrameIn(m)}</div>` : PV === "m" ? `<div class="pgm"><div class="pgf mob">${mkFrameIn(m)}</div></div>` : `<div class="pgf">${mkFrameIn(m)}</div>`; };
const mkFrameIn = m => `${mkHead(m)}${mkSecs(m).map((x, i) => x.off ? "" : mkSection(x.c, x.theme, m, x.v, i)).join("")}${mkSection("Footer", null, m)}`;
const mkUrl = m => { const p = m.sitemap && SM().pages.find(x => x.id === m.sitemap); return p ? p.url : null; };
/* full address for a page: the site domain (D.meta.domain, else the Domain line in Project facts) plus the sitemap path */
const siteDomain = () => { if (D.meta.domain) return D.meta.domain; const f = (((D.project || {}).facts) || []).find(x => /domain/i.test(x.k)); const m = f && String(f.v).match(/[a-z0-9-]+(\.[a-z0-9-]+)+/i); return m ? m[0] : ""; };
const fullUrl = path => { const dm = siteDomain(); return dm ? `https://${dm.replace(/^https?:\/\//, "").replace(/\/$/, "")}${path}` : path; };
const mkStatus = m => /^approved$/i.test(m.status) ? `<span class="appd">Approved <i aria-hidden="true">✓</i></span>` : `<span class="chip">${esc(m.status || "Not started")}</span>`;
/* Publishing: a page is only shown to clients once published: true is set in the hub data. Admin view shows every page, marked "Not shared". */
const mkVis = m => S.view === "admin" || !!mkPub(m);
/* what to draw: clients see the published version; admin sees the working copy, or a saved version while browsing history */
const mkView = m => { if (S.view !== "admin") { const p = mkPub(m); return p ? { ...m, sections: p.sections, subnav: p.subnav ?? m.subnav } : m; }
  const v = S.mkVer && S.mkVer.id === m.id && mkVers(m).find(x => x.v === S.mkVer.v); return v ? { ...m, sections: v.sections, subnav: v.subnav ?? m.subnav } : m; };
/* mobile frames are scaled with a transform, so set each wrapper's height from the scaled content */
const fitMob = () => document.querySelectorAll(".pgm").forEach(w => { const f = w.firstElementChild; if (f) w.style.height = (f.offsetHeight * 0.4) + "px"; });
addEventListener("resize", () => requestAnimationFrame(fitMob));
B.mockups = () => { MK_EDIT = false; requestAnimationFrame(fitMob); requestAnimationFrame(skInit); const M = (D.mockups || []).filter(mkVis);
  if (!M.length) return '<p class="empty">Pages will appear here once they are ready to review.</p>';
  if (S.mock) { const m = M.find(x => x.id === S.mock); if (m) return mkDetail(m); }
  return `<div class="bar pvbar">${pvTog()}</div><div class="pgg${PV === "m" ? " m" : ""}">${M.map(m => `<a class="pgt" href="#pages/${encodeURIComponent(m.id)}"><div class="pgtv" aria-hidden="true">${mkFrame(mkView(m))}</div><div class="pgtm"><span><b>${esc(m.title)}</b></span>${m.template ? `<span class="pgtpl">${esc(m.template)} template</span>` : ""}</div></a>`).join("")}</div>`; };
const mkDetail = m0 => { const m = mkView(m0), admin = S.view === "admin", browsing = admin && m !== m0, _ed = (MK_EDIT = admin && !browsing && !!S.mkEdit), secs = mkSecs(m), url = mkUrl(m), br = m.brief || {}, opts = D.components.filter(c => c.name !== HDR() && !/^(Footer|Buttons with states)$/.test(c.name));
  let secNo = 0; const SPZ = ((D.sectionSpace || {}).sizes) || [], spDef = (D.sectionSpace || {}).default || "m", edit = admin && !browsing;
  const EYE = on => `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${on ? '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>' : '<path d="M9.9 4.2A10 10 0 0 1 12 4c6.5 0 10 8 10 8a17 17 0 0 1-3.2 4.2M6.6 6.6C3.6 8.6 2 12 2 12s3.5 7 10 7a9.700 9.700 0 0 0 5.4-1.6"/><path d="M14.1 14.1a3 3 0 1 1-4.2-4.2"/><path d="m2 2 20 20"/>'}</svg>`;
  /* row actions: theme, move, remove (shared by sections and spacing) */
  const acts = (x, i) => edit ? `<span class="pga"><select data-mkth="${i}" aria-label="Theme for ${esc(x.c)}">${D.themes.map(t => `<option value="${t.id}" ${(x.theme || DEF_TH[cpKind(cmpBy(x.c) || {})] || "light") === t.id ? "selected" : ""}>${esc(t.name)}</option>`).join("")}</select><button data-mk="up" data-i="${i}" ${i ? "" : "disabled"} aria-label="Move up">↑</button><button data-mk="down" data-i="${i}" ${i < secs.length - 1 ? "" : "disabled"} aria-label="Move down">↓</button><button data-mk="rm" data-i="${i}" aria-label="Remove">×</button></span>` : "";
  /* Section spacing reads as a detail of the section above it: no number, an eye for visibility in the number column, indented lighter text and the size in a dropdown beside it */
  const rows = secs.map((x, i) => { if (x.c === "Section spacing") { const sz = (x.v && x.v.size) || spDef, zn = (SPZ.find(z => z.id === sz) || { name: String(sz).toUpperCase() }).name;
      return `<li class="sp${x.off ? " off" : ""}"><span class="pgn">${edit ? `<label class="spEye" title="${x.off ? "Hidden on the page. Show this spacing" : "Visible. Hide this spacing"}"><input type="checkbox" data-mkoff="${i}" ${x.off ? "" : "checked"} aria-label="Show this section spacing">${EYE(!x.off)}</label>` : `<span class="spEye" aria-label="${x.off ? "Hidden" : "Visible"}">${EYE(!x.off)}</span>`}</span><span class="pgc spc"><span class="spt">Spacing</span>${edit ? `<select class="spSel" data-mksv="${i}|size" aria-label="Spacing size">${SPZ.map(z => `<option value="${z.id}" ${z.id === sz ? "selected" : ""}>${esc(z.name)} · ${z.d}px</option>`).join("")}</select>` : `<span class="spt">${esc(zn)}</span>`}</span>${acts(x, i)}</li>`; }
    secNo++; return `<li${x.off ? ' class="off"' : ""}><span class="pgn">${secNo}</span><span class="pgc"><b>${esc(x.c)}</b>${x.off ? "<small>Off: hidden on the page</small>" : x.note ? `<small>${esc(x.note)}</small>` : ""}</span>${acts(x, i)}</li>`; }).join("");
  return `<div class="pgd"><div class="pgdh"><a class="btn-s" href="#pages">← All pages</a><h3>${esc(m.title)}</h3>${pvTog()}${admin ? (mkPub(m0) ? `<span class="chip pub">Client sees ${esc(m0.published)}</span>` : '<span class="chip unpub">Not shared with the client</span>') : ""}${mkStatus(m)}</div>
  ${browsing ? `<div class="pgver"><b>Viewing ${esc(S.mkVer.v)}</b> (saved ${fmt(mkVers(m0).find(x => x.v === S.mkVer.v).date)}). This is read only. <button class="btn-s" data-mk="restore">Copy into the Latest Iteration</button> <button class="btn-s" data-mk="working">Back to the Latest Iteration</button></div>` : admin ? '<div class="pgver w">You are editing the Latest Iteration. Clients only ever see a saved version that has been shared.</div>' : ""}
  <div class="pgdb"><div class="pgdv${PV === "m" ? " m" : ""}">${mkFrame(m)}</div><aside class="pgdp">
    <div class="pgk"><h4>Page</h4><dl><dt>Template</dt><dd>${m.template ? `<a href="#templates">${esc(m.template)}</a>` : "Not set"}</dd><dt>URL</dt><dd>${url ? `<code class="pgurl">${esc(fullUrl(url))}</code> <a href="#sitemap">Sitemap</a>` : "Not in the sitemap yet"}</dd><dt>Version</dt><dd>${admin ? (browsing ? esc(S.mkVer.v) : "Latest Iteration") : esc(m0.published || "")}${mkLatest(m0) && !browsing && admin ? ` · last saved ${esc(mkLatest(m0).v)}` : ""}</dd>${/^approved$/i.test(m.status) && m.approved ? `<dt>Approved</dt><dd>${fmt(m.approved)}</dd>` : ""}</dl>
      <div class="pgbtns"><a class="btn-k" href="${esc(m.live || "#view/" + encodeURIComponent(m.id))}" target="_blank" rel="noopener">Open page ↗</a>${m.figmaPushed ? `<a class="btn-s" href="${esc(m.figmaPushed)}" target="_blank" rel="noopener">Open in Figma ↗</a>` : ""}</div></div>
    ${(tp => tp ? `<div class="pgk"><h4>${esc(tp.name)} template</h4>${tp.desc ? `<p class="pgnote" style="margin:0">${esc(tp.desc)}</p>` : ""}<p class="pgnote"><a href="#templates">See all templates</a></p></div>` : "")((D.templates || []).find(t => t.name === m.template))}
    ${(m.refs || []).length ? `<div class="pgk"><h4>References</h4><div class="pgrefs">${m.refs.map(r => `<figure>${r.src ? `<img src="${esc(r.src)}" alt="${esc(r.alt)}">` : `<span class="phx">${esc(r.alt)}</span>`}${r.note ? `<figcaption>${esc(r.note)}</figcaption>` : ""}</figure>`).join("")}</div></div>` : ""}
    <div class="pgk"><div class="pgkh"><h4>Sections</h4>${admin && !browsing ? `<label class="mkedt" title="Show theme and option controls on each section, and double-click to edit text and images"><input type="checkbox" role="switch" data-mkedit ${S.mkEdit ? "checked" : ""}><span>Edit</span></label>` : ""}</div><p class="pgnote">Header and footer are the same on every page${m.subnav ? ", and this page adds a secondary nav" : ""}.${(m.sections || []).length ? "" : ` Starting point taken from the ${esc(m.template || "")} template.`}</p><ol class="pgl">${rows}</ol>
      ${admin && !browsing ? `<div class="pgadd"><select id="mkAdd" aria-label="Add a section">${opts.map(c => `<option>${esc(c.name)}</option>`).join("")}</select><button class="btn-s" data-mk="add">Add section</button>${mkSaved[m.id] ? '<button class="btn-s" data-mk="reset">Reset</button>' : ""}</div><p class="pgnote">Changes stay in this browser until you copy the hub data.</p>` : ""}</div>
    ${admin ? `<div class="pgk"><h4>Versions</h4>${!browsing ? `<div class="pgadd"><input id="mkNote" type="text" placeholder="What changed (optional)" aria-label="Version note"><button class="btn-s" data-mk="savever">Save version</button></div>` : ""}
      ${mkVers(m0).length ? `<ol class="pgvl">${mkVers(m0).slice().reverse().map(v => `<li class="${browsing && S.mkVer.v === v.v ? "on" : ""}"><button data-mk="viewver" data-v="${esc(v.v)}"><b>${esc(v.v)}</b>${m0.published === v.v ? ' <span class="chip pub">Shared</span>' : ""}<small>${fmt(v.date)}${v.note ? ` · ${esc(v.note)}` : ""}</small></button></li>`).join("")}</ol>` : '<p class="pgnote">No saved versions yet. Save one when the page is at a point worth keeping.</p>'}
      <p class="pgnote">Only saved versions can be shared. Sharing a version with the client is done through chat, never from here.</p></div>` : ""}
  </aside></div></div>`; };
document.addEventListener("click", e => { const b = e.target.closest("[data-mk]"); if (!b) return; const m = (D.mockups || []).find(x => x.id === S.mock); if (!m) return;
  const act = b.dataset.mk;
  if (act === "viewver") { S.mkVer = { id: m.id, v: b.dataset.v }; return rerender(); }
  if (act === "working") { S.mkVer = null; return rerender(); }
  if (act === "restore") { const v = mkVers(m).find(x => x.v === (S.mkVer || {}).v); if (v) { m.sections = JSON.parse(JSON.stringify(v.sections)); S.mkVer = null; mkSave(); toast(`${v.v} copied into the Latest Iteration`); } return rerender(); }
  if (act === "savever") { const vs = m.versions = mkVers(m).slice(), n = vs.reduce((a, x) => Math.max(a, parseInt(String(x.v).slice(1)) || 0), 0) + 1, note = ($("#mkNote") || {}).value || "";
    vs.push({ v: "v" + n, date: today(), note: note.trim(), sections: JSON.parse(JSON.stringify(mkSecs(m))) }); mkSave(); toast(`Saved as v${n}`); return rerender(); }
  m.sections = mkSecs(m).map(x => ({ ...x })); const i = +b.dataset.i, a = b.dataset.mk, L = m.sections;
  if (a === "up" && i > 0) [L[i - 1], L[i]] = [L[i], L[i - 1]];
  if (a === "down" && i < L.length - 1) [L[i + 1], L[i]] = [L[i], L[i + 1]];
  if (a === "rm") L.splice(i, 1);
  if (a === "add") { const v = document.getElementById("mkAdd").value; if (v) { if (L.length && v !== "Section spacing" && L[L.length - 1].c !== "Section spacing") L.push(spGap()); L.push({ c: v }); } }
  if (a === "reset") { const b0 = MK0.find(x => x.id === m.id); m.sections = b0 ? JSON.parse(JSON.stringify(b0.sections || [])) : []; delete mkSaved[m.id]; }
  else mkSaved[m.id] = true;
  mkSave(); rerender(); });
document.addEventListener("change", e => { const t = e.target.closest && e.target.closest("[data-mkoff]"); if (!t || S.view !== "admin") return; const m = (D.mockups || []).find(x => x.id === S.mock); if (!m) return; const i = +t.dataset.mkoff;
  m.sections = mkSecs(m).map(x => ({ ...x })); const x = m.sections[i]; if (!x) return; if (t.checked) delete x.off; else x.off = true; mkSaved[m.id] = true; mkSave(); rerender(); toast(t.checked ? "Spacing back on" : "Spacing off. Turn it back on in Sections"); });
document.addEventListener("change", e => { const t = e.target.closest && e.target.closest("[data-mkedit]"); if (!t || S.view !== "admin") return; S.mkEdit = t.checked; rerender(); });
document.addEventListener("change", e => { const t = e.target.closest("[data-mksv]"); if (!t) return; const m = (D.mockups || []).find(x => x.id === S.mock); if (!m) return; const [si, key] = t.dataset.mksv.split("|");
  m.sections = mkSecs(m).map(x => ({ ...x, ...(x.v ? { v: { ...x.v } } : {}) })); const x = m.sections[+si]; x.v = { ...(x.v || {}), [key]: t.value }; mkSaved[m.id] = true; mkSave(); mkSecSwap(t, m, +si) || rerender(); });
/* re-draw just the one section whose hover box changed, so the rest of the page (and the scroll position) stays put */
const mkSecSwap = (t, m, si) => { const box = t.closest(".pged"); if (!box) return false; const x = mkSecs(m)[si]; if (!x) return false; const tmp = document.createElement("div"); tmp.innerHTML = mkSection(x.c, x.theme, m, x.v, si); const n = tmp.firstElementChild; if (!n) return false; box.replaceWith(n); requestAnimationFrame(fitPv); return true; };
/* Double-click editing (component pages and page detail, admin): the component file (ui.js) reports text and image edits by element path.
   Component edits change that component's sample content everywhere; page edits are kept on the page section (v.edits) on top of them. Saved in this browser until Pending Changes. */
const CE_KEY = "hub-cmp-edits-v1"; let cmpEdits = {}; try { cmpEdits = JSON.parse(localStorage.getItem(CE_KEY) || "{}"); } catch (e) {}
const ekEdits = ek => { const [t, a, b] = String(ek).split("|"); if (t === "cmp") { const c = D.components[+a]; return c ? { ...(cmpEdits[c.name] || {}) } : {}; }
  const m = (D.mockups || []).find(x => x.id === a), x = m && mkSecs(m)[+b]; return x ? { ...(cmpEdits[x.c] || {}), ...((x.v && x.v.edits) || {}) } : {}; };
const ekSave = (ek, path, val) => { const [t, a, b] = String(ek).split("|");
  if (t === "cmp") { const c = D.components[+a]; if (!c) return; cmpEdits[c.name] = { ...(cmpEdits[c.name] || {}), [path]: val }; try { localStorage.setItem(CE_KEY, JSON.stringify(cmpEdits)); } catch (e) {} }
  else { const m = (D.mockups || []).find(x => x.id === a); if (!m) return; m.sections = mkSecs(m).map(x => ({ ...x, ...(x.v ? { v: { ...x.v } } : {}) })); const x = m.sections[+b]; if (!x) return; x.v = { ...(x.v || {}) }; x.v.edits = { ...(x.v.edits || {}), [path]: val }; mkSaved[m.id] = true; mkSave(); }
  toast("Saved in this browser"); };
document.addEventListener("load", e => { const f = e.target; if (f.tagName !== "IFRAME") return; const w = f.closest("[data-ek]"); if (!w) return; try { const W = f.contentWindow; if (!W || !W.hubEdits) return; W.hubEdits(ekEdits(w.dataset.ek)); if (w.dataset.em && W.hubEditMode) W.hubEditMode(true); requestAnimationFrame(fitPv); } catch (er) {} }, true);
const imgPick = cb => { const P = ((D.imagery || {}).photos || []).filter(p => p.src && !/\.mp4$/i.test(p.src)); if (!P.length) { toast("Add photos in Brand › Imagery first"); return; }
  const m = document.createElement("div"); m.className = "imgpk"; m.innerHTML = `<div class="imgpkb" role="dialog" aria-modal="true" aria-label="Choose an image"><header><b>Choose an image</b><small>From Brand › Imagery</small><button type="button" data-ipx aria-label="Close">✕</button></header><div class="imgpkg"><label class="imgup"><input type="file" accept="image/*" hidden><span>＋ Upload an image</span><small>Kept in this browser until saved</small></label>${P.map((p, i) => `<button type="button" data-ip="${i}"><img src="${esc(p.src)}" alt="${esc(p.alt || "")}"></button>`).join("")}</div></div>`;
  document.body.appendChild(m); const close = () => m.remove(); m.addEventListener("click", ev => { const b = ev.target.closest("[data-ip]"); if (b) { close(); cb("../" + P[+b.dataset.ip].src); } else if (ev.target === m || ev.target.closest("[data-ipx]")) close(); }); m.addEventListener("keydown", ev => { if (ev.key === "Escape") close(); }); m.querySelector("button").focus();
  /* upload: scaled down to 1600px wide JPEG so it fits in browser storage; it becomes a data URL on that page or component */
  m.querySelector(".imgup input").addEventListener("change", ev => { const f = ev.target.files && ev.target.files[0]; if (!f) return; const rd = new FileReader(); rd.onload = () => { const im = new Image(); im.onload = () => { const sc = Math.min(1, 1600 / im.width), c = document.createElement("canvas"); c.width = Math.round(im.width * sc); c.height = Math.round(im.height * sc); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); close(); cb(c.toDataURL("image/jpeg", .82), true); }; im.src = rd.result; }; rd.readAsDataURL(f); }); };
addEventListener("message", e => { const d = e.data || {}; if (!d.hubEdit && !d.hubImg) return; const f = [...document.querySelectorAll("[data-em] iframe")].find(x => x.contentWindow === e.source); if (!f || S.view !== "admin") return; const ek = f.closest("[data-ek]").dataset.ek;
  if (d.hubEdit) ekSave(ek, String(d.hubEdit.path), String(d.hubEdit.text).slice(0, 2000));
  if (d.hubImg) imgPick(src => { const val = { img: src }; ekSave(ek, String(d.hubImg.path), val); try { f.contentWindow.hubEdits({ [d.hubImg.path]: val }); } catch (er) {} }); });
document.addEventListener("change", e => { const t = e.target.closest("[data-mkth]"); if (!t) return; const m = (D.mockups || []).find(x => x.id === S.mock); if (!m) return;
  m.sections = mkSecs(m).map(x => ({ ...x })); m.sections[+t.dataset.mkth].theme = t.value; mkSaved[m.id] = true; mkSave(); mkSecSwap(t, m, +t.dataset.mkth) || rerender(); });
B.goals = () => B.list({ items: D.project.goals.map(g => ({ t: g })) });
/* Initials avatars cycle through the themes in use (the client's once a brand is plugged in, otherwise the base hub's): theme background with its heading colour */
const avTheme = i => { const T = (D.themes || []).filter(t => t.bg && t.bg !== "image" && C[t.bg]); if (!T.length) return ""; const t = T[i % T.length]; return `background:${hex(t.bg)};color:${hex(t.heading)}`; };
B.contacts = () => `<div class="tw"><div class="ppl"><div class="ph-h"><span>Name</span><span>Project role</span><span>Email</span><span>Phone</span></div>${D.project.contacts.map((c, i) => `<div class="pr">
  <span class="pn">${c.photo ? `<img class="av" src="${esc(c.photo)}" alt="">` : `<span class="av" title="Photo of ${esc(c.name)}" style="${avTheme(i)}">${esc(c.name.split(" ").map(w => w[0]).slice(0, 2).join(""))}</span>`}<span><b>${esc(c.name)}</b><small>${esc(c.org || "")}</small></span></span>
  <span>${esc(c.role)}</span>
  <span>${c.email ? `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : '<span class="mute">—</span>'}</span>
  <span>${c.phone ? `<a href="tel:${esc(c.phone.replace(/[^\d+]/g, ""))}">${esc(c.phone)}</a>` : '<span class="mute">—</span>'}</span></div>`).join("")}</div></div>`;
B.timeline = () => {
  /* Phase bars wear the web button states (Light theme): current = primary (active), upcoming = secondary, past = disabled (50% opacity).
     Hover uses the button hover: the hover fill slides up from the bottom and the bar grows slightly. */
  const T = D.project.timeline; const a = pDate(T[0].start), z = pDate(T[T.length - 1].end), span = z - a;
  const lt = D.themes.find(t => t.id === "light") || D.themes[0], P = lt.primary.map(hex), Sx = lt.secondary.map(hex), rad = (D.buttons || {}).radius >= 999 ? "999px" : ((D.buttons || {}).radius || 4) + "px";
  const vars = `--tp:${P[0]};--tpt:${P[1]};--tph:${P[1]};--ts:${Sx[0]};--tst:${Sx[1]};--tsh:${P[0]};--tr:${rad}`;
  const lab = { current: "Current", done: "Past", next: "Upcoming" };
  return `<div class="tl tlb" style="${vars}"><div class="ax"><span></span><div><span>${fmt(T[0].start)}</span><span>${fmt(T[T.length - 1].end)}</span></div></div>${T.map(t => { const w = Math.max((pDate(t.end) - pDate(t.start)) / span * 100, 2), l = Math.min((pDate(t.start) - a) / span * 100, 100 - w); return `<div class="r ${t.state}"><span>${esc(t.phase)}<small>${fmt(t.start)} – ${fmt(t.end)}${t.state === "current" ? " · now" : ""}</small></span><div class="tr"><i style="left:${l}%;width:${w}%" title="${lab[t.state] || ""}"></i></div></div>`; }).join("")}</div>`; /* legend removed Dec 2026: the bar colours explain themselves */
};
B.scope = () => `<div class="scope"><div><h5>In scope</h5><ul>${D.project.scope.inScope.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div><div><h5>Out of scope</h5><ul>${D.project.scope.outScope.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div></div>`;

/* ---------- sitemap ---------- */
/* page status: same (URL unchanged) · new (new page) · 404 (old URL will 404) · redirect (old URL moves to the new one) · nopage (URL kept in the structure, but by request there is no page) */
const ST = [["same", "Same"], ["new", "New"], ["404", "404"], ["redirect", "Redirect"], ["nopage", "No page"]];
const stNorm = P => P.forEach(p => { if (p.entries && !p.status) return; if (p.status === "kept" || !p.status) p.status = p.from && p.from.some(f => f !== p.url) ? "redirect" : "same"; else if (p.status === "removed") p.status = "404"; });
const SM = () => { const v = D.sitemap.versions[S.smv] || D.sitemap.versions[D.sitemap.current]; stNorm(v.pages); return v; };
const smBar = () => {
  const edited = !!S.smEdits[S.smv], admin = S.view === "admin", map = S.smView !== "list";
  return `<div class="smtb${map ? " map" : ""}"><div class="smtl"><label class="smsel"><select id="smvSel" aria-label="Sitemap version"><option disabled>Version</option>${Object.entries(D.sitemap.versions).map(([k, v]) => `<option value="${k}" ${k === S.smv ? "selected" : ""}>${esc(v.label)}${k === D.sitemap.current ? " (current)" : ""}${S.smEdits[k] ? " · edited" : ""}</option>`).join("")}</select></label>
    ${!map ? `<button class="btn-s" id="smRedir" aria-pressed="${S.smRedir}">${S.smRedir ? "Hide" : "Show"} old URLs</button>` : ""}
    <span class="sminfo">${admin && edited ? ' <button class="btn-s" id="smReset">Discard edits</button>' : ""}${admin && S.smv !== D.sitemap.current ? ' <button class="btn-s" id="restore">Restore this version</button>' : ""}</span>
    ${admin && S.smPrev && S.smPrev.v === S.smv ? '<button class="btn-s" id="smUndo">Undo import</button>' : ""}
    <span class="grow"></span>
    </div><div class="smtr"><div class="tog" data-g="smView"><button data-v="map" aria-pressed="${map}">Map</button><button data-v="list" aria-pressed="${!map}">List</button></div></div></div>`;
};
/* page templates: colour-coded types; added and edited here, kept in this browser until copied into hub-data.js */
const pTypes = () => D.pageTypes || (D.pageTypes = []);
const pType = p => pTypes().find(t => t.id === p.type) || null;
/* hue helpers: swatches sort by hue (greys last); page text on a template colour is a deep shade of the same hue */
const hsl = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(hex(h).substr(i, 2), 16) / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  if (!d) return [0, 0, l]; const s = d / (1 - Math.abs(2 * l - 1)), H = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return [(H * 60 + 360) % 360, s, l]; };
const fromHsl = (h, s, l) => { const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2, [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return "#" + [r, g, b].map(v => Math.round((v + m) * 255).toString(16).padStart(2, "0")).join("").toUpperCase(); };
const deepOf = c => { const [h, s] = hsl(c); let l = .26, out = fromHsl(h, Math.min(.55, Math.max(s * .6, s ? .18 : 0)), l); while (ratio(out, c) < 4.5 && l > .08) { l -= .03; out = fromHsl(h, Math.min(.55, Math.max(s * .6, s ? .18 : 0)), l); } return out; };
const PT_SW_RAW = ["#F5CFCF", "#F8DCC4", "#F6E7B8", "#EEF0B8", "#D9EEC0", "#C9ECD5", "#C2E8E0", "#C4E6EE", "#C9DBF2", "#D3D2F4", "#E2D2F2", "#F0D2EA", "#F6D6E2", "#EEE3C9", "#E3DCD3", "#D9DEE3", "#BED1D7", "#CBC2F1", "#CDBFDA", "#E6E6E6"];
const PT_SW = PT_SW_RAW.slice().sort((a, b) => { const A = hsl(a), Bh = hsl(b), ga = A[1] < .12, gb = Bh[1] < .12; return ga !== gb ? ga - gb : ga ? Bh[2] - A[2] : A[0] - Bh[0]; });
const ptPanel = () => {
  const admin = S.view === "admin", f = S.ptForm, ed = f && f.id ? pTypes().find(t => t.id === f.id) : null;
  const items = pTypes().map(t => `<div class="pti"><i style="background:${t.colour}"></i><div><b>${esc(t.name)}</b>${t.d ? `<span>${esc(t.d)}</span>` : ""}</div>${admin ? `<div class="acts"><button data-pted="${t.id}" aria-label="Edit ${esc(t.name)}" title="Edit">✎</button><button data-ptdel="${t.id}" aria-label="Delete ${esc(t.name)}" title="Delete">×</button></div>` : ""}</div>`).join("");
  const form = f ? `<div class="ptf"><label>Name<input type="text" id="ptN" value="${esc(ed ? ed.name : "")}" placeholder="e.g. Basic content"></label><div class="ptsw"><span>Colour</span><input type="hidden" id="ptC" value="${ed ? ed.colour : "#C9ECD5"}"><div role="radiogroup" aria-label="Template colour">${PT_SW.map(c => `<button type="button" role="radio" data-ptc="${c}" aria-checked="${c.toLowerCase() === (ed ? ed.colour : "#C9ECD5").toLowerCase()}" aria-label="${c}" style="background:${c}"></button>`).join("")}</div></div><label>Short description<textarea id="ptD" rows="3" placeholder="What this template is for">${esc(ed ? ed.d || "" : "")}</textarea></label><div class="row"><button class="btn-k" id="ptSave">${ed ? "Save" : "Add"}</button><button class="btn-s" id="ptCancel">Cancel</button></div></div>` : "";
  return `<aside class="ptp"><h6>Page templates</h6>${items || '<p class="ptempty">No templates yet.</p>'}${admin ? form || '<button class="ptadd" id="ptAdd">+ Add template</button>' : ""}${admin && pTypes().length ? '<p class="ptempty">Right-click a page on the map to set its template.</p>' : ""}</aside>`;
};
const ptRefresh = () => { const el = $(".ptp"); if (el) el.outerHTML = ptPanel(); const n = $("#ptN"); if (n) n.focus(); };
const ctxClose = () => { const c = $("#ctx"); if (c) c.remove(); };
const ctxOpen = (id, x, y) => {
  ctxClose(); const p = SM().pages.find(q => q.id === id); if (!p) return;
  const c = document.createElement("div"); c.id = "ctx"; c.className = "ctx"; c.dataset.id = id; c.setAttribute("role", "menu");
  c.innerHTML = `<h6>${esc(p.title)} · page template</h6>${pTypes().map(t => `<button data-ctxt="${t.id}" role="menuitem"><i style="background:${t.colour}"></i>${esc(t.name)}${p.type === t.id ? '<span class="ck">✓</span>' : ""}</button>`).join("") || '<p>No templates yet. Add one in the panel on the left.</p>'}${pTypes().length ? `<button data-ctxt="" role="menuitem"><i class="none"></i>No template${pType(p) ? "" : '<span class="ck">✓</span>'}</button>` : ""}<hr><button data-ctxa="child" role="menuitem">Add subpage</button><button data-ctxa="del" role="menuitem" ${p.parent ? "" : "disabled"}>Delete page</button>`;
  document.body.appendChild(c);
  const r = c.getBoundingClientRect(); c.style.left = Math.min(x, innerWidth - r.width - 8) + "px"; c.style.top = Math.min(y, innerHeight - r.height - 8) + "px";
};
/* depth-first order with 2.1.3 numbering; a single root (Home) is left unnumbered */
const countDesc = id => { const P = SM().pages; let n = 0; const go = x => P.filter(c => c.parent === x).forEach(c => { n++; go(c.id); }); go(id); return n; };
const smOrder = () => {
  const P = SM().pages, out = [], roots = P.filter(p => !p.parent || !P.some(q => q.id === p.parent)), one = roots.length === 1;
  const walk = (list, pre, depth) => list.forEach((p, i) => {
    const k = p.entries ? "x" : String(i + 1), n = depth === 0 && one ? "" : pre ? `${pre}.${k}` : k;
    const kids = P.filter(c => c.parent === p.id), shut = !!(S.smColl && S.smColl[p.id]) && kids.length > 0;
    out.push({ p, n, depth, first: i === 0, last: i === list.length - 1, root: depth === 0, kids: kids.length, shut, desc: shut ? countDesc(p.id) : 0 });
    if (!shut) walk(kids, n, depth + 1);
  });
  walk(roots, "", 0); return out;
};
const smSave = () => { S.smEdits[S.smv] = SM().pages; save(); };
const slugify = t => String(t).trim().toLowerCase().replace(/&/g, " and ").replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const autoUrl = p => { const par = SM().pages.find(x => x.id === p.parent); const base = ((par && par.url) || "").replace(/\/$/, ""); return `${base}/${slugify(p.title) || "new-page"}`; };
const isDesc = (id, anc) => { const P = SM().pages; let x = P.find(q => q.id === id), n = 0; while (x && x.parent && n++ < 99) { if (x.parent === anc) return true; x = P.find(q => q.id === x.parent); } return false; };
const newPage = parent => ({ id: "pg-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), parent, title: "", url: null, from: [], status: "new", autoSlug: true });
const smColW = () => S.smRedir ? (S.smColsB || [25, 37.5, 37.5]) : (S.smColsA || [25, 75]);
const smCols = (w, edit) => [edit ? "24px" : "", "40px", ...w.map(x => `minmax(0,${x}fr)`), "112px", edit ? "88px" : ""].filter(Boolean).join(" ");
const smList = () => {
  const edit = S.view === "admin", red = S.smRedir, w = smColW();
  const inp = (p, f, v, ph) => `<input data-smf="${f}" data-id="${esc(p.id)}" value="${esc(v)}" placeholder="${ph}" aria-label="${ph}">`;
  const acts = (p, o) => [["child", "+", "Add a subpage", false], ["del", "×", "Delete page", o.root]]
    .map(([k, g, l, dis]) => `<button data-sma="${k}" data-id="${esc(p.id)}" aria-label="${l}" title="${l}" ${dis ? "disabled" : ""}>${g}</button>`).join("");
  const rows = smOrder().map(o => { const p = o.p; return `<div class="smr${o.root ? " root" : o.depth === 1 ? " lvl1" : ""}${p.entries ? " entries" : ""}${p.status === "404" ? " st-404" : ""}" data-row="${esc(p.id)}">
    ${edit ? (o.root ? "<span></span>" : `<span class="smdrag" draggable="true" data-drag="${esc(p.id)}" title="Drag to reorder or nest" aria-label="Drag ${esc(p.title)}">⠿</span>`) : ""}<span class="smn"${p.entries ? ' title="Entry list: any number of pages of this type and template"' : ""}>${o.n}</span>
    <span class="smt" style="padding-left:${Math.max(0, o.depth - 1) * 33}px">${edit ? inp(p, "title", p.title, p.entries ? "Entry type, e.g. News article" : "Page title") : esc(p.title)}</span>
    <span class="smu smurl">${edit ? inp(p, "url", p.url || "", p.entries ? "e.g. /news/{slug}" : "/url") : `<code title="${esc(p.url || "")}">${esc(p.url || "—")}</code>`}${o.kids ? `<button class="smtg${o.shut ? " shut" : ""}" data-smtg="${esc(p.id)}" aria-expanded="${!o.shut}" title="${o.shut ? "Show" : "Hide"} subpages">${ic.chev}${o.shut ? `<i>${o.desc}</i>` : ""}</button>` : ""}</span>
    ${red ? `<span class="smu">${edit ? inp(p, "from", p.from.join(", "), "Old URLs, comma separated") : (p.from.map(f => `<code>${esc(f)}</code>`).join("<br>") || '<span style="color:var(--mute)">—</span>')}</span>` : ""}
    <span>${edit ? `<select class="stsel st-${p.status}" data-smf="status" data-id="${esc(p.id)}" aria-label="Redirect status">${p.entries ? `<option value="" ${!p.status ? "selected" : ""}>—</option>` : ""}${ST.map(([k, l]) => `<option value="${k}" ${k === p.status ? "selected" : ""}>${l}</option>`).join("")}</select>` : p.status ? `<span class="stsel st-${p.status}">${esc((ST.find(x => x[0] === p.status) || [, p.status])[1])}</span>` : '<span style="color:var(--mute)">—</span>'}</span>
    ${edit ? `<span class="sma">${acts(p, o)}<button class="rmore" data-rmore="${esc(p.id)}" aria-label="More options" title="More options">⋮</button></span>` : ""}</div>`; }).join("");
  const hd = `<div class="smr smh">${edit ? "<span></span>" : ""}<span>#</span><span class="hc">Page<i class="colrs" data-col="0" title="Drag to resize"></i></span><span class="hc smurl"><span>URL</span>${(() => { const par = SM().pages.filter(x => x.parent && SM().pages.some(c => c.parent === x.id)); if (!par.length) return ""; const all = par.every(x => S.smColl && S.smColl[x.id]); return `<button class="smtg${all ? " shut" : ""}" data-small="1" title="${all ? "Expand" : "Collapse"} all" aria-label="${all ? "Expand" : "Collapse"} all">${ic.chev}</button>`; })()}${red ? '<i class="colrs" data-col="1" title="Drag to resize"></i>' : ""}</span>${red ? '<span class="hc">Old URLs</span>' : ""}<span>Redirect</span>${edit ? "<span></span>" : ""}</div>`;
  const add = edit ? `<div class="smr smadd"><span></span><span class="smn">+</span><span class="smt"><input id="smNew" placeholder="Add a page: type a title and press Enter" aria-label="New page title"></span></div>` : "";
  return `<div class="smlist tw"><div class="sml" style="--cols:${smCols(w, edit)}">${hd}${rows}${add}</div></div>`;
};
/* import: XML sitemap, CSV/TSV (title, url, redirects), plain URL list, or an indented / numbered outline */
const smParse = text => {
  const out = [], byUrl = new Map(), clean = u => { u = String(u || "").trim(); if (!u) return ""; try { if (/^https?:/i.test(u)) u = new URL(u).pathname; } catch (e) {} u = ("/" + u.replace(/^\/+/, "")).replace(/\/+$/, ""); return u || "/"; };
  const nice = s => { s = decodeURIComponent(s).replace(/[-_]+/g, " ").replace(/\.\w+$/, "").trim(); return s ? s[0].toUpperCase() + s.slice(1) : "Page"; };
  const home = { id: "home", parent: null, title: "Home", url: "/", from: [], status: "same" }; out.push(home); byUrl.set("/", home);
  const ensure = (url, title, from) => {
    url = clean(url); if (!url) return null;
    if (byUrl.has(url)) { const x = byUrl.get(url); if (title) x.title = title; if (from && from.length) x.from = from; return x; }
    const segs = url.split("/").filter(Boolean), parentUrl = segs.length > 1 ? "/" + segs.slice(0, -1).join("/") : "/";
    const par = ensure(parentUrl);
    const p = { id: "pg-" + out.length.toString(36) + Math.random().toString(36).slice(2, 6), parent: par.id, title: title || nice(segs[segs.length - 1]), url, from: from || [], status: from && from.length ? "redirect" : "same" };
    out.push(p); byUrl.set(url, p); return p;
  };
  const t = text.replace(/^﻿/, "");
  if (/<loc>/i.test(t)) { [...t.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)].forEach(m => ensure(m[1])); return out; }
  try { const j = JSON.parse(t); const arr = Array.isArray(j) ? j : j.pages || []; arr.forEach(x => typeof x === "string" ? ensure(x) : ensure(x.url, x.title, x.from)); if (out.length > 1) return out; } catch (e) {}
  const lines = t.split(/\r?\n/).filter(l => l.trim());
  const delim = lines[0] && lines[0].includes("\t") ? "\t" : ",";
  const split = l => { const r = []; let cur = "", q = false; for (const ch of l) { if (ch === '"') q = !q; else if (ch === delim && !q) { r.push(cur.trim()); cur = ""; } else cur += ch; } r.push(cur.trim()); return r; };
  const head = split(lines[0] || "").map(h => h.toLowerCase());
  const ui = head.findIndex(h => /url|path|link|slug|address/.test(h)), ti = head.findIndex(h => /title|name|page|heading/.test(h)), fi = head.findIndex(h => /redirect|old|from|legacy/.test(h));
  if (ui > -1) { lines.slice(1).forEach(l => { const c = split(l); ensure(c[ui], ti > -1 ? c[ti] : "", fi > -1 && c[fi] ? c[fi].split(/[|;\s]+/).filter(Boolean) : []); }); return out; }
  if (lines.filter(l => /^\s*(https?:\/\/|\/)/.test(l)).length > lines.length / 2) { lines.forEach(l => ensure(l.trim().split(/[\s,]+/)[0])); return out; }
  /* outline: depth from indentation, bullets or 2.1.3 numbering */
  const stack = [{ p: home, d: -1 }];
  lines.forEach((l, i) => {
    let d = (l.match(/^[\t ]*/)[0].replace(/\t/g, "  ").length) / 2;
    let s = l.trim().replace(/^[-*•]\s+/, "");
    const num = s.match(/^(\d+(?:\.\d+)*)\.?\s+/); if (num) { d = num[1].split(".").length - 1; s = s.slice(num[0].length); }
    if (i === 0 && /^home$/i.test(s)) return;
    while (stack.length > 1 && stack[stack.length - 1].d >= d) stack.pop();
    const par = stack[stack.length - 1].p, base = (par.url || "").replace(/\/$/, "");
    const p = { id: "pg-" + i.toString(36) + Math.random().toString(36).slice(2, 6), parent: par.id, title: s, url: `${base}/${slugify(s) || "page"}`, from: [], status: "new", autoSlug: true };
    out.push(p); stack.push({ p, d });
  });
  return out;
};
const smImportFile = file => {
  if (!file) return;
  if (/\.(xlsx?|numbers|docx?|pdf)$/i.test(file.name)) { toast("Save it as CSV (or paste an outline into a .txt file) and drop that in"); return; }
  const r = new FileReader();
  r.onload = () => {
    const pages = smParse(String(r.result || ""));
    if (pages.length < 2) { toast("Couldn't find any pages in that file"); return; }
    S.smPrev = { v: S.smv, pages: JSON.parse(JSON.stringify(SM().pages)) };
    D.sitemap.versions[S.smv in D.sitemap.versions ? S.smv : D.sitemap.current].pages = pages;
    smSave(); rerender(); toast(`Imported ${pages.length} pages from ${file.name}`);
  };
  r.readAsText(file);
};
const smMove = (id, tid, zone) => {
  const P = SM().pages, p = P.find(x => x.id === id), t = P.find(x => x.id === tid);
  if (!p || !t || p === t || isDesc(tid, id)) return;
  if (!t.parent) zone = "in";
  P.splice(P.indexOf(p), 1);
  if (zone === "in") { p.parent = t.id; P.push(p); } else { p.parent = t.parent; P.splice(P.indexOf(t) + (zone === "after" ? 1 : 0), 0, p); }
  if (p.autoSlug) p.url = autoUrl(p);
  smSave(); rerender();
};
const dropMsg = () => S.view === "admin" ? '<div class="dropmsg">Drop a CSV, XML sitemap, URL list or text outline to import it</div>' : "";
/* a section of a one-pager: its URL is an anchor on its parent's page */
const isSec = p => /^\/?[^#]*#./.test(p.url || "") && !/\.[a-z0-9]+$/i.test(p.url || "");
B.tree = () => {
  const csvBtn = '<div class="smbelow"><button class="btn-s" id="copyCsv" title="Old URL to new URL, for the SEO team and developers">Copy redirects as CSV</button></div>';
  const note = S.view === "admin" ? '<p class="cap"><span>Drag rows to reorder, or onto the middle of a row to nest under it. Drop a CSV, XML sitemap, URL list or indented outline onto the window to import. Changes save in this browser as you go; use Pending Changes to make them permanent.</span></p>' : "";
  if (S.smView === "list") return `<div class="smwin">${smBar()}${smList()}${dropMsg()}</div>${csvBtn}${note}`;
  const P = SM().pages; const kids = id => P.filter(p => p.parent === id);
  const roots = P.filter(p => !p.parent || !P.some(q => q.id === p.parent));
  const node = (p, lvl) => { const t = pType(p), sec = isSec(p); return `<div class="mn l${Math.min(lvl, 2)} st-${p.status}${p.entries ? " entries" : ""}${t ? "" : " untyped"}${sec ? " sec" : ""}" data-pid="${esc(p.id)}" ${t ? `style="background:${t.colour};color:${deepOf(t.colour)}"` : ""} title="${esc(t ? t.name : "No template")}${p.url ? " · " + esc(p.url) : ""}${S.view === "admin" ? " · right-click to set the template" : ""}"><b>${esc(p.title || "Untitled")}</b>${sec ? `<small>${esc(p.url.slice(p.url.indexOf("#")))}</small>` : ""}</div>`; };
  const branch = (p, lvl) => `<div class="mb">${node(p, lvl)}${kids(p.id).length ? `<div class="mside">${kids(p.id).map(c => `<div class="mrow">${branch(c, lvl + 1)}</div>`).join("")}</div>` : ""}</div>`;
  const col = p => `<div class="mcol">${node(p, 1)}${kids(p.id).length ? `<div class="mkids">${kids(p.id).map(c => `<div class="mrow">${branch(c, 2)}</div>`).join("")}</div>` : ""}</div>`;
  const secCol = ss => ss.length ? `<div class="mcol msecs"><div class="mn l1 untyped msech"><b>Sections on this page</b><small>${ss.length} anchor links, one scrolling page</small></div><div class="mkids">${ss.map(c => `<div class="mrow">${branch(c, 2)}</div>`).join("")}</div></div>` : "";
  const map = roots.map(r => { const k = kids(r.id), ss = k.filter(isSec), rest = k.filter(x => !isSec(x));
    return `<div class="mtop"><div class="mroot${k.length ? " has" : ""}">${node(r, 0)}</div>${k.length ? `<div class="mcols">${secCol(ss)}${rest.map(col).join("")}</div>` : ""}</div>`; }).join("");
  return `<div class="smwin">${dropMsg()}${smBar()}<div class="smbody"><div class="treeWrap"><div class="tree" id="tree" tabindex="0" aria-label="Sitemap map. Pinch or Ctrl/⌘ + scroll to zoom, + and − keys to zoom, 0 for 100%, F to fit, arrow keys to move"><div class="treeIn" id="treeIn" style="zoom:${S.smZoom}">${map}</div></div><div class="zctl" role="group" aria-label="Zoom"><button class="ib" data-zoom="out" aria-label="Zoom out">−</button><span id="zv">${Math.round(S.smZoom * 100)}%</span><button class="ib" data-zoom="in" aria-label="Zoom in">+</button><button class="btn-s" data-zoom="fit">Fit</button><button class="btn-s" data-zoom="reset">100%</button><span class="zhint" title="Trackpad: pinch to zoom, two fingers to move. Mouse: Ctrl/⌘ + scroll to zoom, scroll to move, double-click the background to zoom in (Shift to zoom out). Keyboard: + and − zoom, 0 is 100%, F fits, arrows move.">?</span></div></div>${ptPanel()}</div></div>${csvBtn}${note}`;
};
/* zoom keeping the point under (cx, cy) in place; cx/cy are relative to the map viewport (defaults to its centre) */
const smZoomTo = (z, cx, cy) => {
  const tr = $("#tree"), inn = $("#treeIn"); if (!tr || !inn) return;
  const z0 = S.smZoom, z1 = Math.round(Math.max(.3, Math.min(2, z)) * 100) / 100; if (z1 === z0) return;
  if (cx == null) { cx = tr.clientWidth / 2; cy = tr.clientHeight / 2; }
  const px = (tr.scrollLeft + cx) / z0, py = (tr.scrollTop + cy) / z0;
  S.smZoom = z1; inn.style.zoom = z1; $("#zv").textContent = Math.round(z1 * 100) + "%";
  tr.scrollLeft = px * z1 - cx; tr.scrollTop = py * z1 - cy;
};
const smZoom = k => {
  const tr = $("#tree"), inn = $("#treeIn"); if (!tr || !inn) return;
  if (k === "in" || k === "out") return smZoomTo(S.smZoom * (k === "in" ? 1.2 : 1 / 1.2));
  let z = 1;
  if (k === "fit") { inn.style.zoom = 1; const m = inn.firstElementChild; if (!m) return; const h = [...inn.children].reduce((a, c) => a + c.offsetHeight, 0), w = Math.max(...[...inn.children].map(c => c.offsetWidth)); z = Math.min(1.5, (tr.clientWidth - 48) / w, (tr.clientHeight - 112) / h); }
  S.smZoom = Math.round(Math.max(.3, Math.min(2, z)) * 100) / 100;
  inn.style.zoom = S.smZoom; $("#zv").textContent = Math.round(S.smZoom * 100) + "%";
};
/* Sitemap map zoom: trackpad pinch (arrives as a ctrl+wheel event; Safari also sends gesture events), Ctrl/⌘ + mouse wheel, double-click the background, and keys when the map has focus or the pointer is over it. Plain scroll and two-finger swipe still move the map. */
(() => {
  const rel = (tr, e) => { const r = tr.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  let over = false, gz = 1;
  document.addEventListener("wheel", e => { const tr = e.target.closest && e.target.closest("#tree"); if (!tr || !(e.ctrlKey || e.metaKey)) return; e.preventDefault();
    const d = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY, [x, y] = rel(tr, e); smZoomTo(S.smZoom * Math.exp(-d * (Math.abs(d) < 50 ? .01 : .002)), x, y); }, { passive: false });
  document.addEventListener("gesturestart", e => { if (e.target.closest && e.target.closest("#tree")) { e.preventDefault(); gz = S.smZoom; } }, { passive: false });
  document.addEventListener("gesturechange", e => { const tr = e.target.closest && e.target.closest("#tree"); if (!tr) return; e.preventDefault(); const [x, y] = rel(tr, e); smZoomTo(gz * e.scale, x, y); }, { passive: false });
  document.addEventListener("dblclick", e => { const tr = e.target.closest && e.target.closest("#tree"); if (!tr || (e.target !== tr && !e.target.classList.contains("treeIn") && e.target.closest(".smr,button,input,select,a,[contenteditable]"))) return; const [x, y] = rel(tr, e); smZoomTo(S.smZoom * (e.shiftKey ? 1 / 1.4 : 1.4), x, y); });
  document.addEventListener("pointerover", e => { over = !!(e.target.closest && e.target.closest("#tree")); });
  document.addEventListener("keydown", e => { const tr = $("#tree"); if (!tr) return; const t = e.target, typing = t.closest && t.closest("input,textarea,select,[contenteditable]"); if (typing) return;
    if (!(document.activeElement === tr || tr.contains(document.activeElement) || over)) return;
    const k = e.key, mod = e.ctrlKey || e.metaKey;
    if (k === "+" || k === "=") { e.preventDefault(); return smZoom("in"); }
    if (k === "-" || k === "_") { e.preventDefault(); return smZoom("out"); }
    if (k === "0") { e.preventDefault(); return smZoom("reset"); }
    if (mod) return;
    if (k === "f" || k === "F") { e.preventDefault(); return smZoom("fit"); }
    const st = { ArrowLeft: [-80, 0], ArrowRight: [80, 0], ArrowUp: [0, -80], ArrowDown: [0, 80] }[k];
    if (st && (document.activeElement === tr)) { e.preventDefault(); tr.scrollBy({ left: st[0], top: st[1], behavior: "smooth" }); } });
})();
const smOp = (op, id) => {
  const P = SM().pages, p = P.find(x => x.id === id); if (!p) return;
  const sib = P.filter(x => x.parent === p.parent), i = sib.indexOf(p);
  if (op === "up" || op === "down") { const o = sib[i + (op === "up" ? -1 : 1)]; if (!o) return; const a = P.indexOf(p), b = P.indexOf(o); P[a] = o; P[b] = p; }
  if (op === "in") { const prev = sib[i - 1]; if (!prev) return; P.splice(P.indexOf(p), 1); p.parent = prev.id; P.push(p); }
  if (op === "out") { const par = P.find(x => x.id === p.parent); if (!par || !par.parent) return; P.splice(P.indexOf(p), 1); p.parent = par.parent; P.splice(P.indexOf(par) + 1, 0, p); }
  if (op === "child") { const n = newPage(p.id); n.url = autoUrl(n); P.push(n); smSave(); rerender(); const el = document.querySelector(`input[data-smf=title][data-id="${n.id}"]`); if (el) el.focus(); return; }
  if (op === "del") { if (!p.parent) return; P.filter(x => x.parent === p.id).forEach(c => { c.parent = p.parent; }); P.splice(P.indexOf(p), 1); }
  smSave(); rerender();
};
const smRefresh = () => { const r = $("#smRed"), c = $("#smChk"); if (r) r.outerHTML = B.redirects(); if (c) c.outerHTML = B.checks(); };
B.redirects = () => {
  const P = SM().pages;
  return `<div id="smRed"><div class="bar" style="gap:8px"><button class="btn-s" id="copyCsv">Copy redirects as CSV</button></div><div class="tw"><table><thead><tr><th>Page</th><th>New URL</th><th>Redirects from</th><th>Status</th></tr></thead><tbody>${P.map(p => `<tr><td>${esc(p.title)}</td><td><code>${esc(p.url || "—")}</code></td><td>${p.from.length ? p.from.map(f => `<code>${esc(f)}</code>`).join("<br>") : '<span style="color:var(--mute)">None</span>'}</td><td><span class="chip ${p.status}">${esc(p.status)}</span></td></tr>`).join("")}</tbody></table></div></div>`;
};
const smChecks = () => {
  const P = SM().pages, out = [], live = new Map(P.filter(p => p.url).map(p => [p.url, p]));
  P.filter(p => p.status === "404" && (p.from.length || p.url)).forEach(p => { const u = p.from.length ? p.from : [p.url]; out.push(["warn", `${u.join(", ")} will 404`, `${p.title || "This page"} is set to 404. Fine if intended, otherwise point it at the closest live page.`, u]); });
  P.filter(p => p.status !== "404" && !p.url && p.from.length).forEach(p => out.push(["bad", `${p.from.join(", ")} has nowhere to go`, `${p.title} has no new URL, so its old URL has no destination. Point it at the closest live page.`, p.from]));
  P.forEach(p => p.from.forEach(f => { const hit = live.get(f); if (hit && hit !== p) out.push(["bad", `${f} is both a live page and a redirect`, `It's the URL of ${hit.title}, but it's also listed as redirecting to ${p.title}. Pick where it should go: choosing ${hit.title} keeps it as a live page.`, [f]]); }));
  const seen = {}; P.forEach(p => p.url && (seen[p.url] = (seen[p.url] || []).concat(p.title)));
  Object.entries(seen).filter(([, v]) => v.length > 1).forEach(([u, v]) => out.push(["bad", `Duplicate URL ${u}`, `Used by ${v.join(" and ")}.`]));
  const olds = {}; P.forEach(p => p.from.forEach(f => (olds[f] = (olds[f] || []).concat(p.title))));
  Object.entries(olds).filter(([, v]) => v.length > 1).forEach(([u, v]) => out.push(["warn", `${u} redirects to two pages`, `Listed under ${v.join(" and ")}. Pick the one it should go to.`, [u]]));
  const n = P.reduce((a, p) => a + p.from.length, 0);
  if (!out.length) out.push(["good", "No problems found", ""]);
  return { out, n };
};
B.checks = () => {
  const { out, n } = smChecks(), live = SM().pages.filter(p => p.url && p.status !== "404" && p.status !== "nopage"), admin = S.view === "admin";
  const pick = urls => admin && urls && urls.length ? `<label class="redir"><span>Point ${urls.length > 1 ? "these" : "it"} to</span><select data-redir="${esc(urls.join("|"))}"><option value="">Choose a page…</option>${live.map(p => `<option value="${esc(p.id)}">${esc(p.title || "Untitled")} · ${esc(p.url)}</option>`).join("")}</select></label>` : "";
  return `<div id="smChk"><p class="cap" style="margin:0 0 12px"><span>${n} old URLs mapped across ${SM().pages.length} pages.</span></p><div class="checks">${out.map(([k, t, d, urls]) => `<div class="${k}"><i>${k === "good" ? "✓" : "!"}</i><span class="ckb"><b style="font-weight:500">${esc(t)}</b><br><span style="color:var(--mute);font-size:14px">${esc(d)}</span></span>${pick(urls)}</div>`).join("")}</div></div>`;
};
B.changelog = () => `<div class="log">${D.project.changelog.map(c => `<div><small>${fmt(c.date)}<br>${esc(c.who)}</small><span>${esc(c.text)}</span></div>`).join("")}</div>`;

/* ---------- DESIGN.md export ----------
   Follows the Google Labs DESIGN.md spec (version alpha, CLI 0.5): a YAML token block at the top, then ## sections in the spec's order
   (Overview, Colors, Typography, Layout, Elevation & Depth, Shapes, Motion, Voice & Content Strategy, Components, Do's and Don'ts).
   Section headings use the spec's American spelling so tools recognise them; every other word is Australian English.
   Files are referenced as `@path` code spans, resolved from the folder holding DESIGN.md. Extra sections (Brand assets) are allowed by the spec. */
const mdSlug = s => String(s == null ? "" : s).toLowerCase().replace(/\(.*?\)/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const hdrCfg = () => Object.assign({ theme: "light", h: { d: 72, m: 64 }, collapseBelow: 1024, shrink: false, transparent: false, scrollPadExtra: 12 }, D.header || {});
const mdRef = p => p ? `\`@${String(p).replace(/^\.?\//, "")}\`` : "";
/* Hover pairs [fill, text]: a theme's own hover data, else the hub's default (primary inverts; secondary takes the primary colours) */
const hoverOf = t => t.hover || { primary: [t.primary[1], t.primary[0]], secondary: [t.primary[0], t.primary[1]] };
const copyOf = c => c.copy === "approved" ? "Approved copy" : "Sample copy";
const PH_RULE = "Photo placeholders are a flat grey photo block (Light grey) with one centred line of text saying what goes there, for example 'Photo: barista pouring a latte'. Never fill a photo slot with an abstract graphic, gradient or illustration.";
function yamlTokens() {
  tScaleApply();
  const q = v => JSON.stringify(String(v)), ct = id => tok(id) || mdSlug(id), cref = id => id && id !== "image" && C[id] ? q(`{colors.${ct(id)}}`) : null;
  const lt = thOf("light"), H = hdrCfg(), Ly = D.layout || {}, Mo = D.motion || {};
  const Y = ["---", "version: alpha", `name: ${q(D.meta.client)}`, `description: ${q(D.meta.summary || `Brand and website design system for ${D.meta.client}, exported from the ${D.meta.hubName} on ${today()}.`)}`, "colors:"];
  const sem = [["primary", lt.primary[0]], ["on-primary", lt.primary[1]], ["secondary", lt.secondary[0]], ["on-secondary", lt.secondary[1]], ["surface", lt.bg], ["on-surface", lt.text], ["heading", lt.heading], ["link", lt.link]];
  const semK = new Set(sem.map(x => x[0]));
  D.colours.forEach(c => { if (!semK.has(ct(c.id))) Y.push(`  ${ct(c.id)}: ${q(c.hex.toUpperCase())}`); });
  sem.forEach(([k, v]) => { const r = cref(v); if (r) Y.push(`  ${k}: ${r}`); });
  const fam = id => (D.type.faces.find(f => f.id === id) || D.type.faces[0]).family;
  const ty = (s, v, ind) => [`${ind}${mdSlug(s.role)}:`, `${ind}  fontFamily: ${q(fam(s.face))}`, `${ind}  fontSize: ${v[0]}px`, `${ind}  fontWeight: ${s.weight}`, `${ind}  lineHeight: ${v[1]}`, `${ind}  letterSpacing: ${+((v[2] || 0) / 100).toFixed(3)}em`];
  Y.push("typography:"); D.type.scale.forEach(s => Y.push(...ty(s, s.d, "  "))); Y.push("  mobile:"); D.type.scale.forEach(s => Y.push(...ty(s, s.m, "    ")));
  Y.push("rounded:", ...D.radius.map(r => `  ${r.name}: ${radPx(r) >= 999 ? 9999 : radPx(r)}px`));
  Y.push("spacing:", ...D.spacing.map(v => `  "${v}": ${v}px`));
  const gd = (Ly.grids || [])[0], gm = (Ly.grids || [])[1];
  if (gd) Y.push(`  gutter: ${gd.gutter}px`, `  margin: ${gd.margin}px`); if (gd && gd.max) Y.push(`  max-width: ${gd.max}px`);
  if (gm) Y.push(`  gutter-mobile: ${gm.gutter}px`, `  margin-mobile: ${gm.margin}px`);
  (Ly.rhythm || []).forEach(r => Y.push(`  ${mdSlug(r.name)}: ${r.d}px`, `  ${mdSlug(r.name)}-mobile: ${r.m}px`));
  Y.push(`  header-height: ${H.h.d}px`, `  header-height-mobile: ${H.h.m}px`);
  Y.push("motion:", ...(Mo.durations || []).flatMap(d => [`  ${mdSlug(d.name)}:`, `    duration: ${d.ms}ms`]), ...(Mo.easing || []).flatMap(e => [`  ease-${mdSlug(e.name)}:`, `    duration: 0ms`, `    timingFunction: ${q(e.v)}`]));
  const comp = (name, p) => { const rows = Object.entries(p).filter(([, v]) => v != null); if (rows.length) Y.push(`  ${name}:`, ...rows.map(([k, v]) => `    ${k}: ${v}`)); };
  const btnT = D.type.scale.find(s => /button/i.test(s.role)), bodyT = D.type.scale.find(s => /^body$/i.test(s.role)), full = D.buttons.radius >= 999, sz = D.buttons.sizes || [];
  Y.push("components:");
  D.themes.filter(t => t.bg !== "image").forEach(t => { comp(`theme-${t.id}`, { backgroundColor: cref(t.bg), textColor: cref(t.text) }); comp(`theme-${t.id}-heading`, { backgroundColor: cref(t.bg), textColor: cref(t.heading) }); comp(`theme-${t.id}-link`, { backgroundColor: cref(t.bg), textColor: cref(t.link) }); if (t.highlightStyle !== "fill") comp(`theme-${t.id}-highlight`, { backgroundColor: cref(t.bg), textColor: cref(t.highlight) }); });
  comp("photo-placeholder", { backgroundColor: cref(C["light-grey"] ? "light-grey" : "mist"), textColor: cref("ink") });
  const btn = (t, sfx) => { ["primary", "secondary"].forEach(v => { const pr = t[v], hv = hoverOf(t)[v];
    comp(`button-${v}${sfx}`, { backgroundColor: cref(pr[0]), textColor: cref(pr[1]), typography: btnT ? q(`{typography.${mdSlug(btnT.role)}}`) : null, rounded: full ? q("{rounded.full}") : `${D.buttons.radius}px`, height: sz[0] ? `${sz[0].h}px` : null, padding: sz[0] ? `${sz[0].px || 24}px` : null });
    if (hv) comp(`button-${v}${sfx}-hover`, { backgroundColor: cref(hv[0]), textColor: cref(hv[1]) }); }); };
  btn(lt, ""); D.themes.filter(t => t.id !== "light").forEach(t => btn(t, `-on-${t.id}`));
  if (sz[1]) comp("button-small", { height: `${sz[1].h}px`, padding: `${sz[1].px || 18}px` });
  const ht = thOf(H.theme);
  comp("header", { backgroundColor: H.transparent ? null : cref(ht.bg), textColor: cref(ht.heading), height: `${H.h.d}px` }); comp("header-mobile", { height: `${H.h.m}px` });
  if (H.transparent) { comp("header-transparent", { backgroundColor: q("transparent"), textColor: cref((H.states || {}).transparentText || "white") }); comp("header-filled", { backgroundColor: cref(ht.bg), textColor: cref(ht.heading) }); comp("header-menu-open", { backgroundColor: cref(ht.bg), textColor: cref(ht.heading) }); }
  comp("field", { backgroundColor: cref(lt.bg), textColor: cref(lt.text), typography: bodyT ? q(`{typography.${mdSlug(bodyT.role)}}`) : null, rounded: q("{rounded.md}"), height: `${(D.fields || {}).h || 52}px` });
  Y.push("---");
  return Y;
}
/* Standard build logic for every hub (base and client). Exported to DESIGN.md and mirrored in HUB-GUIDE.md and AGENTS.md. */
const BUILD_STD = [
  ["Figma is the source.", "Every component matches its Figma frame: size, the padding inside the frame, type sizes, copy, images and buttons. Record the node link on the component. Spacing components between sections in Figma become Section spacing components on the page (XS, S, M, L, XL; M by default), never component padding."],
  ["Built only from the Foundational UI.", "Buttons by variant and size, links, breadcrumbs, accordions, tabs, form fields, themes and motion come from Foundations. When Figma shows a foundation detail (accordion sizes, breadcrumb separator, button shape), set it in Foundations so every component follows; never restyle it inside one component. Component CSS sets layout only."],
  ["Every value comes from the approved foundations.", "Components and elements are only started once Brand foundations and Foundational UI are approved, and then every decision inside them comes from those foundations: type styles from the type scale, colours from the colour tokens and theme roles, side margins and columns from the layout grid, padding and gaps from the spacing scale, corners from the radius scale, depth from elevation, icons from Iconography, and transitions from the Motion durations and easing. Nothing is restyled inside a component. If a component needs something the foundations don't have, add it to the foundations first (flagged, and approved again), then use it."],
  ["Every change is made at the right level, then kept consistent.", "Every change request is first weighed to find what is really being changed, before anything is edited. 1) Name the target: the specific token or variable, type style, Foundational UI piece, element, component, or page section (the thing pointed at is only where it was noticed, not necessarily what changes). 2) Pick the level: token (a colour, size, space, radius or motion value), Foundational UI (buttons, links, fields, accordion, tabs, type styles), element (a repeated piece like a card), component (a whole section), or page (copy, images, section theme and options on one page). Default to the lowest level that makes the change true everywhere it should be true; a change to how something looks or behaves is almost never page-only. 3) Make it there, then carry it through: list everything that uses that token, piece, element or component, check each one still works (layout, contrast, mobile, states), and say what else changed. 4) Only make a one-off when it is explicitly asked for (just here, only on this page); flag it as an override and note it on the component. When the level is unclear or two readings are plausible, say which levels it could be and ask before changing. Examples: asking to make a heading smaller on a hero changes that heading style in the type scale; asking to change a button animation on a component changes the button in Foundational UI and Motion."],
  ["Pages only change content and options.", "Pages are assembled from approved components. On a page you edit copy, images, the theme of each section and the component's own options (variants); you never restyle or rebuild a component on a page. A page change that should apply everywhere goes back upstream into the component, element or foundation, with a consistency check everywhere it's used."],
  ["Build from the bottom up.","Before building anything, break it into parts and look for each one from the top down: an existing component, then an element, then a Foundational UI piece, then a token. Build anything missing from the bottom up: a part with states or interaction, or one that could appear in more than one component, goes into Foundational UI first; a repeated piece (card, row) becomes an element; a whole section becomes a component; pages only list components. Example: a page needs an accordion and there is no accordion component. Build or reuse the Foundational UI accordion, make the accordion component from it, then use the component on the page. Never build the accordion straight into a component or page. When the right level isn't clear, ask before building."],
  ["Layout rules are built in, not drawn per component.", "Every component pads its sides with var(--m), never a fixed number. --m carries the margin for each breakpoint from Website › Layout and grows on wide screens so content stops at the max-width and centres; full-bleed backgrounds and the nav bar may run edge to edge while their content stays inside. Components respond at the Layout breakpoints (mobile, tablet, desktop). Opening a page on its own must behave like the built site when the window is resized."],
  ["Every variation is an option.", "Layout, width, content, buttons on or off, states and image overlays are options in the component's dropdown, not extra copies. Every image background has an Image overlay option."],
  ["Pages are recreated from Figma using Library components only.", "Each section is a Library component with its theme, options, page copy (title, text, breadcrumb trail, photo); Figma spacers are Section spacing sections, page-coloured by default. The header sits over a photo banner or hero and is filled otherwise. If Figma shows a section no component covers, add that component to the Library first (with its Figma link), then use it."],
  ["Icons carry meaning.", "A right-pointing arrow means a page to go to (Foundational UI arrow links). Anything that opens in place, like an accordion, uses up and down chevrons or plus and minus, never a right arrow. One accordion component serves FAQs and service details alike; only the page content changes."],
  ["Check before review or publishing.", "Every component and element file passes these checks: no hex, rgb or hsl values (colours come from theme roles and tokens; a colour that isn't a token is a missing token, added upstream); buttons are .btn with data-variant and data-size; fields are the Foundational UI .input, .select and .textarea; accordions and tabs are the Foundational UI ones; the section sits in the themed ui wrapper and links ui.js; side padding is var(--m) and gaps and type sizes come from the scales, with any deliberate off-scale value commented; no more than a few inline styles; copy uses data-slot and photo grounds data-slot-photo; real images from Brand › Imagery before grey placeholders (maps excepted); a note, a preview and choices in every option group. Where there is a Figma frame, compare a desktop screenshot of the build with the frame at 1440 wide and check heights, padding, gaps, type sizes, colours and radius against the Figma values, to within 1px. Fix a difference that repeats across components upstream, in the token or Foundational UI piece, not in each component."]
];
function designMd() {
  const md = x => String(x == null ? "" : x).replace(/\|/g, "\\|"), Ly = D.layout || {}, Mo = D.motion || {}, P = D.patterns || {}, G = D.graphics || {}, Lg = D.logo || {}, H = hdrCfg(), V = D.voice || {}, Ct = D.content || {}, Gr = D.guardrails || {};
  const L = [...yamlTokens(), ``, `# ${D.meta.client}: DESIGN.md`, ``,
    `Exported from the ${D.meta.hubName} on ${fmt(today())}. The YAML block above holds the exact values (tokens); the sections below say how to use them.`, ``,
    `**This file is the source of truth.** If anything else in this package disagrees with it (a comment in a stylesheet, a component file, a mockup, an older export), this file wins. Build to this file and flag the conflict; don't copy the other value. Section headings use the DESIGN.md spec's American spelling (Colors) so tools recognise them; everything else is written in Australian English.`, ``,
    `## Overview`, ``];
  if (D.meta.summary) L.push(D.meta.summary, ``);
  if ((V.traits || []).length) L.push(`Personality: ${V.traits.map(t => t.name).join(", ")}.`, ``);
  const hasFonts = D.type.faces.some(f => (f.files || []).length), hasGfx = [...(G.motifs || []), ...(G.illustrations || []), ...(G.icons || [])].some(x => x.src), hasImg = ((D.imagery || {}).photos || []).some(p => p.src), hasCmp = (D.components || []).some(c => c.preview) || (D.elements || []).some(e => e.preview) || (D.code || []).length;
  L.push(`Package layout (paths resolve from the folder holding this file):`, ``, `- \`DESIGN.md\`: this file. Rules and token values.`, `- \`CHANGELOG.md\`: what changed and why, newest first, plus the decision log.`, ...([Lg.src, Lg.favicon].some(p => /^brand\//.test(p || "")) ? [`- \`brand/\`: logo files and favicon (see Brand assets).`] : []), ...(hasFonts ? [`- \`fonts/\`: self-hosted web fonts.`] : [`- Fonts load from ${[...new Set(D.type.faces.map(f => f.source))].join(" and ")} (see Typography).`]), ...(hasGfx ? [`- \`graphics/\`: motifs, illustrations and icons.`] : []), ...(hasImg && hasCmp ? [`- \`imagery/\`: photos the component files use.`] : []), ...(hasCmp ? [`- \`components/\`: one HTML file per element and section, plus the shared stylesheet and script.`] : []), `- \`exports/\`: \`tokens.json\` (W3C DTCG), \`variables.css\`, \`tailwind.theme.css\` and \`basecoat-theme.css\`, generated from the same values as the token block. Regenerate with \`npx @google/design.md export --format dtcg DESIGN.md\`, or export a fresh package from the hub.`);
  /* Brand assets (extra section: the spec preserves unknown sections) */
  const assets = [[Lg.src, "Primary logo", Lg.srcUse || "Light grounds. In code it's used as a CSS mask so it takes the text colour of its theme (black or white)."], [Lg.lightSrc, "Logo, light version", "Dark grounds and photos, where a mask isn't possible (email, social, PDFs)."], [Lg.wordSrc, "Wordmark", "Tight horizontal spaces."], [Lg.markSrc, "Mark", "Small spaces and avatars, when the full logo would fall below its minimum size."], [Lg.favicon, "Favicon", "Browser tab and home-screen icon."]].filter(a => a[0]);
  if (assets.length) { L.push(``, `## Brand assets`, ``, `| File | Asset | Use |`, `| --- | --- | --- |`, ...assets.map(a => `| ${mdRef(a[0])} | ${a[1]} | ${md(a[2])} |`), ``);
    if (Lg.clearspace) L.push(`- **Clear space:** ${Lg.clearspace}`); if (Lg.minSize) L.push(`- **Minimum size:** ${Lg.minSize}`);
    if ((Lg.grounds || []).length) L.push(`- **Approved grounds (background / logo colour):** ${Lg.grounds.map(g => Array.isArray(g) ? `${(C[g[0]] || {}).name || g[0]} / ${(C[g[1]] || {}).name || g[1]}` : `${(C[g] || {}).name || g}`).join("; ")}.`);
    if (Lg.note) L.push(`- ${Lg.note}`); }
  /* Colors */
  L.push(``, `## Colors`, ``, `| Token | Name | Hex | Role |`, `| --- | --- | --- | --- |`, ...D.colours.map(c => `| \`${tok(c.id)}\` | ${md(c.name)} | ${c.hex.toUpperCase()} | ${md(c.role)} |`), ``, `### Themes`, ``, `Every section sits on one theme. The theme sets the background, text, buttons and links together; never mix them by hand.`, ``);
  D.themes.forEach(t => L.push(`- **${t.name}** (\`theme-${t.id}\`; background ${t.bg === "image" ? `photo with a ${t.overlay}% black overlay` : (C[t.bg] || {}).name || t.bg}): headings ${(C[t.heading] || {}).name || t.heading}, text ${(C[t.text] || {}).name || t.text}, primary button ${(C[t.primary[0]] || {}).name || t.primary[0]} with ${(C[t.primary[1]] || {}).name || t.primary[1]} text, secondary ${(C[t.secondary[0]] || {}).name || t.secondary[0]} with ${(C[t.secondary[1]] || {}).name || t.secondary[1]} text, links ${(C[t.link] || {}).name || t.link}, highlight ${(C[t.highlight] || {}).name || t.highlight} (${t.highlightStyle === "fill" ? "filled block" : "text colour"}). Stroke ${t.stroke ? ((C[t.stroke] || {}).name || t.stroke) : thStroke(t) === "#0000001a" ? "10% black" : "18% white"} (dividers and grouping lines, \`--stroke\`).${(h => ` Hover fills: primary ${(C[h.primary[0]] || {}).name} with ${(C[h.primary[1]] || {}).name} text, secondary ${(C[h.secondary[0]] || {}).name} with ${(C[h.secondary[1]] || {}).name} text.`)(hoverOf(t))}`));
  L.push(``, `Contrast minimums: body text ${D.contrastMin.body}:1, headings ${D.contrastMin.heading}:1, icons and button edges 3:1 (WCAG 2.2 AA).`, ``, `### Colour roles`, ``, `| Role | Light | Dark | Use |`, `| --- | --- | --- | --- |`, ...((D.tokens || {}).roles || []).map(r => `| \`--${r.token}\` | ${roleHex(r.token, thOf("light"))} | ${roleHex(r.token, thOf("dark"))} | ${md(r.use)} |`));
  /* Typography */
  L.push(``, `## Typography`, ``);
  D.type.faces.forEach(f => L.push(`- **${f.role}:** ${f.family} (${f.weights.join(", ")}), ${f.source}${f.licence ? `, ${f.licence}` : ""}.${(f.files || []).length ? ` Files: ${f.files.map(mdRef).join(", ")}.` : ""}`));
  L.push(``, ...["d", "m"].map(bp => { const c = tCfg(bp), p = tPreset(c.ratio); return `${bp === "d" ? "Desktop" : "Mobile"} scale: ${c.base}px base × ${c.ratio.toFixed(3)}${p ? ` (${p[1]})` : ""}. Styles marked * are set by hand rather than by the scale.`; }), ``, `| Style | Token | Face | Weight | Desktop size / line height / tracking | Mobile size / line height / tracking | Case |`, `| --- | --- | --- | --- | --- | --- | --- |`, ...D.type.scale.map(s => `| ${s.role}${s.ov && (s.ov.d || s.ov.m) ? " *" : ""} | \`${mdSlug(s.role)}\` | ${(D.type.faces.find(f => f.id === s.face) || {}).family || s.face} | ${s.weight} | ${s.d[0]}px / ${s.d[1]} / ${s.d[2]}% | ${s.m[0]}px / ${s.m[1]} / ${s.m[2]}% | ${s.case && s.case !== "none" ? s.case : "as written"} |`), ``, `Mobile values apply below ${((D.breakpoints || [])[1] || {}).min || 768}px (token group \`typography.mobile\`).`);
  /* Layout */
  L.push(``, `## Layout`, ``, ...D.breakpoints.map(b => `- **${b.name}:** ${bpRange(b)}${b.design ? `, designed at ${b.design}px` : ""}${b.maxWidth ? `, body max-width ${b.maxWidth}px` : ""}. ${b.note}`), ...(D.maxWidthExceptions || []).map(x => `- Max-width exception: ${x.t}. ${x.d}`), ``);
  (Ly.grids || []).forEach(g => L.push(`- ${g.bp} grid (designed at ${g.w}px): ${g.cols} columns, ${g.gutter}px gutters, ${g.margin}px side margins${g.max ? `, content max-width ${g.max}px` : ""}.`));
  (Ly.containers || []).forEach(c => L.push(`- Container **${c.name}**: ${c.w ? c.w + "px" : "full bleed"}. ${c.use}.`));
  if ((Ly.rhythm || []).length) L.push(``, `| Rhythm | Token | Desktop | Mobile |`, `| --- | --- | --- | --- |`, ...Ly.rhythm.map(r => `| ${md(r.name)} | \`${mdSlug(r.name)}\` | ${r.d}px | ${r.m}px |`));
  L.push(``, `Spacing scale: ${D.spacing.map(v => v + "px").join(", ")}. Use these steps only; anything else is a new token and needs sign-off.`);
  /* Elevation, Shapes, Motion */
  L.push(``, `## Elevation & Depth`, ``, ...(D.elevation || []).map(e => `- **${e.name}:** \`${e.v}\`. ${e.use}.`));
  L.push(``, `## Shapes`, ``, `Base radius ${RB()}px. ` + D.radius.map(r => `\`${r.name}\` ${radPx(r) >= 999 ? "pill" : radPx(r) + "px"}`).join(", ") + `. Buttons are ${D.buttons.radius >= 999 ? "pills" : D.buttons.radius + "px"}.`);
  L.push(``, `## Motion`, ``, `| Duration | Token | ms | Use |`, `| --- | --- | --- | --- |`, ...(Mo.durations || []).map(d => `| ${d.name} | \`${mdSlug(d.name)}\` | ${d.ms} | ${md(d.use)} |`), ``, `| Easing | Token | Value | Use |`, `| --- | --- | --- | --- |`, ...(Mo.easing || []).map(e => `| ${e.name} | \`ease-${mdSlug(e.name)}\` | \`${e.v}\` | ${md(e.use)} |`));
  if (Mo.note) L.push(``, Mo.note);
  L.push(``, `Under prefers-reduced-motion every transition and animation is instant, and nothing essential depends on movement.`);
  /* Voice & Content Strategy (fixes the old export, where these lines landed under Build guardrails) */
  L.push(``, `## Voice & Content Strategy`, ``, ...(V.traits || []).map(t => `- **${t.name}:** ${t.text} We are ${t.are.join(", ").toLowerCase()}. We are not ${t.not.join(", ").toLowerCase()}.`));
  if ((V.tips || []).length) L.push(``, ...V.tips.map(t => `- **${t.t}.** ${t.d}`));
  if ((V.dodont || []).length) L.push(``, `| Where | Write | Not |`, `| --- | --- | --- |`, ...V.dodont.map(d => `| ${md(d.label)} | ${md(d.do)} | ${md(d.dont)} |`));
  if ((Ct.labels || []).length) L.push(``, `| Label | Use | Not |`, `| --- | --- | --- |`, ...Ct.labels.map(d => `| ${md(d.use)} | ${md(d.do)} | ${md(d.dont)} |`));
  if ((Ct.errors || []).length) L.push(``, `Error messages: ${Ct.errors.map(e => `${e.field}: "${e.msg}"`).join("; ")}.`);
  if (Ct.limits) L.push(``, Ct.limits);
  L.push(``, `**Copy status.** Each component below says whether its words are **Approved copy** (signed off, use as written) or **Sample copy** (shows length and tone only; replace with real copy before launch). Never ship sample copy.`);
  /* Components */
  const st = x => x.status ? ` · ${x.status}` : "";
  L.push(``, `## Components`, ``, `Each element and section has its own HTML file under \`components/\` that links the shared stylesheet. Read the file before building; this section holds the rules and the token block holds the values (component tokens such as \`button-primary\` and its state \`button-primary-hover\`).`, ``, `### Source of truth and build order`, ``, ...BUILD_STD.map((x, i) => `${i + 1}. **${x[0]}** ${x[1]}`), ...(D.figmaRules ? [``, `Values taken from Figma, with where each came from (Figma variable, Figma style, measured, or derived) and the open items: \`@${D.figmaRules}\`.`] : []), ...(() => { const A = D.accordion || {}, R = D.breadcrumbs || {}; return [``, `Foundation settings taken from Figma: accordion ${A.text || 16}px questions, ${A.answer || 15}px answers, weight ${A.weight || 700}, ${A.pad || 16}px row padding; breadcrumb separator ${R.sep || "chevron"}${R.underline ? ", links underlined" : ""}.`]; })(), ``, ...((D.componentSpec || []).length ? [`### What every component spec covers`, ``, `A component isn't ready for review until each of these is documented.`, ``, ...D.componentSpec.map(x => `- **${x.t}.** ${x.d}`), ``] : []), `### Buttons`, ``, `Variants: ${(D.buttons.variants || []).map(v => `${v.id} (${v.use})`).join("; ")}.`, `Sizes: ${D.buttons.sizes.map(z => `${z.id} ${z.h}px tall, ${z.px || 24}px side padding, ${z.text || 16}px text`).join("; ")}.`, `States: default, hover (\`-hover\` tokens), focus (2px ring with a 2px gap; never hidden), disabled (whole button at 50% opacity).${D.buttons.hover ? ` ${D.buttons.hover}` : ""}`, `Icon-only buttons are square (width equals the height of the chosen size) and use the outline variant, with an \`aria-label\`. Sizes only change height, padding and text size; never restyle a button to make it bigger or smaller.${D.buttons.sizes.some(z => z.m) ? ` Mobile values: ${D.buttons.sizes.filter(z => z.m).map(z => `${z.id} ${z.m.h || z.h}px`).join("; ")}.` : " Mobile uses the same sizes as desktop."} Touch screens have no hover, so never put information or the only affordance in a hover state. Every variant shows every state (default, hover, focus, active, disabled) at every size, on every background theme, with the same markup; a button that looks different in one component is a bug, not a variant.`, ``, `### Form fields`, ``, `Field height ${(D.fields || {}).h || 52}px, ${(D.fields || {}).text || 16}px text, radius \`md\`. Label above, help text below, errors below with role="alert"; invalid fields get the destructive border and ring. Checkboxes and radios ${(D.fields || {}).check || 20}px.`);
  /* Header: the default is a sticky, fixed-height, solid header */
  const ht = thOf(H.theme);
  L.push(``, `### Header and navigation`, ``, `- **Sticky, fixed height:** ${H.h.d}px on desktop, ${H.h.m}px on mobile (about a tenth of a phone screen). It ${H.shrink ? "shrinks on scroll" : "doesn't shrink or hide on scroll"}; it gains the Raised shadow once the page scrolls. Background: ${(C[ht.bg] || {}).name || ht.bg} (${ht.name} theme).`, `- **Focus never hidden (WCAG 2.2, 2.4.11):** set \`scroll-padding-top\` on the page to the header height plus ${H.scrollPadExtra}px (${H.h.d + H.scrollPadExtra}px desktop, ${H.h.m + H.scrollPadExtra}px mobile), so anchor jumps and tabbing never land under the header.`, `- **Collapse by content width:** the full link row shows from ${H.collapseBelow}px up; below ${H.collapseBelow}px it becomes a burger that opens a full-screen menu. Check the header at 768, 1024 and 1280px: if the links, actions and logo no longer fit with at least 24px between groups, raise the switch width rather than shrinking the type.`);
  if (H.transparent) L.push(`- **Transparent over the hero** (allowed only on pages that open with a photo or colour hero; every other page uses the filled state). Three states, each with its own background, text, logo and button colours: *transparent* (over the hero only), *filled* (\`header-filled\`) and *menu open* (\`header-menu-open\`). It fills as soon as it would sit over anything but the hero, when focus moves inside it, and when a dropdown or the mobile menu opens. Hover may fill it but is never the only trigger. The transparent state must pass contrast on its own: add an overlay or a solid colour at the top of the hero so nav text reaches 4.5:1 and icons and buttons 3:1. The change takes 250ms (Base); instant under reduced motion.`);
  else L.push(`- **Transparent header:** not used. The header is always solid ${(C[ht.bg] || {}).name || ht.bg}.`);
  const pat = (t, a) => { if ((a || []).length) L.push(``, `### ${t}`, ``, ...a.map(r => `- **${r.t}.** ${r.d}`)); };
  pat("Navigation patterns", P.nav); pat("Form patterns", P.forms); pat("Overlays", P.overlays);
  if (D.links) L.push(``, `Open links and navigation: ${D.links.face === "heading" ? "heading face" : "body face"}, weight ${D.links.weight}; nav links ${D.links.navSize}px at weight ${D.links.navWeight}. Hover: a 2px underline draws in left to right; the current section's link stays underlined.`);
  if ((D.elements || []).length) L.push(``, `### Elements`, ``, `Repeated pieces. Change an element once and every section that uses it follows.`, ``, ...D.elements.map(e => `- **${e.name}** (\`${e.id}\`)${st(e)}${e.preview ? ` → ${mdRef(e.preview)}` : ""}: ${e.note}`));
  if ((D.components || []).length) L.push(``, `### Sections`, ``, ...D.components.map(c => `- **${c.name}**${st(c)}${c.preview ? ` · ${copyOf(c)} → ${mdRef(c.preview)}` : ""}: ${c.note}${(c.uses || []).length ? ` Uses: ${c.uses.join(", ")}.` : ""}`));
  L.push(``, `### Imagery and graphics`, ``, ...((D.imagery || {}).principles || []).map(p => `- **${p.t}.** ${p.d}`), `- **Placeholders.** ${(D.imagery || {}).placeholder || PH_RULE}`);
  (G.motifs || []).forEach(m => L.push(`- Motif **${m.name}**${m.src ? ` (${mdRef(m.src)})` : ""}: ${m.use}`));
  (G.illustrations || []).forEach(x => L.push(`- Illustration ${mdRef(x.src)}: ${x.alt}`));
  if ((G.icons || []).length) L.push(`- Icons: ${G.icons.map(i => `${i.name} ${mdRef(i.src)}`).join(", ")}.`);
  if ((D.templates || []).length) L.push(``, `### Page templates`, ``, ...D.templates.map(t => `- **${t.name}:** ${t.components.join(" → ")}`));
  (D.mockups || []).forEach(m => { L.push(``, `### Page: ${m.title}${m.status ? ` (${m.status})` : ""}`, ``); if (m.brief && m.brief.goal) L.push(`Goal: ${m.brief.goal}. Main action: ${m.brief.action || ""}.`, ``); if (m.figma) L.push(`Figma: ${m.figma}`, ``); L.push(...[HDR(), ...(m.sections || []).filter(x => !x.off).map(x => `${x.c} (${(D.themes.find(t => t.id === x.theme) || {}).name || x.theme || "designed"} theme${x.v ? "; " + Object.entries(x.v).map(([k, v]) => `${k}: ${String(v).length > 60 ? String(v).slice(0, 57) + "…" : v}`).join(", ") : ""})`), "Footer"].map((x, i) => `${i + 1}. ${x}`)); if (m.live) L.push(``, `Built page: ${m.live}`); });
  if ((D.build || []).length) L.push(``, `### Build handoff`, ``, `| Component | Events | Params | Partial | Content fields |`, `| --- | --- | --- | --- | --- |`, ...D.build.map(b => `| ${md(b.component)} | ${md(b.event)} | ${md(b.params)} | ${md(b.block)} | ${md(b.fields)} |`));
  if ((D.code || []).length) L.push(``, `### Implementation files`, ``, ...D.code.map(f => `- ${mdRef(f.src)}: ${f.what}`));
  /* Do's and Don'ts */
  L.push(``, `## Do's and Don'ts`, ``, `- Do build from the tokens in this file. Don't add a colour, size, radius, spacing or motion value that isn't a token; flag it instead.`, `- Do keep each section on one theme. Don't mix theme colours by hand.`, `- Do use the files in \`brand/\` for the logo. Don't redraw, recolour outside the approved grounds, or stretch it.`, `- Do use real photos from \`imagery/\` first, then grey photo placeholders with a centred caption. Don't fill photo slots with abstract graphics.`, `- Don't put hex, rgb or hsl values, raw inputs or one-off buttons in component files; use the tokens and the Foundational UI.`, `- Don't restyle a button to make it bigger or smaller; pick a size. Every button shows the same states, sizes and markup in every component.`, `- Don't ship Sample copy.`, `- Don't let anything sticky (header, cookie banner) cover the focused element.`);
  (D.misuseCombos || []).forEach(m => L.push(`- Don't put ${(C[m[1]] || {}).name || m[1]} text on ${(C[m[0]] || {}).name || m[0]}.`));
  if ((Gr.rules || []).length) { const { n, cur } = maturity(); L.push(``, `### Build guardrails`, ``, ...(Gr.intake ? [Gr.intake, ``] : []), ...Gr.rules.map(r => `- **${r.t}.** ${r.d}`), ``, `Foundation maturity: **${cur ? cur.stage : ""}** (${n} components Approved or Built). ${cur ? cur.d : ""}`); }
  if (STG.length) { const rq = { logo: "the primary logo", palette: "a base palette and its colour themes", type: "typefaces and a type scale", images: "real photos" }; L.push(``, `### Stage gates`, ``, `Work happens in this order. A stage starts only when the one before it is complete, and later work never runs ahead of approvals.`, ``, ...STG.map((st, i) => { const req = (st.require || []).map(r => { const [k, n] = String(r).split(":"); return k === "images" ? `at least ${n || 3} ${rq.images}` : rq[k] || k; }), ap = apprKeys(st).map(k => { const [pid, sid] = k.split("/"), p = findPage(pid), s = p && p.sections.find(x => x.id === sid); return p && s ? `${p.title} › ${s.title}` : null; }).filter(Boolean); return `${i + 1}. **${st.name}** (${stgDone(st) ? "complete" : "in progress"}).${req.length ? ` Needs ${req.join(", ")}.` : ""}${ap.length ? ` Approved: ${ap.join(", ")}.` : ""}${st.complete === "core" ? " Every core component Approved or Built." : ""}`; }), ``, `Optional at any stage: tone of voice, graphics, social templates and downloads.`); }
  L.push(``, `### Governance and self-optimisation`, ``,
    `- **Rules build up as the work does.** Every decision made while building foundations, components and pages is recorded once: a rule in Patterns, a wording rule in Interface content, or a decision in the decision log (CHANGELOG.md). This file is regenerated from those records, so it grows more complete with every approved piece.`,
    `- **Foundations get harder to change over time.** Early on, component work may change the foundations; once several components are approved, foundations are locked in and a change needs explicit sign-off and a review of every affected component.`,
    `- **Client improvements flow back to the base.** Every change in a client's hub is logged as a pending change, marked system (would help any brand) or client (this brand only). System changes are compared against the base hub, approved one by one and applied there, so every new client hub starts from the improved version. A client hub can pull the latest base without losing its own brand.`,
    `- **Status lifecycle:** ${((((D.governance || {}).lifecycle) || []).map(l => l.s).join(" → ")) || "Not started → In design → In review → Approved → Built"}.`);
  if (((D.a11y || {}).manual || []).length) L.push(``, `### Accessibility (${D.a11y.standard || "WCAG 2.2 AA"})`,``, ...D.a11y.manual.map(r => `- **${r.t}.** ${r.d}`));
  return L.join("\n") + "\n";
}
/* ---------- DESIGN.md package (zip): DESIGN.md, CHANGELOG.md, brand/, fonts/, graphics/, components/, exports/ ---------- */
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = u => { let c = 0xFFFFFFFF; for (let i = 0; i < u.length; i++) c = CRC[(c ^ u[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
const zipStore = files => { const enc = new TextEncoder(), parts = [], cen = []; let off = 0;
  const dt = new Date(), dtime = (dt.getHours() << 11) | (dt.getMinutes() << 5) | (dt.getSeconds() >> 1), ddate = ((dt.getFullYear() - 1980) << 9) | ((dt.getMonth() + 1) << 5) | dt.getDate();
  files.forEach(f => { const name = enc.encode(f.name), data = typeof f.data === "string" ? enc.encode(f.data) : f.data, crc = crc32(data);
    const h = new DataView(new ArrayBuffer(30)); h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true); h.setUint16(10, dtime, true); h.setUint16(12, ddate, true); h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true); h.setUint16(26, name.length, true); h.setUint16(28, 0, true);
    parts.push(new Uint8Array(h.buffer), name, data);
    const c = new DataView(new ArrayBuffer(46)); c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true); c.setUint16(12, dtime, true); c.setUint16(14, ddate, true); c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, name.length, true); c.setUint32(42, off, true);
    cen.push(new Uint8Array(c.buffer), name); off += 30 + name.length + data.length; });
  const csz = cen.reduce((a, x) => a + x.length, 0), e = new DataView(new ArrayBuffer(22)); e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, csz, true); e.setUint32(16, off, true);
  return new Blob([...parts, ...cen, new Uint8Array(e.buffer)], { type: "application/zip" }); };
const changelogMd = () => [`# ${D.meta.client}: CHANGELOG`, ``, `Newest first. Generated from the ${D.meta.hubName} on ${fmt(today())}. Pair with DESIGN.md from the same package.`, ``, ...D.project.changelog.map(c => `## ${c.date} · ${c.who}\n\n${c.text}\n`), `## Decisions`, ``, ...(((D.governance || {}).decisions) || []).map(d => `- **${d.date}: ${d.decision}.** ${d.why} (${d.who})`)].join("\n");
const cssVars = () => `/* ${D.meta.client}: design tokens as CSS variables, generated by the ${D.meta.hubName} on ${today()} */\n:root {\n${D.colours.map(c => `  --${tok(c.id)}: ${c.hex.toUpperCase()}; /* ${c.name} */`).join("\n")}\n${D.type.faces.map(f => `  --font-${f.id}: ${f.css};`).join("\n")}\n${D.radius.map(r => `  --radius-${r.name}: ${radPx(r) >= 999 ? "9999px" : radPx(r) + "px"};`).join("\n")}\n${D.spacing.map(v => `  --space-${v}: ${v}px;`).join("\n")}\n${(D.elevation || []).map(e => `  --shadow-${e.name.toLowerCase()}: ${e.v};`).join("\n")}\n${((D.motion || {}).durations || []).map(d => `  --duration-${d.name.toLowerCase()}: ${d.ms}ms;`).join("\n")}\n${((D.motion || {}).easing || []).map(e => `  --ease-${e.name.toLowerCase()}: ${e.v};`).join("\n")}\n}\n`;
const twTheme = () => `/* ${D.meta.client}: Tailwind v4 theme, generated by the ${D.meta.hubName} on ${today()}. Import after tailwindcss: @import "./tailwind.theme.css"; */\n@theme {\n${D.colours.map(c => `  --color-${tok(c.id)}: ${c.hex.toUpperCase()};`).join("\n")}\n${D.type.faces.map(f => `  --font-${f.id}: ${f.css};`).join("\n")}\n${D.radius.map(r => `  --radius-${r.name}: ${radPx(r) >= 999 ? "9999px" : radPx(r) + "px"};`).join("\n")}\n${D.type.scale.filter(s => !/button/i.test(s.role)).map(s => `  --text-${s.role.toLowerCase().replace(/\s+/g, "-")}: ${s.d[0]}px;\n  --text-${s.role.toLowerCase().replace(/\s+/g, "-")}--line-height: ${s.d[1]};`).join("\n")}\n${(D.breakpoints || []).filter(b => b.min).map(b => `  --breakpoint-${b.name.toLowerCase()}: ${b.min}px;`).join("\n")}\n${(D.elevation || []).filter(e => e.v !== "none").map(e => `  --shadow-${e.name.toLowerCase()}: ${e.v};`).join("\n")}\n${((D.motion || {}).easing || []).map(e => `  --ease-${e.name.toLowerCase()}: ${e.v};`).join("\n")}\n}\n/* Mobile sizes (below ${((D.breakpoints || [])[1] || {}).min || 768}px) differ: see DESIGN.md > Typography. */\n`;
const pkgReadme = (names = []) => [`# ${D.meta.client} design package`, ``, `Exported from the ${D.meta.hubName} on ${fmt(today())}. Start with DESIGN.md: it is the source of truth, and wins any conflict with the other files. Export a fresh package after any change in the hub rather than editing these files by hand.`, ``, `| Path | What it is |`, `| --- | --- |`, `| DESIGN.md | Token block plus every brand and website rule, in the DESIGN.md spec's section order. Points to every file below. |`, `| CHANGELOG.md | What changed and why, newest first, plus the decision log. |`, ...[["brand/", "Logo files and favicon."], ["fonts/", "Self-hosted web fonts."], ["graphics/", "Motifs, illustrations and icons."], ["imagery/", "Photos the component files use."], ["components/", "One HTML file per element and section, plus the shared stylesheet and script."]].filter(([p]) => names.some(n => n.startsWith(p))).map(([p, d]) => `| ${p} | ${d} |`), `| exports/ | tokens.json (W3C DTCG), variables.css, tailwind.theme.css and basecoat-theme.css, generated from the same values as DESIGN.md. |`, ``, `Check the file with \`npx @google/design.md lint DESIGN.md\`. File names are fixed: if a copy gets renamed, the one in the newest package is the official version.`].join("\n");
/* Every file DESIGN.md or a component file points at goes in the zip, so the package works on its own. Missing files are listed in README.md rather than silently dropped. */
const pkgFiles = async () => {
  const getT = async u => { try { const r = await fetch(u); return r.ok ? await r.text() : null; } catch (e) { return null; } };
  const getB = async u => { try { const r = await fetch(u); return r.ok ? new Uint8Array(await r.arrayBuffer()) : null; } catch (e) { return null; } };
  const dm = designMd(), f = [{ name: "DESIGN.md", data: dm }, { name: "CHANGELOG.md", data: changelogMd() }, { name: "exports/tokens.json", data: dtcg() }, { name: "exports/variables.css", data: cssVars() }, { name: "exports/tailwind.theme.css", data: twTheme() }, { name: "exports/basecoat-theme.css", data: basecoatCss() }];
  const have = new Set(f.map(x => x.name)), missing = [], norm = p => { const o = []; String(p).split("/").forEach(s => s === ".." ? o.pop() : s && s !== "." && o.push(s)); return o.join("/"); };
  const queue = [...dm.matchAll(/`@([^`\s#]+\.[a-z0-9]+)(?:#[^`]*)?`/gi)].map(m => m[1]);
  (D.code || []).forEach(c => queue.push(c.src));
  while (queue.length) { const p = norm(queue.shift()); if (!p || have.has(p) || /^[a-z]+:/i.test(p)) continue; have.add(p);
    if (/\.(html?|css|js|svg|md|json)$/i.test(p)) { const t = await getT(p); if (t == null) { missing.push(p); continue; } f.push({ name: p, data: t });
      if (/\.(html?|css)$/i.test(p)) { const dir = p.includes("/") ? p.slice(0, p.lastIndexOf("/") + 1) : ""; for (const m of t.matchAll(/(?:url\(\s*["']?|(?:src|href|poster)=["'])([^"')\s]+\.(?:css|js|svg|png|jpe?g|webp|gif|avif|woff2?|mp4|webm|pdf))/gi)) if (!/^(https?:|data:|\/\/|#)/i.test(m[1])) queue.push(dir + m[1]); } }
    else { const b = await getB(p); if (b == null) missing.push(p); else f.push({ name: p, data: b }); } }
  f.unshift({ name: "README.md", data: pkgReadme(f.map(x => x.name)) + (missing.length ? `\n\n## Not included\n\nThese files are referenced but weren't found when the package was exported: ${missing.map(m => `\`${m}\``).join(", ")}.\n` : "\n") });
  return f; };
const dlPkg = async () => { const fn = `${String(D.meta.client || "design").toLowerCase().replace(/[^a-z0-9]+/g, "-")}-design-package-${today()}.zip`, blob = zipStore(await pkgFiles());
  if (DLNS === undefined) { try { DLNS = window.claude && window.claude.use ? await Promise.race([window.claude.use("downloads"), new Promise(r => setTimeout(() => r(undefined), 1500))]) : null; } catch (err) { DLNS = null; } }
  if (DLNS) { try { await DLNS.save({ filename: fn, data: blob }); return; } catch (err) { if (err && /declin|cancel|abort/i.test(String(err.code || err.message))) return; } }
  try { const u = URL.createObjectURL(blob), a = document.createElement("a"); a.href = u; a.download = fn; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); toast(`${fn} downloaded`); } catch (err) { copy(designMd(), "Download blocked, so DESIGN.md was copied instead"); } };
/* Foundational UI for component files: every ".ui" rule of this app (buttons, links, fields, badges, alerts, tabs, accordion, breadcrumbs) plus the role variables for a theme.
   components/ui.js reads this from inside each preview, so components are built from the same foundational pieces as the Foundations page. */
let FUI_CSS = null;
const fuiCss = () => { if (FUI_CSS) return FUI_CSS; const out = [], keep = r => /(^|[\s,(])\.ui[\s.:[{>]/.test(r) || /\.ui\s/.test(r);
  for (const sh of document.styleSheets) { let rules; try { rules = sh.cssRules; } catch (e) { continue; } for (const r of rules) { const t = r.cssText; if (r.type === 7) out.push(t); else if ((r.selectorText && keep(r.selectorText)) || (r.type === 4 && /\.ui[\s.:[]/.test(t))) out.push(t); } }
  return (FUI_CSS = out.join("\n")); };
const fuiVars = id => { const t = thOf(id); return uiVars(t); };
window.HUBX = { foundation: id => ({ css: fuiCss(), vars: fuiVars(id) }), designMd, yamlTokens, changelogMd, dtcg, cssVars, twTheme, basecoatCss, pkgReadme, pkgFiles };
/* ---------- Build guardrails and foundation maturity ----------
   The Build rules section is gone from the hub; the rules live in D.guardrails (exported in DESIGN.md) and are checked here.
   Admin only: the Components page shows an alert listing any rule a component breaks, so whoever is building the design system sees it straight away. */
const DONE = ["approved", "built"];
const cmpDone = () => (D.components || []).filter(c => DONE.includes(String(c.status || "").toLowerCase())).length;
const maturity = () => { const M = ((D.guardrails || {}).maturity || []).slice().sort((x, y) => x.from - y.from), n = cmpDone(); let cur = M[0] || null; M.forEach(m => { if (n >= m.from) cur = m; }); return { M, n, cur }; };
B.guardrails = () => { const G = D.guardrails || {}, { M, n, cur } = maturity(), tot = (D.components || []).length, top = M.length ? M[M.length - 1].from : 10;
  const meter = M.length ? `<div class="mat"><div class="math"><b>Foundation maturity: ${esc(cur ? cur.stage : "")}</b><span>${n} of ${tot} components Approved or Built</span></div>
    <div class="matbar" role="img" aria-label="${n} components done; stage ${esc(cur ? cur.stage : "")}">${M.map((m, i) => { const to = M[i + 1] ? M[i + 1].from : Math.max(top + 5, tot); return `<span class="${m === cur ? "on" : ""}" style="flex:${to - m.from}"><b>${esc(m.stage)}</b><small>${m.from}${M[i + 1] ? `–${M[i + 1].from - 1}` : "+"}</small></span>`; }).join("")}<i style="left:${Math.min(100, n / Math.max(top + 5, tot) * 100)}%"></i></div>
    <p class="matd">${esc(cur ? cur.d : "")}</p></div>` : "";
  return `${G.intake ? `<p class="gintake">${esc(G.intake)}</p>` : ""}${B.list({ items: G.rules || [] })}${meter}`; };
const csv = () => ["old_url,new_url", ...SM().pages.flatMap(p => p.from.map(f => `${f},${p.url || ""}`))].join("\n");

/* ============================================================
   PAGES
   ============================================================ */
const heroArt = fg => { const L = D.logo || {}, s = (D.home || {}).art || L.markSrc || L.favicon || L.src; return s ? `<img class="shape hart" src="${esc(s)}" alt="" aria-hidden="true">` : shape(fg); };
const shape = c => `<svg class="shape" viewBox="0 0 40 40">${markSvg(c).replace(/^<svg[^>]*>|<\/svg>$/g, "")}</svg>`;

/* Page banners always sit on a brand colour. Only colours listed in bannerColours are used;
   a page with no hero (or one outside the list) is given one in turn, so swapping the palette re-skins every banner. */
let BANNERS = (D.bannerColours || ["core", "core-deep", "core-tint", "accent-tint"]).filter(id => C[id]);
const bannersRefresh = () => { BANNERS = (D.bannerColours || []).filter(id => C[id]); if (!BANNERS.length) BANNERS = ["core"]; };
const bannerOf = p => BANNERS.includes(p.hero) ? p.hero : BANNERS[Math.max(0, ALL.findIndex(x => x.id === p.id)) % BANNERS.length];

/* "Updated" date opens the changelog modal (the Changelog page was folded into Pending Changes); styled as text with a hover state */
const updLink = () => `<button type="button" class="updl" title="View changelog">Updated ${fmt(D.meta.updated)}</button>`;
function renderPage(p) {
  const hb = bannerOf(p), bg = hex(hb), fg = on(hb), admin = S.view === "admin";
  const sel = admin && p.id !== "home" ? `<select id="pstat" aria-label="Page status">${["published", "draft", "hidden"].map(s => `<option value="${s}" ${status(p) === s ? "selected" : ""}>${s[0].toUpperCase() + s.slice(1)}</option>`).join("")}</select>` : "";
  const hero = p.cover
    ? `<header class="hero cover" style="background:${bg};color:${fg}">${heroArt(fg)}<div class="top"><span>${logo("full", fg, "font-size:22px")}</span><span style="display:flex;gap:10px;align-items:center">${updLink()} ${sel}</span></div><h1>${words(D.meta.client, " ")}<br>${words("Design System", " ").replace(/--d:(\d+)/g, (m, n) => `--d:${+n + String(D.meta.client).split(" ").length}`)}</h1></header>`
    : `<header class="hero" style="background:${bg};color:${fg}">${heroArt(fg)}${sel ? `<div class="pstatus">${sel}</div>` : ""}<h1>${words(detailTitle(p), " ")}</h1></header>`;
  const secs = p.sections.map(s => {
    const k = `${p.id}/${s.id}`, a = S.approvals[k];
    const appr = p.cover ? "" : a ? `<div class="appr"><span class="ok">✓ Approved by client · ${fmt(a)}</span>${admin ? `<button class="btn-s" data-unappr="${k}">Undo</button>` : ""}</div>` : admin ? `<div class="appr"><button class="btn-s" data-appr="${k}">Mark approved by client</button></div>` : "";
    const body = s.blocks.map(b => (B[b.type] ? B[b.type](b, p) : "")).join("");
    if (s.blocks.length && !body.trim()) return ""; /* nothing to show (e.g. no clear-space rule supplied): hide the section */
    return `<section class="sec" id="s-${s.id}" data-sec="${s.id}"><div class="sec-h"><h2>${esc(s.title)}</h2><div>${s.desc ? `<p>${esc(s.desc)}</p>` : ""}${appr}</div></div>${body}</section>`;
  }).join("");
  const LK = p.cover ? null : lockOf(p);
  const V = VIS(), i = V.findIndex(x => x.id === p.id), prev = V[i - 1], next = V[i + 1];
  const pager = `<nav class="pager" aria-label="Pages">${prev ? `<a href="#${prev.id}"><b>${esc(prev.title)}</b>${ic.arrowL}</a>` : "<span></span>"}${next ? `<a href="#${next.id}"><b>${esc(next.title)}</b>${ic.arrowR}</a>` : "<span></span>"}</nav>`;
  $("#main").innerHTML = `${hero}<div class="content${LK ? " locked" : ""}">${p.cover ? (LK ? `<div class="lead">${lockNote(LK)}</div>` : "") /* hub home: no intro block */ : `<div class="lead"><p class="label">Overview</p><p>${esc(p.intro)}</p>${D.meta.sample ? '<span class="samp">Sample content, replaced when the brand is plugged in</span>' : ""}${LK ? lockNote(LK) : ""}</div>`}${secs}</div>`;
}

/* download thumbnails are drawn from the live design system: real logo, palette, typefaces and tokens */
const dlFace = d => D.type.faces.find(f => f.id === d.face) || D.type.faces.find(f => d.name.toLowerCase().includes(f.id) || d.name.toLowerCase().includes(f.role.toLowerCase())) || D.type.faces[0];
const dlThumb = d => {
  if (d.kind === "logo") return `<div class="thl">${logo("full", hex("core"), "font-size:clamp(16px,2vw,26px)")}</div>`;
  if (d.kind === "colour") return `<div class="thc">${(D.colours.filter(c => c.family === "Core").length ? D.colours.filter(c => c.family === "Core") : D.colours).map(c => `<i style="background:${c.hex}" title="${esc(c.name)}"></i>`).join("")}</div>`;
  if (d.kind === "font") { const f = dlFace(d); return `<div class="thf" style="font-family:${f.css}"><b style="font-weight:${f.weights[0]}">Aa</b><small>${esc(f.family)}</small></div>`; }
  if (d.kind === "folder") { const ph = (((D.imagery || {}).photos) || []).filter(p => p && p.src).slice(0, 3); return `<div class="thi">${[0, 1, 2].map(i => ph[i] ? `<span style="background:#ddd url('${esc(ph[i].src)}') center/cover" role="img" aria-label="${esc(ph[i].alt || "")}"></span>` : "<span>Photo</span>").join("")}</div>`; }
  if (d.kind === "doc" || d.kind === "pkg") { const h = D.type.faces[0], b = D.type.faces[1] || h; return `<div class="thd"><b style="font-family:${h.css}">${esc(D.meta.client)}</b><span style="font-family:${b.css}">DESIGN.md</span><p>${D.colours.slice(0, 5).map(c => `<i style="background:${c.hex}"></i>`).join("")}</p><em></em><em></em><em class="s"></em></div>`; }
  return `<span>${esc(d.name.slice(0, 2))}</span>`;
};
function renderDownloads() {
  const L = { logo: "Logo", colour: "Aa", font: "Aa", folder: "", doc: "MD" };
  $("#main").innerHTML = `<div class="content" style="padding-top:28px"><div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:22px"><h1 style="margin:0;flex:1;font:600 34px/1.1 var(--sans)">Downloads</h1>
    <div class="tog" data-g="dl"><button data-v="list" aria-pressed="${S.dl === "list"}">List</button><button data-v="grid" aria-pressed="${S.dl === "grid"}">Grid</button></div><button class="btn-k" id="dlAll">${ic.dl}Download all</button></div>
    <div class="dl ${S.dl}">${D.downloads.map((d, i) => `<a class="it" href="${d.link ? esc(d.link) : "#downloads"}" ${d.link ? 'target="_blank" rel="noopener"' : `data-dl="${i}"`}><div class="ic th-${d.kind}">${dlThumb(d)}</div><div class="nm"><span>${esc(d.name)}</span>${d.link ? ic.ext : ic.dl}</div></a>`).join("")}</div>
    <p class="cap"><span>Colour palette and DESIGN.md copy to your clipboard. Asset files are added when the brand is plugged in.</span></p></div>`;
}

/* ============================================================
   ESSENTIALS + SEARCH
   ============================================================ */
function renderDrawer() {
  $("#drawer").innerHTML = `<header><h3>Essentials</h3><button class="ib" id="closeDrawer" aria-label="Close">${ic.x}</button></header><div class="body ess">
    ${essLogo()}
    <div><h4>Colours · click to copy</h4><div class="cl">${D.colours.slice(0, 6).map(c => `<button data-copy="${c.hex}" style="background:${c.hex};color:${on(c.id)}"><b style="font-weight:500">${esc(c.name)}</b>${c.hex}</button>`).join("")}</div></div>
    <div><h4>Typefaces</h4>${D.type.faces.map(f => `<a href="https://fonts.google.com/specimen/${encodeURIComponent(f.family).replace(/%20/g, "+")}" target="_blank" rel="noopener" style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--line);text-decoration:none"><span style="font-family:${f.css};font-size:20px">${esc(f.family)}</span><small style="color:var(--mute);display:flex;gap:6px;align-items:center">${esc(f.role)} ${ic.ext}</small></a>`).join("")}</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn-k" id="dlPkg">Download DESIGN.md package</button><button class="btn-s" id="copyMd">Copy DESIGN.md</button><a class="btn-s" href="#downloads" style="text-decoration:none;display:inline-flex;align-items:center">All downloads</a></div></div>`;
}
let SI = [], sel = 0;
function searchIndex() {
  const out = [];
  D.colours.forEach(c => out.push({ g: "Colours", t: c.name, s: c.hex, dot: c.hex, copy: c.hex }));
  D.type.faces.forEach(f => out.push({ g: "Typefaces", t: f.family, s: f.role, aa: f.css, go: "typography" }));
  D.downloads.forEach(d => out.push({ g: "Downloads", t: d.name, s: d.meta, go: "downloads" }));
  VIS().forEach(p => { out.push({ g: "Pages", t: p.title, s: D.spaces.find(x => x.id === p.space).label, go: p.id }); shownSecs(p).forEach(s => out.push({ g: "Sections", t: s.title, s: p.title, go: p.id, sec: s.id })); });
  return out;
}
function renderSearch(q = "") {
  const all = searchIndex(), ql = q.trim().toLowerCase();
  SI = ql ? all.filter(x => (x.t + " " + x.s).toLowerCase().includes(ql)).slice(0, 30) : all.filter(x => ["Colours", "Typefaces", "Downloads"].includes(x.g));
  sel = 0; let g = "";
  $("#sres").innerHTML = SI.length ? SI.map((x, i) => { const h = x.g !== g ? `<h6>${esc(x.g)}</h6>` : ""; g = x.g; return `${h}<button data-si="${i}" class="${i === 0 ? "act" : ""}">${x.dot ? `<i class="sw-dot" style="background:${x.dot}"></i>` : x.aa ? `<span style="font-family:${x.aa};width:18px">Aa</span>` : x.g === "Downloads" ? ic.dl : ""}<span>${esc(x.t)}</span>${x.dot ? `<span style="color:var(--mute);font-size:13px">${esc(x.s)}</span>` : `<small>${esc(x.s)}</small>`}</button>`; }).join("") : '<p style="padding:16px;color:var(--mute);margin:0">No results.</p>';
}
function openSearch() {
  $("#search").classList.remove("out");
  $("#search").innerHTML = `<div class="sbox"><div class="row">${ic.search}<input id="sq" placeholder="Search colours, fonts, pages" autocomplete="off" aria-label="Search"><button class="ib" id="closeSearch" aria-label="Close search">${ic.x}</button></div><div class="sres" id="sres"></div></div>`;
  $("#search").classList.add("on"); renderSearch(); $("#sq").focus();
}
const closeSearch = () => { const el = $("#search"); if (!el.classList.contains("on") || el.classList.contains("out")) return; if (calm()) { el.classList.remove("on"); return; } el.classList.add("out"); setTimeout(() => el.classList.remove("on", "out"), 200); };
function pick(i) {
  const x = SI[i]; if (!x) return; closeSearch();
  if (x.copy) return copy(x.copy, `${x.t} ${x.copy} copied`);
  goTo(x.go, x.sec);
}

/* ============================================================
   ROUTING + EVENTS
   ============================================================ */
let pendingSec = null, spy;
/* in-page jumps on the hub home (e.g. to "What we need from you") */
document.addEventListener("click", e => { const a = e.target.closest("[data-jump]"); if (!a) return; e.preventDefault(); const el = document.getElementById("s-" + a.dataset.jump); if (el) el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); });
function goTo(id, sec) {
  pendingSec = sec || null;
  if (location.hash.slice(1) === id) route(); else location.hash = id;
}
/* page-change motion: only the banner title animates; sections below stay put */
let lastPage = null, pinT;
const pageIn = id => {
  const m = $("#main"); if (!m) return;
  if (lastPage !== null && lastPage !== id && !document.documentElement.classList.contains("boot")) { m.classList.remove("pagein"); void m.offsetWidth; m.classList.add("pagein"); clearTimeout(pinT); pinT = setTimeout(() => m.classList.remove("pagein"), 1200); }
  lastPage = id;
};
/* On a detail page (a page mock-up, component or element) the hero title and browser tab show that item, not the section */
const detailTitle = p => { const m = p.id === "pages" && S.mock && (D.mockups || []).find(x => x.id === S.mock), c = p.id === "components" && S.cmpd && (D.components || []).find(x => x.name === S.cmpd), e = p.id === "elements" && S.eld && (D.elements || []).find(x => x.id === S.eld);
  const t = m ? (m.title || m.id) : c ? c.name : e ? e.name : p.title; try { document.title = (m || c || e) ? `${t} · ${D.meta.hubName}` : `${D.meta.client} · ${D.meta.hubName}`; } catch (er) {} return t; };
function route() {
  const [id, sub] = location.hash.slice(1).split("/");
  { const pv0 = document.getElementById("pview"); if (id === "view" || (id === "edit" && S.view === "admin")) { const m0 = (D.mockups || []).find(x => x.id === decodeURIComponent(sub || "")); if (m0 && mkVis(m0)) { const m = id === "edit" ? m0 : mkView(m0); VIEW = true; MK_EDIT = id === "edit"; S.mock = m0.id; const el = pv0 || document.body.appendChild(Object.assign(document.createElement("div"), { id: "pview" }));
      el.innerHTML = `<div class="pgf pgreal pgv${MK_EDIT ? " pgvedit" : ""}">${mkFrameIn(m)}</div>`; el.classList.toggle("editing", MK_EDIT); document.title = `${m.title} · ${D.meta.client}`; document.documentElement.classList.add("pviewing"); requestAnimationFrame(fitPv); return; } }
    VIEW = false; if (pv0) { pv0.remove(); document.documentElement.classList.remove("pviewing"); } } S.mock = id === "pages" ? decodeURIComponent(sub || "") || null : null; S.cmpd = id === "components" ? decodeURIComponent(sub || "") || null : null; S.eld = id === "elements" ? decodeURIComponent(sub || "") || null : null;
  const app = $("#app"); app.classList.toggle("collapsed", S.collapsed); app.classList.remove("menu"); $("#scrim").classList.remove("on"); $("#fab").innerHTML = ic.menu;
  if (id === "downloads") { S.space = "brand"; S.acc = { brand: true }; renderSide("downloads"); renderDownloads(); window.scrollTo(0, 0); return; }
  let p = findPage(id);
  if (!id || id === "home" || !p || !visible(p)) {
    const h = HOME(); renderSide(h); renderPage(h); pageIn("home");
    if (pendingSec) { const el = document.getElementById("s-" + pendingSec); if (el) el.scrollIntoView(); pendingSec = null; } else window.scrollTo(0, 0);
    if (spy) spy.disconnect();
    spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) document.querySelectorAll(".nav .sub a").forEach(a => a.classList.toggle("on", a.dataset.sec === e.target.dataset.sec)); }), { rootMargin: "-20% 0px -70% 0px" });
    document.querySelectorAll(".sec").forEach(s => spy.observe(s)); return;
  }
  if (!p) { $("#main").innerHTML = '<div class="content"><div class="empty" style="margin-top:40px">No pages are published yet.</div></div>'; renderSide(null); return; }
  S.space = p.space; S.acc = { [p.space]: true };
  renderSide(p); renderPage(p); pageIn(p.id);
  const tr = $("#tree"); if (tr) tr.scrollLeft = (tr.scrollWidth - tr.clientWidth) / 2;
  document.querySelectorAll(".im img").forEach(i => { if (i.complete) imClassify(i); });
  if (pendingSec) { const el = document.getElementById("s-" + pendingSec); if (el) el.scrollIntoView(); pendingSec = null; } else window.scrollTo(0, 0);
  if (spy) spy.disconnect();
  spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) document.querySelectorAll(".nav .sub a").forEach(a => a.classList.toggle("on", a.dataset.sec === e.target.dataset.sec)); }), { rootMargin: "-20% 0px -70% 0px" });
  document.querySelectorAll(".sec").forEach(s => spy.observe(s));
}
const rerender = () => { const y = window.scrollY, tr = $("#tree"), sl = tr && tr.scrollLeft, st = tr && tr.scrollTop; route(); window.scrollTo(0, y); const t2 = $("#tree"); if (tr && t2) { t2.scrollLeft = sl; t2.scrollTop = st; } };
/* Essentials logo: version dropdown (only when there's more than one), light/dark toggle, PNG / SVG / JPEG downloads for the current combination */
const LV = { full: "Primary logo", word: "Wordmark", mark: "Brand mark" };
const essVers = () => ["full", "word", "mark"].filter(k => logoFile(k) && !(k === "word" && !(D.logo || {}).wordSrc));
const essLogo = () => { const vs = essVers(), v = vs.includes(S.essVer) ? S.essVer : vs[0] || "full", m = S.essMode === "dark" ? "dark" : "light", bg = m === "dark" ? hex("core-deep") : "#FFFFFF", fg = m === "dark" ? "#FFFFFF" : hex("core");
  return `<div id="essLogo">
  <div class="tile ess-t" style="aspect-ratio:2/1;background:${bg};${m === "light" ? "box-shadow:inset 0 0 0 1px var(--line)" : ""}"><div class="ess-h">${vs.length > 1 ? `<select id="essVer" aria-label="Logo version">${vs.map(k => `<option value="${k}" ${k === v ? "selected" : ""}>${LV[k]}</option>`).join("")}</select>` : ""}<div class="tog" role="group" aria-label="Background">${["light", "dark"].map(x => `<button data-essmode="${x}" aria-pressed="${x === m}">${x === "light" ? "Light" : "Dark"}</button>`).join("")}</div></div>${logo(v, fg, "font-size:30px")}</div>
  <div class="ess-dl">${["png", "svg", "jpeg"].map(f => `<button class="btn-s" data-esslogo="${f}">${ic.dl || ""}${f.toUpperCase()}</button>`).join("")}</div></div>`; };
const loadImg = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
async function essDownload(fmt) {
  const vs = essVers(), v = vs.includes(S.essVer) ? S.essVer : vs[0] || "full", dark = S.essMode === "dark", f = logoFile(v);
  if (!f) return toast("No logo file added yet");
  const img = await loadImg(f[0]), H = 400, W = Math.round(H * f[1]), pad = Math.round(H * .3), cw = W + pad * 2, chh = H + pad * 2;
  const lc = document.createElement("canvas"); lc.width = W; lc.height = H; const lx = lc.getContext("2d"); lx.drawImage(img, 0, 0, W, H); lx.globalCompositeOperation = "source-in"; lx.fillStyle = dark ? "#FFFFFF" : hex("core"); lx.fillRect(0, 0, W, H);
  const c = document.createElement("canvas"); c.width = cw; c.height = chh; const x = c.getContext("2d");
  if (fmt === "jpeg" || dark) { x.fillStyle = dark ? hex("core-deep") : "#FFFFFF"; x.fillRect(0, 0, cw, chh); }
  x.drawImage(lc, pad, pad);
  const name = `${(D.meta.client || "logo").toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${v === "full" ? "logo" : v === "mark" ? "mark" : "wordmark"}-${dark ? "dark" : "light"}`;
  let url;
  if (fmt === "svg") { const svgSrc = (D.logo || {})[v === "mark" ? "markSvg" : "svg"];
    const body = svgSrc ? null : `<svg xmlns="http://www.w3.org/2000/svg" width="${cw}" height="${chh}" viewBox="0 0 ${cw} ${chh}">${dark ? `<rect width="100%" height="100%" fill="${hex("core-deep")}"/>` : ""}<image href="${lc.toDataURL("image/png")}" x="${pad}" y="${pad}" width="${W}" height="${H}"/></svg>`;
    url = svgSrc || URL.createObjectURL(new Blob([body], { type: "image/svg+xml" })); }
  else url = c.toDataURL(fmt === "jpeg" ? "image/jpeg" : "image/png", .95);
  const aEl = Object.assign(document.createElement("a"), { href: url, download: `${name}.${fmt === "jpeg" ? "jpg" : fmt}` }); document.body.appendChild(aEl); aEl.click(); aEl.remove();
  toast(`${name}.${fmt === "jpeg" ? "jpg" : fmt} downloaded`);
}
const drawer = o => { $("#drawer").classList.toggle("open", o); $("#scrim").classList.toggle("on", o); if (o) renderDrawer(); };

document.addEventListener("click", e => {
  const t = e.target.closest("button,a,[data-copy]"); if (!t) return;
  if (t.hasAttribute("data-noop")) { e.preventDefault(); return; }
  const d = t.dataset;
  if (d.essmode) { S.essMode = d.essmode; $("#essLogo").outerHTML = essLogo(); return; }
  if (d.esslogo) { essDownload(d.esslogo).catch(() => toast("Couldn't create that file")); return; }
  if (t.matches(".nav .sub a")) { e.preventDefault(); const el = document.getElementById("s-" + d.sec); if (el) el.scrollIntoView({ behavior: "smooth" }); $("#app").classList.remove("menu"); $("#scrim").classList.remove("on"); $("#fab").innerHTML = ic.menu; return; }
  if (d.space) { const p = D.spaces.find(s => s.id === d.space).pages.find(visible); if (p) goTo(p.id); return; }
  if (d.view) { S.view = d.view; save(); rerender(); toast(d.view === "client" ? "Showing what the client sees" : "Admin view"); return; }
  if ("ctxt" in d) { const c = $("#ctx"), p = c && SM().pages.find(x => x.id === c.dataset.id); if (p) { if (d.ctxt) p.type = d.ctxt; else delete p.type; smSave(); } ctxClose(); rerender(); return; }
  if (d.ctxa) { const c = $("#ctx"), id = c && c.dataset.id; ctxClose(); if (id) smOp(d.ctxa, id); return; }
  if (d.ptc) { $("#ptC").value = d.ptc; t.parentElement.querySelectorAll("[data-ptc]").forEach(b => b.setAttribute("aria-checked", b === t)); return; }
  if (t.id === "ptAdd") { S.ptForm = {}; return ptRefresh(); }
  if (d.pted) { S.ptForm = { id: d.pted }; return ptRefresh(); }
  if (t.id === "ptCancel") { S.ptForm = null; return ptRefresh(); }
  if (t.id === "ptSave") {
    const name = $("#ptN").value.trim(), colour = $("#ptC").value, desc = $("#ptD").value.trim();
    if (!name) { toast("Give the template a name"); $("#ptN").focus(); return; }
    const ex = S.ptForm && S.ptForm.id && pTypes().find(x => x.id === S.ptForm.id);
    if (ex) Object.assign(ex, { name, colour, d: desc }); else pTypes().push({ id: "t-" + Date.now().toString(36), name, colour, d: desc });
    S.ptForm = null; S.ptEdited = true; save(); rerender(); toast(ex ? "Template updated" : "Template added"); return;
  }
  if (d.ptdel) { const x = pTypes().find(y => y.id === d.ptdel); D.pageTypes = pTypes().filter(y => y.id !== d.ptdel); S.ptEdited = true; save(); rerender(); toast(`${x ? x.name : "Template"} deleted`); return; }
  if (d.zoom) return smZoom(d.zoom);
  if (d.small) { const par = SM().pages.filter(x => x.parent && SM().pages.some(c => c.parent === x.id)), all = par.every(x => S.smColl && S.smColl[x.id]); S.smColl = {}; if (!all) par.forEach(x => { S.smColl[x.id] = true; }); save(); rerender(); return; }
  if (d.smtg) { S.smColl = S.smColl || {}; if (S.smColl[d.smtg]) delete S.smColl[d.smtg]; else S.smColl[d.smtg] = true; save(); rerender(); return; }
  if (d.bgopen !== undefined) { const l = t.parentElement.querySelector(".bglist"), o = l.hidden; l.hidden = !o; t.setAttribute("aria-expanded", o); return; }
  if (d.bpick) { const [k, v] = d.bpick.split(":"); S[k] = v; document.querySelectorAll('[data-uiblk="buttons"]').forEach(el => { el.outerHTML = B.buttons(); }); return; }
  if (d.btnth) { S.btnTheme = d.btnth; document.querySelectorAll("[data-uiblk]").forEach(el => { if (B[el.dataset.uiblk]) el.outerHTML = B[el.dataset.uiblk](); }); return; }
  if (t.getAttribute("role") === "tab" && t.closest("[data-tabs]")) { const w = t.closest("[data-tabs]"), tabs = [...w.querySelectorAll('[role="tab"]')], panels = [...w.querySelectorAll('[role="tabpanel"]')], i = tabs.indexOf(t); tabs.forEach((x, j) => x.setAttribute("aria-selected", j === i)); panels.forEach((p, j) => (p.hidden = j !== i)); tabInd(w); return; }
  if (d.rmore) {
    const p = SM().pages.find(x => x.id === d.rmore); if (!p) return; ctxClose();
    const c = document.createElement("div"); c.id = "ctx"; c.className = "ctx"; c.dataset.id = p.id; c.setAttribute("role", "menu");
    c.innerHTML = p.parent ? `<button data-rma="entries" role="menuitem">${p.entries ? "Convert to single page" : "Convert to Entry List"}</button>` : '<p>Home can\'t become an entry list.</p>';
    document.body.appendChild(c); const r = t.getBoundingClientRect(), m = c.getBoundingClientRect();
    c.style.left = Math.max(8, Math.min(r.right - m.width, innerWidth - m.width - 8)) + "px"; c.style.top = (r.bottom + 4 + m.height > innerHeight ? r.top - m.height - 4 : r.bottom + 4) + "px"; return;
  }
  if (d.rma) {
    const c = $("#ctx"), p = c && SM().pages.find(x => x.id === c.dataset.id); ctxClose(); if (!p) return;
    if (!p.entries) { p.entries = true; p._was = { url: p.url, status: p.status }; p.url = null; p.status = ""; p.autoSlug = false; }
    else { delete p.entries; if (p._was) { p.url = p._was.url; p.status = p._was.status || "new"; delete p._was; } else if (!p.status) p.status = "new"; }
    smSave(); rerender(); return;
  }
  if (d.sma) return smOp(d.sma, d.id);
  if (d.tedit !== undefined) { const prev = S.tEdit, i = +d.tedit; S.tEdit = prev === i ? null : i; const row = t.closest(".r"); if (row) row.outerHTML = tRow(D.type.scale[i], i); if (prev !== null && prev !== i) { const pr = document.querySelector(`.hier .r[data-ti="${prev}"]`); if (pr) pr.outerHTML = tRow(D.type.scale[prev], prev); } const f = document.querySelector(`.ted [data-ti="${d.tedit}"]`); if (f) f.focus(); return; }
  if (d.tunov !== undefined) { const i = +d.tunov, s = D.type.scale[i]; if (s && s.ov) delete s.ov[S.hier]; tScaleApply(); S.typeEdited = true; save(); const row = t.closest(".r"); if (row) row.outerHTML = tRow(s, i); return; }
  if (t.id === "tReset") { D.type.scaleCfg = JSON.parse(JSON.stringify(TC0)); D.type.scale = JSON.parse(JSON.stringify(TS0)); S.typeEdited = false; S.tEdit = null; save(); rerender(); toast("Type styles reset"); return; }
  if (t.id === "smUndo") { if (S.smPrev && D.sitemap.versions[S.smPrev.v]) { D.sitemap.versions[S.smPrev.v].pages = S.smPrev.pages; S.smPrev = null; smSave(); rerender(); toast("Import undone"); } return; }
  if (d.smst) { const p = SM().pages.find(x => x.id === d.smst); if (!p) return; const nx = { kept: "new", new: "removed", removed: "kept" }[p.status] || "kept"; if (nx === "removed") { p._url = p.url; p.url = null; } else if (p.status === "removed") { p.url = p._url || null; delete p._url; } p.status = nx; smSave(); rerender(); return; }
  if (t.id === "smRedir") { S.smRedir = !S.smRedir; save(); rerender(); return; }
  if (t.id === "smReset") { if (SM0[S.smv]) D.sitemap.versions[S.smv].pages = JSON.parse(JSON.stringify(SM0[S.smv].pages)); delete S.smEdits[S.smv]; save(); rerender(); toast("Edits discarded"); return; }
  if (d.acc) {
    const el = t.closest(".acc"), o = !el.classList.contains("open");
    if (o) document.querySelectorAll("#side .acc.open").forEach(a => { if (a !== el) { a.classList.remove("open"); a.querySelector("[data-acc]").setAttribute("aria-expanded", "false"); } });
    el.classList.toggle("open", o); t.setAttribute("aria-expanded", o);
    S.acc = o ? { [d.acc]: true } : {}; sideOpen = new Set(Object.keys(S.acc)); return;
  }
  if (t.id === "home") { e.preventDefault(); goTo("home"); return; }
  if (t.id === "collapse") { S.collapsed = true; save(); $("#app").classList.add("collapsed"); return; }
  if (t.id === "expand") { S.collapsed = false; save(); $("#app").classList.remove("collapsed"); return; }
  if (t.id === "openSearch") { $("#app").classList.remove("menu"); $("#scrim").classList.remove("on"); openSearch(); return; }
  if (t.id === "closeSearch") return closeSearch();
  if (d.si) return pick(+d.si);
  if (t.id === "essTab") return drawer(true);
  if (t.id === "closeDrawer") return drawer(false);
  if (t.id === "fab") { const o = !$("#app").classList.contains("menu"); $("#app").classList.toggle("menu", o); $("#scrim").classList.toggle("on", o); t.innerHTML = o ? ic.x : ic.menu; return; }
  if (d.copy) return copy(d.copy, `${d.copy} copied`);
  if (d.lm) { const tile = t.closest("[data-lt]"); S.logo[tile.dataset.lt] = d.lm; tile.outerHTML = logoTile(tile.dataset.lt, d.lm); return; }
  if (d.trait) { S.trait = +d.trait; t.closest(".sec").querySelector(".voice").outerHTML = B.traits(); return; }
  if (d.appr) { S.approvals[d.appr] = today(); save(); rerender(); return; }
  if (d.unappr) { delete S.approvals[d.unappr]; save(); rerender(); return; }
  if (d.v && t.parentElement.dataset.g) {
    if (t.parentElement.dataset.g === "smView") {
      if (S.smView === d.v) return; const w0 = $(".smwin"), h0 = w0 ? w0.offsetHeight : 0;
      S.smView = d.v; save(); rerender();
      const w = $(".smwin"); if (!w || calm()) return; const h1 = w.offsetHeight;
      w.style.overflow = "hidden"; const a = w.animate([{ height: h0 + "px" }, { height: h1 + "px" }], { duration: 340, easing: EASE }); a.onfinish = () => { w.style.overflow = ""; };
      const body = w.querySelector(".smbody, .smlist"); if (body) body.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: 300, delay: 60, easing: EASE, fill: "backwards" });
      return;
    }
    const g = t.parentElement.dataset.g;
    if (g === "face") { S.face = +d.v; t.parentElement.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b === t)); $("#tOut").style.fontFamily = D.type.faces[S.face].css; return; }
    S[g] = d.v; save(); rerender(); return;
  }
  if (t.id === "restore") { D.sitemap.current = S.smv; toast(`${SM().label} is now the current sitemap`); rerender(); return; }
  if (t.id === "copyCsv") return copy(csv(), "Redirect CSV copied");
  if (t.id === "copyTokens") return copy(dtcg(), "Tokens copied (W3C Design Tokens format)");
  if (t.id === "copyBasecoat") return copy(basecoatCss(), "Basecoat theme copied (CSS)");
  if (t.id === "copyMd") return copy(designMd(), "DESIGN.md copied");
  if (t.id === "dlPkg") { dlPkg(); return; }
  if (t.id === "dlAll") { e.preventDefault(); dlPkg(); return; }
  if (d.dl) { e.preventDefault(); const x = D.downloads[+d.dl]; if (x.kind === "colour") return copy(":root{\n" + D.colours.map(c => `  --${c.id}: ${c.hex};`).join("\n") + "\n}", "Colour palette copied as CSS variables"); if (x.kind === "pkg") { dlPkg(); return; } if (x.kind === "doc") return copy(designMd(), "DESIGN.md copied"); return toast(`${x.name} hasn't been added yet`); }
});
document.addEventListener("change", e => {
  if (e.target.id === "essVer") { S.essVer = e.target.value; $("#essLogo").outerHTML = essLogo(); return; }
  if (e.target.dataset && e.target.dataset.redir !== undefined && e.target.value) {
    const urls = e.target.dataset.redir.split("|"), P = SM().pages, T = P.find(x => x.id === e.target.value); if (!T) return;
    urls.forEach(u => { P.forEach(x => { x.from = x.from.filter(f => f !== u); }); if (T.url !== u) T.from.push(u); });
    smSave(); rerender(); toast(`${urls.join(", ")} now points to ${T.title || T.url}`); return;
  }
  if (e.target.id === "smFile") { smImportFile(e.target.files[0]); e.target.value = ""; return; }
  if (e.target.id === "smvSel") { S.smv = e.target.value; save(); rerender(); return; }
  if (e.target.dataset.smf) {
    const p = SM().pages.find(x => x.id === e.target.dataset.id), f = e.target.dataset.smf, v = e.target.value.trim(); if (!p) return;
    if (f === "status") { p.status = v; smSave(); rerender(); return; } /* "" = blank (entry lists) */
    if (f === "type") { if (v) p.type = v; else delete p.type; smSave(); rerender(); return; }
    if (f === "title") { p.title = v; if (p.autoSlug) p.url = autoUrl(p); }
    if (f === "url") { p.url = v || null; p.autoSlug = false; }
    if (f === "from") p.from = v.split(/[\s,]+/).filter(Boolean);
    smSave(); smRefresh(); return;
  }
  if (e.target.id === "pstat") { const p = findPage(location.hash.slice(1)) || VIS()[0]; S.status[p.id] = e.target.value; save(); rerender(); toast(`Page set to ${e.target.value}`); }
});
document.addEventListener("input", e => {
  if (e.target.dataset && e.target.dataset.ts) {
    const c = tCfg(S.hier), k = e.target.dataset.ts, v = e.target.value;
    if (k === "preset") { if (v !== "custom") c.ratio = +v; else { const n = document.querySelector('[data-ts="ratioN"]'); if (n) { n.focus(); n.select(); } return; } }
    else if (k === "ratio" || k === "ratioN") { if (v === "" || isNaN(+v) || +v < 1) return; c.ratio = Math.round(+v * 1000) / 1000; }
    else if (k === "base") { if (v === "" || isNaN(+v) || +v < 6) return; c.base = +v; }
    tScaleSync(); return;
  }
  if (e.target.dataset && e.target.dataset.tf) {
    const i = +e.target.dataset.ti, s = D.type.scale[i], k = e.target.dataset.tf, v = e.target.value; if (!s) return;
    const idx = { size: 0, lh: 1, ls: 2, ps: 3 }[k];
    if (idx !== undefined) { if (v === "" || isNaN(+v)) return; const arr = tVals(s); arr[idx] = +v; s[S.hier] = arr; if (idx === 0 && typeof s.step === "number") { s.ov = s.ov || {}; s.ov[S.hier] = true; } }
    else if (k === "weight") s.weight = +v; else if (k === "case") s.case = v;
    else if (k === "face") { s.face = v; const w = tFace(s).weights; if (!w.includes(+s.weight)) s.weight = w[0]; }
    S.typeEdited = true; save(); tApply(i);
    if (k === "face") { const row = e.target.closest(".r"); if (row) row.outerHTML = tRow(s, i); }
    return;
  }
  if (e.target.dataset && e.target.dataset.smf === "title") { const p = SM().pages.find(x => x.id === e.target.dataset.id); if (p && p.autoSlug) { const u = document.querySelector(`input[data-smf=url][data-id="${p.id}"]`); if (u) u.value = autoUrl({ ...p, title: e.target.value }); } }
  if (e.target.id === "sz") { S.size = +e.target.value; $("#tOut").style.fontSize = S.size + "px"; $("#szv").textContent = S.size + "px"; }
  if (e.target.id === "sq") renderSearch(e.target.value);
});
document.addEventListener("keydown", e => {
  if (e.key === "Enter" && e.target.id === "smNew") {
    e.preventDefault(); const v = e.target.value.trim(); if (!v) return;
    const P = SM().pages, root = P.find(x => !x.parent); const n = newPage(root ? root.id : null); n.title = v; n.url = autoUrl(n); P.push(n);
    smSave(); rerender(); const el = $("#smNew"); if (el) el.focus(); return;
  }
  if (e.key === "Enter" && e.target.dataset && e.target.dataset.smf) {
    e.preventDefault(); const p = SM().pages.find(x => x.id === e.target.dataset.id);
    if (e.target.dataset.smf === "title" && p && p.autoSlug && p.parent) {
      p.title = e.target.value.trim(); p.url = autoUrl(p);
      const P = SM().pages, n = newPage(p.parent); n.url = autoUrl(n); P.splice(P.indexOf(p) + 1, 0, n);
      smSave(); rerender(); const el = document.querySelector(`input[data-smf=title][data-id="${n.id}"]`); if (el) el.focus(); return;
    }
    e.target.blur(); return;
  }
  if (e.key === "Escape" && $("#ctx")) { ctxClose(); return; }
  if ((e.key === "Escape" || e.key === "Enter") && e.target.classList && e.target.classList.contains("s") && e.target.isContentEditable) { e.preventDefault(); e.target.blur(); return; }
  if (e.key === "Escape" && e.target.dataset && e.target.dataset.smf === "title" && !e.target.value.trim()) {
    const P = SM().pages, p = P.find(x => x.id === e.target.dataset.id);
    if (p && p.autoSlug && p.parent && !P.some(x => x.parent === p.id)) { P.splice(P.indexOf(p), 1); smSave(); rerender(); return; }
  }
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(); return; }
  if ($("#search").classList.contains("on")) {
    if (e.key === "Escape") return closeSearch();
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(0, Math.min(SI.length - 1, sel + (e.key === "ArrowDown" ? 1 : -1))); document.querySelectorAll(".sres button").forEach((b, i) => b.classList.toggle("act", i === sel)); document.querySelector(".sres button.act")?.scrollIntoView({ block: "nearest" }); }
    if (e.key === "Enter") { e.preventDefault(); pick(sel); }
    return;
  }
  if (e.key === "Escape") { drawer(false); $("#app").classList.remove("menu"); $("#scrim").classList.remove("on"); }
});
$("#scrim").addEventListener("click", () => { drawer(false); $("#app").classList.remove("menu"); $("#scrim").classList.remove("on"); $("#fab").innerHTML = ic.menu; });
$("#search").addEventListener("click", e => { if (e.target.id === "search") closeSearch(); });
document.addEventListener("contextmenu", e => { const n = e.target.closest && e.target.closest(".mn[data-pid]"); if (!n || S.view !== "admin") return; e.preventDefault(); ctxOpen(n.dataset.pid, e.clientX, e.clientY); });
document.addEventListener("pointerdown", e => { if (!(e.target.closest && e.target.closest("#ctx"))) ctxClose(); if (!(e.target.closest && e.target.closest(".bgdd"))) document.querySelectorAll(".bglist").forEach(l => { l.hidden = true; }); }, true);
document.addEventListener("scroll", ctxClose, true);
/* row drag: top quarter = before, middle = nest inside, bottom quarter = after */
let dragId = null, dz = null;
const dzClear = () => document.querySelectorAll(".smr.dz-before,.smr.dz-after,.smr.dz-in").forEach(r => r.classList.remove("dz-before", "dz-after", "dz-in"));
document.addEventListener("dragstart", e => { const h = e.target.closest && e.target.closest("[data-drag]"); if (!h) return; dragId = h.dataset.drag; e.dataTransfer.effectAllowed = "move"; try { e.dataTransfer.setData("text/plain", dragId); const row = h.closest(".smr"); e.dataTransfer.setDragImage(row, 20, 20); } catch (x) {} setTimeout(() => { const r = h.closest(".smr"); if (r) r.classList.add("dragging"); }, 0); });
document.addEventListener("dragend", () => { dragId = null; dz = null; dzClear(); document.querySelectorAll(".smr.dragging").forEach(r => r.classList.remove("dragging")); });
document.addEventListener("dragover", e => {
  const win = e.target.closest && e.target.closest(".smwin");
  if (!dragId) { if (win && S.view === "admin" && [...(e.dataTransfer.types || [])].includes("Files")) { e.preventDefault(); win.classList.add("drop"); } return; }
  const row = e.target.closest && e.target.closest(".smr[data-row]"); if (!row) return;
  e.preventDefault(); const r = row.getBoundingClientRect(), y = (e.clientY - r.top) / r.height, tid = row.dataset.row;
  const zone = tid === dragId || isDesc(tid, dragId) ? null : y < .28 ? "before" : y > .72 ? "after" : "in";
  dzClear(); dz = zone ? { tid, zone } : null; if (zone) row.classList.add("dz-" + zone);
});
document.addEventListener("dragleave", e => { const win = e.target.closest && e.target.closest(".smwin"); if (win && !win.contains(e.relatedTarget)) win.classList.remove("drop"); });
document.addEventListener("drop", e => {
  const win = e.target.closest && e.target.closest(".smwin");
  if (dragId) {
    e.preventDefault(); const id = dragId; let z = dz; dragId = null; dzClear();
    const row = e.target.closest && e.target.closest(".smr[data-row]");
    if (row && row.dataset.row !== id && !isDesc(row.dataset.row, id)) { const r = row.getBoundingClientRect(), y = (e.clientY - r.top) / r.height; z = { tid: row.dataset.row, zone: y < .28 ? "before" : y > .72 ? "after" : "in" }; }
    if (z) smMove(id, z.tid, z.zone); return;
  }
  if (win && e.dataTransfer.files && e.dataTransfer.files.length) { e.preventDefault(); win.classList.remove("drop"); if (S.view === "admin") smImportFile(e.dataTransfer.files[0]); }
});
/* column resize: drag the handle between header cells; widths kept as fractions */
let colRs = null;
document.addEventListener("pointerdown", e => {
  const h = e.target.closest && e.target.closest(".colrs"); if (!h) return; e.preventDefault();
  const cells = [...document.querySelectorAll(".smh .hc")], W = cells.map(c => c.getBoundingClientRect().width);
  colRs = { i: +h.dataset.col, x: e.clientX, W, tot: W.reduce((a, b) => a + b, 0), h }; h.classList.add("on"); document.body.style.cursor = "col-resize";
});
document.addEventListener("pointermove", e => {
  if (!colRs) return; const { i, W, tot } = colRs, min = tot * .1, dx = e.clientX - colRs.x, w = W.slice();
  w[i] = Math.max(min, Math.min(W[i] + W[i + 1] - min, W[i] + dx)); w[i + 1] = W[i] + W[i + 1] - w[i];
  const pct = w.map(v => Math.round(v / tot * 1000) / 10); colRs.pct = pct;
  const sml = $(".sml"); if (sml) sml.style.setProperty("--cols", smCols(pct, S.view === "admin"));
});
document.addEventListener("pointerup", () => { if (!colRs) return; if (colRs.pct) { if (S.smRedir) S.smColsB = colRs.pct; else S.smColsA = colRs.pct; save(); } colRs.h.classList.remove("on"); document.body.style.cursor = ""; colRs = null; });
/* double-click a hierarchy sample to type your own text in that style */
document.addEventListener("dblclick", e => { const el = e.target.closest && e.target.closest(".hier .s"); if (!el || el.isContentEditable) return; el.contentEditable = "true"; el.spellcheck = false; el.focus(); const r = document.createRange(); r.selectNodeContents(el); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); });
document.addEventListener("focusout", e => { const el = e.target; if (!el.classList || !el.classList.contains("s") || !el.isContentEditable) return; el.contentEditable = "false"; const i = +el.id.replace("ts-", ""); S.tText = S.tText || {}; const v = el.textContent; if (v.trim()) S.tText[i] = v; else { delete S.tText[i]; tApply(i); } });
let pan = null;
document.addEventListener("pointerdown", e => { const tr = e.target.closest && e.target.closest("#tree"); if (!tr || e.pointerType !== "mouse" || e.target.closest("button,input,select,a")) return; pan = { tr, x: e.clientX, y: e.clientY, l: tr.scrollLeft, t: tr.scrollTop }; tr.classList.add("drag"); });
document.addEventListener("pointermove", e => { if (!pan) return; pan.tr.scrollLeft = pan.l - (e.clientX - pan.x); pan.tr.scrollTop = pan.t - (e.clientY - pan.y); });
document.addEventListener("pointerup", () => { if (pan) { pan.tr.classList.remove("drag"); pan = null; } });
/* ---------- Pending Changes ----------
   One place for everything not yet pushed:
   1. Design system optimisations (D.optimisations) logged by Claude in this hub. In a client hub, scope "system" + status "pending"
      are waiting to go to the main Design System Hub. In the main hub they're already live, so they only show in history.
   2. Edits saved in this browser only (page status, approvals, sitemap, page types, type scale, proportion, themes, mock-up pages).
   Submit copies a push request; pasting it into a chat in the AI Design System project lets Claude apply it to the latest main hub
   (and save browser edits into this hub's hub-data.js), then mark the items pushed. The Changelog lives in this modal too. */
const isBase = () => (D.meta.role || (D.meta.hubName === "Design System Hub" ? "base" : "client")) === "base";
const OPT = () => (D.optimisations || []);
const SENT_KEY = "hub-pending-sent-v1", PICK_KEY = "hub-pending-pick-v1";
let pcSent = {}; try { pcSent = JSON.parse(localStorage.getItem(SENT_KEY) || "{}"); } catch (e) {}
let pcPick = {}; try { pcPick = JSON.parse(localStorage.getItem(PICK_KEY) || "{}"); } catch (e) {}
const pcStore = () => { try { localStorage.setItem(SENT_KEY, JSON.stringify(pcSent)); localStorage.setItem(PICK_KEY, JSON.stringify(pcPick)); } catch (e) {} };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
/* optimisations waiting to be pushed (client hubs only) */
const pcOpts = () => isBase() ? [] : OPT().filter(o => o.scope === "system" && o.status === "pending");
/* browser-only edits: flags set when you edit (status and approvals are compared with hub-data.js) */
const hsh = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
const pcLocal = () => {
  const out = [];
  const st = Object.entries(S.status).filter(([id, v]) => { const p = findPage(id); return p && p.status !== v; });
  if (st.length) out.push({ key: "status", title: `Page status: ${st.length} page${st.length > 1 ? "s" : ""}`, desc: st.map(([id, v]) => `${findPage(id).title} → ${v}`).join(" · "), data: Object.fromEntries(st) });
  const A0 = D.approvals || {}, ad = Object.keys(S.approvals).filter(k => A0[k] !== S.approvals[k]), rm = Object.keys(A0).filter(k => !(k in S.approvals));
  if (ad.length || rm.length) out.push({ key: "approvals", title: `Client approvals: ${ad.length + rm.length} change${ad.length + rm.length > 1 ? "s" : ""}`, desc: [...ad.map(k => `Approved ${k.replace("/", " › ")}`), ...rm.map(k => `Unapproved ${k.replace("/", " › ")}`)].join(" · "), data: S.approvals });
  Object.keys(S.smEdits).forEach(k => { if (D.sitemap.versions[k]) out.push({ key: "sitemap:" + k, title: `Sitemap: ${D.sitemap.versions[k].label}`, desc: `${D.sitemap.versions[k].pages.length} pages after edits (was ${SM0[k].pages.length})`, data: { version: k, pages: D.sitemap.versions[k].pages } }); });
  if (S.ptEdited) out.push({ key: "pageTypes", title: "Page types", desc: `${(D.pageTypes || []).length} page types after edits`, data: D.pageTypes });
  if (S.typeEdited) out.push({ key: "type", title: "Type scale", desc: "Sizes or modular scale settings changed", data: { scale: D.type.scale, scaleCfg: D.type.scaleCfg } });
  if (S.propEdited) out.push({ key: "proportion", title: "Colour proportion", desc: "Proportion weights changed", data: D.proportion });
  const sysNow = { themes: D.themes, bannerColours: D.bannerColours, homeHero: (D.home || {}).hero };
  if (S.sysEdited) out.push({ key: "sys", title: "Themes, banners and home cover", desc: "Pushed from Proportion", data: sysNow });
  if (Object.keys(cmpEdits).length) out.push({ key: "cmpedits", title: `Component content: ${Object.keys(cmpEdits).length} edited`, desc: Object.keys(cmpEdits).join(" · ") + " (text and images changed on the component page)", data: cmpEdits });
  if (Object.keys(cmpNames).length) out.push({ key: "cmpnames", title: `Component names: ${Object.keys(cmpNames).length} renamed`, desc: Object.entries(cmpNames).map(([a, b]) => `${a} → ${b}`).join(" · "), data: cmpNames });
  (D.mockups || []).forEach(m => { if (mkSaved[m.id]) out.push({ key: "mock:" + m.id, title: `Mock-up page: ${m.title || m.name || m.id}`, desc: "Sections, themes or saved versions changed", data: { id: m.id, sections: m.sections, versions: m.versions } }); });
  return out;
};
const pcCount = () => pcOpts().length + pcLocal().length;
/* pick per item: optimisations "push" | "later" | "client"; browser edits "save" | "later" */
const pickOf = (k, def) => pcPick[k] || def;
let PC = null; /* { tab } while open */
const pcRow = (k, title, desc, meta, opts, def) => { const v = pickOf(k, def); return `<div class="pcr${v === "later" ? " off" : ""}"><div class="pct"><b>${esc(title)}</b>${desc ? `<span>${esc(desc)}</span>` : ""}${meta ? `<small>${meta}</small>` : ""}</div><div class="pcseg" role="group" aria-label="${esc(title)}">${opts.map(([val, lab]) => `<button type="button" data-pcpick="${esc(k)}" data-pcv="${val}" aria-pressed="${v === val}">${lab}</button>`).join("")}</div></div>`; };
const pcLog = () => `<div class="log pclog">${D.project.changelog.map(c => `<div><small>${fmt(c.date)}<br>${esc(c.who)}</small><span>${esc(c.text)}</span></div>`).join("")}</div>`;
const pcRender = () => {
  let m = document.getElementById("pcRev"); if (!m) { m = document.createElement("div"); m.id = "pcRev"; m.className = "sysrev"; document.body.appendChild(m); }
  const admin = S.view === "admin", tab = admin ? PC.tab : "log", opts = pcOpts(), loc = pcLocal(), base = isBase();
  const pushed = OPT().filter(o => o.scope === "system" && o.status === "pushed"), clientOnly = OPT().filter(o => o.scope === "client");
  const nPush = opts.filter(o => pickOf(o.id, "push") === "push").length, nCli = opts.filter(o => pickOf(o.id, "push") === "client").length, nSave = loc.filter(x => pickOf(x.key, "save") === "save").length;
  const sent = pcSent.at && (pcSent.ids || []).some(id => opts.some(o => o.id === id) || loc.some(x => x.key === id)) ? `<p class="pcsent">Push request copied ${fmt(pcSent.at.slice(0, 10))} at ${new Date(pcSent.at).toLocaleTimeString("en-AU", { hour: "numeric", minute: "2-digit" })}. Paste it into a chat in the AI Design System project. Items stay here until Claude marks them pushed.</p>` : "";
  const pending = `${!base ? `<section class="pcs"><h4>Design system optimisations <span>${opts.length}</span></h4><p class="pcd">Changes made in this hub that should improve the main Design System Hub. Claude tags each one; set any that only suit ${esc(D.meta.client)} to Client only.</p>${opts.length ? opts.map(o => pcRow(o.id, o.title, o.desc, `${fmt(o.date)}${o.area ? " · " + esc(o.area) : ""}`, [["push", "Push"], ["later", "Not yet"], ["client", "Client only"]], "push")).join("") : `<p class="pce">Nothing waiting. New optimisations appear here as Claude makes them.</p>`}</section>` : ""}
    <section class="pcs"><h4>Saved in this browser only <span>${loc.length}</span></h4><p class="pcd">Edits you've made here that aren't in the hub yet. Nobody else sees them until they're saved${base ? "" : " into this hub"}.</p>${loc.length ? loc.map(x => pcRow(x.key, x.title, x.desc, "", [["save", "Save"], ["later", "Not yet"]], "save")).join("") : `<p class="pce">No unsaved edits in this browser.</p>`}</section>
    ${!base && (pushed.length || clientOnly.length) ? `<details class="pcs pch"><summary>Optimisation history <span>${pushed.length + clientOnly.length}</span></summary>${[...pushed, ...clientOnly].sort((a, b) => String(b.date).localeCompare(String(a.date))).map(o => `<div class="pcr done"><div class="pct"><b>${esc(o.title)}</b>${o.desc ? `<span>${esc(o.desc)}</span>` : ""}<small>${o.scope === "client" ? "Client only" : `Pushed ${fmt(o.pushed || o.date)}`}${o.area ? " · " + esc(o.area) : ""}</small></div></div>`).join("")}</details>` : ""}
    ${base && OPT().length ? `<details class="pcs pch"><summary>Received from client hubs <span>${OPT().length}</span></summary>${OPT().map(o => `<div class="pcr done"><div class="pct"><b>${esc(o.title)}</b>${o.desc ? `<span>${esc(o.desc)}</span>` : ""}<small>${fmt(o.pushed || o.date)}${o.from ? " · from " + esc(o.from) : ""}</small></div></div>`).join("")}</details>` : ""}`;
  const total = nPush + nCli + nSave;
  m.innerHTML = `<div class="sysbox pcbox" role="dialog" aria-modal="true" aria-labelledby="pcT"><header><div><h3 id="pcT">${admin ? "Pending Changes" : "Changelog"}</h3><p>${admin ? (base ? "Edits waiting to be saved into the main Design System Hub, and every change so far." : `What's waiting to go to the main Design System Hub, and every change to the ${esc(D.meta.client)} hub.`) : "Every change to the system and the project, newest first."}</p></div><button class="btn-s" id="pcClose" aria-label="Close">Close</button></header>
  ${admin ? `<div class="pctabs" role="tablist"><button role="tab" data-pctab="pending" aria-selected="${tab === "pending"}">Pending (${pcCount()})</button><button role="tab" data-pctab="log" aria-selected="${tab === "log"}">Changelog</button></div>` : ""}
  <div class="sysl pcl">${tab === "pending" ? sent + pending : pcLog()}</div>
  ${tab === "pending" ? `<footer><span>${total ? [nPush && `${nPush} to push`, nCli && `${nCli} to mark client only`, nSave && `${nSave} to save`].filter(Boolean).join(" · ") : "Nothing selected"}</span><div><button class="btn-k" id="pcSubmit" ${total ? "" : "disabled"}>Copy push request</button></div></footer>` : ""}</div>`;
};
const pcOpen = tab => { PC = { tab: tab || (S.view === "admin" ? "pending" : "log") }; pcRender(); const b = document.getElementById("pcClose"); if (b) b.focus(); };
const pcClose = () => { PC = null; const m = document.getElementById("pcRev"); if (m) m.remove(); };
let pcToken = "";
const pcRequest = () => {
  const opts = pcOpts(), loc = pcLocal(), base = isBase(), main = "Design System Hub";
  const push = opts.filter(o => pickOf(o.id, "push") === "push"), cli = opts.filter(o => pickOf(o.id, "push") === "client"), sv = loc.filter(x => pickOf(x.key, "save") === "save");
  const L = [`Push pending changes from the hub "${D.meta.hubName}"${base ? " (the main hub)" : ` (client hub for ${D.meta.client})`}.`, ""];
  if (push.length) { L.push(`Apply these design system optimisations to the latest version of the main "${main}" artifact, generalised so they work for any brand (no ${D.meta.client}-specific values). Add a changelog entry there, then set each one to status "pushed" with today's date in this hub's hub-data.js:`); push.forEach((o, i) => L.push(`${i + 1}. [${o.id}] ${o.title}${o.area ? ` (${o.area})` : ""}: ${o.desc || ""}`)); L.push(""); }
  if (cli.length) { L.push(`Don't push these. Change their scope to "client" in this hub's hub-data.js:`); cli.forEach(o => L.push(`- [${o.id}] ${o.title}`)); L.push(""); }
  if (sv.length) { L.push(`Save these browser-only edits into ${base ? "the main hub's" : "this hub's"} hub-data.js (data below), then republish:`); sv.forEach(x => L.push(`- ${x.title}: ${x.desc}`)); L.push(`Then add "${pcToken}" to meta.editsSaved in that hub-data.js, so this browser clears its copies once the new version loads.`); L.push("", "```json", JSON.stringify(Object.fromEntries(sv.map(x => [x.key, x.data])), null, 1), "```"); }
  return { text: L.join("\n"), ids: [...push, ...cli].map(o => o.id).concat(sv.map(x => x.key)) };
};
document.addEventListener("click", e => {
  const t = e.target.closest && e.target.closest("#pcOpen,#pcClose,#pcSubmit,[data-pctab],[data-pcpick],.updl"); if (!t) { if (e.target.id === "pcRev") pcClose(); return; }
  e.preventDefault();
  if (t.id === "pcOpen") return pcOpen("pending");
  if (t.classList.contains("updl")) return pcOpen("log");
  if (t.id === "pcClose") return pcClose();
  if (t.dataset.pctab) { PC.tab = t.dataset.pctab; return pcRender(); }
  if (t.dataset.pcpick) { pcPick[t.dataset.pcpick] = t.dataset.pcv; pcStore(); return pcRender(); }
  if (t.id === "pcSubmit") { pcToken = new Date().toISOString(); const r = pcRequest(); copy(r.text, "Push request copied. Paste it into a chat in the AI Design System project"); pcSent = { at: pcToken, ids: r.ids, hash: Object.fromEntries(pcLocal().filter(x => r.ids.includes(x.key)).map(x => [x.key, hsh(JSON.stringify(x.data))])) }; pcStore(); return pcRender(); }
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && PC) pcClose(); });
/* once Claude has saved a push request's browser edits (meta.editsSaved holds its token), clear this browser's copies of exactly
   those edits, unless they were changed again after the request was copied */
/* page-status overrides that now match hub-data.js are dropped, so the data stays in charge */
(() => { const k = Object.keys(S.status).filter(id => { const p = findPage(id); return !p || p.status === S.status[id]; }); if (k.length) { k.forEach(id => delete S.status[id]); save(); } })();
(() => { if (!pcSent.at || !(D.meta.editsSaved || []).includes(pcSent.at)) return;
  const H = pcSent.hash || {};
  pcLocal().forEach(x => { if (!H[x.key] || H[x.key] !== hsh(JSON.stringify(x.data))) return;
    if (x.key === "status") Object.keys(x.data).forEach(id => delete S.status[id]);
    else if (x.key.startsWith("sitemap:")) delete S.smEdits[x.key.slice(8)];
    else if (x.key === "pageTypes") S.ptEdited = false; else if (x.key === "type") S.typeEdited = false;
    else if (x.key === "proportion") S.propEdited = false; else if (x.key === "sys") S.sysEdited = false;
    else if (x.key.startsWith("mock:")) { delete mkSaved[x.key.slice(5)]; try { localStorage.setItem(MK_KEY, JSON.stringify(mkSaved)); } catch (e) {} } });
  save(); pcSent = {}; pcStore(); })();
window.addEventListener("hashchange", route);
tScaleApply();
document.title = `${D.meta.client} · ${D.meta.hubName}`;
route();
}
