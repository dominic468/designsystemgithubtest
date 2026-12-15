/* Foundational UI interactions for component files. Link it at the end of any component that uses them: <script src="ui.js"></script>.
   Motion: when the component is previewed inside the hub, durations and easings come live from the hub's Motion page (window.parent.HUB.motion);
   opened on its own, it falls back to the values in the stylesheet. A project can override either in the component file. */
(() => {
  try { const M = window.parent !== window && window.parent.HUB && window.parent.HUB.motion; if (M) { const r = document.documentElement.style, d = n => (M.durations || []).find(x => x.name.toLowerCase() === n), e = n => (M.easing || []).find(x => x.name.toLowerCase() === n);
    [["fast", "--mo-fast"], ["base", "--mo-base"], ["slow", "--mo-slow"]].forEach(([n, v]) => { const x = d(n); if (x) r.setProperty(v, x.ms + "ms"); });
    [["standard", "--ease-std"], ["exit", "--ease-exit"], ["bounce", "--ease-bounce"]].forEach(([n, v]) => { const x = e(n); if (x) r.setProperty(v, x.v); }); } } catch (e) {}
  /* Foundational UI: inside the hub, pull every ".ui" rule (buttons, links, fields, tabs, accordion, breadcrumbs…) and each theme's role variables from the hub,
     so components are built from the same pieces as the Foundations page. Mark a wrapper with class="ui" data-ui-theme="<theme id>". The hub's theme calls fuiTheme(id). */
  const hubX = () => { try { const X = window.parent !== window && window.parent.HUBX; return X && X.foundation ? X : null; } catch (e) { return null; } };
  window.fuiTheme = over => { const X = hubX(); if (!X) return; let st = document.getElementById("hub-fui"); if (!st) { st = document.createElement("style"); st.id = "hub-fui"; document.head.prepend(st); st.textContent = X.foundation("").css; }
    document.querySelectorAll("[data-ui-theme]").forEach(el => { if (el.dataset.baseStyle == null) el.dataset.baseStyle = el.getAttribute("style") || ""; el.setAttribute("style", el.dataset.baseStyle + ";" + X.foundation(over || el.dataset.uiTheme).vars); }); };
  window.fuiTheme("");
  const reduce = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* Accordion: one panel open at a time; opening one closes the other at the same moment with the same duration (Base) and easing (Standard) */
  const anim = (d, open, ms, ez) => { const body = d.querySelector(":scope > div"); if (!body) { d.open = open; return; } if (d._a) { d._a.cancel(); d._a = null; }
    if (open) { d.open = true; d.classList.remove("closing"); } const h = body.scrollHeight; d.classList.toggle("closing", !open);
    const kf = [{ height: "0px", opacity: 0, paddingBottom: "0px" }, { height: h + "px", opacity: 1, paddingBottom: getComputedStyle(body).paddingBottom }];
    const a = body.animate(open ? kf : [...kf].reverse(), { duration: ms, easing: ez }); body.style.overflow = "hidden"; d._a = a;
    a.onfinish = () => { body.style.overflow = ""; d._a = null; if (!open) { d.open = false; d.classList.remove("closing"); } }; };
  document.addEventListener("click", ev => { const s = ev.target.closest && ev.target.closest(".accordion summary"); if (!s) return; const d = s.parentElement, acc = d.closest(".accordion"); ev.preventDefault();
    const opening = !d.open || d.classList.contains("closing"), others = [...acc.querySelectorAll(":scope > details")].filter(x => x !== d && x.open && !x.classList.contains("closing"));
    if (reduce() || !Element.prototype.animate) { others.forEach(x => { x.open = false; }); d.open = opening; return; }
    const cs = getComputedStyle(document.documentElement), ms = parseFloat(cs.getPropertyValue("--mo-base")) || 320, ez = cs.getPropertyValue("--ease-std").trim() || "ease-out";
    const all = [...acc.querySelectorAll(":scope > details")], nm = all.map(x => x.getAttribute("name")); all.forEach(x => x.removeAttribute("name"));
    if (opening) others.forEach(x => anim(x, false, ms, ez)); anim(d, opening, ms, ez);
    clearTimeout(acc._t); acc._t = setTimeout(() => all.forEach((x, k) => { if (nm[k]) x.setAttribute("name", nm[k]); }), ms + 60); });
})();

