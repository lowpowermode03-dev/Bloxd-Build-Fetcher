# Changed — Bundle Modifications Report (Part 094 / 140)

- **Updated at**: `2026-12-30T21:02 JST`
- **Part**: `94 / 140` (**393** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 093](part-093.md) · [Part 095 →](part-095.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (damc28.c01b215b → sc9uua.5741bbec · continued)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (344 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2)

#### 230. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3014-L3015` → after: `L3014-L3015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3014-L3015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3014-L3015) · [Before (L3014-L3015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3014-L3015)

```diff
-         const sw = (0, zs.e)(ww);
-         return (0, zs.h)(xw.next, ww) || xw.lines.some((ww => {
+         const dm = (0, Sd.c)(mm);
+         return (0, Sd.d)(Um.next, mm) || Um.lines.some((mm => {
```

#### 231. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3039` → after: `L3039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3039) · [Before (L3039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3039)

```diff
-         const xw = this.pickNext((0, zs.e)(dw.from), (ww => (0, zs.h)(ww, dw.from)));
+         const Um = this.pickNext((0, Sd.c)(Hm.from), (mm => (0, Sd.d)(mm, Hm.from)));
```

#### 232. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3045` → after: `L3045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3045) · [Before (L3045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3045)

```diff
-         if (null !== sw && ww < sw.endMs && (0, zs.h)(sw.to, xw)) return;
+         if (null !== dm && mm < dm.endMs && (0, Sd.d)(dm.to, Um)) return;
```

#### 233. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3061` → after: `L3061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3061) · [Before (L3061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3061)

```diff
-         this.api = ww, this.localPlayerId = dw, this.juice = xw, this.tracker = sw, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this … [truncated]
+         this.api = mm, this.localPlayerId = Hm, this.juice = Um, this.tracker = dm, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this … [truncated]
```

#### 234. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3064` → after: `L3064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3064) · [Before (L3064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3064)

```diff
-         const dw = "active" === ww[0] ? `${ww[1]}|${ww[3]}|${ww[4]}|${ww[5]}|${ww[6]}` : "";
+         const Hm = "active" === mm[0] ? `${mm[1]}|${mm[3]}|${mm[4]}|${mm[5]}|${mm[6]}` : "";
```

#### 235. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3092` → after: `L3092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3092) · [Before (L3092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3092)

```diff
-         for (let Kw = 0; Kw < ww.length; Kw += 4) dw.add(`${ww[Kw]},${ww[Kw+1]},${ww[Kw+2]}`);
+         for (let xm = 0; xm < mm.length; xm += 4) Hm.add(`${mm[xm]},${mm[xm+1]},${mm[xm+2]}`);
```

#### 236. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3098` → after: `L3098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3098) · [Before (L3098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3098)

```diff
-           const ww = `${sw[Kw]},${sw[Kw+1]},${sw[Kw+2]}`;
+           const mm = `${dm[xm]},${dm[xm+1]},${dm[xm+2]}`;
```

#### 237. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3108` → after: `L3108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3108) · [Before (L3108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3108)

```diff
-         } = this, sw = new Gx.j, Kw = new Set, ow = [], vw = [];
+         } = this, dm = new EU.o, xm = new Set, Am = [], Dm = [];
```

#### 238. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3111-L3112` → after: `L3111-L3112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3111-L3112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3111-L3112) · [Before (L3111-L3112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3111-L3112)

```diff
-           const [xw, Sw, Cw, Hw] = [ww[Ww], ww[Ww + 1], ww[Ww + 2], ww[Ww + 3]], bw = this.api.getBlockId(xw, Sw, Cw), mw = `${xw},${Sw},${Cw}`, Dw = rx(this.blockIds[Hw], bw);
-           !Dw && lx(bw) ? sw.add(xw, Sw, Cw, Qx(dw[Hw]), Gx.g, (0, Rx.g)(dw[Hw])) : Dw ? this.open.has(mw) && ow.push(this.filledCell(Ww)) : sw.add(xw, Sw, Cw, Gx.f, Gx.e), Dw || Ow++, !Dw && this.api.isBlockInLoadedChunk(xw, Sw, Cw) && (Kw.add(mw), vw.push(xw, Sw, Cw, lx(bw) ? 0 … [truncated]
+           const [Um, Lm, Fm, hm] = [mm[Pm], mm[Pm + 1], mm[Pm + 2], mm[Pm + 3]], bm = this.api.getBlockId(Um, Lm, Fm), am = `${Um},${Lm},${Fm}`, km = uU(this.blockIds[hm], bm);
+           !km && TU(bm) ? dm.add(Um, Lm, Fm, SU(Hm[hm]), EU.l, (0, rU.h)(Hm[hm])) : km ? this.open.has(am) && Am.push(this.filledCell(Pm)) : dm.add(Um, Lm, Fm, EU.h, EU.e), km || Bm++, !km && this.api.isBlockInLoadedChunk(Um, Lm, Fm) && (xm.add(am), Dm.push(Um, Lm, Fm, TU(bm) ? 0 … [truncated]
```

#### 239. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3117` → after: `L3117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3117) · [Before (L3117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3117)

```diff
-           lx(this.api.getBlockId(ww, dw, Kw)) || sw.add(ww, dw, Kw, Gx.f, Gx.e)
+           TU(this.api.getBlockId(mm, Hm, xm)) || dm.add(mm, Hm, xm, EU.h, EU.e)
```

#### 240. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3144` → after: `L3144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3144) · [Before (L3144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3144)

```diff
-         this.outline.show(null !== (ww = this.aimed) && void 0 !== ww ? ww : this.nextCell.QD(this.lastFilled))
+         this.outline.show(null !== (mm = this.aimed) && void 0 !== mm ? mm : this.nextCell.Mk(this.lastFilled))
```

#### 241. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3150` → after: `L3150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3150) · [Before (L3150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3150)

```diff
-         this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === xw ? null : xw.position), this.outline.show(null !== (dw = this.aimed) && void 0 !== dw ? dw : this.nextCell.get())
+         this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === Um ? null : Um.position), this.outline.show(null !== (Hm = this.aimed) && void 0 !== Hm ? Hm : this.nextCell.get())
```

#### 242. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3171` → after: `L3171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3171) · [Before (L3171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3171)

```diff
-           const Ow = ww.Lk(dw),
+           const Bm = mm.uE(Hm),
```

#### 243. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3209` → after: `L3209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3209) · [Before (L3209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3209)

```diff
-         this.sent || Ow.c.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
+         this.sent || Bm.d.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
```

#### 244. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3212-L3213` → after: `L3212-L3213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3212-L3213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3212-L3213) · [Before (L3212-L3213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3212-L3213)

```diff
-     var KK = xw(4770),
-       oK = xw(65590);
+     var Hx = Um(4714),
+       Ux = Um(66039);
```

#### 245. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3221-L3222` → after: `L3221-L3222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3221-L3222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3221-L3222) · [Before (L3221-L3222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3221-L3222)

```diff
-         minLifeTime: .3 / oK.e,
-         maxLifeTime: .55 / oK.e,
+         minLifeTime: .3 / Ux.d,
+         maxLifeTime: .55 / Ux.d,
```

#### 246. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3228` → after: `L3228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3228) · [Before (L3228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3228)

```diff
-         gravity: [0, -14 * oK.e * oK.e, 0],
+         gravity: [0, -14 * Ux.d * Ux.d, 0],
```

#### 247. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3238` → after: `L3238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3238) · [Before (L3238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3238)

```diff
-         blendMode: KK.b.Standard
+         blendMode: Hx.d.Standard
```

#### 248. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3245-L3246` → after: `L3245-L3246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3245-L3246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3245-L3246) · [Before (L3245-L3246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3245-L3246)

```diff
-       minLifeTime: .5 / oK.e,
-       maxLifeTime: .9 / oK.e,
+       minLifeTime: .5 / Ux.d,
+       maxLifeTime: .9 / Ux.d,
```

#### 249. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3252` → after: `L3252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3252) · [Before (L3252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3252)

```diff
-       gravity: [0, 2 * oK.e * oK.e, 0],
+       gravity: [0, 2 * Ux.d * Ux.d, 0],
```

#### 250. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3261` → after: `L3261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3261) · [Before (L3261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3261)

```diff
-       blendMode: KK.b.OneOne
+       blendMode: Hx.d.OneOne
```

#### 251. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3270` → after: `L3270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3270) · [Before (L3270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3270)

```diff
-             const ww = `${Kw},${ow},${vw}`;
+             const mm = `${xm},${Am},${Dm}`;
```

#### 252. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3312` → after: `L3312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3312) · [Before (L3312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3312)

```diff
-       const xw = (0, Ww.j)(Lx, dw.getView()),
+       const Um = (0, Pm.h)(GU, Hm.getView()),
```

#### 253. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3318` → after: `L3318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3318) · [Before (L3318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3318)

```diff
-         } = (0, Ow.o)(["isTouchScreen"]),
+         } = (0, Bm.l)(["isTouchScreen"]),
```

#### 254. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3322` → after: `L3322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3322) · [Before (L3322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3322)

```diff
-       if ((0, Vw.b)((ww => Hw && !ww.repeat && !(0, Iw.isTypingInInput)() && !(0, mw.q)() && !Kw), (ww => {
+       if ((0, sm.c)((mm => hm && !mm.repeat && !(0, pm.isTypingInInput)() && !(0, am.o)() && !xm), (mm => {
```

#### 255. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3326` → after: `L3326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3326) · [Before (L3326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3326)

```diff
-             return Sw.v[SK].includes(ww) ? dw.rotate : null
+             return Lm.A[Dx].includes(mm) ? Hm.rotate : null
```

#### 256. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3331` → after: `L3331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3331) · [Before (L3331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3331)

```diff
-       return xw.blocked ? tw = "plotsGame:placementOffPlot" : xw.toClear > 0 ? tw = "plotsGame:placementClear" : "placeSpot" !== vw.hint && "placeBuild" !== vw.hint || (tw = null), (0, hw.jsx)(Yw.h, {
+       return Um.blocked ? lm = "plotsGame:placementOffPlot" : Um.toClear > 0 ? lm = "plotsGame:placementClear" : "placeSpot" !== Dm.hint && "placeBuild" !== Dm.hint || (lm = null), (0, Jm.jsx)(Rm.c, {
```

#### 257. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3346` → after: `L3346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3346) · [Before (L3346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3346)

```diff
-             children: [(0, hw.jsxs)(Ys.f, {
+             children: [(0, Jm.jsxs)(kd.d, {
```

#### 258. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3351` → after: `L3351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3351) · [Before (L3351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3351)

```diff
-             }), (0, hw.jsxs)(Ys.P, {
+             }), (0, Jm.jsxs)(kd.N, {
```

#### 259. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3361` → after: `L3361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3361) · [Before (L3361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3361)

```diff
-               children: (0, hw.jsxs)(Ys.m, {
+               children: (0, Jm.jsxs)(kd.h, {
```

#### 260. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3382-L3385` → after: `L3382-L3385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3382-L3385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3382-L3385) · [Before (L3382-L3385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3382-L3385)

```diff
-     var YK = xw(3765),
-       tK = xw(7265),
-       cK = xw(2877),
-       MK = xw(1631);
+     var bx = Um(3734),
+       ax = Um(7279),
+       kx = Um(2755),
+       Rx = Um(1526);
```

#### 261. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3396` → after: `L3396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3396) · [Before (L3396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3396)

```diff
-       const xw = (0, Ww.j)(md, dw.getPlot()),
+       const Um = (0, Pm.h)(aH, Hm.getPlot()),
```

#### 262. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3398` → after: `L3398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3398) · [Before (L3398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3398)

```diff
-         vw = (0, tK.W)(sw);
+         Dm = (0, ax.S)(dm);
```

#### 263. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3412` → after: `L3412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3412) · [Before (L3412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3412)

```diff
-         }, `${Ow},${Sw}`)
+         }, `${Bm},${Lm}`)
```

#### 264. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3428` → after: `L3428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3428) · [Before (L3428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3428)

```diff
-       } = (0, Cw.I)(), Hw = (0, cK.k)("hiddenPlayerNames"), mw = (0, cK.k)("players"), Dw = null === vw ? null : null !== (dw = null === (xw = mw.byId[vw]) || void 0 === xw ? void 0 : xw.cosmetics) && void 0 !== dw ? dw : null, Yw = Sw("plotsGame:plotBannerCoords", {
+       } = (0, Fm.I)(), hm = (0, kx.h)("hiddenPlayerNames"), am = (0, kx.h)("players"), km = null === Dm ? null : null !== (Hm = null === (Um = am.byId[Dm]) || void 0 === Um ? void 0 : Um.cosmetics) && void 0 !== Hm ? Hm : null, Rm = Lm("plotsGame:plotBannerCoords", {
```

#### 265. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3443` → after: `L3443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3443) · [Before (L3443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3443)

```diff
-           children: [null !== Dw && (0, hw.jsx)(YK.e, {
+           children: [null !== km && (0, Jm.jsx)(bx.c, {
```

#### 266. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3445` → after: `L3445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3445) · [Before (L3445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3445)

```diff
-           }), null === Dw && (0, hw.jsx)(tw.b, {
+           }), null === km && (0, Jm.jsx)(lm.d, {
```

#### 267. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3453` → after: `L3453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3453) · [Before (L3453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3453)

```diff
-               name: (0, MK.g)(ow, Hw)
+               name: (0, Rx.f)(Am, hm)
```

#### 268. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3481` → after: `L3481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3481) · [Before (L3481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3481)

```diff
-           Sw = new dK(ww, Kw, Ww, dw), Cw = new ws(ww, Kw), Hw = new jw(ww, Cw), bw = new Ds(ww, Kw, Sw.nextCell), mw = new sK(ww), Dw.push((0, vw.O)((0, ow.createElement)(Hs, {
+           Lm = new wd(mm, xm, Pm, Hm), Fm = new YU(mm, xm), hm = new zm(mm, Fm), bm = new bd(mm, xm, Lm.nextCell), am = new mx(mm), km.push((0, Dm.R)((0, Am.createElement)(Ld, {
```

#### 269. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3502-L3503` → after: `L3502-L3503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3502-L3503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3502-L3503) · [Before (L3502-L3503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3502-L3503)

```diff
-         rb: () => {
-           mw.rb(), Sw.rb(), Cw.rb(), Hw.rb()
+         Rb: () => {
+           am.Rb(), Lm.Rb(), Fm.Rb(), hm.Rb()
```

#### 270. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3524-L3525` → after: `L3524-L3525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3524-L3525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3524-L3525) · [Before (L3524-L3525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3524-L3525)

```diff
-             Sw.qb(ww), Cw.qb(ww)
-           } else "plotsJournal" === ww ? Hw.qb(dw) : "plotsJournalOpen" === ww ? Hw.openFromServer(dw) : "plotsPreviewEnd" === ww ? Cw.endFromServer() : "plotsGuide" === ww ? Ow.receiveGuide(dw) : "plotsGuideDone" === ww && Ow.receiveGuideDone()
+             Lm.ab(mm), Fm.ab(mm)
+           } else "plotsJournal" === mm ? hm.ab(Hm) : "plotsJournalOpen" === mm ? hm.openFromServer(Hm) : "plotsPreviewEnd" === mm ? Fm.endFromServer() : "plotsGuide" === mm ? Bm.receiveGuide(Hm) : "plotsGuideDone" === mm && Bm.receiveGuideDone()
```

#### 271. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3530` → after: `L3530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3530) · [Before (L3530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3530)

```diff
-   65590: (ww, dw, xw) => {
+   66039: (mm, Hm, Um) => {
```

#### 272. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3532` → after: `L3532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3532) · [Before (L3532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3532)

```diff
-       e: () => sw,
+       d: () => dm,
```

#### 273. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3579` → after: `L3579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3579) · [Before (L3579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3579)

```diff
-         const ow = null !== (sw = this.particles) && void 0 !== sw ? sw : this.make(ww, dw, xw);
+         const Am = null !== (dm = this.particles) && void 0 !== dm ? dm : this.make(mm, Hm, Um);
```

#### 274. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3587` → after: `L3587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3587) · [Before (L3587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3587)

```diff
-             texture: null !== (xw = ww.texture) && void 0 !== xw ? xw : ww.soft ? ow : "square_particle",
+             texture: null !== (Um = mm.texture) && void 0 !== Um ? Um : mm.soft ? Am : "square_particle",
```

#### 275. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3632` → after: `L3632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3632) · [Before (L3632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3632)

```diff
-   43338: (ww, dw, xw) => {
+   43625: (mm, Hm, Um) => {
```

#### 276. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3634` → after: `L3634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3634) · [Before (L3634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3634)

```diff
-       c: () => vw,
+       d: () => Dm,
```

#### 277. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3636` → after: `L3636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3636) · [Before (L3636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3636)

```diff
-       i: () => Ww
+       h: () => Pm
```

#### 278. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3647` → after: `L3647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3647) · [Before (L3647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3647)

```diff
-       return sw.set(ww, (null !== (dw = sw.get(ww)) && void 0 !== dw ? dw : 0) + 1), ow(), () => {
+       return dm.set(mm, (null !== (Hm = dm.get(mm)) && void 0 !== Hm ? Hm : 0) + 1), Am(), () => {
```

#### 279. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3661` → after: `L3661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3661) · [Before (L3661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3661)

```diff
-   39644: (ww, dw, xw) => {
+   39801: (mm, Hm, Um) => {
```

#### 280. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3664` → after: `L3665-L3668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3665-L3668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3665-L3668) · [Before (L3664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3664)

```diff
-       F: () => rw,
+       D: () => Tm,
+       G: () => zm,
+       J: () => em,
+       d: () => Pm,
```

#### 281. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3668` → after: `L3671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3671) · [Before (L3668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3668)

```diff
-       k: () => Aw,
+       j: () => om,
```

#### 282. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3671-L3676` → after: `L3674-L3676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3674-L3676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3674-L3676) · [Before (L3671-L3676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3671-L3676)

```diff
-       q: () => aw,
-       t: () => iw,
-       u: () => fw,
-       v: () => hw,
-       y: () => qw,
-       z: () => uw
+       r: () => nm,
+       s: () => Cm,
+       w: () => cm
```

#### 283. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3678` → after: `L3678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3678) · [Before (L3678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3678)

```diff
-     var sw = xw(30);
+     var dm = Um(25);
```

#### 284. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3713` → after: `L3713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3713) · [Before (L3713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3713)

```diff
-         const ww = sw.k.getItem(Sw);
+         const mm = dm.f.getItem(Lm);
```

#### 285. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3720` → after: `L3720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3720) · [Before (L3720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3720)

```diff
-           ..."object" === typeof ww && null !== ww ? ww : {}
+           ..."object" === typeof mm && null !== mm ? mm : {}
```

#### 286. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3731` → after: `L3731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3731) · [Before (L3731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3731)

```diff
-       }, sw.k.setItem(Sw, bw))
+       }, dm.f.setItem(Lm, bm))
```

#### 287. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3735` → after: `L3735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3735) · [Before (L3735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3735)

```diff
-       return "docsOverview" === ww ? ow : "aiHelperOverview" === ww ? vw : mw ? Kw[mw] : []
+       return "docsOverview" === mm ? Am : "aiHelperOverview" === mm ? Dm : am ? xm[am] : []
```

#### 288. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3749` → after: `L3749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3749) · [Before (L3749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3749)

```diff
-           return tw ? tw.name === ww : "welcome" === ww
+           return lm ? lm.name === mm : "welcome" === mm
```

#### 289. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3758` → after: `L3758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3758) · [Before (L3758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3758)

```diff
-       return null !== (dw = Pw(ww).find((dw => fw(ww, dw)))) && void 0 !== dw ? dw : null
+       return null !== (Hm = Km(mm).find((Hm => cm(mm, Hm)))) && void 0 !== Hm ? Hm : null
```

#### 290. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3810` → after: `L3810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3810) · [Before (L3810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3810)

```diff
-       const xw = dw ? ww : mw === ww ? null : mw;
+       const Um = Hm ? mm : am === mm ? null : am;
```

#### 291. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3824` → after: `L3824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3824) · [Before (L3824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3824)

```diff
-   66158: (ww, dw, xw) => {
+   66559: (mm, Hm, Um) => {
```

#### 292. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3826-L3827` → after: `L3826-L3827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3826-L3827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3826-L3827) · [Before (L3826-L3827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3826-L3827)

```diff
-       e: () => vw,
-       g: () => Hw
+       d: () => Dm,
+       h: () => hm
```

#### 293. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3829-L3831` → after: `L3829-L3831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3829-L3831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3829-L3831) · [Before (L3829-L3831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3829-L3831)

```diff
-     var sw = xw(10389),
-       Kw = xw(10419),
-       ow = xw(10431);
+     var dm = Um(10466),
+       xm = Um(10496),
+       Am = Um(10508);
```

#### 294. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3833` → after: `L3833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3833) · [Before (L3833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3833)

```diff
-       Ow = (0, Kw.d)([
+       Bm = (0, xm.e)([
```

#### 295. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3836` → after: `L3836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3836) · [Before (L3836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3836)

```diff
-       Ww = (0, Kw.d)([
+       Pm = (0, xm.e)([
```

#### 296. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3839` → after: `L3839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3839) · [Before (L3839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3839)

```diff
-       Sw = (0, Kw.d)([
+       Lm = (0, xm.e)([
```

#### 297. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3842` → after: `L3842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3842) · [Before (L3842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3842)

```diff
-       Cw = [0, 1, 2, 3].map((ww => (0, Kw.d)((0, Kw.p)([
+       Fm = [0, 1, 2, 3].map((mm => (0, xm.e)((0, xm.m)([
```

#### 298. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3848` → after: `L3848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3848) · [Before (L3848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3848)

```diff
-         kR: dw,
+         jV: Hm,
```

#### 299. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3852-L3853` → after: `L3852-L3853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3852-L3853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3852-L3853) · [Before (L3852-L3853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3852-L3853)

```diff
-       } = sw.m[ww];
-       return void 0 !== dw ? dw : "CentreCross" === xw ? Ow : null !== Kw && void 0 !== Kw && Kw.startsWith("torch") ? Hw.halfblockPlacement === ow.e.side ? Cw[Hw.rot - 1] : Hw.halfblockPlacement === ow.e.top ? Sw : Ww : vw
+       } = dm.k[mm];
+       return void 0 !== Hm ? Hm : "CentreCross" === Um ? Bm : null !== xm && void 0 !== xm && xm.startsWith("torch") ? hm.halfblockPlacement === Am.e.side ? Fm[hm.rot - 1] : hm.halfblockPlacement === Am.e.top ? Lm : Pm : Dm
```

#### 300. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3856` → after: `L3856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3856) · [Before (L3856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3856)

```diff
-   65603: (ww, dw, xw) => {
+   66058: (mm, Hm, Um) => {
```

#### 301. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3858-L3859` → after: `L3858-L3859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3858-L3859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3858-L3859) · [Before (L3858-L3859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3858-L3859)

```diff
-       d: () => Ww,
-       h: () => Ow
+       b: () => Pm,
+       c: () => Bm
```

#### 302. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3861-L3864` → after: `L3861-L3864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3861-L3864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3861-L3864) · [Before (L3861-L3864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3861-L3864)

```diff
-     var sw = xw(10389),
-       Kw = xw(10435),
-       ow = xw(10442);
-     const vw = Kw.n.map((ww => {
+     var dm = Um(10466),
+       xm = Um(10517),
+       Am = Um(10522);
+     const Dm = xm.r.map((mm => {
```

#### 303. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3873-L3874` → after: `L3873-L3874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3873-L3874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3873-L3874) · [Before (L3873-L3874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3873-L3874)

```diff
-       const dw = sw.m[ww];
-       return !!dw && ww !== sw.e && !dw.model && !dw.eb && !1 !== dw.solid && !dw.kR
+       const Hm = dm.k[mm];
+       return !!Hm && mm !== dm.c && !Hm.model && !Hm.zb && !1 !== Hm.solid && !Hm.jV
```

#### 304. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3881` → after: `L3881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3881) · [Before (L3881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3881)

```diff
-         const dw = sw.m[ww];
+         const Hm = dm.k[mm];
```

#### 305. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3885` → after: `L3885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3885) · [Before (L3885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3885)

```diff
-         return this.handles(ww) || Ow(ww) || (0, ow.o)(sw.m[ww])
+         return this.handles(mm) || Bm(mm) || (0, Am.p)(dm.k[mm])
```

#### 306. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3888-L3889` → after: `L3888-L3889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3888-L3889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3888-L3889) · [Before (L3888-L3889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3888-L3889)

```diff
-         let Sw = this.handles(ww(dw, xw + 1, vw)) ? Kw.i : 0;
-         return Kw.n.forEach(((Ww, Cw) => {
+         let Lm = this.handles(mm(Hm, Um + 1, Dm)) ? xm.l : 0;
+         return xm.r.forEach(((Pm, Fm) => {
```

#### 307. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3896-L3897` → after: `L3896-L3897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3896-L3897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3896-L3897) · [Before (L3896-L3897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3896-L3897)

```diff
-             const xw = sw.m[ww];
-             return (0, ow.o)(xw) && (0, ow.l)(xw.meta.rot) === (0 !== Kw.n[dw].dx)
+             const Um = dm.k[mm];
+             return (0, Am.p)(Um) && (0, Am.j)(Um.meta.rot) === (0 !== xm.r[Hm].dx)
```

#### 308. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3899` → after: `L3899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3899) · [Before (L3899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3899)

```diff
-         })), (0, sw.o)((0, Kw.l)(sw.m[Ww].meta.rootName, Sw))
+         })), (0, dm.m)((0, xm.o)(dm.k[Pm].meta.rootName, Lm))
```

#### 309. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3903` → after: `L3903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3903) · [Before (L3903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3903)

```diff
-   43079: (ww, dw, xw) => {
+   43365: (mm, Hm, Um) => {
```

#### 310. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3905` → after: `L3905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3905) · [Before (L3905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3905)

```diff
-       return null === ww || null === dw ? ww === dw : ww[0] === dw[0] && ww[1] === dw[1] && ww[2] === dw[2]
+       return null === mm || null === Hm ? mm === Hm : mm[0] === Hm[0] && mm[1] === Hm[1] && mm[2] === Hm[2]
```

#### 311. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3912-L3913` → after: `L3912-L3913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3912-L3913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3912-L3913) · [Before (L3912-L3913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3912-L3913)

```diff
-       e: () => Kw,
-       h: () => sw
+       c: () => xm,
+       d: () => dm
```

#### 312. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3916` → after: `L3916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3916) · [Before (L3916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3916)

```diff
-   43141: (ww, dw, xw) => {
+   43430: (mm, Hm, Um) => {
```

#### 313. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3934-L3936` → after: `L3934-L3936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3934-L3936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3934-L3936) · [Before (L3934-L3936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3934-L3936)

```diff
-       d: () => sw,
-       h: () => ow,
-       i: () => Kw
+       g: () => dm,
+       k: () => Am,
+       m: () => xm
```

#### 314. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3939` → after: `L3939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3939) · [Before (L3939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3939)

```diff
-   43135: (ww, dw, xw) => {
+   43426: (mm, Hm, Um) => {
```

#### 315. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3943-L3944` → after: `L3943-L3944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3943-L3944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3943-L3944) · [Before (L3943-L3944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3943-L3944)

```diff
-     var sw = xw(43141),
-       Kw = xw(10389);
+     var dm = Um(43430),
+       xm = Um(10466);
```

#### 316. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3953` → after: `L3953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3953) · [Before (L3953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3953)

```diff
-       for (const ow of Object.keys(Kw.q))(0, sw.d)(ow) ? ww.push(ow) : (0, sw.i)(ow) && dw.push(ow), (0, sw.h)(ow) && xw.push(ow), (ow.includes(" Bed Head") || ow.includes(" Strongbed Head")) && vw.push(ow);
+       for (const Am of Object.keys(xm.q))(0, dm.g)(Am) ? mm.push(Am) : (0, dm.m)(Am) && Hm.push(Am), (0, dm.k)(Am) && Um.push(Am), (Am.includes(" Bed Head") || Am.includes(" Strongbed Head")) && Dm.push(Am);
```

#### 317. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3981` → after: `L3981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3981) · [Before (L3981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3981)

```diff
-   65592: (ww, dw, xw) => {
+   66043: (mm, Hm, Um) => {
```

#### 318. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3986` → after: `L3984-L3985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3984-L3985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3984-L3985) · [Before (L3986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3986)

```diff
-       g: () => Hw,
+       d: () => hm,
+       f: () => bm,
```

#### 319. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3991-L3993` → after: `L3992-L3993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3992-L3993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3992-L3993) · [Before (L3991-L3993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3991-L3993)

```diff
-       u: () => Mw,
-       w: () => nw,
-       y: () => Cw
+       s: () => sm,
+       u: () => pm
```

#### 320. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3995-L3998` → after: `L3995-L3998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R3995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L3995-L3998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3995-L3998) · [Before (L3995-L3998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3995-L3998)

```diff
-     var sw = xw(10389),
-       Kw = xw(10479),
-       ow = xw(10482),
-       vw = xw(10488);
+     var dm = Um(10466),
+       xm = Um(10568),
+       Am = Um(10576),
+       Dm = Um(10583);
```

#### 321. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4002` → after: `L4002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4002) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4002) · [Before (L4002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4002)

```diff
-       return 64 * (ww - 1 + Number(ww === ow.n && void 0 !== xw && (0, ow.W)(dw, xw))) + dw
+       return 64 * (mm - 1 + Number(mm === Am.o && void 0 !== Um && (0, Am.X)(Hm, Um))) + Hm
```

#### 322. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4008` → after: `L4008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4008) · [Before (L4008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4008)

```diff
-       for (const Kw of Object.keys(sw.m)) ww = Math.max(ww, sw.m[Kw].id);
+       for (const xm of Object.keys(dm.k)) mm = Math.max(mm, dm.k[xm].id);
```

#### 323. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4023-L4024` → after: `L4023-L4024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4023-L4024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4023-L4024) · [Before (L4023-L4024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4023-L4024)

```diff
-           const Hw = (0, sw.o)(Ow);
-           dw.paneAxisOf[Hw] = Kw, dw.paneRootOf[Hw] = ww, Kw === ow.n && (dw.paneArmsOf[Hw] = vw & ow.e), dw.paneSheetOf[Hw] = null !== Cw && void 0 !== Cw ? Cw : 0, dw.lookOf[Hw] = xw, Sw && (dw.rootOf[Hw] = ww, dw.maskOf[Hw] = vw, dw.joinableOf[Hw] = Kw === ow.n ? 0 : (0, ow.E) … [truncated]
+           const hm = (0, dm.m)(Bm);
+           Hm.paneAxisOf[hm] = xm, Hm.paneRootOf[hm] = mm, xm === Am.o && (Hm.paneArmsOf[hm] = Dm & Am.c), Hm.paneSheetOf[hm] = null !== Fm && void 0 !== Fm ? Fm : 0, Hm.lookOf[hm] = Um, Lm && (Hm.rootOf[hm] = mm, Hm.maskOf[hm] = Dm, Hm.joinableOf[hm] = xm === Am.o ? 0 : (0, Am.L) … [truncated]
```

#### 324. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4029-L4030` → after: `L4029-L4030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4029-L4030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4029-L4030) · [Before (L4029-L4030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4029-L4030)

```diff
-           const Ow = (0, ow.H)(sw);
-           for (const Ww of (0, ow.X)(sw) ? [Ow, (0, ow.db)(Ow)] : [(0, ow.C)(sw)]) xw(ww, dw, ow.n, sw, (0, ow.T)(Kw, ow.n, sw, Ww), vw, Ww)
+           const Bm = (0, Am.N)(dm);
+           for (const Pm of (0, Am.Y)(dm) ? [Bm, (0, Am.ab)(Bm)] : [(0, Am.H)(dm)]) Um(mm, Hm, Am.o, dm, (0, Am.W)(xm, Am.o, dm, Pm), Dm, Pm)
```

#### 325. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4032-L4033` → after: `L4032-L4033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4032-L4033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4032-L4033) · [Before (L4032-L4033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4032-L4033)

```diff
-       for (const vw of Object.keys(sw.m)) {
-         const ww = sw.m[vw];
+       for (const Dm of Object.keys(dm.k)) {
+         const mm = dm.k[Dm];
```

#### 326. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4035` → after: `L4035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4035) · [Before (L4035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4035)

```diff
-           if ((0, Kw.y)(vw, sw.m)) {
+           if ((0, xm.s)(Dm, dm.k)) {
```

#### 327. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4038` → after: `L4038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4038) · [Before (L4038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4038)

```diff
-               const ow = (0, sw.o)((0, Kw.v)(vw, xw));
+               const Am = (0, dm.m)((0, xm.r)(Dm, Um));
```

#### 328. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4042` → after: `L4042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4042) · [Before (L4042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4042)

```diff
-             const Ww = (0, sw.o)((0, ow.L)(vw), !0);
+             const Pm = (0, dm.m)((0, Am.R)(Dm), !0);
```

#### 329. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4044-L4047` → after: `L4044-L4047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4044-L4047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4044-L4047) · [Before (L4044-L4047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4044-L4047)

```diff
-               for (const dw of [ow.j, ow.g])
-                 for (const sw of (0, ow.J)(dw)) xw(Ww, ww.id, dw, sw, (0, ow.T)((0, ow.L)(vw), dw, sw), !0, dw);
-               for (const dw of ow.l)
-                 for (const xw of ow.q) Sw(Ww, ww.id, dw | xw, (0, ow.L)(vw), !0)
+               for (const Hm of [Am.g, Am.d])
+                 for (const dm of (0, Am.Q)(Hm)) Um(Pm, mm.id, Hm, dm, (0, Am.W)((0, Am.R)(Dm), Hm, dm), !0, Hm);
+               for (const Hm of Am.k)
+                 for (const Um of Am.s) Lm(Pm, mm.id, Hm | Um, (0, Am.R)(Dm), !0)
```

#### 330. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4050-L4051` → after: `L4050-L4051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4050-L4051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4050-L4051) · [Before (L4050-L4051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4050-L4051)

```diff
-           const dw = (0, ow.L)(vw),
-             Kw = (0, sw.o)(dw, !0);
+           const Hm = (0, Am.R)(Dm),
+             xm = (0, dm.m)(Hm, !0);
```

#### 331. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4053-L4054` → after: `L4053-L4054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4053-L4054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4053-L4054) · [Before (L4053-L4054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4053-L4054)

```diff
-             for (const sw of [ow.j, ow.g]) xw(Kw, ww.id, sw, 0, (0, ow.hb)(dw, sw), !1, sw);
-             for (const xw of ow.l) Sw(Kw, ww.id, xw, dw, !1)
+             for (const dm of [Am.g, Am.d]) Um(xm, mm.id, dm, 0, (0, Am.db)(Hm, dm), !1, dm);
+             for (const Um of Am.k) Lm(xm, mm.id, Um, Hm, !1)
```

#### 332. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4058` → after: `L4058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4058) · [Before (L4058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4058)

```diff
-       for (const ow of Object.keys(sw.m)) {
+       for (const Am of Object.keys(dm.k)) {
```

#### 333. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4060-L4062` → after: `L4060-L4062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4060-L4062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4060-L4062) · [Before (L4060-L4062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4060-L4062)

```diff
-         const ww = sw.m[ow];
-         if (!Number.isNaN(Number(ow)) || !0 !== ww.connectedTexture || !((0, vw.v)(ow) in sw.m)) continue;
-         const xw = (0, vw.r)(null !== (Cw = ww.texturePerSide) && void 0 !== Cw ? Cw : []),
+         const mm = dm.k[Am];
+         if (!Number.isNaN(Number(Am)) || !0 !== mm.connectedTexture || !((0, Dm.C)(Am) in dm.k)) continue;
+         const Um = (0, Dm.x)(null !== (Fm = mm.texturePerSide) && void 0 !== Fm ? Fm : []),
```

#### 334. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4065-L4066` → after: `L4065-L4066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4065-L4066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4065-L4066) · [Before (L4065-L4066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4065-L4066)

```diff
-           const Sw = (0, vw.s)(xw, Ww),
-             Cw = (0, sw.o)((0, vw.w)(ow, Sw, xw));
+           const Lm = (0, Dm.y)(Um, Pm),
+             Fm = (0, dm.m)((0, Dm.E)(Am, Lm, Um));
```

#### 335. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4080` → after: `L4080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4080) · [Before (L4080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4080)

```diff
-       return null !== (dw = Sw().maskOf[ww]) && void 0 !== dw ? dw : -1
+       return null !== (Hm = Lm().maskOf[mm]) && void 0 !== Hm ? Hm : -1
```

#### 336. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4085` → after: `L4085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4085) · [Before (L4085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4085)

```diff
-       return null !== (dw = Sw().joinableOf[ww]) && void 0 !== dw ? dw : 0
+       return null !== (Hm = Lm().joinableOf[mm]) && void 0 !== Hm ? Hm : 0
```

#### 337. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4090` → after: `L4090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4090) · [Before (L4090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4090)

```diff
-       return null !== (dw = Sw().fixedOf[ww]) && void 0 !== dw ? dw : 0
+       return null !== (Hm = Lm().fixedOf[mm]) && void 0 !== Hm ? Hm : 0
```

#### 338. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4095` → after: `L4095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4095) · [Before (L4095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4095)

```diff
-       return null !== (dw = Sw().paneAxisOf[ww]) && void 0 !== dw ? dw : 0
+       return null !== (Hm = Lm().paneAxisOf[mm]) && void 0 !== Hm ? Hm : 0
```

#### 339. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4104` → after: `L4104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4104) · [Before (L4104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4104)

```diff
-       return null !== (dw = Sw().paneArmsOf[ww]) && void 0 !== dw ? dw : 0
+       return null !== (Hm = Lm().paneArmsOf[mm]) && void 0 !== Hm ? Hm : 0
```

#### 340. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4113-L4115` → after: `L4113-L4115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4113-L4115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4113-L4115) · [Before (L4113-L4115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4113-L4115)

```diff
-       if (dw === ow.n && (0, ow.X)(xw) && void 0 === sw) throw new Error(`The L of ${ww} with joins ${xw} needs its sheet`);
-       const vw = 0 === (xw & ~(dw === ow.n ? 63 : (0, ow.E)(dw))) ? null === (Kw = Sw().paneVariants.get(ww)) || void 0 === Kw ? void 0 : Kw[Ww(dw, xw, sw)] : void 0;
-       if (void 0 === vw) throw new Error(`No glass pane variant of ${ww} across ${dw} with joins ${xw}`);
+       if (Hm === Am.o && (0, Am.Y)(Um) && void 0 === dm) throw new Error(`The L of ${mm} with joins ${Um} needs its sheet`);
+       const Dm = 0 === (Um & ~(Hm === Am.o ? 63 : (0, Am.L)(Hm))) ? null === (xm = Lm().paneVariants.get(mm)) || void 0 === xm ? void 0 : xm[Pm(Hm, Um, dm)] : void 0;
+       if (void 0 === Dm) throw new Error(`No glass pane variant of ${mm} across ${Hm} with joins ${Um}`);
```

#### 341. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4122` → after: `L4122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4122) · [Before (L4122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4122)

```diff
-       if (void 0 === xw) throw new Error(`${ww} is no connected glass`);
+       if (void 0 === Um) throw new Error(`${mm} is no connected glass`);
```

#### 342. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4126` → after: `L4126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4126) · [Before (L4126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4126)

```diff
-         if (void 0 === sw) throw new Error(`No connected glass variant of ${ww} with joins ${dw}`);
+         if (void 0 === dm) throw new Error(`No connected glass variant of ${mm} with joins ${Hm}`);
```

#### 343. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4134` → after: `L4134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4134) · [Before (L4134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4134)

```diff
-       return void 0 !== xw && sw !== ow.n && Cw(dw) === xw && Dw(dw) === sw
+       return void 0 !== Um && dm !== Am.o && Fm(Hm) === Um && km(Hm) === dm
```

#### 344. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4137` → after: `L4137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4137) · [Before (L4137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4137)

```diff
-   66098: ww => {
+   66501: mm => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-pvpCiv-pvpCivClient.js` (damc28.c01b215b → sc9uua.5741bbec)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-pvpCiv-pvpCivClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f51da8c88e155ca83c1f2009e60354ea2996c43ac0e91343d9632e1fc652451a)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-pvpCiv-pvpCivClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f51da8c88e155ca83c1f2009e60354ea2996c43ac0e91343d9632e1fc652451aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f51da8c88e155ca83c1f2009e60354ea2996c43ac0e91343d9632e1fc652451a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-pvpCiv-pvpCivClient.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-pvpCiv-pvpCivClient.js#L4)

