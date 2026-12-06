/* Walks the Blue Prince casebook (blue-prince/) on a phone and a desktop: every tab, every map layout,
   a room panel, the underground hotspots, casebook filters and search, the lightbox, the clock checker
   and the drawings grid. Fails on page errors, missing images, or a page wider than the screen.
   Usage: node tools/ui/blueprince-walk.js [--shots <dir>] */
"use strict";
const { serve, launch } = require("./serve");
const path = require("path");
const shotDir = (i => i > 0 ? process.argv[i + 1] : null)(process.argv.indexOf("--shots"));
const issues = [];
const fail = m => { issues.push(m); console.log("  ✗ " + m); };

(async () => {
  const srv = await serve(), browser = await launch();
  const base = `http://127.0.0.1:${srv.address().port}/blue-prince/`;
  for (const [label, vp] of [["phone", { width: 390, height: 844 }], ["desktop", { width: 1366, height: 900 }]]) {
    console.log(label);
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1 });
    const p = await ctx.newPage();
    await p.route("**/fonts.googleapis.com/**", r => r.fulfill({ status: 200, contentType: "text/css", body: "" }));
    p.on("pageerror", e => fail(`${label}: page error ${e.message}`));
    p.on("console", m => { if (m.type() === "error" && !/Failed to load resource/i.test(m.text())) fail(`${label}: console ${m.text()}`); });
    p.on("response", r => { if (r.status() >= 400 && r.url().startsWith(base)) fail(`${label}: ${r.status()} ${r.url()}`); });
    const wide = async where => { const w = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (w > 1) fail(`${label}: ${where} is ${w}px wider than the screen`); };
    const shot = async n => { if (shotDir) await p.screenshot({ path: path.join(shotDir, `${label}-${n}.png`) }); };

    for (const tab of ["overview", "map", "casebook", "puzzles", "journal", "people", "photos", "notes"]) {
      await p.goto(base + "#" + tab); await p.waitForTimeout(150);
      const txt = await p.$eval("#main", m => m.textContent.length);
      if (txt < 200) fail(`${label}: ${tab} looks empty`);
      await wide(tab); await shot(tab);
    }
    // casebook counts
    await p.goto(base + "#casebook");
    const n = await p.$$eval(".entry", x => x.length);
    console.log(`  casebook: ${n} cards`);
    if (n < 100) fail(`${label}: only ${n} casebook cards`);
    await p.click('[data-fst="link"]');
    const links = await p.$$eval(".entry", x => x.length);
    if (links < 10) fail(`${label}: ${links} inference cards`);
    await p.fill("#q", "rubies"); await p.waitForTimeout(400);
    const hits = await p.$$eval(".entry", x => x.length);
    await p.click("#freset");
    await p.fill("#q", "1128"); await p.waitForTimeout(400);
    const code = await p.$$eval(".entry", x => x.length);
    if (!code) fail(`${label}: search 1128 finds nothing`);
    console.log(`  search: rubies(inference filter) ${hits}, 1128 ${code}`);
    await p.fill("#q", ""); await p.click("#freset");
    // status override persists
    await p.selectOption('select[data-st="gearlock"]', "solved");
    await p.reload(); await p.waitForTimeout(200);
    const kept = await p.$eval('select[data-st="gearlock"]', s => s.value);
    if (kept !== "solved") fail(`${label}: status override not kept`);
    await p.selectOption('select[data-st="gearlock"]', "open");

    // map: every layout, a room, a place, a hotspot
    await p.goto(base + "#map");
    const ids = await p.$$eval("[data-layout]", b => b.map(x => x.dataset.layout));
    for (const id of ids) {
      await p.click(`[data-layout="${id}"]`);
      const cells = await p.$$eval("button.cell", x => x.length);
      if (cells < 4) fail(`${label}: layout ${id} has ${cells} rooms`);
    }
    console.log(`  map: ${ids.length} layouts`);
    await p.click('[data-layout="d29"]');
    await p.click('[data-cell="B6"]');
    const panel = await p.$eval("#panel h2", h => h.textContent);
    if (panel !== "Foundation") fail(`${label}: B6 on Day 29 shows ${panel}`);
    await shot("map-room");
    await p.click('[data-cell="R46"]');
    await p.click('.hot[data-ug="8"]');
    if (!(await p.$("#ugnote .card"))) fail(`${label}: underground hotspot shows nothing`);
    await p.click('[data-place="Reservoir"]');
    await wide("map with panel");

    // lightbox
    await p.goto(base + "#photo/P126");
    if (await p.$eval("#lb", x => x.hidden)) fail(`${label}: lightbox did not open`);
    await p.keyboard.press("ArrowRight");
    const t = await p.$eval("#lb-t", x => x.textContent);
    if (!t.startsWith("P127")) fail(`${label}: next photo is ${t}`);
    await p.keyboard.press("Escape");
    await p.goto(base + "#photo/P098");
    if (await p.$eval("#lb-ref", x => x.hidden)) fail(`${label}: no enhanced copy for P098`);
    await p.click("#lb-ref"); await p.waitForTimeout(200);
    await shot("lightbox");
    await p.click("#lb-x");

    // puzzles
    await p.goto(base + "#puzzles/clock");
    const bad = await p.$$eval("#crules li.bad", x => x.length);
    if (bad) fail(`${label}: winning clock order fails ${bad} blue rules`);
    await p.click("#cfail");
    const bad2 = await p.$$eval("#crules li.bad", x => x.length);
    if (!bad2) fail(`${label}: failed clock order passes every rule`);
    await shot("clock");
    await p.goto(base + "#puzzles/drawings");
    const msg = await p.$eval("#dmsg1", x => x.textContent);
    if (!msg.includes("T")) fail(`${label}: drawings message missing T (${msg})`);
    await p.fill("#dcell", "A5"); await p.fill("#da", "TAG"); await p.fill("#db", "STAG"); await p.click("#dform [type=submit]");
    const msg2 = await p.$eval("#dmsg1", x => x.textContent);
    if (!msg2.includes("S")) fail(`${label}: TAG/STAG did not give S (${msg2})`);
    for (const s of ["keys", "music", "maths", "safes", "reservoir", "progress"]) { await p.goto(base + "#puzzles/" + s); await wide("puzzles " + s); }
    // images on the photos tab load
    await p.goto(base + "#photos"); await p.waitForTimeout(300);
    const broken = await p.$$eval("#gallery img", im => im.filter(i => i.complete && i.naturalWidth === 0).length);
    if (broken) fail(`${label}: ${broken} broken thumbnails`);
    await ctx.close();
  }
  // hub tile
  const ctx = await browser.newContext(); const p = await ctx.newPage();
  await p.route("**/api.scryfall.com/**", r => r.fulfill({ status: 404, body: "" }));
  await p.goto(`http://127.0.0.1:${srv.address().port}/`);
  if (!(await p.$('a.tile[href="blue-prince/"]'))) fail("hub: no Blue Prince tile");
  await browser.close(); srv.close();
  console.log(issues.length ? `${issues.length} issue(s)` : "all good");
  process.exit(issues.length ? 1 : 0);
})();