/* Page content slots: pages reuse Library components with their own copy. Any element with data-slot="name" takes its text from ?name= ;
   an accordion with data-slot="items" is rebuilt from ?items=Title::Body||Title::Body (same accordion, page-specific content);
   a breadcrumb list with data-slot="trail" is rebuilt from ?trail=Home|Section|Page (last item is the current page); an empty value removes the element.
   An element with data-slot-photo takes ?photo= (an image path) as its background. */
(() => { const q = new URLSearchParams(location.search);
  document.querySelectorAll("[data-slot]").forEach(el => { const k = el.dataset.slot, v = q.get(k); if (v === null) return;
    if (k === "items") { const tpl = el.querySelector("details"); if (!tpl) return; const L = v.split("||").map(x => x.split("::")); el.innerHTML = "";
      L.forEach(([t, b], i) => { const n = tpl.cloneNode(true), sm = n.querySelector("summary"), ic = sm.querySelector("svg"); sm.textContent = t || ""; if (ic) sm.appendChild(ic); const body = n.querySelector("summary + *"); if (body) body.innerHTML = `<p></p>`, body.querySelector("p").textContent = b || ""; if (i) n.removeAttribute("open"); else n.setAttribute("open", ""); el.appendChild(n); }); return; }
    if (k === "trail") { const L = v.split("|").filter(Boolean), sep = (el.querySelector(".bc-sep") || {}).outerHTML || ""; el.innerHTML = L.map((t, i) => (i ? sep : "") + (i === L.length - 1 ? `<li><span aria-current="page"></span></li>` : `<li><a href="#"></a></li>`)).join(""); [...el.querySelectorAll("a,[aria-current]")].forEach((n, i) => { n.textContent = L[i]; }); }
    else if (v === "") el.remove(); else el.textContent = v; });
  document.querySelectorAll("[data-slot-photo]").forEach(el => { const v = q.get("photo"); if (v) el.style.backgroundImage = `url("${v.replace(/["()\\]/g, "")}")`; }); })();

/* Page spacing: pages add the Figma spacers around a component with ?pt= and ?pb= (px), so components keep their own Figma padding. */
(() => { const q = new URLSearchParams(location.search), t = parseInt(q.get("pt"), 10), b = parseInt(q.get("pb"), 10), s = document.body.style; if (t > 0) s.paddingTop = t + "px"; if (b > 0) s.paddingBottom = b + "px"; })();

/* Hub editing: the hub applies saved edits with hubEdits({ path: "text" | { img } }) and turns on double-click editing with hubEditMode(true).
   Paths are child indexes from <body>; only an element's own text is replaced, so icons inside it stay. Edits go back to the hub with postMessage. */
