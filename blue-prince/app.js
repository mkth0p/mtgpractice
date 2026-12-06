/* Mount Holly casebook: renders blue-prince/data.js (hand-written) and gen.js (photos + notes from the archive).
   Routes: #overview #map[/<layout>[/<cell>]] #casebook[/<entry>] #puzzles[/<section>] #journal #people #photos #notes #photo/P###
   ju's own marks (status override, notes, drawing pairs) live in localStorage "bluePrince.v1". */
"use strict";
(() => {
  const BP = window.BP, GEN = window.BP_GEN;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const main = $("#main");
  const PH = Object.fromEntries(GEN.photos.map(p => [p.id, { ...p, title: BP.titles[p.id] || p.title }]));
  const PHOTO_IDS = GEN.photos.map(p => p.id);
  const ENTRY = Object.fromEntries(BP.entries.map(e => [e.id, e]));
  const STATUS = { solved: "Solved", active: "In progress", open: "Open", theory: "Theory / vision", link: "My inference", record: "Record", check: "Check this" };
  const STATUS_ORDER = ["active", "open", "link", "theory", "solved", "record", "check"];
  const COLS = ["A", "B", "C", "D", "E"];

  // ---- local state ----
  const KEY = "bluePrince.v1";
  let S;
  try { S = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { S = {}; }
  S.st = S.st || {}; S.note = S.note || {}; S.draw = S.draw || null;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode: keep in memory */ } };
  const statusOf = e => S.st[e.id] || e.status;
  if (!S.draw) S.draw = { E3: { a: "CAR", b: "CART", room: "Pool", note: "Your find, Day 32" }, E1: { a: "DEER", b: "DOOR", room: "Classroom", note: "Badge 10, unresolved" } };

  // ---- small renderers ----
  const pill = st => `<span class="pill st-${st}">${esc(STATUS[st] || st)}</span>`;
  const days = e => !e.days.length ? "" : e.days.length === 1 ? `Day ${e.days[0]}` : `Days ${Math.min(...e.days)}–${Math.max(...e.days)}`;
  const thumb = id => PH[id] ? `<button type="button" data-photo="${id}" title="${esc(id + " · " + PH[id].title)}"><img loading="lazy" src="img/t/${id}.jpg" alt="${esc(PH[id].title)}"></button>` : "";
  const linkPhotos = html => html.replace(/\b(P\d{3})\b(?![^<]*>)/g, (m, id) => PH[id] ? `<a class="pref" href="#photo/${id}" data-photo="${id}">${id}</a>` : m);
  const hl = (html, q) => {
    if (!q) return html;
    const re = new RegExp("(" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi");
    return html.replace(/>([^<]+)</g, (m, t) => ">" + t.replace(re, "<mark>$1</mark>") + "<");
  };
  const entryText = e => (e.title + " " + e.body.replace(/<[^>]+>/g, " ") + " " + e.rooms.join(" ") + " " + e.cat + " " + e.photos.join(" ") + " " + (S.note[e.id] || "")).toLowerCase();

  function entryCard(e, q = "") {
    const st = statusOf(e);
    const conf = e.conf ? ` · <span class="infer">My inference · ${esc(e.conf)} confidence</span>` : "";
    const links = (e.links || []).filter(id => ENTRY[id]).map(id => `<a class="chip" href="#casebook/${id}">↳ ${esc(ENTRY[id].title)}</a>`).join("");
    return `<article class="card entry ${e.status === "link" ? "link" : ""}" id="e-${e.id}" data-id="${e.id}">
      <header><h3>${hl("<span>" + esc(e.title) + "</span>", q)}</h3>${pill(st)}</header>
      <div class="meta"><span>${esc(e.cat)}</span>${days(e) ? `<span>· ${days(e)}</span>` : ""}${conf}</div>
      <div class="body">${hl(linkPhotos(e.body), q)}</div>
      ${e.link ? `<a class="small" href="${e.link}">Open the details →</a>` : ""}
      ${links ? `<div class="small">${links}</div>` : ""}
      ${e.rooms.length ? `<div>${e.rooms.map(r => `<button type="button" class="chip" data-room="${esc(r)}">${esc(r)}</button>`).join("")}</div>` : ""}
      ${e.photos.length ? `<div class="thumbs">${e.photos.map(thumb).join("")}</div>` : ""}
      <div class="mine"><label class="small muted">My status <select data-st="${e.id}">${Object.entries(STATUS).map(([k, v]) => `<option value="${k}" ${k === st ? "selected" : ""}>${v}${k === e.status ? " (notes)" : ""}</option>`).join("")}</select></label>
        <textarea data-note="${e.id}" placeholder="My notes on this (saved in this browser)">${esc(S.note[e.id] || "")}</textarea></div>
    </article>`;
  }

  // ---- views ----
  const V = {};

  V.overview = () => {
    const by = st => BP.entries.filter(e => statusOf(e) === st);
    const keysGot = BP.keys.filter(k => k.got !== "No").length;
    const col = (st, title) => {
      const list = by(st);
      return `<div class="col card"><h3>${title} <span class="pill st-${st}">${list.length}</span></h3>${list.slice(0, 9).map(e => `<a class="mini" href="#casebook/${e.id}">${esc(e.title)}</a>`).join("")}${list.length > 9 ? `<a class="small" href="#casebook" data-filter-st="${st}">All ${list.length} →</a>` : ""}</div>`;
    };
    return `<section class="hero">
      <div class="card"><div class="stamp">Investigation · Days 01–32</div><h1>Mount Holly casebook</h1>
        <p>Everything you found and everything still open in Blue Prince, from your archive: <b>${BP.entries.filter(e => e.status !== "link").length}</b> findings and leads, <b>${BP.entries.filter(e => e.status === "link").length}</b> connections I drew between them (marked as mine, spoiler free), <b>${BP.layouts.length}</b> manor layouts read off your screenshots and all <b>${PHOTO_IDS.length}</b> photos.</p>
        <p class="muted small">Checkpoint: Room 46 reached Day 29; Sanctum keys I, III and VII; two doors opened; no sigils solved. Three blue flames; +2 permanent allowance token; Tomb passage and Foundation basement access. Reservoir 6/0, gear lock, wall, drawing cipher, national sigils and the portraits remain active. Day 32 was not ended in the recorded material.</p>
        <p><a class="btn primary" href="#map">Open the manor map</a> <a class="btn" href="#casebook">Search the casebook</a></p></div>
      <div class="stats">
        <a class="stat" href="#puzzles/keys"><b>${keysGot} / 8</b><span>Sanctum keys</span><div class="meter"><i style="width:${keysGot / 8 * 100}%"></i></div></a>
        <a class="stat" href="#casebook/sigils"><b>0 / 8</b><span>Sigils solved</span><div class="meter"><i style="width:0"></i></div></a>
        <a class="stat" href="#casebook/flames"><b>3 / 4</b><span>Blue flames</span><div class="meter"><i style="width:75%"></i></div></a>
        <a class="stat" href="#puzzles/music"><b>6 / 8</b><span>Music pages</span><div class="meter"><i style="width:75%"></i></div></a>
        <a class="stat" href="#map/d29"><b>Day 29</b><span>Room 46 reached</span></a>
        <a class="stat" href="#casebook" data-filter-st="active"><b>${by("active").length + by("open").length}</b><span>Leads still open</span></a>
      </div></section>
      <h2>Next priorities</h2><div class="card"><ol class="prio">${BP.priorities.map(p => `<li>${esc(p)}</li>`).join("")}</ol><p class="small muted">From your notes: investigation priorities, not guaranteed solutions.</p></div>
      <h2>The board</h2><div class="board">${col("active", "In progress")}${col("open", "Open")}${col("link", "My connections")}${col("solved", "Solved")}</div>`;
  };

  // ---- manor map ----
  let mapLayout = "d29", mapSel = null, ugSel = null;
  const cellColor = name => name === "Room 46" ? "room46" : name === "Antechamber" ? "white" : (BP.roomColor[name.replace("?", "")] || "blue");
  const roomEntries = name => BP.entries.filter(e => e.rooms.includes(name.replace("?", "")));
  function gridOf(L) {
    const g = {};
    L.ranks.forEach((row, r) => row.forEach((name, c) => { if (name) g[COLS[c] + (r + 1)] = name; }));
    if (!g.C9) g.C9 = "Antechamber";
    return g;
  }
  V.map = arg => {
    const [lid, cell] = (arg || "").split("/");
    if (lid && BP.layouts.some(l => l.id === lid)) mapLayout = lid;
    if (lid) mapSel = cell || null;
    const L = BP.layouts.find(l => l.id === mapLayout), g = gridOf(L);
    let rows = "";
    for (let r = 9; r >= 1; r--) {
      rows += COLS.map(c => {
        const co = c + r, name = g[co];
        if (!name) return `<div class="cell" aria-hidden="true"></div>`;
        const n = roomEntries(name).length;
        return `<button type="button" class="cell c-${cellColor(name)} ${name.length > 10 ? "long" : ""} ${mapSel === co ? "sel" : ""}" data-cell="${co}" title="${esc(name)} · ${co}">${esc(name)}${n ? `<span class="n">${n}</span>` : ""}<span class="co">${co}</span></button>`;
      }).join("");
    }
    const r46 = L.win ? `<div class="r46row"><div></div><div></div><button type="button" class="cell c-room46 ${mapSel === "R46" ? "sel" : ""}" data-cell="R46">Room 46<span class="n">${roomEntries("Room 46").length}</span></button><div></div><div></div></div>` : "";
    const dayBtns = BP.layouts.map(l => `<button type="button" data-layout="${l.id}" aria-pressed="${l.id === mapLayout}"><b>${esc(l.day)}</b>${l.win ? "★ Room 46" : esc(l.label.replace(/^Days? [\d–]+ ?/, "") || "Day")}</button>`).join("");
    const panel = mapSel ? cellPanel(L, g, mapSel) : layoutPanel(L);
    return `<div class="sec-h"><h2>Manor map</h2><span class="muted small">${BP.layouts.length} end-of-day layouts read off your blueprint screenshots. Pick a day, tap a room to see every finding tied to it. The number on a room is how many casebook entries mention it.</span></div>
      <div class="days" id="days">${dayBtns}</div>
      <div class="mapwrap"><div>
        <div class="estate">${r46}<div class="mgrid">${rows}</div></div>
        <div class="legend"><span><i class="c-blue"></i>Rooms</span><span><i class="c-orange"></i>Halls</span><span><i class="c-purple"></i>Bedrooms</span><span><i class="c-green"></i>Green rooms</span><span><i class="c-red"></i>Red rooms</span><span><i class="c-yellow"></i>Shops</span><span><i class="c-white"></i>Antechamber</span></div>
        <h3>Off the grid</h3><div class="places">${BP.places.map(p => { const n = roomEntries(p).length; return n ? `<button type="button" class="chip ${mapSel === "@" + p ? "on" : ""}" data-place="${esc(p)}">${esc(p)} · ${n}</button>` : ""; }).join("")}</div>
        <h3>Underground map</h3><p class="small muted">Your photo P126 with the legend's nine points marked. Tap a point.</p>
        <div class="ug"><img src="img/P126.jpg" alt="Underground map photo">${BP.underground.filter(u => u.x).map(u => `<button type="button" class="hot st-${u.st} ${ugSel === String(u.n) ? "sel" : ""}" style="left:${u.x}%;top:${u.y}%" data-ug="${u.n}" title="${esc(u.name)}">${u.n}</button>`).join("")}</div>
        <div id="ugnote">${ugSel ? ugPanel(ugSel) : ""}</div>
        <div class="tw small" style="margin-top:8px"><table><tbody>${BP.underground.map(u => `<tr><td><button type="button" class="chip" data-ug="${u.n}">${u.n}</button></td><td>${esc(u.name)}</td><td>${pill(u.st)}</td></tr>`).join("")}</tbody></table></div>
      </div><aside class="card panel" id="panel">${panel}</aside></div>`;
  };
  function ugPanel(n) {
    const u = BP.underground.find(x => String(x.n) === String(n));
    return u ? `<div class="card" style="margin-top:10px"><b>${esc(u.n)}. ${esc(u.name)}</b> ${pill(u.st)}<p class="small">${esc(u.note)}</p></div>` : "";
  }
  function layoutPanel(L) {
    const ph = PH[L.photo];
    return `<h2>${esc(L.label)}</h2>
      <button type="button" class="ph" data-photo="${L.photo}" style="width:100%"><img src="img/${L.photo}.jpg" alt="${esc(ph.title)}" style="aspect-ratio:auto;max-height:260px;object-fit:contain;background:#000"><span><b>${L.photo}</b>${esc(ph.title)}</span></button>
      <dl class="layoutinfo">${L.note ? `<dt>Note</dt><dd>${esc(L.note)}</dd>` : ""}${L.outer ? `<dt>Outer room</dt><dd>${esc(L.outer)}</dd>` : ""}${L.inv ? `<dt>Inventory</dt><dd>${esc(L.inv)}</dd>` : ""}${L.stats ? `<dt>Counters</dt><dd>${esc(L.stats)}</dd>` : ""}${L.allowance ? `<dt>Allowance</dt><dd>${L.allowance}</dd>` : ""}${L.stars ? `<dt>Stars</dt><dd>${L.stars}</dd>` : ""}${L.perm ? `<dt>Permanent additions</dt><dd>${esc(L.perm)}</dd>` : ""}</dl>
      <p class="small muted">Rooms drafted: ${L.ranks.flat().filter(Boolean).length}. Tap a room on the map for its findings and every other day it was drafted.</p>`;
  }
  function cellPanel(L, g, co) {
    let name, where = "";
    if (co.startsWith("@")) name = co.slice(1);
    else if (co === "R46") name = "Room 46";
    else { name = g[co]; where = co; }
    if (!name) return layoutPanel(L);
    const clean = name.replace("?", "");
    const seen = BP.layouts.map(l => { const gg = gridOf(l); const at = Object.keys(gg).filter(k => gg[k].replace("?", "") === clean); return at.length ? { l, at } : null; }).filter(Boolean);
    const list = roomEntries(clean).sort((a, b) => STATUS_ORDER.indexOf(statusOf(a)) - STATUS_ORDER.indexOf(statusOf(b)));
    return `<div class="sec-h"><h2>${esc(name)}</h2>${where ? `<span class="pill" style="color:var(--gold)">${where} · ${esc(L.label)}</span>` : ""}</div>
      ${seen.length ? `<p class="small muted">Drafted in ${seen.length} of ${BP.layouts.length} layouts: ${seen.map(s => `<a class="chip" href="#map/${s.l.id}/${s.at[0]}">${esc(s.l.day)} · ${s.at.join(", ")}</a>`).join("")}</p>` : ""}
      ${list.length ? list.map(e => `<a class="mini" href="#casebook/${e.id}">${pill(statusOf(e))} ${esc(e.title)}</a>`).join("") : `<p class="muted">No finding in your notes mentions this room yet.</p>`}
      <p><button type="button" class="btn" data-room="${esc(clean)}">Show these in the casebook</button> <button type="button" class="btn" data-clear-sel>Back to the day</button></p>`;
  }

  // ---- casebook ----
  const F = { st: "", cat: "", room: "", day: "", q: "" };
  V.casebook = arg => {
    const cats = [...new Set(BP.entries.map(e => e.cat))];
    const rooms = [...new Set(BP.entries.flatMap(e => e.rooms))].sort();
    const dayBands = [["", "Any day"], ["1-7", "Days 1–7"], ["8-14", "Days 8–14"], ["15-28", "Days 15–28"], ["29-29", "Day 29"], ["30-30", "Day 30"], ["31-31", "Day 31"], ["32-32", "Day 32"]];
    return `<div class="sec-h"><h2>Casebook</h2><span class="muted small">Every finding, lead, theory, document and correction from your notes, plus my connections (dashed cards). Change a status or add a note: it stays in this browser.</span></div>
      <div class="filters card">
        <div class="row"><button type="button" class="chip ${!F.st ? "on" : ""}" data-fst="">All</button>${Object.entries(STATUS).map(([k, v]) => `<button type="button" class="chip ${F.st === k ? "on" : ""}" data-fst="${k}">${v}</button>`).join("")}</div>
        <div class="row"><select id="fcat"><option value="">Every kind</option>${cats.map(c => `<option ${F.cat === c ? "selected" : ""}>${esc(c)}</option>`).join("")}</select>
          <select id="froom"><option value="">Every room / place</option>${rooms.map(r => `<option ${F.room === r ? "selected" : ""}>${esc(r)}</option>`).join("")}</select>
          <select id="fday">${dayBands.map(([v, t]) => `<option value="${v}" ${F.day === v ? "selected" : ""}>${t}</option>`).join("")}</select>
          <button type="button" class="btn" id="freset">Clear filters</button>
          <span class="count" id="fcount"></span></div>
      </div>
      <div class="entries" id="entries"></div>
      <h2>Keep your marks</h2><div class="card small"><p>Your statuses, notes and drawing pairs are saved in this browser only. Export them to keep a copy or move them to another device.</p>
        <button type="button" class="btn" id="exp">Export my marks</button> <label class="btn">Import<input type="file" id="imp" accept="application/json" hidden></label> <button type="button" class="btn" id="wipe">Reset my marks</button></div>`;
  };
  function drawEntries(focus) {
    const box = $("#entries"); if (!box) return;
    const q = (F.q || "").trim().toLowerCase();
    const [d0, d1] = F.day ? F.day.split("-").map(Number) : [0, 0];
    const list = BP.entries.filter(e => (!F.st || statusOf(e) === F.st) && (!F.cat || e.cat === F.cat) && (!F.room || e.rooms.includes(F.room))
      && (!F.day || e.days.some(d => d >= d0 && d <= d1)) && (!q || entryText(e).includes(q)))
      .sort((a, b) => STATUS_ORDER.indexOf(statusOf(a)) - STATUS_ORDER.indexOf(statusOf(b)) || (Math.min(...a.days, 99) - Math.min(...b.days, 99)));
    box.innerHTML = list.map(e => entryCard(e, q)).join("") || `<p class="muted">Nothing matches. Try clearing the filters.</p>`;
    $("#fcount").textContent = `${list.length} of ${BP.entries.length}`;
    if (focus) { const el = $("#e-" + focus); if (el) { el.scrollIntoView({ block: "center" }); el.classList.add("flash"); } }
  }

  // ---- puzzles ----
  V.puzzles = arg => {
    const sec = arg || "keys";
    const subs = [["keys", "Sanctum keys"], ["clock", "Clock Tower"], ["drawings", "Drawings cipher"], ["music", "Sheet music"], ["maths", "Worksheets"], ["safes", "Codes & safes"], ["reservoir", "Reservoir"], ["progress", "Progress & leads"]];
    return `<div class="sec-h"><h2>Puzzles</h2><span class="muted small">Solutions you found, and the open ones laid out to work on.</span></div>
      <div class="subnav">${subs.map(([k, t]) => `<a class="chip ${k === sec ? "on" : ""}" href="#puzzles/${k}">${t}</a>`).join("")}</div>${(P[sec] || P.keys)()}`;
  };
  const P = {};
  P.keys = () => `<div class="grid2"><div class="card"><h3>The riddle (P132)</h3><div class="riddle">${BP.riddle.map((l, i) => `<div class="${BP.keys[i].got !== "No" ? "got" : ""}"><b>${BP.keys[i].n}</b><span>${esc(l)}</span></div>`).join("")}</div></div>
    <div class="card"><h3>Status</h3><div class="tw"><table><thead><tr><th>Key</th><th>Lead</th><th>Got</th><th>Door</th><th>Sigil</th></tr></thead><tbody>${BP.keys.map(k => `<tr><td><b>${k.n}</b></td><td>${esc(k.lead)}<div class="small muted">${linkPhotos(esc(k.ev))}</div></td><td class="${k.got !== "No" ? "ok" : ""}">${esc(k.got)}</td><td>${esc(k.door)}</td><td>${esc(k.sigil)}</td></tr>`).join("")}</tbody></table></div>
    <p class="small"><b>3 keys, 2 doors opened, 0 sigils.</b> Earlier mechanics help on the Music Room: rank 9 or after 7:05 PM, or after 36 other rooms (not established by you as a rule).</p></div></div>
    <h3>Sigils</h3><div class="card small"><p>Wheels / rings with a central button (P133, P134); four wheels and a central validation per earlier help. Map of eight realms with eight numbered pins (P131). Passport cover P150: four spokes with ornamented tips, pentagon centre, eight small glyphs, flame / wave-like outer ring, crown below the title. Don't assign a realm to a door without evidence.</p><div class="strip">${["P131", "P132", "P133", "P134", "P150"].map(thumb).join("")}</div></div>
    ${related(["sanctumkeys", "sigils", "x-major", "x-sixkey", "x-docks", "x-eight", "t-keyIV", "t-keyVI", "vaultking", "s-vault"])}`;
  P.clock = () => `<div class="card"><p>Eight clocks, left to right. Edit the times: the rules check live. Your winning order is filled in. <button type="button" class="btn" id="cwin">Winning order</button> <button type="button" class="btn" id="cfail">First try (did nothing)</button></p>
    <div class="clocks" id="clocks">${BP.clockNotes.map((n, i) => `<div class="clock"><svg viewBox="0 0 100 100" data-face="${i}"></svg><div><input data-clock="${i}" value="${BP.clockWin[i]}" inputmode="numeric" aria-label="Clock ${i + 1}"></div><div class="note ${n[0].startsWith("Red") ? "red" : ""}"><b>${i + 1} · ${esc(n[0])}</b><br>${esc(n[1])} <a class="pref" href="#photo/${n[2]}" data-photo="${n[2]}">${n[2]}</a></div></div>`).join("")}</div>
    <h3>Checks</h3><ul class="rules" id="crules"></ul>
    <p class="small muted">Handwritten red (ascending) had to be followed; printed red didn't. Don't generalise to every handwritten note without testing. Timing: trigger at 1:30 (not 2:30); 1:30 AM also possible since patch 1.7 per earlier help; you missed the 3 PM window once.</p></div>`;
  P.drawings = () => `<div class="card"><p>Write the two object names each room's drawings show; the page finds the extra letter. Cells read A–E west to east, rank 1 south. Your two pairs are filled in. The message order (by coordinate, by rank, other) is still unproven, so the letters are listed both ways.</p>
    <div class="dgrid" id="dgrid"></div>
    <form class="dform" id="dform"><label>Cell<input id="dcell" placeholder="E3" maxlength="2"></label><label>Room<input id="droom" placeholder="Pool"></label><label>Drawing 1<input id="da" placeholder="CAR"></label><label>Drawing 2<input id="db" placeholder="CART"></label><button class="btn primary" type="submit">Save pair</button><button class="btn" type="button" id="ddel">Clear cell</button></form>
    <h3>Letters so far</h3><div class="small muted">Rank by rank, west to east, from rank 9 down:</div><div class="msg" id="dmsg1"></div><div class="small muted">Rank 1 up:</div><div class="msg" id="dmsg2"></div></div>
    ${related(["drawings", "cart", "deer", "x-tagstag", "x-letter", "x-deer"])}`;
  P.music = () => `<div class="card small"><p>Lyrics read from your photos and the enhanced copies in your archive. Blurred lines are marked. Bold words you identified: p1 FIRST, p2 WORDS, p8 MESSAGE (confirmed on the photos); p3 YOU? and p4 DO? not verified; p5 no bold word readable. Pages 6 and 7 missing.</p></div>
    <div class="pages" style="margin-top:12px">${BP.music.map(m => m.photo ? `<div class="page"><span class="num">${m.p}</span>${m.lines.map(l => `<p>${l}</p>`).join("")}<div class="bw">Bold: ${esc(m.bold)} ${m.ok ? "✓" : ""}</div><div class="strip">${[m.photo, ...(m.p === 8 ? ["P109"] : [])].map(thumb).join("")}</div></div>` : `<div class="page missing"><span class="num">${m.p}</span><p>Not found yet.</p></div>`).join("")}</div>
    ${related(["music", "stones", "x-stones", "x-firstwords", "x-letter", "x-major", "booklist"])}`;
  P.maths = () => {
    const opc = s => s.replace(/\+/g, '<span class="op-b">+</span>').replace(/−/g, '<span class="op-y">−</span>').replace(/×/g, '<span class="op-p">×</span>');
    return `<div class="card"><p><span class="op-b">Blue = +</span>, <span class="op-y">yellow = −</span>, <span class="op-p">pink = ×</span>, left to right; the colour of the following operand sets the operation. Checked against all three grades.</p>
    <div class="tw"><table class="maths"><thead><tr><th>Expression</th><th>Result</th><th>Rob</th><th>Fomrc*</th><th>Penelope</th></tr></thead><tbody>${BP.maths.map(r => `<tr><td class="mono">${opc(r[0])}</td><td><b>${r[1]}</b></td>${[2, 3, 4].map(i => `<td class="${r[i] === r[1] ? "ok" : "bad"}">${r[i]}</td>`).join("")}</tr>`).join("")}
    <tr><th>Grade</th><td></td>${[2, 3, 4].map(i => { const n = BP.maths.filter(r => r[i] === r[1]).length; return `<td><b>${n}/12</b></td>`; }).join("")}</tr></tbody></table></div>
    <p class="small muted">Recorded grades: Rob 5/12 F, Fomrc 9/12 B−, Penelope 10/12 B+. *Name reading uncertain (Fomrc / Fomric). Still open: "SIX OR O" on P136.</p><div class="strip">${["P136", "P146", "P147", "P148"].map(thumb).join("")}</div></div>
    <h3>Colour worksheets (open)</h3>${entryCard(ENTRY.colours)}${related(["x-sixoro", "x-red"])}`;
  };
  P.safes = () => `<div class="card"><div class="tw"><table><thead><tr><th>Where</th><th>Code</th><th>Record</th><th></th></tr></thead><tbody>${BP.safes.map(s => `<tr><td>${esc(s[0])}</td><td class="mono"><b>${esc(s[1])}</b></td><td>${esc(s[2])}</td><td>${pill(s[3])}</td></tr>`).join("")}</tbody></table></div>
    <p class="small muted">"There is a BIG thing that tells you what to look for for safe codes": your friend says the room drawings help (see Drawings cipher). Don't assume every safe code is a letter date.</p></div>
    ${related(["orchard", "office0303", "shelter1pm", "drawings", "gearlock"])}`;
  P.reservoir = () => `<div class="grid2"><div class="card"><h3>Levels</h3><div class="tw"><table><thead><tr><th>Level</th><th>Meaning</th><th>Status</th></tr></thead><tbody>
    <tr><td><b>14</b></td><td>Fully flooded</td><td>Seen</td></tr><tr><td><b>13</b></td><td>Dock level</td><td class="ok">Boat crossing Day 29</td></tr><tr><td><b>6</b></td><td>Entry level</td><td class="bad">Suspected purpose, untested</td></tr><tr><td><b>0</b></td><td>Full drain</td><td class="bad">Untested</td></tr></tbody></table></div>
    <h3>Pump system</h3><p class="small">Control panel picks the source; the pump lever sets flow direction; the tank switch changes tank. Reserve tank for larger amounts, powered from the Boiler Room.</p><div class="strip">${["P068", "P069", "P070", "P071", "P072", "P073", "P074", "P075", "P076", "P077"].map(thumb).join("")}</div></div>
    <div class="card"><h3>Schematic (not exact geometry)</h3><pre class="small" style="white-space:pre-wrap">Estate surface
 ├─ Foundation elevator → Foundation basement (accessed)
 │    └─ dark brick patch (P166, unresolved)
 ├─ Fountain, drained + Basement Key → underground
 ├─ Tomb statue route → Reservoir / Gear network
 └─ Boiler-powered red door → upper Gear level

Reservoir / Gear network
  South dock ↔ boat at level 13 ↔ north dock
  Rotating Gear ↔ North Lever → Antechamber (north)
  Sanctum doors (8), route not redrawn
  Mine cart cleared; cliffside exit obstructed
  Concealed entrance, other tunnels: see P126</pre></div></div>
    ${related(["reservoir", "log228", "x-sixoro", "x-sixkey", "x-docks", "t-six", "pump"])}`;
  P.progress = () => {
    const t = GEN.trackers;
    const tab = rows => `<div class="tw"><table><thead><tr>${rows[0].map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.slice(1).map(r => `<tr>${r.map(c => `<td>${linkPhotos(esc(c))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    return `<h3>Permanent progress</h3><div class="card">${tab(t.permanent_progress)}</div><h3>Open leads (your tracker)</h3><div class="card">${tab(t.open_leads)}</div>`;
  };
  const related = ids => `<h3>Related</h3><div class="entries">${ids.filter(id => ENTRY[id]).map(id => entryCard(ENTRY[id])).join("")}</div>`;

  // clock checks
  function clockCheck() {
    const raw = $$("[data-clock]").map(i => i.value.trim());
    const T = raw.map(v => { const m = v.match(/^(\d{1,2}):(\d{2})$/); return m ? { h: +m[1], m: +m[2], s: v.replace(":", "") } : null; });
    $$("[data-face]").forEach((svg, i) => {
      const t = T[i]; const a = t ? ((t.h % 12) + t.m / 60) * 30 : 0, b = t ? t.m * 6 : 0;
      const hand = (ang, len, w) => { const r = (ang - 90) * Math.PI / 180; return `<line x1="50" y1="50" x2="${50 + len * Math.cos(r)}" y2="${50 + len * Math.sin(r)}" stroke="#fff" stroke-width="${w}" stroke-linecap="round"/>`; };
      svg.innerHTML = `<circle cx="50" cy="50" r="44" fill="rgba(0,0,0,.25)" stroke="${BP.clockNotes[i][0].startsWith("Red") ? "#ff8a80" : "#8fc1ff"}" stroke-width="4"/>${[...Array(12)].map((_, k) => { const r = (k * 30 - 90) * Math.PI / 180; return `<circle cx="${50 + 36 * Math.cos(r)}" cy="${50 + 36 * Math.sin(r)}" r="2" fill="#fff"/>`; }).join("")}${t ? hand(a, 22, 4) + hand(b, 32, 2.5) : ""}`;
    });
    const ok = T.every(Boolean), out = [];
    const rule = (good, text, red) => out.push(red ? `<li class="muted">${good ? "✓ holds" : "↯ broken"} · ${text}: printed red, the winning order breaks it</li>` : `<li class="${good ? "ok" : "bad"}">${good ? "✓" : "✗"} ${text}</li>`);
    if (!ok) { $("#crules").innerHTML = `<li class="bad">Write every time as H:MM.</li>`; return; }
    const str = T.map(t => t.s), mins = T.map(t => t.h * 60 + t.m);
    rule(new Set(str).size === 8, "1 · Each clock set to a different time");
    rule(T.filter(t => t.m === 0).length === 5, `2 · Five clocks end on the hour (${T.filter(t => t.m === 0).length})`);
    rule(new Set(str[2]).size === str[2].length, "3 · Clock 3 has all different numbers", true);
    rule(str[4].includes("7") && str[2].includes("7"), "4 · Clock 4's neighbours (3 and 5) both contain a 7");
    rule(T[4].m !== 0, "5 · Clock 5 not on the hour", true);
    rule(str.every(s => !/[1234]/.test(s)), "6 · No clock contains 1, 2, 3 or 4");
    rule(str.some((s, i) => i !== 6 && s === [...str[6]].reverse().join("")), "7 · Clock 7 is another clock's digits reversed");
    rule(mins.every((m, i) => !i || m > mins[i - 1]), "8 · Times go up in ascending order (handwritten red)");
    $("#crules").innerHTML = out.join("");
  }

  // drawings grid
  function extraLetter(a, b) {
    a = (a || "").toUpperCase().trim(); b = (b || "").toUpperCase().trim();
    if (!a || !b || Math.abs(a.length - b.length) !== 1) return "";
    const [s, l] = a.length < b.length ? [a, b] : [b, a];
    for (let i = 0; i < l.length; i++) if (l.slice(0, i) + l.slice(i + 1) === s) return l[i];
    return "";
  }
  function drawGrid() {
    const g = $("#dgrid"); if (!g) return;
    let h = `<div></div>${COLS.map(c => `<div class="h">${c}</div>`).join("")}`;
    for (let r = 9; r >= 1; r--) {
      h += `<div class="h">${r}</div>` + COLS.map(c => {
        const d = S.draw[c + r]; const x = d ? extraLetter(d.a, d.b) : "";
        return `<button type="button" data-dcell="${c + r}" class="${d ? "has" : ""}">${d ? `<b>${x || "?"}</b>${esc(d.room || "")}` : `<span class="muted">${c + r}</span>`}</button>`;
      }).join("");
    }
    g.innerHTML = h;
    const m1 = [], m2 = [];
    for (let r = 9; r >= 1; r--) for (const c of COLS) { const d = S.draw[c + r]; if (d) m1.push(extraLetter(d.a, d.b) || "?"); }
    for (let r = 1; r <= 9; r++) for (const c of COLS) { const d = S.draw[c + r]; if (d) m2.push(extraLetter(d.a, d.b) || "?"); }
    $("#dmsg1").textContent = m1.join(" "); $("#dmsg2").textContent = m2.join(" ");
  }

  // ---- journal / people / photos / notes ----
  V.journal = () => `<div class="sec-h"><h2>Journal</h2><span class="muted small">Day by day, Days 1–32 (Days 15–28 approximate). Tap a photo to open it.</span></div>
    <div class="card">${BP.journal.map(j => `<div class="jday"><div class="d"><small>Day${j.d.includes("–") ? "s" : ""}</small>${esc(j.d)}</div><div><h3 style="margin-top:0">${esc(j.t)}</h3><p>${esc(j.b)}</p>${BP.layouts.filter(l => j.p.includes(l.photo)).map(l => `<a class="chip" href="#map/${l.id}">▦ ${esc(l.label)} on the map</a>`).join("")}<div class="strip">${j.p.map(thumb).join("")}</div></div></div>`).join("")}</div>
    <h2>Your words</h2><div class="card"><h3 style="margin-top:0">Earlier</h3><div class="quotes">${BP.quotes.early.map(q => `<p>“${esc(q)}”</p>`).join("")}</div><h3>Day 32, in order</h3><div class="quotes">${BP.quotes.day32.map(q => `<p>“${esc(q)}”</p>`).join("")}</div></div>`;
  V.people = () => `<div class="sec-h"><h2>People</h2></div><div class="card tw"><table><tbody>${BP.people.map(p => `<tr><th style="width:28%">${esc(p[0])}</th><td>${linkPhotos(esc(p[1]))}</td></tr>`).join("")}</tbody></table></div>
    <div class="grid2"><div><h2>Timeline</h2><div class="card"><ul class="tl">${BP.timeline.map(t => `<li><b>${esc(t[0])}</b><div>${esc(t[1])}</div><div class="small muted">${linkPhotos(esc(t[2]))}</div></li>`).join("")}</ul></div></div>
    <div><h2>Swim Bird ledger</h2><div class="card tw"><table><thead><tr><th>Date</th><th>Borrower</th></tr></thead><tbody>${BP.ledger.map(l => `<tr><td class="mono">${esc(l[0])}</td><td>${esc(l[1])}</td></tr>`).join("")}</tbody></table><div class="strip">${thumb("P084")}</div></div>
    <h2>Passport</h2><div class="card small"><p>${ENTRY.passport.body.replace(/<\/?p>/g, "")}</p><div class="strip">${["P149", "P150", "P045"].map(thumb).join("")}</div></div></div></div>
    <h2>Lore and visions</h2><div class="entries">${BP.entries.filter(e => ["Lore", "Vision", "People"].includes(e.cat)).map(e => entryCard(e)).join("")}</div>`;
  let phDay = "";
  V.photos = () => {
    const groups = [...new Set(GEN.photos.map(p => p.day))];
    return `<div class="sec-h"><h2>Photos</h2><span class="muted small">All ${PHOTO_IDS.length} original photos, unmodified. Tap one to open it, zoom, and see what it's linked to.</span></div>
    <div class="days">${["", ...groups].map(g => `<button type="button" data-phday="${g}" aria-pressed="${phDay === g}"><b>${g || "All"}</b>${g ? "Day" : "photos"}</button>`).join("")}</div>
    <div class="gallery" id="gallery"></div>`;
  };
  function drawGallery() {
    const q = (F.q || "").toLowerCase();
    const list = GEN.photos.filter(p => (!phDay || p.day === phDay) && (!q || (p.id + " " + PH[p.id].title + " day " + p.day).toLowerCase().includes(q)));
    $("#gallery").innerHTML = list.map(p => `<button type="button" class="ph" data-photo="${p.id}"><img loading="lazy" src="img/t/${p.id}.jpg" alt=""><span><b>${p.id} · Day ${esc(p.day)}</b>${esc(PH[p.id].title)}</span></button>`).join("") || `<p class="muted">No photo matches.</p>`;
  }
  V.notes = () => `<div class="sec-h"><h2>Original notes</h2><span class="muted small">Your six notes and the README exactly as in the archive, plus the four trackers. Nothing here is edited; this is the safety net under everything else on the page.</span></div>
    <div class="toc">${GEN.notes.map((n, i) => `<a class="chip" href="#notes" data-jump="n${i}">${esc(n.title)}</a>`).join("")}<a class="chip" href="#notes" data-jump="trk">Trackers</a></div>
    ${GEN.notes.map((n, i) => `<article class="card notes-doc" id="n${i}" style="margin-bottom:14px">${n.html}<p class="small muted">File: <a href="archive/${esc(n.file)}" download>${esc(n.file)}</a></p></article>`).join("")}
    <article class="card notes-doc" id="trk"><h2>Trackers</h2>${Object.entries(GEN.trackers).map(([k, rows]) => `<h3>${esc(k.replace(/_/g, " "))} <a class="small" href="archive/${k}.csv" download>CSV</a></h3><div class="tw"><table><thead><tr>${rows[0].map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.slice(1).map(r => `<tr>${r.map(c => `<td>${linkPhotos(esc(c))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`).join("")}
    <p class="small muted">Also in the archive: <a href="archive/photo_index.csv" download>photo_index.csv</a>. Not included here: the archive's own START_HERE.html viewer and checksums file (this page replaces them; all 166 photos matched their checksums when imported).</p></article>`;

  // ---- lightbox ----
  let lbId = null, lbRef = false;
  function openPhoto(id) {
    if (!PH[id]) return;
    lbId = id; lbRef = false;
    const p = PH[id];
    $("#lb").hidden = false; document.body.style.overflow = "hidden";
    $("#lb-t").textContent = `${id} · Day ${p.day} · ${p.title}`;
    $("#lb-pic").src = `img/${id}.jpg`; $("#lb-pic").alt = p.title;
    $("#lb-open").href = `img/${id}.jpg`;
    $("#lb-ref").hidden = !p.ref; $("#lb-ref").classList.remove("on");
    $("#lb-img").classList.remove("zoom");
    const used = BP.entries.filter(e => e.photos.includes(id) || e.body.includes(id));
    const lay = BP.layouts.find(l => l.photo === id);
    $("#lb-foot").innerHTML = `${p.orig ? `<span class="mono small">${esc(p.orig)}</span> · ` : ""}${lay ? `<a class="chip" href="#map/${lay.id}">▦ Show this layout on the map</a>` : ""}${used.map(e => `<a class="chip" href="#casebook/${e.id}">${esc(e.title)}</a>`).join("") || (lay ? "" : "Not cited by a casebook entry.")}`;
  }
  function closePhoto() { $("#lb").hidden = true; document.body.style.overflow = ""; lbId = null; if (location.hash.startsWith("#photo/")) history.replaceState(null, "", "#" + (lastTab || "overview")); }
  function stepPhoto(d) { if (!lbId) return; const i = PHOTO_IDS.indexOf(lbId); openPhoto(PHOTO_IDS[(i + d + PHOTO_IDS.length) % PHOTO_IDS.length]); }
  $("#lb-x").onclick = closePhoto;
  $("#lb-prev").onclick = () => stepPhoto(-1); $("#lb-next").onclick = () => stepPhoto(1);
  $("#lb-zoom").onclick = $("#lb-pic").onclick = () => $("#lb-img").classList.toggle("zoom");
  $("#lb-ref").onclick = () => {
    const p = PH[lbId]; if (!p.ref) return;
    lbRef = !lbRef; $("#lb-ref").classList.toggle("on", lbRef);
    $("#lb-pic").src = lbRef ? p.ref[0].src : `img/${lbId}.jpg`;
  };
  $("#lb").addEventListener("click", e => { if (e.target.id === "lb" || e.target.id === "lb-img") closePhoto(); });
  document.addEventListener("keydown", e => {
    if ($("#lb").hidden) return;
    if (e.key === "Escape") closePhoto(); else if (e.key === "ArrowLeft") stepPhoto(-1); else if (e.key === "ArrowRight") stepPhoto(1);
  });

  // ---- router ----
  let lastTab = "overview";
  function route() {
    const h = decodeURIComponent(location.hash.slice(1)) || "overview";
    if (h.startsWith("photo/")) { if (!main.innerHTML) render(lastTab); openPhoto(h.slice(6)); return; }
    if (!$("#lb").hidden) { $("#lb").hidden = true; document.body.style.overflow = ""; }
    const [tab, ...rest] = h.split("/");
    render(V[tab] ? tab : "overview", rest.join("/"));
  }
  function render(tab, arg) {
    lastTab = tab;
    $$("#tabs a").forEach(a => { if (a.dataset.tab === tab) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    const focus = tab === "casebook" && arg && ENTRY[arg] ? arg : null;
    if (focus) { F.st = ""; F.cat = ""; F.room = ""; F.day = ""; }
    main.innerHTML = V[tab](arg);
    if (tab === "casebook") drawEntries(focus);
    if (tab === "photos") drawGallery();
    if (tab === "puzzles" && $("#clocks")) clockCheck();
    if (tab === "puzzles") drawGrid();
    if (tab === "map") { const d = $("#days [aria-pressed=true]"); if (d) d.parentNode.scrollLeft = d.offsetLeft - 40; }
    if (!focus && !(tab === "map" && arg)) window.scrollTo(0, 0);
    const a = $(`#tabs a[data-tab="${tab}"]`); if (a) a.scrollIntoView({ block: "nearest", inline: "center" });
  }

  // ---- events ----
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-photo],[data-room],[data-cell],[data-place],[data-layout],[data-ug],[data-fst],[data-filter-st],[data-phday],[data-jump],[data-dcell],[data-clear-sel],#freset,#exp,#wipe,#cwin,#cfail,#ddel");
    if (!t) return;
    if (t.dataset.photo) { e.preventDefault(); openPhoto(t.dataset.photo); return; }
    if (t.dataset.room !== undefined && !t.dataset.cell) { e.preventDefault(); closePhoto(); Object.assign(F, { st: "", cat: "", day: "", room: t.dataset.room }); location.hash === "#casebook" ? render("casebook") : (location.hash = "#casebook"); return; }
    if (t.dataset.filterSt) { e.preventDefault(); Object.assign(F, { st: t.dataset.filterSt, cat: "", room: "", day: "" }); location.hash === "#casebook" ? render("casebook") : (location.hash = "#casebook"); return; }
    if (t.dataset.cell) { mapSel = mapSel === t.dataset.cell ? null : t.dataset.cell; rerenderMap(); return; }
    if (t.dataset.place) { mapSel = "@" + t.dataset.place; rerenderMap(); return; }
    if (t.dataset.clearSel !== undefined) { mapSel = null; rerenderMap(); return; }
    if (t.dataset.layout) { mapLayout = t.dataset.layout; mapSel = null; history.replaceState(null, "", "#map/" + mapLayout); rerenderMap(); return; }
    if (t.dataset.ug) { ugSel = ugSel === String(t.dataset.ug) ? null : String(t.dataset.ug); rerenderMap(); return; }
    if (t.dataset.fst !== undefined) { F.st = t.dataset.fst; $$("[data-fst]").forEach(b => b.classList.toggle("on", b.dataset.fst === F.st)); drawEntries(); return; }
    if (t.dataset.phday !== undefined) { phDay = t.dataset.phday; $$("[data-phday]").forEach(b => b.setAttribute("aria-pressed", b.dataset.phday === phDay)); drawGallery(); return; }
    if (t.dataset.jump) { e.preventDefault(); $("#" + t.dataset.jump).scrollIntoView({ behavior: "smooth" }); return; }
    if (t.dataset.dcell) { const d = S.draw[t.dataset.dcell] || {}; $("#dcell").value = t.dataset.dcell; $("#droom").value = d.room || ""; $("#da").value = d.a || ""; $("#db").value = d.b || ""; $("#da").focus(); return; }
    if (t.id === "freset") { Object.assign(F, { st: "", cat: "", room: "", day: "" }); $("#q").value = ""; F.q = ""; render("casebook"); return; }
    if (t.id === "cwin" || t.id === "cfail") { const v = t.id === "cwin" ? BP.clockWin : BP.clockFail; $$("[data-clock]").forEach((i, k) => i.value = v[k]); clockCheck(); return; }
    if (t.id === "ddel") { const c = $("#dcell").value.toUpperCase().trim(); delete S.draw[c]; save(); drawGrid(); return; }
    if (t.id === "exp") { const b = new Blob([JSON.stringify(S, null, 1)], { type: "application/json" }); const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "blue-prince-marks.json"; a.click(); return; }
    if (t.id === "wipe") { if (confirm("Reset every status, note and drawing pair you saved here?")) { localStorage.removeItem(KEY); location.reload(); } return; }
  });
  function rerenderMap() {
    const y = window.scrollY, dx = $("#days") ? $("#days").scrollLeft : 0;
    main.innerHTML = V.map();
    $("#days").scrollLeft = dx; window.scrollTo(0, y);
    const d = $("#days [aria-pressed=true]"), box = $("#days");
    if (d && (d.offsetLeft < box.scrollLeft || d.offsetLeft + d.offsetWidth > box.scrollLeft + box.clientWidth)) box.scrollLeft = d.offsetLeft - 40;
    if (mapSel && innerWidth <= 900) $("#panel").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  document.addEventListener("change", e => {
    const t = e.target;
    if (t.dataset.st) { if (t.value === ENTRY[t.dataset.st].status) delete S.st[t.dataset.st]; else S.st[t.dataset.st] = t.value; save(); const c = t.closest(".entry"); c.querySelector(".pill").outerHTML = pill(t.value); return; }
    if (t.id === "fcat") { F.cat = t.value; drawEntries(); }
    if (t.id === "froom") { F.room = t.value; drawEntries(); }
    if (t.id === "fday") { F.day = t.value; drawEntries(); }
    if (t.id === "imp" && t.files[0]) { t.files[0].text().then(x => { const d = JSON.parse(x); S = { st: d.st || {}, note: d.note || {}, draw: d.draw || S.draw }; save(); route(); }).catch(() => alert("That file isn't a marks export.")); }
    if (t.dataset.clock !== undefined) clockCheck();
  });
  document.addEventListener("input", e => {
    const t = e.target;
    if (t.dataset.note) { if (t.value) S.note[t.dataset.note] = t.value; else delete S.note[t.dataset.note]; save(); }
    if (t.dataset.clock !== undefined) clockCheck();
  });
  document.addEventListener("submit", e => {
    if (e.target.id !== "dform") return;
    e.preventDefault();
    const c = $("#dcell").value.toUpperCase().trim();
    if (!/^[A-E][1-9]$/.test(c)) { $("#dcell").focus(); return; }
    S.draw[c] = { a: $("#da").value.trim().toUpperCase(), b: $("#db").value.trim().toUpperCase(), room: $("#droom").value.trim() };
    save(); drawGrid();
  });
  let qt;
  $("#q").addEventListener("input", e => {
    clearTimeout(qt);
    qt = setTimeout(() => {
      F.q = e.target.value;
      if (lastTab === "photos") drawGallery();
      else if (lastTab !== "casebook") { location.hash = "#casebook"; }
      else drawEntries();
    }, 180);
  });
  window.addEventListener("hashchange", route);
  route();
})();