```diff
-   66232: (ww, dw, xw) => {
+   66638: (mm, Hm, Um) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (damc28.c01b215b → sc9uua.5741bbec)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (263 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L4)

```diff
-   42888: (ww, dw, xw) => {
+   43162: (mm, Hm, Um) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L6-L7` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L6-L9) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L6-L7)

```diff
-       e: () => tw,
-       h: () => nw,
+       b: () => lm,
+       c: () => Nm,
+       d: () => am,
+       f: () => pm,
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L10-L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L12) · [Before (L10-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L10-L12)

```diff
-       q: () => bw,
-       t: () => Vw,
-       v: () => Mw
+       p: () => Im
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L14-L22` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L14-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L14-L22) · [Before (L14-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L14-L22)

```diff
-     var sw = xw(39867),
-       Kw = xw(5027),
-       ow = xw(5035),
-       vw = xw(13466),
-       Ow = xw(2038),
-       Ww = xw(7286),
-       Sw = xw(66),
-       Cw = xw(77),
-       Hw = xw(1446);
+     var dm = Um(40010),
+       xm = Um(5e3),
+       Am = Um(5002),
+       Dm = Um(13587),
+       Bm = Um(1934),
+       Pm = Um(7287),
+       Lm = Um(50),
+       Fm = Um(65),
+       hm = Um(1361);
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L26-L27) · [Before (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L26-L27)

```diff
-       return (0, Ow.j)(Kw.e, (0, Kw.z)()), (0, Hw.jsx)(Hw.Fragment, {
-         children: null === (ww = (0, Kw.z)()) || void 0 === ww ? void 0 : ww.content
+       return (0, Bm.h)(xm.c, (0, xm.D)()), (0, hm.jsx)(hm.Fragment, {
+         children: null === (mm = (0, xm.D)()) || void 0 === mm ? void 0 : mm.content
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L36-L37) · [Before (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L36-L37)

```diff
-       (0, Ow.j)(Kw.e, (0, Kw.z)());
-       const Ww = null === (dw = (0, Kw.z)()) || void 0 === dw ? void 0 : dw.menu;
+       (0, Bm.h)(xm.c, (0, xm.D)());
+       const Pm = null === (Hm = (0, xm.D)()) || void 0 === Hm ? void 0 : Hm.menu;
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L40-L41` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L40-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L40-L41) · [Before (L40-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L40-L41)

```diff
-         xw || (null === Ww || void 0 === Ww || null === (ww = Ww.onClose) || void 0 === ww || ww.call(Ww), (0, ow.o)())
-       }), [xw, Ww]), (0, Sw.useEffect)((() => xw ? (0, vw.f)(ow.t, ow.e) : void 0), [xw]), (0, Hw.jsx)(sw.c, {
+         Um || (null === Pm || void 0 === Pm || null === (mm = Pm.onClose) || void 0 === mm || mm.call(Pm), (0, Am.s)())
+       }), [Um, Pm]), (0, Lm.useEffect)((() => Um ? (0, Dm.f)(Am.A, Am.g) : void 0), [Um]), (0, hm.jsx)(dm.b, {
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L51) · [Before (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L51)

```diff
-       return dw || (dw = new Ww.e, Dw.set(ww, dw)), dw
+       return Hm || (Hm = new Pm.c, km.set(mm, Hm)), Hm
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L61) · [Before (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L61)

```diff
-         id: `clientGameHud-${dw}`,
+         id: `clientGameHud-${Hm}`,
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L69) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L69)

```diff
-       return (0, Ww.f)(Yw(ww))
+       return (0, Pm.d)(Rm(mm))
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L80) · [Before (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L80)

```diff
-     const Vw = new Ww.e;
+     const sm = new Pm.c;
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L83) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L83)

```diff
-       const ww = (0, Ww.f)(Vw);
+       const mm = (0, Pm.d)(sm);
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L87) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L87)

```diff
-           "--top-hud-floor": `${ww}px`
+           "--top-hud-floor": `${mm}px`
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L95) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L95)

```diff
-   42802: (ww, dw, xw) => {
+   43075: (mm, Hm, Um) => {
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L97-L98` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L97-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L97-L98) · [Before (L97-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L97-L98)

```diff
-       b: () => Tw,
-       f: () => fw,
+       e: () => jm,
+       h: () => cm,
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L100` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L100) · [Before (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L100)

```diff
-       j: () => yw,
+       l: () => Qm,
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L103-L104` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L103-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L103-L104) · [Before (L103-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L103-L104)

```diff
-     var sw = xw(66),
-       Kw = xw(1412),
+     var dm = Um(50),
+       xm = Um(1319),
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L106-L109` → after: `L106-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L106-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L106-L109) · [Before (L106-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L106-L109)

```diff
-       vw = xw(5716),
-       Ow = xw(486),
-       Ww = xw(4993),
-       Sw = xw(7048),
+       Dm = Um(5699),
+       Bm = Um(483),
+       Pm = Um(4965),
+       Lm = Um(7083),
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L111-L113` → after: `L111-L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L111-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L111-L113) · [Before (L111-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L111-L113)

```diff
-       Hw = xw(2849),
-       bw = xw(30),
-       mw = xw(2877),
+       hm = Um(2727),
+       bm = Um(25),
+       am = Um(2755),
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L115-L121` → after: `L115-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L115-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L115-L121) · [Before (L115-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L115-L121)

```diff
-       Yw = xw(2802),
-       tw = xw(1963),
-       Mw = xw(13624),
-       nw = xw(2821),
-       Vw = xw(1567),
-       Iw = xw(42807),
-       Nw = xw(1446);
+       Rm = Um(2663),
+       lm = Um(1867),
+       Im = Um(13735),
+       Nm = Um(2693),
+       sm = Um(1471),
+       pm = Um(43083),
+       Mm = Um(1361);
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L128) · [Before (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L128)

```diff
-       } = (0, Dw.o)(["loadingOverlayVisible", "menuStack"]), xw = (0, Sw.f)();
+       } = (0, km.l)(["loadingOverlayVisible", "menuStack"]), Um = (0, Lm.f)();
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L158) · [Before (L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L158)

```diff
-       } = (0, Dw.o)(["isTouchScreen"]), dw = (0, tw.w)();
+       } = (0, km.l)(["isTouchScreen"]), Hm = (0, lm.x)();
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L160` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L160) · [Before (L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L160)

```diff
-       const xw = (0, Ww.l)("showBasicMovementControls"),
+       const Um = (0, Pm.n)("showBasicMovementControls"),
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L169) · [Before (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L169)

```diff
-         Sw("movement" === Kw && (0, tw.i)() ? "padActions" : "done")
+         Lm("movement" === xm && (0, lm.n)() ? "padActions" : "done")
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L171) · [Before (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L171)

```diff
-       const Mw = bw.k.getItem(Ow.rc) > 2,
+       const Im = bm.f.getItem(Bm.gc) > 2,
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L175` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L175) · [Before (L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L175)

```diff
-       (0, Iw.g)(!Mw && !Yw && nw, Pw), (0, Iw.g)(!Mw && !Yw && Vw);
+       (0, pm.c)(!Im && !Rm && Nm, Km), (0, pm.c)(!Im && !Rm && sm);
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L178` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L178) · [Before (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L178)

```diff
-         fw && !Yw && Cw.m.Mb("controlsTutorialShown", "movement")
+         cm && !Rm && Fm.l.Oh("controlsTutorialShown", "movement")
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L203` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L203) · [Before (L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L203)

```diff
-       const ww = (0, tw.w)();
+       const mm = (0, lm.x)();
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L237` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L237) · [Before (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L237)

```diff
-       } = (0, Vw.I)(), sw = (0, Ww.l)("useInventory");
+       } = (0, sm.I)(), dm = (0, Pm.n)("useInventory");
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L280` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L280) · [Before (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L280)

```diff
-       } = (0, Dw.o)(["isTouchScreen"]), Kw = (0, tw.w)(), ow = (0, nw.e)("OpenShop"), [vw, Ow] = (0, sw.useState)(!1), Sw = `SeenShopControls|${(0,mw.j)("connectedGame",(ww=>ww.gameNameWithVariation))}`, Yw = () => (!(0, tw.i)() || null !== (0, Mw.d)("OpenShop")) && !bw.k.getItem … [truncated]
+       } = (0, km.l)(["isTouchScreen"]), xm = (0, lm.x)(), Am = (0, Nm.d)("OpenShop"), [Dm, Bm] = (0, dm.useState)(!1), Lm = `SeenShopControls|${(0,am.g)("connectedGame",(mm=>mm.gameNameWithVariation))}`, Rm = () => (!(0, lm.n)() || null !== (0, Im.c)("OpenShop")) && !bm.f.getItem … [truncated]
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L285) · [Before (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L285)

```diff
-         const dw = Cw.m.subscribe("showShopTutorial", (() => {
+         const Hm = Fm.l.subscribe("showShopTutorial", (() => {
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L289) · [Before (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L289)

```diff
-           clearTimeout(ww), Cw.m.unsubscribe(dw)
+           clearTimeout(mm), Fm.l.unsubscribe(Hm)
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L293` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L293) · [Before (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L293)

```diff
-       return (0, Ww.j)("currencyAmounts", (ww => {
+       return (0, Pm.l)("currencyAmounts", (mm => {
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L321` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L321) · [Before (L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L321)

```diff
-   42869: (ww, dw, xw) => {
+   43147: (mm, Hm, Um) => {
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L326-L329` → after: `L327-L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L327-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L327-L329) · [Before (L326-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L326-L329)

```diff
-       l: () => Mw,
-       m: () => nw,
-       q: () => tw,
-       r: () => mw
+       k: () => Nm,
+       n: () => lm,
+       p: () => am
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L331-L332` → after: `L331-L332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L331-L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L331-L332) · [Before (L331-L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L331-L332)

```diff
-     var sw = xw(66),
-       Kw = xw(1412),
+     var dm = Um(50),
+       xm = Um(1319),
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L334` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L334) · [Before (L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L334)

```diff
-       vw = xw(42862),
+       Dm = Um(43141),
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L336-L340` → after: `L336-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L336-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L336-L340) · [Before (L336-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L336-L340)

```diff
-       Ww = xw(4968),
-       Sw = xw(1658),
-       Cw = xw(6990),
-       Hw = xw(42876),
-       bw = xw(1446);
+       Pm = Um(4943),
+       Lm = Um(1556),
+       Fm = Um(7033),
+       hm = Um(43151),
+       bm = Um(1361);
```

#### 39. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L344-L345` → after: `L344-L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L344-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L344-L345) · [Before (L344-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L344-L345)

```diff
-       return (0, sw.useLayoutEffect)((() => (vw.g.set(ww, xw.current, dw), () => {
-         vw.g.set(ww, null)
+       return (0, dm.useLayoutEffect)((() => (Dm.m.set(mm, Um.current, Hm), () => {
+         Dm.m.set(mm, null)
```

#### 40. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L369` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L369) · [Before (L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L369)

```diff
-         return (0, sw.useEffect)((() => (Ow.m.Mb(Cw.b), Cw.k)), []), (0, bw.jsx)("div", {
+         return (0, dm.useEffect)((() => (Bm.l.Oh(Fm.e), Fm.q)), []), (0, bm.jsx)("div", {
```

#### 41. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L371` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L371) · [Before (L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L371)

```diff
-           className: ow()("TouchKeyHit", `TouchSlot${xw}`, Sw, {
+           className: Am()("TouchKeyHit", `TouchSlot${Um}`, Lm, {
```

#### 42. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L390` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L390) · [Before (L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L390)

```diff
-         dw.current && (dw.current = !1, (0, Ww.v)(ww, !1, {
+         Hm.current && (Hm.current = !1, (0, Pm.p)(mm, !1, {
```

#### 43. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L399` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L399) · [Before (L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L399)

```diff
-         (0, Sw.f)(xw.currentTarget, dw), ww(dw, xw.nativeEvent)
+         (0, Lm.e)(Um.currentTarget, Hm), mm(Hm, Um.nativeEvent)
```

#### 44. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L413` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L413) · [Before (L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L413)

```diff
-           dw && xw.current && (0, Ww.v)(ww, !1, sw), xw.current = dw, (0, Ww.v)(ww, dw, sw)
+           Hm && Um.current && (0, Pm.p)(mm, !1, dm), Um.current = Hm, (0, Pm.p)(mm, Hm, dm)
```

#### 45. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L416` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L416) · [Before (L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L416)

```diff
-           xw.current && (Kw.current && (0, Sw.f)(Kw.current, !1), ow(!1, {
+           Um.current && (xm.current && (0, Lm.e)(xm.current, !1), Am(!1, {
```

#### 46. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L424` → after: `L424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L424) · [Before (L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L424)

```diff
-       const Ow = (0, Hw.d)(vw, {
+       const Bm = (0, hm.e)(Dm, {
```

#### 47. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L441` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L441) · [Before (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L441)

```diff
-         }, `${ww.id}:${Kw}`)
+         }, `${mm.id}:${xm}`)
```

#### 48. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L445` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L445) · [Before (L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L445)

```diff
-   39867: (ww, dw, xw) => {
+   40010: (mm, Hm, Um) => {
```

#### 49. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L447) · [Before (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L447)

```diff
-       c: () => ow
+       b: () => Am
```

#### 50. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L449-L450` → after: `L449-L450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L449-L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L449-L450) · [Before (L449-L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L449-L450)

```diff
-     var sw = xw(7630),
-       Kw = xw(7617);
+     var dm = Um(7644),
+       xm = Um(7636);
```

#### 51. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L461` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L461) · [Before (L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L461)

```diff
-       return (0, Kw.c)(!0, xw, ow, Ww), (0, sw.b)(Ow, xw), xw || vw ? dw : null
+       return (0, xm.c)(!0, Um, Am, Pm), (0, dm.e)(Bm, Um), Um || Dm ? Hm : null
```

#### 52. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L464` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L464) · [Before (L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L464)

```diff
-   42807: (ww, dw, xw) => {
+   43083: (mm, Hm, Um) => {
```

#### 53. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L466-L468` → after: `L466-L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L466-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L466-L468) · [Before (L466-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L466-L468)

```diff
-       e: () => Ww,
-       g: () => Ow,
-       j: () => Sw
+       b: () => Pm,
+       c: () => Bm,
+       f: () => Lm
```

#### 54. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L470` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L470) · [Before (L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L470)

```diff
-     var sw = xw(66);
+     var dm = Um(50);
```

#### 55. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L519` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L519) · [Before (L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L519)

```diff
-   42876: (ww, dw, xw) => {
+   43151: (mm, Hm, Um) => {
```

#### 56. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L521` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L521) · [Before (L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L521)

```diff
-       d: () => vw
+       e: () => Dm
```

#### 57. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L523` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L523) · [Before (L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L523)

```diff
-     var sw = xw(66);
+     var dm = Um(50);
```

#### 58. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L579` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L579) · [Before (L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L579)

```diff
-   42896: (ww, dw, xw) => {
+   43173: (mm, Hm, Um) => {
```

#### 59. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L581-L583` → after: `L581-L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L581-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L581-L583) · [Before (L581-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L581-L583)

```diff
-       d: () => vw,
-       h: () => Kw,
-       l: () => ow
+       e: () => Dm,
+       g: () => xm,
+       k: () => Am
```

#### 60. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L585` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L585) · [Before (L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L585)

```diff
-     var sw = xw(66);
+     var dm = Um(50);
```

#### 61. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L596` → after: `L596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L596) · [Before (L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L596)

```diff
-       return `${Math.floor(ww/60)}:${String(ww%60).padStart(2,"0")}`
+       return `${Math.floor(mm/60)}:${String(mm%60).padStart(2,"0")}`
```

#### 62. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L605` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L605) · [Before (L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L605)

```diff
-           xw((dw => (null === dw || void 0 === dw ? void 0 : dw.endsAt) === ww && dw.value === sw ? dw : {
+           Um((Hm => (null === Hm || void 0 === Hm ? void 0 : Hm.endsAt) === mm && Hm.value === dm ? Hm : {
```

#### 63. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L624` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L624) · [Before (L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L624)

```diff
-   13624: (ww, dw, xw) => {
+   13735: (mm, Hm, Um) => {
```

#### 64. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L626` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L626) · [Before (L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L626)

```diff
-       d: () => vw,
+       c: () => Dm,
```

#### 65. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L628` → after: `L628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L628) · [Before (L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L628)

```diff
-       h: () => Ow
+       g: () => Bm
```

#### 66. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L631-L633` → after: `L631-L633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L631-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L631-L633) · [Before (L631-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L631-L633)

```diff
-     var sw = xw(2823),
-       Kw = xw(1985),
-       ow = xw(1963);
+     var dm = Um(2699),
+       xm = Um(1882),
+       Am = Um(1867);
```

#### 67. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L636` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L636) · [Before (L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L636)

```diff
-         return (0, ow.i)() && null !== (dw = null === (xw = (0, Kw.g)()) || void 0 === xw ? void 0 : xw.getGlyphForNoaAction(ww)) && void 0 !== dw ? dw : null
+         return (0, Am.n)() && null !== (Hm = null === (Um = (0, xm.d)()) || void 0 === Um ? void 0 : Um.getGlyphForNoaAction(mm)) && void 0 !== Hm ? Hm : null
```

#### 68. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L640` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L640) · [Before (L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L640)

```diff
-     ow.c, sw.e, sw.b
+     Am.b, dm.c, dm.b
```

#### 69. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L642` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L642) · [Before (L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L642)

```diff
-   13466: (ww, dw, xw) => {
+   13587: (mm, Hm, Um) => {
```

#### 70. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L662` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L662) · [Before (L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L662)

```diff
-   66237: (ww, dw, xw) => {
+   66643: (mm, Hm, Um) => {
```

#### 71. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L667-L669` → after: `L667-L669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L667-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L667-L669) · [Before (L667-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L667-L669)

```diff
-     var Kw = xw(66),
-       ow = xw(5027),
-       vw = xw(1412),
+     var xm = Um(50),
+       Am = Um(5e3),
+       Dm = Um(1319),
```

#### 72. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L672-L676` → after: `L672-L676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L672-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L672-L676) · [Before (L672-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L672-L676)

```diff
-       Sw = xw(1963),
-       Cw = xw(30),
-       Hw = xw(1567),
-       bw = xw(42802),
-       mw = xw(2038),
+       Lm = Um(1867),
+       Fm = Um(25),
+       hm = Um(1471),
+       bm = Um(43075),
+       am = Um(1934),
```

#### 73. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L678-L679` → after: `L678-L679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L678-L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L678-L679) · [Before (L678-L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L678-L679)

```diff
-     var Yw = xw(66239),
-       tw = xw(66245);
+     var Rm = Um(66651),
+       lm = Um(66657);
```

#### 74. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L688` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L688) · [Before (L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L688)

```diff
-       return (0, tw.c)(dw, xw, {
+       return (0, lm.b)(Hm, Um, {
```

#### 75. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L742) · [Before (L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L742)

```diff
-           Sw >= 0 && ow - (null !== (Hw = this.bannerAt[Cw]) && void 0 !== Hw ? Hw : -1 / 0) >= 8e3 ? (this.bannerAt[Cw] = ow, this.bannerSeq++, this.setBanner({
+           Lm >= 0 && Am - (null !== (hm = this.bannerAt[Fm]) && void 0 !== hm ? hm : -1 / 0) >= 8e3 ? (this.bannerAt[Fm] = Am, this.bannerSeq++, this.setBanner({
```

#### 76. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L746` → after: `L746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L746) · [Before (L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L746)

```diff
-           })) : (null !== (bw = null === (mw = this.getBanner()) || void 0 === mw ? void 0 : mw.key) && void 0 !== bw ? bw : dw) !== dw && this.setBanner(null)
+           })) : (null !== (bm = null === (am = this.getBanner()) || void 0 === am ? void 0 : am.key) && void 0 !== bm ? bm : Hm) !== Hm && this.setBanner(null)
```

#### 77. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L755` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L755) · [Before (L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L755)

```diff
-         null === ww && null === this.banner || (this.banner = ww, Dw.m.Mb(Nw, ww))
+         null === mm && null === this.banner || (this.banner = mm, km.l.Oh(Mm, mm))
```

#### 78. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L770` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L770) · [Before (L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L770)

```diff
-         hat: null !== (xw = ww.santaHintHat) && void 0 !== xw ? xw : null
+         hat: null !== (Um = mm.santaHintHat) && void 0 !== Um ? Um : null
```

#### 79. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L796` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L796) · [Before (L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L796)

```diff
-         this.shown = null, this.count = 0, this.FK = null, this.hideTimer = null
+         this.shown = null, this.count = 0, this.Jx = null, this.hideTimer = null
```

#### 80. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L799` → after: `L799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L799) · [Before (L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L799)

```diff
-         this.clearTimers(), this.FK = setTimeout((() => {
+         this.clearTimers(), this.Jx = setTimeout((() => {
```

#### 81. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L801` → after: `L801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L801) · [Before (L801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L801)

```diff
-           this.FK = null;
+           this.Jx = null;
```

#### 82. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L815-L816` → after: `L815-L816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L815-L816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L815-L816) · [Before (L815-L816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L815-L816)

```diff
-           }(ww, null !== (dw = Cw.k.getItem(pw)) && void 0 !== dw ? dw : 0);
-           "gifted" === ww && Cw.k.setItem(pw, sw), this.showNow({
+           }(mm, null !== (Hm = Fm.f.getItem(tm)) && void 0 !== Hm ? Hm : 0);
+           "gifted" === mm && Fm.f.setItem(tm, dm), this.showNow({
```

#### 83. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L847` → after: `L847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L847) · [Before (L847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L847)

```diff
-         ww !== this.shown && (this.shown = ww, Dw.m.Mb(Tw, ww))
+         mm !== this.shown && (this.shown = mm, km.l.Oh(jm, mm))
```

#### 84. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L850` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L850) · [Before (L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L850)

```diff
-         this.FK && (clearTimeout(this.FK), this.FK = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
+         this.Jx && (clearTimeout(this.Jx), this.Jx = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
```

#### 85. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L889-L890` → after: `L889-L890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L889-L890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L889-L890) · [Before (L889-L890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L889-L890)

```diff
-         const vw = Math.max(0, dw.awaySpeed) * ((null !== (sw = this.averageRoundTrip) && void 0 !== sw ? sw : 300) / 1e3);
-         return dw.distance + vw > 5 ? 0 : (this.state = "predicted", this.predictedAt = ww, 500 + (null !== (Kw = this.averageRoundTrip) && void 0 !== Kw ? Kw : 0))
+         const Dm = Math.max(0, Hm.awaySpeed) * ((null !== (dm = this.averageRoundTrip) && void 0 !== dm ? dm : 300) / 1e3);
+         return Hm.distance + Dm > 5 ? 0 : (this.state = "predicted", this.predictedAt = mm, 500 + (null !== (xm = this.averageRoundTrip) && void 0 !== xm ? xm : 0))
```

#### 86. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L905` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L905) · [Before (L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L905)

```diff
-         return !("predicted" !== this.state || ww - this.predictedAt < 1200 + (null !== (dw = this.averageRoundTrip) && void 0 !== dw ? dw : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(ww, ww - this.predictedAt), !0)
+         return !("predicted" !== this.state || mm - this.predictedAt < 1200 + (null !== (Hm = this.averageRoundTrip) && void 0 !== Hm ? Hm : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(mm, mm - this.predictedAt), !0)
```

#### 87. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L917` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L917) · [Before (L917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L917)

```diff
-         }), null !== (ww = this.averageRoundTrip) && void 0 !== ww ? ww : 0);
+         }), null !== (mm = this.averageRoundTrip) && void 0 !== mm ? mm : 0);
```

#### 88. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L928` → after: `L928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L928) · [Before (L928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L928)

```diff
-         this.averageRoundTrip = null === this.averageRoundTrip ? xw : this.averageRoundTrip + .3 * (xw - this.averageRoundTrip), this.recentRoundTrips.push({
+         this.averageRoundTrip = null === this.averageRoundTrip ? Um : this.averageRoundTrip + .3 * (Um - this.averageRoundTrip), this.recentRoundTrips.push({
```

#### 89. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L969` → after: `L969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L969) · [Before (L969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L969)

```diff
-           this.stopRing(), this.ring = ww, this.ringFill = null !== (dw = null === ww || void 0 === ww ? void 0 : ww.querySelector(".SecretSantaRingFill")) && void 0 !== dw ? dw : null;
+           this.stopRing(), this.ring = mm, this.ringFill = null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.querySelector(".SecretSantaRingFill")) && void 0 !== Hm ? Hm : null;
```

#### 90. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L981` → after: `L981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L981) · [Before (L981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L981)

```diff
-         this.district.reset(), this.tips.clear(), this.Mb({
+         this.district.reset(), this.tips.clear(), this.Oh({
```

#### 91. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L992` → after: `L992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L992) · [Before (L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L992)

```diff
-         ww !== this.view.bells && this.Mb({
+         mm !== this.view.bells && this.Oh({
```

#### 92. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1003` → after: `L1003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1003) · [Before (L1003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1003)

```diff
-         ow !== this.view.pulse && (this.targetFreshAt = performance.now()), this.Mb({
+         Am !== this.view.pulse && (this.targetFreshAt = performance.now()), this.Oh({
```

#### 93. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1016` → after: `L1016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1016) · [Before (L1016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1016)

```diff
-           Ow = null !== (dw = ww.santaStatusTreeLitInMs) && void 0 !== dw ? dw : null,
+           Bm = null !== (Hm = mm.santaStatusTreeLitInMs) && void 0 !== Hm ? Hm : null,
```

#### 94. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1019-L1020` → after: `L1019-L1020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1019-L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1019-L1020) · [Before (L1019-L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1019-L1020)

```diff
-           Cw = Sw && 0 === this.view.rushBannerAt ? sw : this.view.rushBannerAt;
-         this.Mb({
+           Fm = Lm && 0 === this.view.rushBannerAt ? dm : this.view.rushBannerAt;
+         this.Oh({
```

#### 95. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1037` → after: `L1037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1037) · [Before (L1037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1037)

```diff
-         const xw = this.wrap.qb(performance.now(), ww, dw);
+         const Um = this.wrap.ab(performance.now(), mm, Hm);
```

#### 96. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1053` → after: `L1053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1053) · [Before (L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1053)

```diff
-         })) && void 0 !== dw ? dw : null
+         })) && void 0 !== Hm ? Hm : null
```

#### 97. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1063-L1066` → after: `L1063-L1066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1063-L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1063-L1066) · [Before (L1063-L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1063-L1066)

```diff
-           return ww - Yw.d
-         }(ww) / Math.PI), Hw = `${Ww.toFixed(1)}% ${Sw.toFixed(1)}% ${Cw}`;
-         Hw !== this.drawnArrow && (this.drawnArrow = Hw, this.arrow.style.left = `${Ww.toFixed(1)}%`, this.arrow.style.top = `${Sw.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${Cw}deg)`), this.district.update(xw, vw, Ow, Iw(xw, dw[0], dw[2]), this.ma … [truncated]
-         const bw = "hunting" === (null === sw || void 0 === sw ? void 0 : sw.santaHintState) ? sw : null,
+           return mm - Rm.g
+         }(mm) / Math.PI), hm = `${Pm.toFixed(1)}% ${Lm.toFixed(1)}% ${Fm}`;
+         hm !== this.drawnArrow && (this.drawnArrow = hm, this.arrow.style.left = `${Pm.toFixed(1)}%`, this.arrow.style.top = `${Lm.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${Fm}deg)`), this.district.update(Um, Dm, Bm, pm(Um, Hm[0], Hm[2]), this.ma … [truncated]
+         const bm = "hunting" === (null === dm || void 0 === dm ? void 0 : dm.santaHintState) ? dm : null,
```

#### 98. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1083` → after: `L1083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1083) · [Before (L1083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1083)

```diff
-         this.view = ww, document.body.classList.toggle(hw, ww.shown), document.body.classList.toggle(uw, ww.shown && 0 !== ww.naughtyEndsAt), ww.shown && (this.clearFinishEnd(), document.body.classList.add(qw)), Dw.m.Mb(jw, ww, !0)
+         this.view = mm, document.body.classList.toggle(Jm, mm.shown), document.body.classList.toggle(Tm, mm.shown && 0 !== mm.naughtyEndsAt), mm.shown && (this.clearFinishEnd(), document.body.classList.add(um)), km.l.Oh(zm, mm, !0)
```

#### 99. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1087` → after: `L1087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1087) · [Before (L1087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1087)

```diff
-           this.endTimer = null, this.wrap.stop(), this.Mb({
+           this.endTimer = null, this.wrap.stop(), this.Oh({
```

#### 100. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1160` → after: `L1160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1160) · [Before (L1160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1160)

```diff
-       return 0 === ww || dw - ww > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? dw : Math.min(ww, dw)
+       return 0 === mm || Hm - mm > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? Hm : Math.min(mm, Hm)
```

#### 101. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1162` → after: `L1162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1162) · [Before (L1162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1162)

```diff
-     var Rw = xw(1446);
+     var ym = Um(1361);
```

#### 102. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1170` → after: `L1170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1170) · [Before (L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1170)

```diff
-         } = (0, Ww.o)(["isTouchScreen"]), sw = (0, Sw.w)(), {
+         } = (0, Pm.l)(["isTouchScreen"]), dm = (0, Lm.x)(), {
```

#### 103. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1172` → after: `L1172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1172) · [Before (L1172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1172)

```diff
-         } = (0, Hw.I)(), vw = (0, mw.j)(jw, dw.getView()).shown, Dw = (0, bw.j)(), [Yw] = (0, Kw.useState)((() => {
+         } = (0, hm.I)(), Dm = (0, am.h)(zm, Hm.getView()).shown, km = (0, bm.l)(), [Rm] = (0, xm.useState)((() => {
```

#### 104. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1174` → after: `L1174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1174) · [Before (L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1174)

```diff
-           return null !== (ww = Cw.k.getItem(zw)) && void 0 !== ww ? ww : 0
+           return null !== (mm = Fm.f.getItem(Em)) && void 0 !== mm ? mm : 0
```

#### 105. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1185` → after: `L1185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1185) · [Before (L1185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1185)

```diff
-           !Pw || Dw || Iw.current || (Iw.current = !0, Cw.k.setItem(zw, Yw + 1))
+           !Km || km || pm.current || (pm.current = !0, Fm.f.setItem(Em, Rm + 1))
```

#### 106. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1187` → after: `L1187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1187) · [Before (L1187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1187)

```diff
-           !tw && nw && vw && Nw && (dw.tips.show("give"), Cw.k.setItem(zw, Yw + 1), Mw(!0))
+           !lm && Nm && Dm && Mm && (Hm.tips.show("give"), Fm.f.setItem(Em, Rm + 1), Im(!0))
```

#### 107. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1194` → after: `L1194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1194) · [Before (L1194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1194)

```diff
-           children: [(0, Rw.jsx)(bw.i, {}), (0, Rw.jsx)(bw.b, {
+           children: [(0, ym.jsx)(bm.i, {}), (0, ym.jsx)(bm.e, {
```

#### 108. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1197` → after: `L1197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1197) · [Before (L1197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1197)

```diff
-           }), (0, Rw.jsx)(bw.b, {
+           }), (0, ym.jsx)(bm.e, {
```

#### 109. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1200` → after: `L1200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1200) · [Before (L1200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1200)

```diff
-           }), sw && (0, Rw.jsx)(bw.b, {
+           }), dm && (0, ym.jsx)(bm.e, {
```

#### 110. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1206-L1209` → after: `L1206-L1209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1206-L1209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1206-L1209) · [Before (L1206-L1209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1206-L1209)

```diff
-     var Gw = xw(77),
-       Fw = xw(1943),
-       Zw = xw(42869),
-       Xw = xw(6990);
+     var Wm = Um(65),
+       Om = Um(1844),
+       fm = Um(43147),
+       Gm = Um(7033);
```

#### 111. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1219` → after: `L1219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1219) · [Before (L1219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1219)

```diff
-       const sw = (0, mw.j)(jw, dw.getView()).shown,
+       const dm = (0, am.h)(zm, Hm.getView()).shown,
```

#### 112. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1222` → after: `L1222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1222) · [Before (L1222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1222)

```diff
-         } = (0, Ww.o)(["clientEscMenuOptions"]),
+         } = (0, Pm.l)(["clientEscMenuOptions"]),
```

#### 113. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1225` → after: `L1225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1225) · [Before (L1225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1225)

```diff
-       return (0, mw.h)(Xw.b, (() => {
+       return (0, am.e)(Gm.e, (() => {
```

#### 114. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1246` → after: `L1246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1246) · [Before (L1246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1246)

```diff
-         ...(0, Zw.l)((ww => {
+         ...(0, fm.j)((mm => {
```

#### 115. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1249` → after: `L1249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1249) · [Before (L1249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1249)

```diff
-         children: (0, Rw.jsx)(Fw.b, {
+         children: (0, ym.jsx)(Om.d, {
```

#### 116. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1254` → after: `L1254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1254) · [Before (L1254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1254)

```diff
-     var wd = xw(952);
+     var mH = Um(911);
```

#### 117. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1261` → after: `L1261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1261) · [Before (L1261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1261)

```diff
-       const Ow = ow > 0 ? (sw * dw[0] + Kw * dw[2]) / ow : 0;
+       const Bm = Am > 0 ? (dm * Hm[0] + xm * Hm[2]) / Am : 0;
```

#### 118. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1271` → after: `L1271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1271) · [Before (L1271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1271)

```diff
-       sd = wd.f.hD * wd.f.playerEyeToHeightRatio;
+       dH = mH.h.Rk * mH.h.playerEyeToHeightRatio;
```

#### 119. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1280` → after: `L1280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1280) · [Before (L1280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1280)

```diff
-         const sw = this.shown && dw && !xw ? this.QD(ww, dw) : null;
+         const dm = this.shown && Hm && !Um ? this.Mk(mm, Hm) : null;
```

#### 120. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1326` → after: `L1326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1326) · [Before (L1326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1326)

```diff
-             return null !== (Kw = null === (ow = vw) || void 0 === ow ? void 0 : ow.id) && void 0 !== Kw ? Kw : null
+             return null !== (xm = null === (Am = Dm) || void 0 === Am ? void 0 : Am.id) && void 0 !== xm ? xm : null
```

#### 121. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1376-L1380` → after: `L1376-L1380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1376-L1380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1376-L1380) · [Before (L1376-L1380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1376-L1380)

```diff
-     var od = xw(42888),
-       vd = xw(7265),
-       Od = xw(1470),
-       Wd = xw(1649),
-       Sd = xw(42896);
+     var AH = Um(43162),
+       DH = Um(7279),
+       BH = Um(1373),
+       PH = Um(1544),
+       LH = Um(43173);
```

#### 122. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1419-L1420` → after: `L1419-L1420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1419-L1420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1419-L1420) · [Before (L1419-L1420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1419-L1420)

```diff
-       } = (0, Hw.I)(), sw = (0, Sd.l)(dw);
-       return sw <= 0 ? null : (0, Rw.jsxs)(Wd.e, {
+       } = (0, hm.I)(), dm = (0, LH.k)(Hm);
+       return dm <= 0 ? null : (0, ym.jsxs)(PH.d, {
```

#### 123. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1426` → after: `L1426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1426) · [Before (L1426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1426)

```diff
-           children: [(0, Rw.jsx)(Fw.b, {
+           children: [(0, ym.jsx)(Om.d, {
```

#### 124. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1465` → after: `L1465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1465) · [Before (L1465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1465)

```diff
-         } = (0, Hw.I)(), sw = (0, mw.j)(Nw, dw.district.getBanner()), [ow, vw] = (0, Kw.useState)(null), Ww = function(ww) {
+         } = (0, hm.I)(), dm = (0, am.h)(Mm, Hm.district.getBanner()), [Am, Dm] = (0, xm.useState)(null), Pm = function(mm) {
```

#### 125. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1487` → after: `L1487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1487) · [Before (L1487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1487)

```diff
-         return sw && sw.seq !== Ww ? (0, Rw.jsxs)(Wd.e, {
+         return dm && dm.seq !== Pm ? (0, ym.jsxs)(PH.d, {
```

#### 126. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1490` → after: `L1490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1490) · [Before (L1490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1490)

```diff
-           className: Ow()(cd, `District-${sw.key}`),
+           className: Bm()(IH, `District-${dm.key}`),
```

#### 127. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1498` → after: `L1498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1498) · [Before (L1498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1498)

```diff
-           children: [(0, Rw.jsx)(Wd.e, {
+           children: [(0, ym.jsx)(PH.d, {
```

#### 128. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1502` → after: `L1502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1502) · [Before (L1502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1502)

```diff
-             children: (0, Rw.jsx)(Fw.b, {
+             children: (0, ym.jsx)(Om.d, {
```

#### 129. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1505` → after: `L1505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1505) · [Before (L1505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1505)

```diff
-           }), xw(`secretSantaHud:district_${sw.key}`)]
+           }), Um(`secretSantaHud:district_${dm.key}`)]
```

#### 130. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1508-L1509` → after: `L1508-L1509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1508-L1509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1508-L1509) · [Before (L1508-L1509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1508-L1509)

```diff
-     var Vd = xw(2877),
-       Id = xw(1631);
+     var pH = Um(2755),
+       MH = Um(1526);
```

#### 131. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1522` → after: `L1522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1522) · [Before (L1522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1522)

```diff
-         className: Ow()("SecretSantaScarf", `Scarf-${dw}`, xw),
+         className: Bm()("SecretSantaScarf", `Scarf-${Hm}`, Um),
```

#### 132. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1525` → after: `L1525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1525) · [Before (L1525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1525)

```diff
-         }), sw(`secretSantaHud:scarfName_${dw}`)]
+         }), dm(`secretSantaHud:scarfName_${Hm}`)]
```

#### 133. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1544` → after: `L1544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1544) · [Before (L1544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1544)

```diff
-         className: Ow()("SecretSantaHat", `Hat-${dw}`, xw),
+         className: Bm()("SecretSantaHat", `Hat-${Hm}`, Um),
```

#### 134. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1550` → after: `L1550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1550) · [Before (L1550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1550)

```diff
-         }), sw(`secretSantaHud:hatName_${dw}`)]
+         }), dm(`secretSantaHud:hatName_${Hm}`)]
```

#### 135. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1563-L1564` → after: `L1563-L1564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1563-L1564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1563-L1564) · [Before (L1563-L1564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1563-L1564)

```diff
-         className: Ow()("SecretSantaDistrictName", void 0 !== dw && `District-${dw}`, xw),
-         children: [(0, Rw.jsx)(Fw.b, {
+         className: Bm()("SecretSantaDistrictName", void 0 !== Hm && `District-${Hm}`, Um),
+         children: [(0, ym.jsx)(Om.d, {
```

#### 136. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1566` → after: `L1566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1566) · [Before (L1566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1566)

```diff
-         }), " ", void 0 !== dw ? sw(`secretSantaHud:district_${dw}`) : "?"]
+         }), " ", void 0 !== Hm ? dm(`secretSantaHud:district_${Hm}`) : "?"]
```

#### 137. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1627` → after: `L1627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1627) · [Before (L1627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1627)

```diff
-         } = (0, Hw.I)(), Dw = (0, Vd.k)("hiddenPlayerNames"), Yw = null !== (dw = null === Ww || void 0 === Ww ? void 0 : Ww.santaHintState) && void 0 !== dw ? dw : "none", tw = null !== (xw = null === Ww || void 0 === Ww ? void 0 : Ww.santaHintTargetName) && void 0 !== xw ? xw : … [truncated]
+         } = (0, hm.I)(), km = (0, pH.h)("hiddenPlayerNames"), Rm = null !== (Hm = null === Pm || void 0 === Pm ? void 0 : Pm.santaHintState) && void 0 !== Hm ? Hm : "none", lm = null !== (Um = null === Pm || void 0 === Pm ? void 0 : Pm.santaHintTargetName) && void 0 !== Um ? Um : … [truncated]
```

#### 138. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1629` → after: `L1629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1629) · [Before (L1629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1629)

```diff
-           children: (0, Id.g)(tw, Dw)
+           children: (0, MH.f)(lm, km)
```

#### 139. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1637` → after: `L1637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1637) · [Before (L1637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1637)

```diff
-             vw = (0, Sd.l)(ow);
+             Dm = (0, LH.k)(Am);
```

#### 140. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1643-L1644` → after: `L1643-L1644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1643-L1644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1643-L1644) · [Before (L1643-L1644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1643-L1644)

```diff
-         }(null !== (sw = null === Ww || void 0 === Ww ? void 0 : Ww.santaHintContract) && void 0 !== sw ? sw : 0, nw && Ww.santaHintCircleR > 0 && !Vw && !bw), Nw = nw && !0 === Ww.santaHintCatchUp, Pw = Ew(Ww, vw);
-         let yw, fw = `${Yw}-${null!==tw&&void 0!==tw?tw:""}`;
+         }(null !== (dm = null === Pm || void 0 === Pm ? void 0 : Pm.santaHintContract) && void 0 !== dm ? dm : 0, Nm && Pm.santaHintCircleR > 0 && !sm && !bm), Mm = Nm && !0 === Pm.santaHintCatchUp, Km = qm(Pm, Dm);
+         let Qm, cm = `${Rm}-${null!==lm&&void 0!==lm?lm:""}`;
```

#### 141. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1647` → after: `L1647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1647) · [Before (L1647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1647)

```diff
-           children: [(0, Rw.jsx)(Fw.b, {
+           children: [(0, ym.jsx)(Om.d, {
```

#### 142. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1656` → after: `L1656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1656) · [Before (L1656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1656)

```diff
-           fw += `-scarf-${Pw.scarf}-${null!==(Jw=Pw.hat)&&void 0!==Jw?Jw:""}`, yw = Td(mw("secretSantaHud:lookingFor", {
+           cm += `-scarf-${Km.scarf}-${null!==(Xm=Km.hat)&&void 0!==Xm?Xm:""}`, Qm = jH(am("secretSantaHud:lookingFor", {
```

#### 143. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1665` → after: `L1665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1665) · [Before (L1665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1665)

```diff
-           fw += `-district-${null!==ww&&void 0!==ww?ww:"?"}`, yw = Td(mw("secretSantaHud:findIn", {
+           cm += `-district-${null!==mm&&void 0!==mm?mm:"?"}`, Qm = jH(am("secretSantaHud:findIn", {
```

#### 144. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1682` → after: `L1682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1682) · [Before (L1682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1682)

```diff
-         return (0, Rw.jsxs)(Wd.e, {
+         return (0, ym.jsxs)(PH.d, {
```

#### 145. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1685` → after: `L1685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1685) · [Before (L1685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1685)

```diff
-           className: Ow()("SecretSantaTarget", `State-${Yw}`),
+           className: Bm()("SecretSantaTarget", `State-${Rm}`),
```

#### 146. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1707` → after: `L1707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1707) · [Before (L1707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1707)

```diff
-       } = (0, Hw.I)(), vw = (0, Sd.l)(xw), [Ow, Ww] = (0, Kw.useState)(null), [Sw, Cw] = (0, Kw.useState)(null);
+       } = (0, hm.I)(), Dm = (0, LH.k)(Um), [Bm, Pm] = (0, xm.useState)(null), [Lm, Fm] = (0, xm.useState)(null);
```

#### 147. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1713` → after: `L1713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1713) · [Before (L1713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1713)

```diff
-           Cw((xw => xw && xw.width === ww && xw.height === dw ? xw : {
+           Fm((Um => Um && Um.width === mm && Um.height === Hm ? Um : {
```

#### 148. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1730` → after: `L1730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1730) · [Before (L1730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1730)

```diff
-             viewBox: `0 0 ${Sw.width} ${Sw.height}`,
+             viewBox: `0 0 ${Lm.width} ${Lm.height}`,
```

#### 149. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1733` → after: `L1733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1733) · [Before (L1733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1733)

```diff
-               d: `M${Sw.width/2} 2H${Sw.width-2}V${Sw.height-2}H2V2Z`,
+               d: `M${Lm.width/2} 2H${Lm.width-2}V${Lm.height-2}H2V2Z`,
```

#### 150. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1744` → after: `L1744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1744) · [Before (L1744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1744)

```diff
-           children: [(0, Rw.jsx)(Fw.b, {
+           children: [(0, ym.jsx)(Om.d, {
```

#### 151. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1787` → after: `L1787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1787) · [Before (L1787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1787)

```diff
-         className: Ow()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${dw}`),
+         className: Bm()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${Hm}`),
```

#### 152. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1790` → after: `L1790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1790) · [Before (L1790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1790)

```diff
-           children: (0, Rw.jsx)(Fw.b, {
+           children: (0, ym.jsx)(Om.d, {
```

#### 153. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1803-L1804` → after: `L1803-L1804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1803-L1804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1803-L1804) · [Before (L1803-L1804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1803-L1804)

```diff
-         } = (0, Hw.I)(), sw = (0, mw.j)(Tw, dw.tips.getShown());
-         return sw ? (0, Rw.jsxs)(Wd.e, {
+         } = (0, hm.I)(), dm = (0, am.h)(jm, Hm.tips.getShown());
+         return dm ? (0, ym.jsxs)(PH.d, {
```

#### 154. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1813` → after: `L1813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1813) · [Before (L1813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1813)

```diff
-           children: [(0, Rw.jsx)(Wd.e, {
+           children: [(0, ym.jsx)(PH.d, {
```

#### 155. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1817` → after: `L1817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1817) · [Before (L1817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1817)

```diff
-             children: (0, Rw.jsx)(Fw.b, {
+             children: (0, ym.jsx)(Om.d, {
```

#### 156. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1838` → after: `L1838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1838) · [Before (L1838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1838)

```diff
-                 children: [(0, Rw.jsx)(Fw.b, {
+                 children: [(0, ym.jsx)(Om.d, {
```

#### 157. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1843` → after: `L1843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1843) · [Before (L1843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1843)

```diff
-                 children: xw(`secretSantaHud:tip_${sw.tip}`)
+                 children: Um(`secretSantaHud:tip_${dm.tip}`)
```

#### 158. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1893` → after: `L1893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1893) · [Before (L1893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1893)

```diff
-     var kd = xw(2802);
+     var eH = Um(2663);
```

#### 159. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1904` → after: `L1904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1904) · [Before (L1904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1904)

```diff
-         } = (0, mw.j)(jw, dw.getView()), vw = function(ww, dw, xw, sw) {
+         } = (0, am.h)(zm, Hm.getView()), Dm = function(mm, Hm, Um, dm) {
```

#### 160. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1927` → after: `L1927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1927) · [Before (L1927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1927)

```diff
-         return vw ? (0, Rw.jsxs)(Wd.e, {
+         return Dm ? (0, ym.jsxs)(PH.d, {
```

#### 161. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1933` → after: `L1933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1933) · [Before (L1933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1933)

```diff
-           children: [(0, Rw.jsx)(Fw.b, {
+           children: [(0, ym.jsx)(Om.d, {
```

#### 162. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1954` → after: `L1954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1954) · [Before (L1954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1954)

```diff
-       } = (0, Ww.o)(["isTouchScreen"]), Kw = (0, Sw.w)();
+       } = (0, Pm.l)(["isTouchScreen"]), xm = (0, Lm.x)();
```

#### 163. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1971-L1972` → after: `L1971-L1972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1971-L1972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1971-L1972) · [Before (L1971-L1972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1971-L1972)

```diff
-               className: Ow()("SecretSantaDistrictName", `District-${dw.district}`),
-               children: [(0, Rw.jsx)(Fw.b, {
+               className: Bm()("SecretSantaDistrictName", `District-${Hm.district}`),
+               children: [(0, ym.jsx)(Om.d, {
```

#### 164. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1974` → after: `L1974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1974) · [Before (L1974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1974)

```diff
-               }), " ", xw(`secretSantaHud:district_${dw.district}`)]
+               }), " ", Um(`secretSantaHud:district_${Hm.district}`)]
```

#### 165. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2014-L2015` → after: `L2014-L2015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2014-L2015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2014-L2015) · [Before (L2014-L2015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2014-L2015)

```diff
-         } = (0, Hw.I)(), sw = (0, Sd.l)(0 === dw ? 0 : dw + 4500);
-         return 0 === dw || 0 === sw ? null : (0, Rw.jsxs)(Wd.e, {
+         } = (0, hm.I)(), dm = (0, LH.k)(0 === Hm ? 0 : Hm + 4500);
+         return 0 === Hm || 0 === dm ? null : (0, ym.jsxs)(PH.d, {
```

#### 166. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2019` → after: `L2019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2019) · [Before (L2019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2019)

```diff
-           children: [(0, Rw.jsx)(Wd.e, {
+           children: [(0, ym.jsx)(PH.d, {
```

#### 167. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2023` → after: `L2023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2023) · [Before (L2023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2023)

```diff
-             children: (0, Rw.jsx)(Fw.b, {
+             children: (0, ym.jsx)(Om.d, {
```

#### 168. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2048` → after: `L2048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2048) · [Before (L2048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2048)

```diff
-       } = (0, Hw.I)(), Kw = (0, Sd.l)(dw);
+       } = (0, hm.I)(), xm = (0, LH.k)(Hm);
```

#### 169. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2055` → after: `L2055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2055) · [Before (L2055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2055)

```diff
-           children: (0, Rw.jsx)(Fw.b, {
+           children: (0, ym.jsx)(Om.d, {
```

#### 170. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2087` → after: `L2087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2087) · [Before (L2087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2087)

```diff
-       } = (0, Hw.I)(), mw = null !== (dw = null === vw || void 0 === vw ? void 0 : vw.santaHintState) && void 0 !== dw ? dw : "none", Dw = "hunting" === mw && vw ? vw.santaHintDistrict : -1, Yw = null !== (xw = null === ow || void 0 === ow ? void 0 : ow.santaMarketDistricts) && v … [truncated]
+       } = (0, hm.I)(), am = null !== (Hm = null === Dm || void 0 === Dm ? void 0 : Dm.santaHintState) && void 0 !== Hm ? Hm : "none", km = "hunting" === am && Dm ? Dm.santaHintDistrict : -1, Rm = null !== (Um = null === Am || void 0 === Am ? void 0 : Am.santaMarketDistricts) && v … [truncated]
```

#### 171. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2095` → after: `L2095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2095) · [Before (L2095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2095)

```diff
-         const [vw, Ow] = nw(ww, xw, sw), Ww = 200 * Kw / ww.santaMarketSize, Sw = gd(vw), Cw = Math.sqrt(Math.max(0, (Ww / 2) ** 2 - (Sw - vw) ** 2)), Hw = gd(Ow - Cw >= 9 ? Ow - Cw : Ow + Cw);
+         const [Dm, Bm] = Nm(mm, Um, dm), Pm = 200 * xm / mm.santaMarketSize, Lm = wH(Dm), Fm = Math.sqrt(Math.max(0, (Pm / 2) ** 2 - (Lm - Dm) ** 2)), hm = wH(Bm - Fm >= 9 ? Bm - Fm : Bm + Fm);
```

#### 172. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2105` → after: `L2105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2105) · [Before (L2105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2105)

```diff
-       return (0, Rw.jsxs)(Wd.e, {
+       return (0, ym.jsxs)(PH.d, {
```

#### 173. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2108` → after: `L2108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2108) · [Before (L2108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2108)

```diff
-         className: Ow()("SecretSantaMinimap", `State-${mw}`, {
+         className: Bm()("SecretSantaMinimap", `State-${am}`, {
```

#### 174. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2119` → after: `L2119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2119) · [Before (L2119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2119)

```diff
-             className: Ow()("SecretSantaDistrict", `District-${ww}`, {
+             className: Bm()("SecretSantaDistrict", `District-${mm}`, {
```

#### 175. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2123` → after: `L2123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2123) · [Before (L2123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2123)

```diff
-             children: [(0, Rw.jsx)(Wd.e, {
+             children: [(0, ym.jsx)(PH.d, {
```

#### 176. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2127` → after: `L2127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2127) · [Before (L2127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2127)

```diff
-               children: (0, Rw.jsx)(Fw.b, {
+               children: (0, ym.jsx)(Om.d, {
```

#### 177. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2132` → after: `L2132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2132) · [Before (L2132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2132)

```diff
-               children: bw(`secretSantaHud:district_${ww}`)
+               children: bm(`secretSantaHud:district_${mm}`)
```

#### 178. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2150` → after: `L2150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2150) · [Before (L2150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2150)

```diff
-           children: (0, Rw.jsx)(Wd.e, {
+           children: (0, ym.jsx)(PH.d, {
```

#### 179. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2154` → after: `L2154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2154) · [Before (L2154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2154)

```diff
-             children: (0, Rw.jsx)(Fw.b, {
+             children: (0, ym.jsx)(Om.d, {
```

#### 180. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2164-L2167` → after: `L2164-L2167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2164-L2167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2164-L2167) · [Before (L2164-L2167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2164-L2167)

```diff
-               left: `${tw.left}%`,
-               top: `${tw.top}%`,
-               width: `${tw.size}%`,
-               height: `${tw.size}%`
+               left: `${lm.left}%`,
+               top: `${lm.top}%`,
+               width: `${lm.size}%`,
+               height: `${lm.size}%`
```

#### 181. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2169` → after: `L2169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2169) · [Before (L2169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2169)

```diff
-           }, tw.contract), (0, Rw.jsx)(Wd.e, {
+           }, lm.contract), (0, ym.jsx)(PH.d, {
```

#### 182. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2174-L2175` → after: `L2174-L2175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2174-L2175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2174-L2175) · [Before (L2174-L2175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2174-L2175)

```diff
-               left: `${tw.badgeLeft}%`,
-               top: `${tw.badgeTop}%`
+               left: `${lm.badgeLeft}%`,
+               top: `${lm.badgeTop}%`
```

#### 183. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2177` → after: `L2177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2177) · [Before (L2177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2177)

```diff
-             children: (0, Rw.jsx)(Fw.b, {
+             children: (0, ym.jsx)(Om.d, {
```

#### 184. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2180` → after: `L2180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2180) · [Before (L2180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2180)

```diff
-           }, `badge-${tw.contract}`)]
+           }, `badge-${lm.contract}`)]
```

#### 185. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2208` → after: `L2208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2208) · [Before (L2208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2208)

```diff
-             children: (0, Rw.jsx)(Fw.b, {
+             children: (0, ym.jsx)(Om.d, {
```

#### 186. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2222-L2223` → after: `L2222-L2223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2222-L2223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2222-L2223) · [Before (L2222-L2223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2222-L2223)

```diff
-         left: `${dw}%`,
-         top: `${xw}%`
+         left: `${Hm}%`,
+         top: `${Um}%`
```

#### 187. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2236` → after: `L2236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2236) · [Before (L2236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2236)

```diff
-         className: Ow()("SecretSantaFrost", `Bells-${dw}`),
+         className: Bm()("SecretSantaFrost", `Bells-${Hm}`),
```

#### 188. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2252` → after: `L2252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2252) · [Before (L2252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2252)

```diff
-         className: Ow()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${dw}`),
+         className: Bm()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${Hm}`),
```

#### 189. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2255` → after: `L2255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2255) · [Before (L2255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2255)

```diff
-           children: (0, Rw.jsx)(Fw.b, {
+           children: (0, ym.jsx)(Om.d, {
```

#### 190. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2269` → after: `L2269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2269) · [Before (L2269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2269)

```diff
-       const Kw = (0, mw.j)(jw, sw.getView());
+       const xm = (0, am.h)(zm, dm.getView());
```

#### 191. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2296-L2297` → after: `L2296-L2297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2296-L2297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2296-L2297) · [Before (L2296-L2297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2296-L2297)

```diff
-             santaDistricts: null !== (dw = null === (xw = Kw.status) || void 0 === xw ? void 0 : xw.santaStatusSantaDistricts) && void 0 !== dw ? dw : xx
-           }), (0, Rw.jsx)(od.h, {
+             santaDistricts: null !== (Hm = null === (Um = xm.status) || void 0 === Um ? void 0 : Um.santaStatusSantaDistricts) && void 0 !== Hm ? Hm : mU
+           }), (0, ym.jsx)(AH.c, {
```

#### 192. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2324-L2325` → after: `L2324-L2325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2324-L2325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2324-L2325) · [Before (L2324-L2325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2324-L2325)

```diff
-       (0, Xw.n)(bw, vx);
-       const Dw = Ww ? Sw : xx;
+       (0, Gm.v)(bm, xU);
+       const km = Pm ? Lm : mU;
```

#### 193. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2340` → after: `L2340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2340) · [Before (L2340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2340)

```diff
-           }), Ww && (0, Rw.jsxs)(Wd.e, {
+           }), Pm && (0, ym.jsxs)(PH.d, {
```

#### 194. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2349` → after: `L2349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2349) · [Before (L2349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2349)

```diff
-               children: (0, Rw.jsx)(Fw.b, {
+               children: (0, ym.jsx)(Om.d, {
```

#### 195. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2365-L2366` → after: `L2365-L2366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2365-L2366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2365-L2366) · [Before (L2365-L2366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2365-L2366)

```diff
-         const sw = (0, Xw.j)(dw.left, dw.right, xw);
-         Ox(ww, "--ss-map-top", xw + 6), Ox(ww, "--ss-map-bottom", null === sw ? null : (0, Xw.h)(ww) - sw + 6)
+         const dm = (0, Gm.p)(Hm.left, Hm.right, Um);
+         AU(mm, "--ss-map-top", Um + 6), AU(mm, "--ss-map-bottom", null === dm ? null : (0, Gm.k)(mm) - dm + 6)
```

#### 196. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2379` → after: `L2379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2379) · [Before (L2379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2379)

```diff
-       const sw = null === xw ? "" : `${Math.ceil(xw)}px`;
+       const dm = null === Um ? "" : `${Math.ceil(Um)}px`;
```

#### 197. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2384` → after: `L2384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2384) · [Before (L2384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2384)

```diff
-       const dw = document.querySelector(`.${vd.F}`),
+       const Hm = document.querySelector(`.${DH.y}`),
```

#### 198. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2386` → after: `L2386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2386) · [Before (L2386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2386)

```diff
-       for (const ow of [document.querySelector(vd.B), dw]) ow && xw.observe(ow);
+       for (const Am of [document.querySelector(DH.x), Hm]) Am && Um.observe(Am);
```

#### 199. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2399-L2400` → after: `L2399-L2400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2399-L2400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2399-L2400) · [Before (L2399-L2400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2399-L2400)

```diff
-       const ww = `.${vd.F}`,
-         dw = document.querySelectorAll(`${vd.B}, ${ww} .TopRightIcon, ${ww} .CondensedSocialBarInner`);
+       const mm = `.${DH.y}`,
+         Hm = document.querySelectorAll(`${DH.x}, ${mm} .TopRightIcon, ${mm} .CondensedSocialBarInner`);
```

#### 200. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2443` → after: `L2443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2443) · [Before (L2443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2443)

```diff
-                     dw.left < xw.right + vd.x && dw.right > xw.left - vd.x && dw.top + Ww < xw.bottom + 4 && dw.bottom + Ww > xw.top && (ww = Math.max(ww, Math.ceil(xw.bottom + 4 - dw.top)))
+                     Hm.left < Um.right + DH.s && Hm.right > Um.left - DH.s && Hm.top + Pm < Um.bottom + 4 && Hm.bottom + Pm > Um.top && (mm = Math.max(mm, Math.ceil(Um.bottom + 4 - Hm.top)))
```

#### 201. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2448-L2449` → after: `L2448-L2449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2448-L2449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2448-L2449) · [Before (L2448-L2449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2448-L2449)

```diff
-               Ww > 0 && (ww.style.top = `${ww.getBoundingClientRect().top+Ww}px`);
-               const Sw = ww.querySelector(`:scope > .${Qd}`),
+               Pm > 0 && (mm.style.top = `${mm.getBoundingClientRect().top+Pm}px`);
+               const Lm = mm.querySelector(`:scope > .${SH}`),
```

#### 202. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2451` → after: `L2451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2451) · [Before (L2451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2451)

```diff
-               (0, Od.l)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (xw = Math.max(xw, Math.ceil(ww.getBoundingClientRect().top + Cw)), dw.style.setProperty("--ss-top-bar-bottom", `${xw}px`))
+               (0, BH.t)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (Um = Math.max(Um, Math.ceil(mm.getBoundingClientRect().top + Fm)), Hm.style.setProperty("--ss-top-bar-bottom", `${Um}px`))
```

#### 203. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2486` → after: `L2486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2486) · [Before (L2486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2486)

```diff
-         children: [(0, Rw.jsxs)(Wd.e, {
+         children: [(0, ym.jsxs)(PH.d, {
```

#### 204. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2497` → after: `L2497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2497) · [Before (L2497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2497)

```diff
-               children: [(0, Rw.jsx)(Fw.b, {
+               children: [(0, ym.jsx)(Om.d, {
```

#### 205. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2529` → after: `L2529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2529) · [Before (L2529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2529)

```diff
-       const sw = (0, Sd.l)(dw);
+       const dm = (0, LH.k)(Hm);
```

#### 206. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2537` → after: `L2537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2537) · [Before (L2537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2537)

```diff
-         children: [(0, Rw.jsx)(Fw.b, {
+         children: [(0, ym.jsx)(Om.d, {
```

#### 207. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2543-L2544` → after: `L2543-L2544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2543-L2544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2543-L2544) · [Before (L2543-L2544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2543-L2544)

```diff
-           children: (0, Sd.d)(sw)
-         }, xw ? sw : void 0)]
+           children: (0, LH.e)(dm)
+         }, Um ? dm : void 0)]
```

#### 208. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2574` → after: `L2574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2574) · [Before (L2574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2574)

```diff
-           children: [(0, Rw.jsx)(Fw.b, {
+           children: [(0, ym.jsx)(Om.d, {
```

#### 209. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2587` → after: `L2587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2587) · [Before (L2587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2587)

```diff
-         children: [(0, Rw.jsx)(Fw.b, {
+         children: [(0, ym.jsx)(Om.d, {
```

#### 210. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2591` → after: `L2591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2591) · [Before (L2591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2591)

```diff
-       })), (0, Rw.jsxs)(Wd.e, {
+       })), (0, ym.jsxs)(PH.d, {
```

#### 211. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2598` → after: `L2598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2598) · [Before (L2598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2598)

```diff
-     var mx = xw(4770);
+     var hU = Um(4714);
```

#### 212. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2655` → after: `L2655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2655) · [Before (L2655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2655)

```diff
-         blendMode: mx.b.Standard
+         blendMode: hU.d.Standard
```

#### 213. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2684` → after: `L2684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2684) · [Before (L2684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2684)

```diff
-         blendMode: mx.b.Standard
+         blendMode: hU.d.Standard
```

#### 214. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2705` → after: `L2705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2705) · [Before (L2705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2705)

```diff
-         blendMode: mx.b.Add
+         blendMode: hU.d.Add
```

#### 215. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2730` → after: `L2730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2730) · [Before (L2730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2730)

```diff
-         blendMode: mx.b.Add
+         blendMode: hU.d.Add
```

#### 216. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2733` → after: `L2733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2733) · [Before (L2733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2733)

```diff
-     var Ex = xw(106);
+     var QU = Um(92);
```

#### 217. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2775` → after: `L2775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2775) · [Before (L2775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2775)

```diff
-       return 1 === dw ? ww : {
+       return 1 === Hm ? mm : {
```

#### 218. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2821` → after: `L2821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2821) · [Before (L2821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2821)

```diff
-           const [vw, Ow] = null !== (ow = dw[Kw]) && void 0 !== ow ? ow : [0, 1], Ww = Math.min(1, vw * xw), Sw = Ow * sw;
+           const [Dm, Bm] = null !== (Am = Hm[xm]) && void 0 !== Am ? Am : [0, 1], Pm = Math.min(1, Dm * Um), Lm = Bm * dm;
```

#### 219. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2925` → after: `L2925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2925) · [Before (L2925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2925)

```diff
-         const ow = wd.f.Ub,
+         const Am = mH.h.Bb,
```

#### 220. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2940` → after: `L2940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2940) · [Before (L2940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2940)

```diff
-     var lx = xw(1693);
+     var TU = Um(1603);
```

#### 221. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2959-L2962` → after: `L2959-L2962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2959-L2962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2959-L2962) · [Before (L2959-L2962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2959-L2962)

```diff
-         const sw = (0, lx.Bb)().gameRender(),
-           Kw = null !== (ww = null === sw || void 0 === sw ? void 0 : sw.backing) && void 0 !== ww ? ww : null === sw || void 0 === sw ? void 0 : sw.canvas,
-           ow = null !== (dw = null === Kw || void 0 === Kw ? void 0 : Kw.width) && void 0 !== dw ? dw : 0,
-           vw = null !== (xw = null === Kw || void 0 === Kw ? void 0 : Kw.height) && void 0 !== xw ? xw : 0;
+         const dm = (0, TU.vb)().gameRender(),
+           xm = null !== (mm = null === dm || void 0 === dm ? void 0 : dm.backing) && void 0 !== mm ? mm : null === dm || void 0 === dm ? void 0 : dm.canvas,
+           Am = null !== (Hm = null === xm || void 0 === xm ? void 0 : xm.width) && void 0 !== Hm ? Hm : 0,
+           Dm = null !== (Um = null === xm || void 0 === xm ? void 0 : xm.height) && void 0 !== Um ? Um : 0;
```

#### 222. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2982-L2984` → after: `L2982-L2984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2982-L2984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2982-L2984) · [Before (L2982-L2984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2982-L2984)

```diff
-     var Qx = xw(66117),
-       Rx = xw(66123),
-       zx = xw(4786);
+     var SU = Um(66518),
+       rU = Um(66523),
+       gU = Um(4756);
```

#### 223. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3014` → after: `L3014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3014) · [Before (L3014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3014)

```diff
-               children: [(0, Rw.jsx)(Wd.e, {
+               children: [(0, ym.jsx)(PH.d, {
```

#### 224. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3018` → after: `L3018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3018) · [Before (L3018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3018)

```diff
-                 children: (0, Rw.jsx)(Fw.b, {
+                 children: (0, ym.jsx)(Om.d, {
```

#### 225. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3036` → after: `L3036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3036) · [Before (L3036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3036)

```diff
-             children: [(0, Rw.jsx)(Fw.b, {
+             children: [(0, ym.jsx)(Om.d, {
```

#### 226. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3090` → after: `L3090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3090) · [Before (L3090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3090)

```diff
-         Cw.k.setItem(Fx, xw + 1), this.introUntil = ww + (xw < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", ww), this.stageAt = ww - 300 * dw
+         Fm.f.setItem(VU, Um + 1), this.introUntil = mm + (Um < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", mm), this.stageAt = mm - 300 * Hm
```

#### 227. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3097` → after: `L3097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3097) · [Before (L3097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3097)

```diff
-         return null !== (ww = Cw.k.getItem(Fx)) && void 0 !== ww ? ww : 0
+         return null !== (mm = Fm.f.getItem(VU)) && void 0 !== mm ? mm : 0
```

#### 228. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3101` → after: `L3101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3101) · [Before (L3101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3101)

```diff
-         (null === (dw = this.fade) || void 0 === dw || !dw.isConnected) && ww - this.fadeLookedAt >= 250 && (this.fadeLookedAt = ww, this.fade = document.querySelector(`[${zx.d}]`));
+         (null === (Hm = this.fade) || void 0 === Hm || !Hm.isConnected) && mm - this.fadeLookedAt >= 250 && (this.fadeLookedAt = mm, this.fade = document.querySelector(`[${gU.c}]`));
```

#### 229. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3104` → after: `L3104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3104) · [Before (L3104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3104)

```diff
-         const vw = null !== (sw = null === (Kw = ow.backgroundColor.match(/\d+/g)) || void 0 === Kw ? void 0 : Kw.slice(0, 3).map(Number)) && void 0 !== sw ? sw : [];
+         const Dm = null !== (dm = null === (xm = Am.backgroundColor.match(/\d+/g)) || void 0 === xm ? void 0 : xm.slice(0, 3).map(Number)) && void 0 !== dm ? dm : [];
```

#### 230. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3123` → after: `L3123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3123) · [Before (L3123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3123)

```diff
-         } = (0, Ww.o)(["isTouchScreen"]), ow = (0, Sw.w)();
+         } = (0, Pm.l)(["isTouchScreen"]), Am = (0, Lm.x)();
```

#### 231. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3136` → after: `L3136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3136) · [Before (L3136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3136)

```diff
-           children: (0, Rw.jsxs)(Wd.e, {
+           children: (0, ym.jsxs)(PH.d, {
```

#### 232. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3142` → after: `L3142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3142) · [Before (L3142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3142)

```diff
-               children: [(0, Rw.jsx)(Fw.b, {
+               children: [(0, ym.jsx)(Om.d, {
```

#### 233. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3148` → after: `L3148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3148) · [Before (L3148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3148)

```diff
-               children: [(0, Rw.jsx)(Fw.b, {
+               children: [(0, ym.jsx)(Om.d, {
```

#### 234. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3209` → after: `L3209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3209) · [Before (L3209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3209)

```diff
-           Cw = ww, document.body.classList.add(Bx), bw = new ux(ww, vw), mw = new Qx.b(ww, Rx.f), Dw = new rx(ww), Yw = new kx(ww);
+           Fm = mm, document.body.classList.add(fU), bm = new JU(mm, Dm), am = new SU.c(mm, rU.g), km = new uU(mm), Rm = new eU(mm);
```

#### 235. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3216` → after: `L3216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3216) · [Before (L3216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3216)

```diff
-           tw = dw, Hw = (0, ow.O)((0, Kw.createElement)(Kw.Fragment, null, (0, Kw.createElement)(Kx, {
+           lm = Hm, hm = (0, Am.R)((0, xm.createElement)(xm.Fragment, null, (0, xm.createElement)(UU, {
```

#### 236. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3239` → after: `L3239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3239) · [Before (L3239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3239)

```diff
-           const Yw = null !== (xw = Cw) && void 0 !== xw && xw.readDrawnPosition(vw, Sw) ? Sw : null;
+           const Rm = null !== (Um = Fm) && void 0 !== Um && Um.readDrawnPosition(Dm, Lm) ? Lm : null;
```

#### 237. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3268` → after: `L3268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3268) · [Before (L3268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3268)

```diff
-           } else if ("secretSantaTip" === ww) Ow.tips.qb(dw.santaTipMoment);
+           } else if ("secretSantaTip" === mm) Bm.tips.ab(Hm.santaTipMoment);
```

#### 238. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3271` → after: `L3271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3271) · [Before (L3271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3271)

```diff
-             if (null === (Sw = Dw) || void 0 === Sw || Sw.qb(dw), Ww.receiveFlyover(dw.santaFlyoverWaitMs), Ww.isFirstMatches()) null === (Hw = Cw) || void 0 === Hw || Hw.sendMessageToServer("secretSantaLongIntro", null)
+             if (null === (Lm = km) || void 0 === Lm || Lm.ab(Hm), Pm.receiveFlyover(Hm.santaFlyoverWaitMs), Pm.isFirstMatches()) null === (hm = Fm) || void 0 === hm || hm.sendMessageToServer("secretSantaLongIntro", null)
```

#### 239. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3283` → after: `L3283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3283) · [Before (L3283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3283)

```diff
-   66239: (ww, dw, xw) => {
+   66651: (mm, Hm, Um) => {
```

#### 240. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3285-L3286` → after: `L3285-L3286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3285-L3286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3285-L3286) · [Before (L3285-L3286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3285-L3286)

```diff
-       b: () => ow,
-       d: () => Kw
+       e: () => Am,
+       g: () => xm
```

#### 241. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3288-L3289` → after: `L3288-L3289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3288-L3289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3288-L3289) · [Before (L3288-L3289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3288-L3289)

```diff
-     var sw = xw(161);
-     const Kw = (0, sw.xb)([0, 0, -1]),
+     var dm = Um(151);
+     const xm = (0, dm.pb)([0, 0, -1]),
```

#### 242. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3292` → after: `L3292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3292) · [Before (L3292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3292)

```diff
-         bearing: (0, sw.xb)([0, 0, 1])
+         bearing: (0, dm.pb)([0, 0, 1])
```

#### 243. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3295` → after: `L3295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3295) · [Before (L3295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3295)

```diff
-         bearing: (0, sw.xb)([-1, 0, 0])
+         bearing: (0, dm.pb)([-1, 0, 0])
```

#### 244. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3301` → after: `L3301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3301) · [Before (L3301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3301)

```diff
-         bearing: (0, sw.xb)([1, 0, 0])
+         bearing: (0, dm.pb)([1, 0, 0])
```

#### 245. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3304` → after: `L3304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3304) · [Before (L3304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3304)

```diff
-   66245: (ww, dw, xw) => {
+   66657: (mm, Hm, Um) => {
```

#### 246. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3306-L3308` → after: `L3306-L3308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3306-L3308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3306-L3308) · [Before (L3306-L3308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3306-L3308)

```diff
-       c: () => Kw,
-       g: () => ow,
-       k: () => vw
+       b: () => xm,
+       d: () => Am,
+       f: () => Dm
```

#### 247. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3310` → after: `L3310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3310) · [Before (L3310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3310)

```diff
-     var sw = xw(66239);
+     var dm = Um(66651);
```

#### 248. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3317` → after: `L3317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3317) · [Before (L3317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3317)

```diff
-       return sw.d - ww
+       return dm.g - mm
```

#### 249. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3326` → after: `L3326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3326) · [Before (L3326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3326)

```diff
-       return `rotate(${sw}rad) translate(-${dw}%, -${xw}%)`
+       return `rotate(${dm}rad) translate(-${Hm}%, -${Um}%)`
```

#### 250. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3329` → after: `L3329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3329) · [Before (L3329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3329)

```diff
-   65590: (ww, dw, xw) => {
+   66039: (mm, Hm, Um) => {
```

#### 251. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3331` → after: `L3331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3331) · [Before (L3331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3331)

```diff
-       e: () => sw,
+       d: () => dm,
```

#### 252. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3378` → after: `L3378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3378) · [Before (L3378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3378)

```diff
-         const ow = null !== (sw = this.particles) && void 0 !== sw ? sw : this.make(ww, dw, xw);
+         const Am = null !== (dm = this.particles) && void 0 !== dm ? dm : this.make(mm, Hm, Um);
```

#### 253. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3386` → after: `L3386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3386) · [Before (L3386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3386)

```diff
-             texture: null !== (xw = ww.texture) && void 0 !== xw ? xw : ww.soft ? ow : "square_particle",
+             texture: null !== (Um = mm.texture) && void 0 !== Um ? Um : mm.soft ? Am : "square_particle",
```

#### 254. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3431` → after: `L3431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3431) · [Before (L3431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3431)

```diff
-   66117: (ww, dw, xw) => {
+   66518: (mm, Hm, Um) => {
```

#### 255. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3433` → after: `L3433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3433) · [Before (L3433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3433)

```diff
-       b: () => Kw
+       c: () => xm
```

#### 256. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3435` → after: `L3435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3435) · [Before (L3435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3435)

```diff
-     var sw = xw(106);
+     var dm = Um(92);
```

#### 257. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3488` → after: `L3488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3488) · [Before (L3488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3488)

```diff
-   66123: (ww, dw, xw) => {
+   66523: (mm, Hm, Um) => {
```

#### 258. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3490-L3491` → after: `L3490-L3491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3490-L3491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3490-L3491) · [Before (L3490-L3491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3490-L3491)

```diff
-       d: () => Hw,
-       f: () => Ww
+       e: () => hm,
+       g: () => Pm
```

#### 259. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3493-L3494` → after: `L3493-L3494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3493-L3494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3493-L3494) · [Before (L3493-L3494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3493-L3494)

```diff
-     var sw = xw(4770),
-       Kw = xw(65590);
+     var dm = Um(4714),
+       xm = Um(66039);
```

#### 260. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3532-L3535` → after: `L3532-L3535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3532-L3535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3532-L3535) · [Before (L3532-L3535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3532-L3535)

```diff
-           minLifeTime: vw[0] / Kw.e,
-           maxLifeTime: vw[1] / Kw.e,
-           minEmitPower: 1.1 * Kw.e * .8,
-           maxEmitPower: 1.1 * Kw.e * 1.2,
+           minLifeTime: Dm[0] / xm.d,
+           maxLifeTime: Dm[1] / xm.d,
+           minEmitPower: 1.1 * xm.d * .8,
+           maxEmitPower: 1.1 * xm.d * 1.2,
```

#### 261. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3542` → after: `L3542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3542) · [Before (L3542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3542)

```diff
-           blendMode: sw.b.Standard
+           blendMode: dm.d.Standard
```

#### 262. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3565-L3568` → after: `L3565-L3568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3565-L3568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3565-L3568) · [Before (L3565-L3568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3565-L3568)

```diff
-           minLifeTime: Sw[0] / Kw.e,
-           maxLifeTime: Sw[1] / Kw.e,
-           minEmitPower: 14 * Kw.e * .9,
-           maxEmitPower: 14 * Kw.e * 1.1,
+           minLifeTime: Lm[0] / xm.d,
+           maxLifeTime: Lm[1] / xm.d,
+           minEmitPower: 14 * xm.d * .9,
+           maxEmitPower: 14 * xm.d * 1.1,
```

#### 263. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3575` → after: `L3575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3575) · [Before (L3575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3575)

```diff
-           blendMode: sw.b.Standard
+           blendMode: dm.d.Standard
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (damc28.c01b215b → sc9uua.5741bbec)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (167 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L4)

```diff
-   66250: (ww, dw, xw) => {
+   66664: (mm, Hm, Um) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L8)

```diff
-     var sw = xw(66);
+     var dm = Um(50);
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L14-L18` → after: `L14-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L14-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L14-L18) · [Before (L14-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L14-L18)

```diff
-     var vw = xw(5027),
-       Ow = xw(66025),
-       Ww = xw(66019),
-       Sw = xw(65677),
-       Cw = xw(1412),
+     var Dm = Um(5e3),
+       Bm = Um(66448),
+       Pm = Um(66440),
+       Lm = Um(66116),
+       Fm = Um(1319),
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L20-L25` → after: `L20-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L20-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L20-L25) · [Before (L20-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L20-L25)

```diff
-       bw = xw(1943),
-       mw = xw(42896),
-       Dw = xw(1567),
-       Yw = xw(65695),
-       tw = xw(65698),
-       Mw = xw(161);
+       bm = Um(1844),
+       am = Um(43173),
+       km = Um(1471),
+       Rm = Um(66127),
+       lm = Um(66132),
+       Im = Um(151);
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L30) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L30)

```diff
-       return "tdm" === dw && yw(ww) ? ow[ww] : null !== (xw = (0, Mw.gb)(ww)) && void 0 !== xw ? xw : "#ffffff"
+       return "tdm" === Hm && Qm(mm) ? Am[mm] : null !== (Um = (0, Im.$)(mm)) && void 0 !== Um ? Um : "#ffffff"
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L39-L40` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L39-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L39-L40) · [Before (L39-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L39-L40)

```diff
-         Red: `${nw}teamRed`,
-         Blue: `${nw}teamBlue`
+         Red: `${Nm}teamRed`,
+         Blue: `${Nm}teamBlue`
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L43-L45` → after: `L43-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L43-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L43-L45) · [Before (L43-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L43-L45)

```diff
-         diamonds: `${nw}mutation_diamonds`,
-         explosives: `${nw}mutation_explosives`,
-         gungame: `${nw}mutation_gungame`
+         diamonds: `${Nm}mutation_diamonds`,
+         explosives: `${Nm}mutation_explosives`,
+         gungame: `${Nm}mutation_gungame`
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L61-L62` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L61-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L61-L62) · [Before (L61-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L61-L62)

```diff
-     var Jw = xw(65707),
-       pw = xw(1446);
+     var Xm = Um(66138),
+       tm = Um(1361);
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L65-L67` → after: `L65-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L65-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L65-L67) · [Before (L65-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L65-L67)

```diff
-         streak: `${nw}scoreIs_streak`,
-         diamonds: `${nw}scoreIs_diamonds`,
-         kills: `${nw}scoreIs_kills`
+         streak: `${Nm}scoreIs_streak`,
+         diamonds: `${Nm}scoreIs_diamonds`,
+         kills: `${Nm}scoreIs_kills`
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L78-L79` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L78-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L78-L79) · [Before (L78-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L78-L79)

```diff
-       } = (0, Dw.I)(), ow = (0, Jw.i)(xw, "leaderboard"), vw = (0, Jw.i)(xw, "hud"), [, Ow = "lobby", , Ww = "normal", , , Sw = "", , , Cw = null] = null !== (dw = vw.wire) && void 0 !== dw ? dw : [], Mw = (0, mw.l)("match" === Ow ? vw.endsAt : 0), Vw = (0, tw.j)(), Iw = "tdm" == … [truncated]
-       return (0, pw.jsxs)(Yw.g, {
+       } = (0, km.I)(), Am = (0, Xm.g)(Um, "leaderboard"), Dm = (0, Xm.g)(Um, "hud"), [, Bm = "lobby", , Pm = "normal", , , Lm = "", , , Fm = null] = null !== (Hm = Dm.wire) && void 0 !== Hm ? Hm : [], Im = (0, am.k)("match" === Bm ? Dm.endsAt : 0), sm = (0, lm.k)(), pm = "tdm" == … [truncated]
+       return (0, tm.jsxs)(Rm.k, {
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L81) · [Before (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L81)

```diff
-         title: Kw(Iw ? `${nw}teamDeathmatch` : `${nw}freeForAll`),
+         title: xm(pm ? `${Nm}teamDeathmatch` : `${Nm}freeForAll`),
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L89) · [Before (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L89)

```diff
-             children: [(0, pw.jsx)(bw.b, {
+             children: [(0, tm.jsx)(bm.d, {
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L91) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L91)

```diff
-             }), " ", (0, mw.d)(Mw)]
+             }), " ", (0, am.e)(Im)]
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L98` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L98) · [Before (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L98)

```diff
-             children: Kw(`${nw}kdLegend`)
+             children: xm(`${Nm}kdLegend`)
```