(() => {
  const pathOf = el => { const p = []; while (el && el !== document.body && el.parentElement) { p.unshift([...el.parentElement.children].indexOf(el)); el = el.parentElement; } return p.join("."); };
  const at = s => String(s).split(".").reduce((n, i) => n && n.children[+i], document.body);
  const own = el => [...el.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim());
  const getT = el => { const ns = own(el); return (ns.length ? ns.map(n => n.textContent).join(" ") : el.textContent).replace(/\s+/g, " ").trim(); };
  const setT = (el, v) => { const ns = own(el); if (ns.length) { const lead = /^\s/.test(ns[0].textContent) ? " " : "", trail = /\s$/.test(ns[0].textContent) ? " " : ""; ns[0].textContent = lead + v + trail; ns.slice(1).forEach(n => { n.textContent = ""; }); } else el.textContent = v; };
  window.hubEdits = map => Object.entries(map || {}).forEach(([k, v]) => { const el = at(k); if (!el) return; if (v && typeof v === "object") { if (v.img) { if (el.tagName === "IMG") el.src = v.img; else el.style.backgroundImage = `url("${String(v.img).replace(/["()\\]/g, "")}")`; } } else if (typeof v === "string") setT(el, v); });
  let on = false;
  window.hubEditMode = x => { on = !!x; document.documentElement.classList.toggle("hub-edit", on); if (on && !document.getElementById("hub-edit-css")) { const st = document.createElement("style"); st.id = "hub-edit-css"; st.textContent = ".hub-edit [contenteditable]{outline:2px solid #2563eb;outline-offset:2px;cursor:text}.hub-edit body{cursor:default}.hub-edit h1:hover,.hub-edit h2:hover,.hub-edit h3:hover,.hub-edit h4:hover,.hub-edit p:hover,.hub-edit a:hover,.hub-edit summary:hover,.hub-edit li:hover,.hub-edit button:hover{outline:1px dashed #2563eb99;outline-offset:2px}"; document.head.appendChild(st); } };
  const textEl = t => { let el = t; for (let i = 0; el && el !== document.body && i < 4; i++, el = el.parentElement) { if (own(el).length) return el; } return null; };
  const imgEl = t => { let el = t; for (let i = 0; el && el !== document.body && i < 6; i++, el = el.parentElement) { if (el.tagName === "IMG" || /url\(/.test(getComputedStyle(el).backgroundImage)) return el; } return null; };
  document.addEventListener("click", e => { if (on && e.target.closest && e.target.closest("a")) e.preventDefault(); }, true);
  document.addEventListener("dblclick", e => { if (!on) return; e.preventDefault(); const t = textEl(e.target);
    if (t) { if (t.isContentEditable) return; const before = getT(t); t.contentEditable = "true"; t.focus(); try { const r = document.createRange(); r.selectNodeContents(t); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); } catch (er) {}
      const kd = ev => { if (ev.key === "Enter" && !ev.shiftKey) { ev.preventDefault(); t.blur(); } if (ev.key === "Escape") { setT(t, before); t.blur(); } };
      const end = () => { t.removeAttribute("contenteditable"); t.removeEventListener("blur", end); t.removeEventListener("keydown", kd); const now = getT(t); if (now !== before) parent.postMessage({ hubEdit: { path: pathOf(t), text: now } }, "*"); };
      t.addEventListener("blur", end); t.addEventListener("keydown", kd); return; }
    const im = imgEl(e.target); if (im) parent.postMessage({ hubImg: { path: pathOf(im) } }, "*"); });
})();

/* Layout from the hub (Website › Layout): side margins per breakpoint and the content max-width. Components pad with var(--m), never a fixed number,
   so margins step down at the tablet and mobile breakpoints and content stops at the max-width and centres on wider screens; full-bleed backgrounds still run edge to edge.
   --mx is the extra space beyond the margin on wide screens (for edge-aligned pieces like a flush logo). */
(() => { let maxw = 1600, dm = 40, tm = 32, mm = 24, tMin = 768, dMin = 1024;
  try { const H = window.parent !== window && window.parent.HUB; if (H) { const g = (H.layout || {}).grids || [], bp = H.breakpoints || [], f = (L, re) => L.find(x => re.test(x.bp || x.name || ""));
    const dk = f(g, /desk/i) || {}, mb = f(g, /mob/i) || {}, tb = f(g, /tab/i); maxw = (bp.find(b => b.maxWidth) || {}).maxWidth || dk.max || maxw; dm = dk.margin || dm; mm = mb.margin || mm; tm = tb ? tb.margin : Math.round((dm + mm) / 2);
    tMin = (f(bp, /tab/i) || {}).min || tMin; dMin = (f(bp, /desk/i) || {}).min || dMin; } } catch (e) {}
  const st = document.createElement("style"); st.id = "hub-layout";
  st.textContent = `:root{--maxw:${maxw}px;--m-base:${dm}px}@media (max-width:${dMin - 1}px){:root{--m-base:${tm}px}}@media (max-width:${tMin - 1}px){:root{--m-base:${mm}px}}:root{--m:max(var(--m-base),calc((100vw - var(--maxw)) / 2));--mx:calc(var(--m) - var(--m-base))}`;
  document.head.appendChild(st); })();
