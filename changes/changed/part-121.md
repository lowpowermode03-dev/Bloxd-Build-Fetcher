# Changed — Bundle Modifications Report (Part 121 / 140)

- **Updated at**: `2026-12-30T21:02 JST`
- **Part**: `121 / 140` (**386** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 120](part-120.md) · [Part 122 →](part-122.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderLite.js` (damc28.c01b215b → sc9uua.5741bbec · continued)

- **File**: `bundles/bloxd.io/chunks/js/renderLite.js` (71 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070)

#### 3. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L32) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L32)

```diff
-         return void 0 === ww || ww === this.noted || dw - this.atMs < xw ? null : (this.noted = ww, this.lines++, this.atMs = dw, `${this.label}: ${ww}`)
+         return void 0 === mm || mm === this.noted || Hm - this.atMs < Um ? null : (this.noted = mm, this.lines++, this.atMs = Hm, `${this.label}: ${mm}`)
```

#### 4. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L47) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L47)

```diff
-           "" !== Kw && this.text(`${Kw} ${ww}`, dw).length > 350 && (sw.push(this.logged(Kw, dw)), Kw = ""), Kw += "" === Kw ? ww : ` ${ww}`
+           "" !== xm && this.text(`${xm} ${mm}`, Hm).length > 350 && (dm.push(this.logged(xm, Hm)), xm = ""), xm += "" === xm ? mm : ` ${mm}`
```

#### 5. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L56-L57` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L56-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L56-L57) · [Before (L56-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L56-L57)

```diff
-             dw = Number(null !== (Sw = null === ww || void 0 === ww ? void 0 : ww[1]) && void 0 !== Sw ? Sw : 1 / 0),
-             xw = null !== (Cw = null === ww || void 0 === ww ? void 0 : ww[2]) && void 0 !== Cw ? Cw : "";
+             Hm = Number(null !== (Lm = null === mm || void 0 === mm ? void 0 : mm[1]) && void 0 !== Lm ? Lm : 1 / 0),
+             Um = null !== (Fm = null === mm || void 0 === mm ? void 0 : mm[2]) && void 0 !== Fm ? Fm : "";
```

#### 6. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L60) · [Before (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L60)

```diff
-         return vw > 0 && ow(`+${vw} under 250 ms${Ow>0?`, ${Ow} blocking ${Ww} ms`:""}`), "" !== Kw ? sw.push(this.logged(Kw, dw)) : xw && this.stuckLines < 20 && (this.stuckLines++, sw.push(this.logged("none ended", dw))), sw
+         return Dm > 0 && Am(`+${Dm} under 250 ms${Bm>0?`, ${Bm} blocking ${Pm} ms`:""}`), "" !== xm ? dm.push(this.logged(xm, Hm)) : Um && this.stuckLines < 20 && (this.stuckLines++, dm.push(this.logged("none ended", Hm))), dm
```

#### 7. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L66` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L66) · [Before (L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L66)

```diff
-         return `compiles running ${null!==(dw=null===(xw=/^running (\d+)/.exec(sw))||void 0===xw?void 0:xw[1])&&void 0!==dw?dw:"?"}${sw.includes(" not listed;")?"+":""}, lines ${this.linesLogged}`
+         return `compiles running ${null!==(Hm=null===(Um=/^running (\d+)/.exec(dm))||void 0===Um?void 0:Um[1])&&void 0!==Hm?Hm:"?"}${dm.includes(" not listed;")?"+":""}, lines ${this.linesLogged}`
```

#### 8. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L69) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L69)

```diff
-         return `webgpu compile times ${this.linesLogged+1}: ${ww}; ${dw}`
+         return `webgpu compile times ${this.linesLogged+1}: ${mm}; ${Hm}`
```

#### 9. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L83) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L83)

```diff
-         return this.linkLinesLogged = sw + xw.length, Kw > 0 ? [`gl link lines: ${Kw} not logged`, ...ow] : ow
+         return this.linkLinesLogged = dm + Um.length, xm > 0 ? [`gl link lines: ${xm} not logged`, ...Am] : Am
```

#### 10. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L89-L90` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L89-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L89-L90) · [Before (L89-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L89-L90)

```diff
-             const [xw, sw] = ww.split(":"), Kw = null !== (dw = Mw.get(xw.slice(-1))) && void 0 !== dw ? dw : "";
-             return `gl link failed: program row ${parseInt(xw)}${Kw}, read ${sw} ms after issue`
+             const [Um, dm] = mm.split(":"), xm = null !== (Hm = Im.get(Um.slice(-1))) && void 0 !== Hm ? Hm : "";
+             return `gl link failed: program row ${parseInt(Um)}${xm}, read ${dm} ms after issue`
```

#### 11. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L95) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L95)

```diff
-         return this.heldLogged || void 0 === ww ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${ww}`)
+         return this.heldLogged || void 0 === mm ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${mm}`)
```

#### 12. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L99` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L99) · [Before (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L99)

```diff
-         return [Kw && `${Kw}; tab ${(0,tw.e)(sw)}`, this.programUse.line(dw, xw)].filter((ww => null !== ww))
+         return [xm && `${xm}; tab ${(0,lm.f)(dm)}`, this.programUse.line(Hm, Um)].filter((mm => null !== mm))
```

#### 13. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L102-L103` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L102-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L102-L103) · [Before (L102-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L102-L103)

```diff
-     var Nw = xw(8251),
-       Pw = xw(13611);
+     var Mm = Um(8283),
+       Km = Um(13726);
```

#### 14. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L122` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L122) · [Before (L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L122)

```diff
-       return "first" === ww ? "the first frame" : "visibility" === ww ? "the first frame since the tab was hidden or shown" : "nested" === ww ? "inside another frame's call" : `${(0,Pw.c)(ww)} ms since the last frame's call${dw>0?` (${dw} animation frames skipped)`:""}`
+       return "first" === mm ? "the first frame" : "visibility" === mm ? "the first frame since the tab was hidden or shown" : "nested" === mm ? "inside another frame's call" : `${(0,Km.e)(mm)} ms since the last frame's call${Hm>0?` (${Hm} animation frames skipped)`:""}`
```

#### 15. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L135` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L135) · [Before (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L135)

```diff
-         return this.used++, this.used === this.max ? `${ww}; ${this.unlogged}` : ww
+         return this.used++, this.used === this.max ? `${mm}; ${this.unlogged}` : mm
```

#### 16. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L166-L167` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L166-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L166-L167) · [Before (L166-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L166-L167)

```diff
-         vw = null === xw ? "" : `, view +${Math.round(xw)}`;
-       return `slow frame +${Math.round(ww.enteredMs)} (${function(ww){switch(ww.caller){case"animationFrame":return ww.nested?"event's frame":"animation frame";case"socket":return"socket's frame";case"starved":return"starved page's frame";case"other":return"event's frame"}}(ww)}, … [truncated]
+         Dm = null === Um ? "" : `, view +${Math.round(Um)}`;
+       return `slow frame +${Math.round(mm.enteredMs)} (${function(mm){switch(mm.caller){case"animationFrame":return mm.nested?"event's frame":"animation frame";case"socket":return"socket's frame";case"starved":return"starved page's frame";case"other":return"event's frame"}}(mm)}, … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L170` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L170) · [Before (L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L170)

```diff
-         return `; render split: sends ${(0,Pw.c)(ww.sendsUs/1e3)}, prep ${(0,Pw.c)(ww.prepUs/1e3)}, gl ${(0,Pw.c)(ww.drawUs/1e3)}, emit ${(0,Pw.c)(ww.emitUs/1e3)}, other ${(0,Pw.c)(dw/1e3)}`
+         return `; render split: sends ${(0,Km.e)(mm.sendsUs/1e3)}, prep ${(0,Km.e)(mm.prepUs/1e3)}, gl ${(0,Km.e)(mm.drawUs/1e3)}, emit ${(0,Km.e)(mm.emitUs/1e3)}, other ${(0,Km.e)(Hm/1e3)}`
```

#### 18. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L175` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L175) · [Before (L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L175)

```diff
-         return `; events split: read ${(0,Pw.c)(xw)}, walk ${(0,Pw.c)(dw-ww.eventsReadMs)}, after ${(0,Pw.c)(ww.coreEndMs-dw)}`
+         return `; events split: read ${(0,Km.e)(Um)}, walk ${(0,Km.e)(Hm-mm.eventsReadMs)}, after ${(0,Km.e)(mm.coreEndMs-Hm)}`
```

#### 19. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L196` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L196) · [Before (L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L196)

```diff
-       return `${Math.round(ww/1024)} KB`
+       return `${Math.round(mm/1024)} KB`
```

#### 20. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L200-L201` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L200-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L200-L201) · [Before (L200-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L200-L201)

```diff
-       const dw = null === ww.draws ? "draws unread" : `${ww.draws} draws`;
-       if (null === ww.gl) return `${ww.kind} ${dw}, GL counts unread`;
+       const Hm = null === mm.draws ? "draws unread" : `${mm.draws} draws`;
+       if (null === mm.gl) return `${mm.kind} ${Hm}, GL counts unread`;
```

#### 21. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L203` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L203) · [Before (L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L203)

```diff
-       return 0 === xw.glCalls && null !== ww.draws && ww.draws > 0 ? `${ww.kind} ${dw}` : `${ww.kind} ${dw}, ${xw.glCalls} GL calls, ${xw.glBufferWrites} buffer writes ${aw(xw.glBufferBytes)}, ${xw.glTextureUploads} texture uploads ${aw(xw.glTextureBytes)}, ${xw.glPrograms} progr … [truncated]
+       return 0 === Um.glCalls && null !== mm.draws && mm.draws > 0 ? `${mm.kind} ${Hm}` : `${mm.kind} ${Hm}, ${Um.glCalls} GL calls, ${Um.glBufferWrites} buffer writes ${nm(Um.glBufferBytes)}, ${Um.glTextureUploads} texture uploads ${nm(Um.glTextureBytes)}, ${Um.glPrograms} progr … [truncated]
```

#### 22. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L223` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L223) · [Before (L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L223)

```diff
-           return `stalled frame +${Math.round(ww.enteredMs)} (${ww.kind}): ${Kw}, call ${(0,Pw.c)(ww.coreEndMs-ww.enteredMs)} ms; the ${xw.length} frames before, oldest first: ${ow}; itself: ${Aw(sw)}; ${function(ww){let dw=0,xw=0;for(const sw of ww)dw+=sw.gpuTimed,xw+=sw.gpuUs;r … [truncated]
+           return `stalled frame +${Math.round(mm.enteredMs)} (${mm.kind}): ${xm}, call ${(0,Km.e)(mm.coreEndMs-mm.enteredMs)} ms; the ${Um.length} frames before, oldest first: ${Am}; itself: ${om(dm)}; ${function(mm){let Hm=0,Um=0;for(const dm of mm)Hm+=dm.gpuTimed,Um+=dm.gpuUs;r … [truncated]
```

#### 23. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L240) · [Before (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L240)

```diff
-           draws: null === ww.census ? null : "drawn" === ww.kind ? (0, Ww.b)(ww.census) : 0,
+           draws: null === mm.census ? null : "drawn" === mm.kind ? (0, Pm.e)(mm.census) : 0,
```

#### 24. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L282` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L282) · [Before (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L282)

```diff
-       return xw >= 10 ? `${Math.round(xw)}` : xw.toFixed(1).replace(/\.0$/, "")
+       return Um >= 10 ? `${Math.round(Um)}` : Um.toFixed(1).replace(/\.0$/, "")
```

#### 25. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L286` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L286) · [Before (L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L286)

```diff
-       return `${(ww/dw/1024).toFixed(1)} KiB`
+       return `${(mm/Hm/1024).toFixed(1)} KiB`
```

#### 26. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L303-L304` → after: `L303-L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L303-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L303-L304) · [Before (L303-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L303-L304)

```diff
-         sw = [`${Math.round(xw)}s: ${ww.drawn} drawn (${(ww.drawn/xw).toFixed(1)}/s), ${ww.paced} paced, ${ww.frames-ww.drawn-ww.paced} skipped`, `gap max ${Math.round(ww.gapMaxMs)} ms, ${ww.longGaps} over 50 ms`, ...null === dw.compiles ? [] : [dw.compiles], `render cpu ${ww.dra … [truncated]
-       null !== dw.gpu && sw.push(`gpu ${dw.gpu.timed?(dw.gpu.us/dw.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${dw.gpu.timed} timed`);
+         dm = [`${Math.round(Um)}s: ${mm.drawn} drawn (${(mm.drawn/Um).toFixed(1)}/s), ${mm.paced} paced, ${mm.frames-mm.drawn-mm.paced} skipped`, `gap max ${Math.round(mm.gapMaxMs)} ms, ${mm.longGaps} over 50 ms`, ...null === Hm.compiles ? [] : [Hm.compiles], `render cpu ${mm.dra … [truncated]
+       null !== Hm.gpu && dm.push(`gpu ${Hm.gpu.timed?(Hm.gpu.us/Hm.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${Hm.gpu.timed} timed`);
```

#### 27. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L306) · [Before (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L306)

```diff
-       sw.push(null === Kw ? "draws none yet" : `draws ${(0,Ww.b)(Kw)} (terrain ${Kw.terrainOpaque}+${Kw.terrainTransparent}, pack ${Kw.terrainPack}, meshes ${Kw.regular+Kw.thin+Kw.line+Kw.text} (${Kw.text} text, ${Kw.thin} thin, ${Kw.line} line), sky ${Kw.earthSky+Kw.skyMeshes},  … [truncated]
+       dm.push(null === xm ? "draws none yet" : `draws ${(0,Pm.e)(xm)} (terrain ${xm.terrainOpaque}+${xm.terrainTransparent}, pack ${xm.terrainPack}, meshes ${xm.regular+xm.thin+xm.line+xm.text} (${xm.text} text, ${xm.thin} thin, ${xm.line} line), sky ${xm.earthSky+xm.skyMeshes},  … [truncated]
```

#### 28. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L317) · [Before (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L317)

```diff
-           vw.push(`${Ww} ${uw(ww,xw)}${void 0===Sw?"":` of ${rw(dw,xw)}`}`)
+           Dm.push(`${Pm} ${Tm(mm,Um)}${void 0===Lm?"":` of ${em(Hm,Um)}`}`)
```

#### 29. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L319) · [Before (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L319)

```diff
-         return `gl calls ${uw(Kw,xw)} a drawn frame (${vw.join(", ")}, other ${uw(ow,xw)})`
+         return `gl calls ${Tm(xm,Um)} a drawn frame (${Dm.join(", ")}, other ${Tm(Am,Um)})`
```

#### 30. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L322-L323` → after: `L322-L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L322-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L322-L323) · [Before (L322-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L322-L323)

```diff
-       const vw = null === dw.gpuBytesBefore ? "" : ` (${dw.gpuBytes>=dw.gpuBytesBefore?"+":"-"}${qw(Math.abs(dw.gpuBytes-dw.gpuBytesBefore))})`;
-       return sw.push(`gpu mem ${qw(dw.gpuBytes)} MiB${vw}`), sw.push(`pending ${dw.pending}`, "terrain " + (dw.terrainDrawn ? "drawn" : "not drawn yet")), dw.eventsUnlogged > 0 && sw.push(`${dw.eventsUnlogged} events unlogged`), sw.join("; ")
+       const Dm = null === Hm.gpuBytesBefore ? "" : ` (${Hm.gpuBytes>=Hm.gpuBytesBefore?"+":"-"}${um(Math.abs(Hm.gpuBytes-Hm.gpuBytesBefore))})`;
+       return dm.push(`gpu mem ${um(Hm.gpuBytes)} MiB${Dm}`), dm.push(`pending ${Hm.pending}`, "terrain " + (Hm.terrainDrawn ? "drawn" : "not drawn yet")), Hm.eventsUnlogged > 0 && dm.push(`${Hm.eventsUnlogged} events unlogged`), dm.join("; ")
```

#### 31. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L330` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L330) · [Before (L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L330)

```diff
-         return this.logged >= 20 || this.seen.has(ww) ? (this.unlogged++, null) : (this.seen.add(ww), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${ww}` : ww)
+         return this.logged >= 20 || this.seen.has(mm) ? (this.unlogged++, null) : (this.seen.add(mm), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${mm}` : mm)
```

#### 32. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L339` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L339) · [Before (L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L339)

```diff
-       (0, Dw.h)("renderlite", ww)
+       (0, km.j)("renderlite", mm)
```

#### 33. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L343` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L343) · [Before (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L343)

```diff
-         this.frames = new hw, this.slowFrames = new Jw, this.stalls = new jw, this.decodeLines = 0, this.events = new Rw, this.programLines = new Iw, this.compileSummary = new nw("webgpu compiles"), this.compileTimes = new Vw, this.hidden = new tw.d, this.session = null, this.sam … [truncated]
+         this.frames = new Jm, this.slowFrames = new Xm, this.stalls = new zm, this.decodeLines = 0, this.events = new ym, this.programLines = new pm, this.compileSummary = new Nm("webgpu compiles"), this.compileTimes = new sm, this.hidden = new lm.e, this.session = null, this.sam … [truncated]
```

#### 34. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L347` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L347) · [Before (L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L347)

```diff
-             return xw < 20 && ww.width * ww.height * 4 < 1048576 ? null : `image decode ${null===ww.url?"bytes":null!==(dw=ww.url.split("?")[0].split("/").pop())&&void 0!==dw?dw:ww.url} ${ww.width}x${ww.height} (${Math.round(ww.bytes/1024)} KB PNG) +${Math.round(ww.startMs)}: cal … [truncated]
+             return Um < 20 && mm.width * mm.height * 4 < 1048576 ? null : `image decode ${null===mm.url?"bytes":null!==(Hm=mm.url.split("?")[0].split("/").pop())&&void 0!==Hm?Hm:mm.url} ${mm.width}x${mm.height} (${Math.round(mm.bytes/1024)} KB PNG) +${Math.round(mm.startMs)}: cal … [truncated]
```

#### 35. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L353` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L353) · [Before (L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L353)

```diff
-         }, this.rb = () => {
+         }, this.Rb = () => {
```

#### 36. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L356` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L356) · [Before (L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L356)

```diff
-             Kw = (0, Hw.i)(),
+             xm = (0, hm.h)(),
```

#### 37. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L366-L367` → after: `L366-L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L366-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L366-L367) · [Before (L366-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L366-L367)

```diff
-           const Sw = xw.headerWord(Ow.jb.GpuTimed),
-             bw = xw.headerWord(Ow.jb.GpuFrameUs),
+           const Lm = Um.headerWord(Bm.eb.GpuTimed),
+             bm = Um.headerWord(Bm.eb.GpuFrameUs),
```

#### 38. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L372` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L372) · [Before (L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L372)

```diff
-             Dw = (0, Ww.e)(Kw.api),
+             km = (0, Pm.i)(xm.api),
```

#### 39. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L375` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L375) · [Before (L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L375)

```diff
-           const tw = null !== (ww = null === (dw = (0, Cw.bb)((0, sw.w)())) || void 0 === dw ? void 0 : dw.hG()) && void 0 !== ww ? ww : 0;
+           const lm = null !== (mm = null === (Hm = (0, Fm.ob)((0, dm.D)())) || void 0 === Hm ? void 0 : Hm.cW()) && void 0 !== mm ? mm : 0;
```

#### 40. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L383-L384` → after: `L383-L384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L383-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L383-L384) · [Before (L383-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L383-L384)

```diff
-             pending: xw.headerWord(Ow.jb.RenderPending),
-             terrainDrawn: 0 !== (xw.headerWord(Ow.jb.LoadSteps) & Ow.xb.TerrainDrawn),
+             pending: Um.headerWord(Bm.eb.RenderPending),
+             terrainDrawn: 0 !== (Um.headerWord(Bm.eb.LoadSteps) & Bm.vb.TerrainDrawn),
```

#### 41. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L389-L390` → after: `L389-L390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L389-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L389-L390) · [Before (L389-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L389-L390)

```diff
-           void 0 !== (null === Mw || void 0 === Mw ? void 0 : Mw.meshMaterials) && (zw(`mesh materials ${Mw.meshMaterials}`), delete Mw.meshMaterials), this.gpuBytes = tw, this.windowStart = ow
-         }, this.webGpu = "webgpu" === (null === ww || void 0 === ww ? void 0 : ww.backend), zw(`${(0,Nw.c)(ww)}; client ${Kw.p.client} (${Kw.p.reason})`), setInterval(this.rb, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, mw.q)(this.decoded)
+           void 0 !== (null === Im || void 0 === Im ? void 0 : Im.meshMaterials) && (Em(`mesh materials ${Im.meshMaterials}`), delete Im.meshMaterials), this.gpuBytes = lm, this.windowStart = Am
+         }, this.webGpu = "webgpu" === (null === mm || void 0 === mm ? void 0 : mm.backend), Em(`${(0,Mm.b)(mm)}; client ${xm.p.client} (${xm.p.reason})`), setInterval(this.Rb, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, am.p)(this.decoded)
```

#### 42. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L397-L398` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L397-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L397-L398) · [Before (L397-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L397-L398)

```diff
-         const ow = ww.headerWord(Ow.jb.RenderUs);
-         this.frames.frame(xw.coreStartMs, dw, "drawn" === dw ? ow : 0);
+         const Am = mm.headerWord(Bm.eb.RenderUs);
+         this.frames.frame(Um.coreStartMs, Hm, "drawn" === Hm ? Am : 0);
```

#### 43. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L407` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L407) · [Before (L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L407)

```diff
-             tickUs: ww.headerWord(Ow.jb.TickUs),
+             tickUs: mm.headerWord(Bm.eb.TickUs),
```

#### 44. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L409` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L409) · [Before (L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L409)

```diff
-             ticks: ww.headerWord(Ow.jb.TicksRun),
+             ticks: mm.headerWord(Bm.eb.TicksRun),
```

#### 45. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L411-L417` → after: `L411-L417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L411-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L411-L417) · [Before (L411-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L411-L417)

```diff
-             netUs: ww.headerWord(Ow.jb.NetDrainUs),
-             netKept: ww.headerWord(Ow.jb.NetInKept),
-             netStreak: ww.headerWord(Ow.jb.NetKeptStreak),
-             sendsUs: ww.headerWord(Ow.jb.RenderSendsUs),
-             prepUs: ww.headerWord(Ow.jb.RenderPrepUs),
-             drawUs: ww.headerWord(Ow.jb.RenderDrawUs),
-             emitUs: ww.headerWord(Ow.jb.RenderEmitUs),
+             netUs: mm.headerWord(Bm.eb.NetDrainUs),
+             netKept: mm.headerWord(Bm.eb.NetInKept),
+             netStreak: mm.headerWord(Bm.eb.NetKeptStreak),
+             sendsUs: mm.headerWord(Bm.eb.RenderSendsUs),
+             prepUs: mm.headerWord(Bm.eb.RenderPrepUs),
+             drawUs: mm.headerWord(Bm.eb.RenderDrawUs),
+             emitUs: mm.headerWord(Bm.eb.RenderEmitUs),
```

#### 46. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L422` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L422) · [Before (L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L422)

```diff
-         const Cw = (0, Hw.i)(),
+         const Fm = (0, hm.h)(),
```

#### 47. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L427-L429` → after: `L427-L429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L427-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L427-L429) · [Before (L427-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L427-L429)

```diff
-             census: !0 === (null === Cw || void 0 === Cw ? void 0 : Cw.isCoreRunning) ? (0, Ww.e)(Cw.api) : null,
-             gpuTimed: ww.headerWord(Ow.jb.GpuTimed),
-             gpuUs: ww.headerWord(Ow.jb.GpuFrameUs)
+             census: !0 === (null === Fm || void 0 === Fm ? void 0 : Fm.isCoreRunning) ? (0, Pm.i)(Fm.api) : null,
+             gpuTimed: mm.headerWord(Bm.eb.GpuTimed),
+             gpuUs: mm.headerWord(Bm.eb.GpuFrameUs)
```

#### 48. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L440` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L440) · [Before (L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L440)

```diff
-           if (sw >= Ow.I.RenderDeviceLost && sw <= Ow.I.RenderSerialLinks) this.event(`render error ${(0,Sw.Ie)(sw)}${null!==(dw=null===(xw=(0,bw.k)(sw,Kw))||void 0===xw?void 0:xw.words)&&void 0!==dw?dw:""} (detail ${Kw})`)
+           if (dm >= Bm.I.RenderDeviceLost && dm <= Bm.I.RenderSerialLinks) this.event(`render error ${(0,Lm.we)(dm)}${null!==(Hm=null===(Um=(0,bm.g)(dm,xm))||void 0===Um?void 0:Um.words)&&void 0!==Hm?Hm:""} (detail ${xm})`)
```

#### 49. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L444` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L444) · [Before (L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L444)

```diff
-         this.censusAtStart = null, this.event(`render reload: ${ww?"webgpu":"gl"} ${xw}, losses ${dw}${void 0===sw?"":`: ${sw}`}`)
+         this.censusAtStart = null, this.event(`render reload: ${mm?"webgpu":"gl"} ${Um}, losses ${Hm}${void 0===dm?"":`: ${dm}`}`)
```

#### 50. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L448-L449` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L448-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L448-L449) · [Before (L448-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L448-L449)

```diff
-           Kw = 3 === (null === sw || void 0 === sw ? void 0 : sw.length) ? `vertex arrays ${sw[0]}, keyed draws peak ${sw[1]} (sweep floor ${sw[2]})` : "vertex arrays unnoted";
-         this.censusAtStart = null, this.event(`gl context lost ${ww?"in game":"at home"}: ${Kw}, render distance ${null!==xw&&void 0!==xw?xw:"none"}`)
+           xm = 3 === (null === dm || void 0 === dm ? void 0 : dm.length) ? `vertex arrays ${dm[0]}, keyed draws peak ${dm[1]} (sweep floor ${dm[2]})` : "vertex arrays unnoted";
+         this.censusAtStart = null, this.event(`gl context lost ${mm?"in game":"at home"}: ${xm}, render distance ${null!==Um&&void 0!==Um?Um:"none"}`)
```

#### 51. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L459` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L459) · [Before (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L459)

```diff
-           return `first view playable at ${dw} ms, ${null===xw?"player never bound":`${Math.round(xw)} ms since the player was bound`}, ${null!==Kw?`by the ${Kw.backstop} backstop, ${Kw.cause}`:sw?"drawn whole":"no renderer"}`
+           return `first view playable at ${Hm} ms, ${null===Um?"player never bound":`${Math.round(Um)} ms since the player was bound`}, ${null!==xm?`by the ${xm.backstop} backstop, ${xm.cause}`:dm?"drawn whole":"no renderer"}`
```

#### 52. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L468-L470` → after: `L468-L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L468-L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L468-L470) · [Before (L468-L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L468-L470)

```diff
-         const Kw = null !== sw && 0 !== sw.lastError ? `, last error ${(0,Sw.Ie)(sw.lastError)} (detail ${sw.lastErrorDetail})` : "",
-           ow = xw instanceof Error ? `${xw.name}: ${xw.message}` : null === xw || void 0 === xw ? "" : String(xw);
-         this.event(`core stopped at ${dw}${Kw}${ow&&`: ${ow}`}`)
+         const xm = null !== dm && 0 !== dm.lastError ? `, last error ${(0,Lm.we)(dm.lastError)} (detail ${dm.lastErrorDetail})` : "",
+           Am = Um instanceof Error ? `${Um.name}: ${Um.message}` : null === Um || void 0 === Um ? "" : String(Um);
+         this.event(`core stopped at ${Hm}${xm}${Am&&`: ${Am}`}`)
```

#### 53. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L479-L480` → after: `L479-L480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L479-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L479-L480) · [Before (L479-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L479-L480)

```diff
-           xw = (0, Hw.i)();
-         this.censusAtStart = null === dw || dw.isStopped || !0 !== (null === xw || void 0 === xw ? void 0 : xw.isCoreRunning) ? null : (0, Ww.e)(xw.api), null === dw || dw.isStopped ? this.sampled = null : (this.sampled = dw, this.gpuTimed = dw.headerWord(Ow.jb.GpuTimed), this.gp … [truncated]
+           Um = (0, hm.h)();
+         this.censusAtStart = null === Hm || Hm.isStopped || !0 !== (null === Um || void 0 === Um ? void 0 : Um.isCoreRunning) ? null : (0, Pm.i)(Um.api), null === Hm || Hm.isStopped ? this.sampled = null : (this.sampled = Hm, this.gpuTimed = Hm.headerWord(Bm.eb.GpuTimed), this.gp … [truncated]
```

#### 54. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L494-L495` → after: `L494-L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L494-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L494-L495) · [Before (L494-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L494-L495)

```diff
-           const ww = (0, ow.g)();
-           zw(`prejoin ${dw.prejoin}${null===ww?"":`; ${ww}`}`)
+           const mm = (0, Am.d)();
+           Em(`prejoin ${Hm.prejoin}${null===mm?"":`; ${mm}`}`)
```

#### 55. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L497` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L497) · [Before (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L497)

```diff
-         void 0 !== (null === dw || void 0 === dw ? void 0 : dw.underwaterPrewarm) && dw.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = dw.underwaterPrewarm, zw(`underwater ${dw.underwaterPrewarm}`))
+         void 0 !== (null === Hm || void 0 === Hm ? void 0 : Hm.underwaterPrewarm) && Hm.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = Hm.underwaterPrewarm, Em(`underwater ${Hm.underwaterPrewarm}`))
```

#### 56. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L502` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L502) · [Before (L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L502)

```diff
-         this.gridLogged || void 0 === dw || (this.gridLogged = !0, zw(`gl1 grid ${dw}`))
+         this.gridLogged || void 0 === Hm || (this.gridLogged = !0, Em(`gl1 grid ${Hm}`))
```

#### 57. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L509-L511` → after: `L509-L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L509-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L509-L511) · [Before (L509-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L509-L511)

```diff
-           sw = (0, vw.t)(),
-           Kw = void 0 === (null === xw || void 0 === xw ? void 0 : xw.parallelCompile) ? "" : `; parallel compile ${xw.parallelCompile}`;
-         zw(`renderer gl ${sw?`${sw.vendor} / ${sw.renderer}`:"(not read)"}; terrain fetch ${null!==(ww=null===xw||void 0===xw?void 0:xw.fetch)&&void 0!==ww?ww:"(not noted)"}${Kw}`), zw(`renderer caps ${null!==(dw=null===xw||void 0===xw?void 0:xw.caps)&&void 0!==dw?dw:"(not noted) … [truncated]
+           dm = (0, Dm.B)(),
+           xm = void 0 === (null === Um || void 0 === Um ? void 0 : Um.parallelCompile) ? "" : `; parallel compile ${Um.parallelCompile}`;
+         Em(`renderer gl ${dm?`${dm.vendor} / ${dm.renderer}`:"(not read)"}; terrain fetch ${null!==(mm=null===Um||void 0===Um?void 0:Um.fetch)&&void 0!==mm?mm:"(not noted)"}${xm}`), Em(`renderer caps ${null!==(Hm=null===Um||void 0===Um?void 0:Um.caps)&&void 0!==Hm?Hm:"(not noted) … [truncated]
```

#### 58. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L517` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L517) · [Before (L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L517)

```diff
-       return (0, Yw.f)(), Gw ??= new ew(ww), Gw
+       return (0, Rm.c)(), Wm ??= new Vm(mm), Wm
```

#### 59. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L520` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L520) · [Before (L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L520)

```diff
-   8251: (ww, dw, xw) => {
+   8283: (mm, Hm, Um) => {
```

#### 60. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L522` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L522) · [Before (L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L522)

```diff
-       c: () => Kw
+       b: () => xm
```

#### 61. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L524` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L524) · [Before (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L524)

```diff
-     var sw = xw(6474);
+     var dm = Um(6497);
```

#### 62. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L530-L533` → after: `L530-L533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L530-L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L530-L533) · [Before (L530-L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L530-L533)

```diff
-       const Kw = ww.adapter ? `${ww.adapter.vendor}/${ww.adapter.architecture}` : "none",
-         ow = null !== (dw = ww.featureLevel) && void 0 !== dw ? dw : ww.adapter ? "core" : "none",
-         vw = null === xw ? "" : `, android_compat_webgpu_v1 ${xw}`;
-       return `backend ${ww.backend}: reason ${ww.reason}, source ${ww.source}, adapter ${Kw}, featureLevel ${ow}${vw}`
+       const xm = mm.adapter ? `${mm.adapter.vendor}/${mm.adapter.architecture}` : "none",
+         Am = null !== (Hm = mm.featureLevel) && void 0 !== Hm ? Hm : mm.adapter ? "core" : "none",
+         Dm = null === Um ? "" : `, android_compat_webgpu_v1 ${Um}`;
+       return `backend ${mm.backend}: reason ${mm.reason}, source ${mm.source}, adapter ${xm}, featureLevel ${Am}${Dm}`
```

#### 63. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L536` → after: `L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L536) · [Before (L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L536)

```diff
-   44885: (ww, dw, xw) => {
+   45170: (mm, Hm, Um) => {
```

#### 64. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L540` → after: `L539-L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L539-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L539-L540) · [Before (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L540)

```diff
-       h: () => Ow
+       i: () => Am,
+       k: () => Bm
```

#### 65. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L542-L543` → after: `L542-L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L542-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L542-L543) · [Before (L542-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L542-L543)

```diff
-     var sw = xw(44435),
-       Kw = xw(42468);
+     var dm = Um(44727),
+       xm = Um(42722);
```

#### 66. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L608` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L608) · [Before (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L608)

```diff
-       const ww = (0, Kw.i)();
+       const mm = (0, xm.h)();
```

#### 67. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L626` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L626) · [Before (L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L626)

```diff
-           value: `${vw(dw)}`
+           value: `${Dm(Hm)}`
```

#### 68. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L629` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L629) · [Before (L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L629)

```diff
-           value: `${xw} opaque / ${sw} transparent (${Kw} shader pack)`
+           value: `${Um} opaque / ${dm} transparent (${xm} shader pack)`
```

#### 69. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L632` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L632) · [Before (L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L632)

```diff
-           value: `${Sw} / ${Cw}`
+           value: `${Lm} / ${Fm}`
```

#### 70. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L635` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L635) · [Before (L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L635)

```diff
-           value: `${bw} / ${Hw}`
+           value: `${bm} / ${hm}`
```

#### 71. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L638` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderLite.js#L638) · [Before (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderLite.js#L638)

```diff
-           value: `${Ow+Ww} / ${mw}`
+           value: `${Bm+Pm} / ${am}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderProbe.js` (damc28.c01b215b → sc9uua.5741bbec)

- **File**: `bundles/bloxd.io/chunks/js/renderProbe.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff)

#### 1. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderProbe.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderProbe.js#L4)

```diff
-   55948: (ww, dw, xw) => {
+   56177: (mm, Hm, Um) => {
```

#### 2. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderProbe.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderProbe.js#L8)

```diff
-     var sw = xw(483),
+     var dm = Um(478),
```

#### 3. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderProbe.js#L10-L11) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderProbe.js#L10-L11)

```diff
-       ow = xw(2482),
-       vw = xw(7586);
+       Am = Um(2342),
+       Dm = Um(7604);
```

#### 4. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderProbe.js#L24) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderProbe.js#L24)

```diff
-       return `${ww}; ${xw?`os ${xw.os}, gpu ${null!==(Kw=xw.gpuFamily)&&void 0!==Kw?Kw:"unknown"} ${null!==(ow=xw.gpuModel)&&void 0!==ow?ow:"unknown"}`:"device unknown"}, version ${sw.e}; ${dw}`
+       return `${mm}; ${Um?`os ${Um.os}, gpu ${null!==(xm=Um.gpuFamily)&&void 0!==xm?xm:"unknown"} ${null!==(Am=Um.gpuModel)&&void 0!==Am?Am:"unknown"}`:"device unknown"}, version ${dm.d}; ${Hm}`
```

#### 5. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderProbe.js#L29) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderProbe.js#L29)

```diff
-       const xw = null !== (dw = null === ww || void 0 === ww ? void 0 : ww.backend) && void 0 !== dw ? dw : "none";
+       const Um = null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.backend) && void 0 !== Hm ? Hm : "none";
```

#### 6. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderProbe.js#L31) · [Before (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderProbe.js#L31)

```diff
-         const ww = (0, vw.f)();
+         const mm = (0, Dm.c)();
```

#### 7. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderProbe.js#L36) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderProbe.js#L36)

```diff
-         return void(0, ow.h)("renderprobe", `decode and particle probes not run: the renderer is ${xw}, and they read WebGL2's draws`)
+         return void(0, Am.j)("renderprobe", `decode and particle probes not run: the renderer is ${Um}, and they read WebGL2's draws`)
```

#### 8. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderProbe.js#L38) · [Before (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderProbe.js#L38)

```diff
-       const sw = (0, vw.f)();
+       const dm = (0, Dm.c)();
```

#### 9. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L43-L44` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L43-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderProbe.js#L43-L44) · [Before (L43-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/renderProbe.js#L43-L44)

```diff
-         of Sw)(0, vw.h)(sw, Hw, ["1", "pending"], Ww, Ow).then((ww => {
-         void 0 !== ww && (0, ow.h)("renderprobe", Cw(bw, ww, (0, Kw.b)(!1)))
+         of Lm)(0, Dm.g)(dm, hm, ["1", "pending"], Pm, Bm).then((mm => {
+         void 0 !== mm && (0, Am.j)("renderprobe", Fm(bm, mm, (0, xm.b)(!1)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (damc28.c01b215b → sc9uua.5741bbec)

- **File**: `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9)

#### 1. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L4)

```diff
-   65649: (ww, dw, xw) => {
+   66094: (mm, Hm, Um) => {
```

#### 2. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L9-L11) · [Before (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L9-L11)

```diff
-     var sw = xw(469),
-       Kw = xw(4770),
-       ow = xw(54737);
+     var dm = Um(462),
+       xm = Um(4714),
+       Am = Um(54914);
```

#### 3. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L14) · [Before (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L14)

```diff
-       if (ww.metaInfo === sw.b || "Iron Guardian" === ww.type || "Gold Guardian" === ww.type) return !0;
+       if (mm.metaInfo === dm.c || "Iron Guardian" === mm.type || "Gold Guardian" === mm.type) return !0;
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/scrollDebug.js` (damc28.c01b215b → sc9uua.5741bbec)

- **File**: `bundles/bloxd.io/chunks/js/scrollDebug.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d)

#### 1. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/scrollDebug.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/scrollDebug.js#L4)

```diff
-   8254: (ww, dw, xw) => {
+   8285: (mm, Hm, Um) => {
```

#### 2. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/scrollDebug.js#L17) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/scrollDebug.js#L17)

```diff
-       Kw = xw(2482);
+       xm = Um(2342);
```

#### 3. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/scrollDebug.js#L59) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/scrollDebug.js#L59)

```diff
-       return `${Sw[ww]} ${dw}`
+       return `${Lm[mm]} ${Hm}`
```

#### 4. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/scrollDebug.js#L71) · [Before (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/scrollDebug.js#L71)

```diff
-         return [Dw(Kw, `${ow?`${ww[Kw]} -> ${dw[Kw]}`:String(dw[Kw])}${vw?` (via ${xw[Kw]}..${sw[Kw]})`:""}`)]
+         return [km(xm, `${Am?`${mm[xm]} -> ${Hm[xm]}`:String(Hm[xm])}${Dm?` (via ${Um[xm]}..${dm[xm]})`:""}`)]
```

#### 5. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L81-L82` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L81-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/scrollDebug.js#L81-L82) · [Before (L81-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/scrollDebug.js#L81-L82)

```diff
-       const xw = (null !== (dw = ww.getAttribute("class")) && void 0 !== dw ? dw : "").trim().replace(/\s+/g, ".").slice(0, 40);
-       return `${ww.tagName.toLowerCase()}${xw?`.${xw}`:""}`
+       const Um = (null !== (Hm = mm.getAttribute("class")) && void 0 !== Hm ? Hm : "").trim().replace(/\s+/g, ".").slice(0, 40);
+       return `${mm.tagName.toLowerCase()}${Um?`.${Um}`:""}`
```

#### 6. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/scrollDebug.js#L89) · [Before (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/scrollDebug.js#L89)

```diff
-         "auto" !== ww && xw.push(`${ww} on ${nw(sw)}`)
+         "auto" !== mm && Um.push(`${mm} on ${Nm(dm)}`)
```

#### 7. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/scrollDebug.js#L91) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/scrollDebug.js#L91)

```diff
-       return `${nw(ww)} touch-action ${dw(ww)}${xw.length>0?` (${xw.join(", ")})`:""}`
+       return `${Nm(mm)} touch-action ${Hm(mm)}${Um.length>0?` (${Um.join(", ")})`:""}`
```

#### 8. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/scrollDebug.js#L110) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/scrollDebug.js#L110)

```diff
-           if (this.lines === Ow) return this.capped = !0, void this.deps.log(`further changes unlogged: ${Ow} lines logged`);
+           if (this.lines === Bm) return this.capped = !0, void this.deps.log(`further changes unlogged: ${Bm} lines logged`);
```

#### 9. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L112-L115` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L112-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/scrollDebug.js#L112-L115) · [Before (L112-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/scrollDebug.js#L112-L115)

```diff
-           const Yw = null === Ww ? "no touch yet" : `touch on ${Ww.text}, ${Math.round(this.burstStartMs-Ww.atMs)} ms before`,
-             Vw = null === Kw ? "" : `; inner scroll ${nw(Kw)} scrollTop ${bw(Kw.scrollTop,1)}`;
-           this.deps.log(`moved over ${Math.round(ww-this.burstStartMs)} ms; ${Yw}${Vw}: ${tw(sw,xw,Sw,Hw)}`)
-         }, this.last = ww.read(), this.low = this.last, this.high = this.last, ww.log(`start: ${Yw(this.last)}`)
+           const Rm = null === Pm ? "no touch yet" : `touch on ${Pm.text}, ${Math.round(this.burstStartMs-Pm.atMs)} ms before`,
+             sm = null === xm ? "" : `; inner scroll ${Nm(xm)} scrollTop ${bm(xm.scrollTop,1)}`;
+           this.deps.log(`moved over ${Math.round(mm-this.burstStartMs)} ms; ${Rm}${sm}: ${lm(dm,Um,Lm,hm)}`)
+         }, this.last = mm.read(), this.low = this.last, this.high = this.last, mm.log(`start: ${Rm(this.last)}`)
```

#### 10. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/scrollDebug.js#L125) · [Before (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/scrollDebug.js#L125)

```diff
-         this.low = Mw(this.low, sw, Math.min), this.high = Mw(this.high, sw, Math.max), this.innerScrolled = null !== ww && void 0 !== ww ? ww : this.innerScrolled
+         this.low = Im(this.low, dm, Math.min), this.high = Im(this.high, dm, Math.max), this.innerScrolled = null !== mm && void 0 !== mm ? mm : this.innerScrolled
```

#### 11. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/scrollDebug.js#L133) · [Before (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/scrollDebug.js#L133)

```diff
-         inGame: () => "inGame" === sw.c.get("gameState"),
+         inGame: () => "inGame" === dm.d.get("gameState"),
```

#### 12. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/scrollDebug.js#L136) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/scrollDebug.js#L136)

```diff
-           (0, Kw.h)("scroll", ww)
+           (0, xm.j)("scroll", mm)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (damc28.c01b215b → sc9uua.5741bbec)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (202 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L4)

```diff
-   14154: (ww, dw, xw) => {
+   14252: (mm, Hm, Um) => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L7-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L8-L10) · [Before (L7-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L7-L10)

```diff
-       h: () => Hw,
-       k: () => Ow,
-       o: () => vw,
-       s: () => Ww
+       g: () => Bm,
+       i: () => Dm,
+       l: () => Pm
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L12) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L12)

```diff
-     var sw = xw(1113);
+     var dm = Um(1042);
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L29) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L29)

```diff
-         const dw = (0, sw.i)(ww.userAgent);
+         const Hm = (0, dm.g)(mm.userAgent);
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L53) · [Before (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L53)

```diff
-           why: `the user agent says ${ow}, frozen from iOS 26`
+           why: `the user agent says ${Am}, frozen from iOS 26`
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L72-L74` → after: `L72-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L72-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L72-L74) · [Before (L72-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L72-L74)

```diff
-       if ("none" === dw.source) return dw.why ? `? (${dw.why})` : "?";
-       const xw = "client_hints" === dw.source && "windows" === ww.os ? `${Ww(dw.version)}, ` : "";
-       return `${dw.version} (${xw}${ow[dw.source]})`
+       if ("none" === Hm.source) return Hm.why ? `? (${Hm.why})` : "?";
+       const Um = "client_hints" === Hm.source && "windows" === mm.os ? `${Pm(Hm.version)}, ` : "";
+       return `${Hm.version} (${Um}${Am[Hm.source]})`
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L84) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L84)

```diff
-       return (null !== (dw = ww.fullVersionList) && void 0 !== dw ? dw : []).filter((ww => {
+       return (null !== (Hm = mm.fullVersionList) && void 0 !== Hm ? Hm : []).filter((mm => {
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L100-L101` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L100-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L100-L101) · [Before (L100-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L100-L101)

```diff
-         }))) && void 0 !== dw ? dw : xw[0];
-       return null !== sw && void 0 !== sw ? sw : null
+         }))) && void 0 !== Hm ? Hm : Um[0];
+       return null !== dm && void 0 !== dm ? dm : null
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L110) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L110)

```diff
-         return `${dw} ${xw}`
+         return `${Hm} ${Um}`
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L112) · [Before (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L112)

```diff
-       return `${ww.platform} ${ww.platformVersion||"?"}, ${dw.join(", ")||"?"}, ${ww.architecture||"?"} ${ww.bitness||"?"}-bit, model ${ww.model||"?"}, mobile ${ww.mobile}`
+       return `${mm.platform} ${mm.platformVersion||"?"}, ${Hm.join(", ")||"?"}, ${mm.architecture||"?"} ${mm.bitness||"?"}-bit, model ${mm.model||"?"}, mobile ${mm.mobile}`
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L115) · [Before (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L115)

```diff
-   43362: (ww, dw, xw) => {
+   43645: (mm, Hm, Um) => {
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L119-L121` → after: `L119-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L119-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L119-L121) · [Before (L119-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L119-L121)

```diff
-     var sw = xw(6292),
-       Kw = xw(43368),
-       ow = xw(43352);
+     var dm = Um(6290),
+       xm = Um(43648),
+       Am = Um(43638);
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L155-L156` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L155-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L155-L156) · [Before (L155-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L155-L156)

```diff
-       let xw = tw(`?${dw}`).slice(1);
-       return xw === dw && (xw = Yw(dw)), xw === dw ? ww : encodeURIComponent(xw)
+       let Um = lm(`?${Hm}`).slice(1);
+       return Um === Hm && (Um = Rm(Hm)), Um === Hm ? mm : encodeURIComponent(Um)
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L162-L164` → after: `L162-L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L162-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L162-L164) · [Before (L162-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L162-L164)

```diff
-         const ow = (null !== (Kw = Dw(xw)) && void 0 !== Kw ? Kw : xw).toLowerCase();
-         if (Ow.has(ow)) return `${dw}${xw}=${Sw}`;
-         if (Ww.has(ow) && "" !== sw) return `${dw}${xw}=<masked>`;
+         const Am = (null !== (xm = km(Um)) && void 0 !== xm ? xm : Um).toLowerCase();
+         if (Bm.has(Am)) return `${Hm}${Um}=${Lm}`;
+         if (Pm.has(Am) && "" !== dm) return `${Hm}${Um}=<masked>`;
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L166-L167` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L166-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L166-L167) · [Before (L166-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L166-L167)

```diff
-         return vw === sw ? ww : `${dw}${xw}=${vw}`
-       })).replace(Hw, `$1${Sw}`) : ww
+         return Dm === dm ? mm : `${Hm}${Um}=${Dm}`
+       })).replace(hm, `$1${Lm}`) : mm
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L176) · [Before (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L176)

```diff
-       return mw.test(ww) ? Sw : tw(ww)
+       return am.test(mm) ? Lm : lm(mm)
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L200` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L200) · [Before (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L200)

```diff
-               xw && "object" === typeof xw && (dw.type === sw.e.Plugin && "string" === typeof ww.plugin && ww.plugin.includes("console") ? Nw(xw) : Iw(xw))
+               Um && "object" === typeof Um && (Hm.type === dm.d.Plugin && "string" === typeof mm.plugin && mm.plugin.includes("console") ? Mm(Um) : pm(Um))
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L213) · [Before (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L213)

```diff
-       return "style" === sw ? dw.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : Jw.has(sw) && "A" !== xw.tagName ? nw(ww, dw) : yw.has(sw) || Ew.has(sw) || sw.startsWith("data-pad-") && !fw.has(sw) ? dw : dw.replace(/\S/g, "*")
+       return "style" === dm ? Hm.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : Xm.has(dm) && "A" !== Um.tagName ? Nm(mm, Hm) : Qm.has(dm) || qm.has(dm) || dm.startsWith("data-pad-") && !cm.has(dm) ? Hm : Hm.replace(/\S/g, "*")
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L224-L225` → after: `L224-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L224-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L224-L225) · [Before (L224-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L224-L225)

```diff
-       const [xw = "", ...sw] = dw.pathname.split("/").slice(1), Kw = `/${xw}${sw.some((ww=>""!==ww))?"/*":""}`;
-       return ww.startsWith("/") ? Kw : `${dw.origin}${Kw}`
+       const [Um = "", ...dm] = Hm.pathname.split("/").slice(1), xm = `/${Um}${dm.some((mm=>""!==mm))?"/*":""}`;
+       return mm.startsWith("/") ? xm : `${Hm.origin}${xm}`
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L240) · [Before (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L240)

```diff
-       }(ww.properties.$snapshot_data), aw(ww.properties), "$screen" === ww.event && String(ww.properties.$screen_name).startsWith("custom: ") && (ww.properties.$screen_name = `custom: ${String(ww.properties.game_analytics_id)}`), aw(ww.properties.$set), aw(ww.properties.$set_once … [truncated]
+       }(mm.properties.$snapshot_data), nm(mm.properties), "$screen" === mm.event && String(mm.properties.$screen_name).startsWith("custom: ") && (mm.properties.$screen_name = `custom: ${String(mm.properties.game_analytics_id)}`), nm(mm.properties.$set), nm(mm.properties.$set_once … [truncated]
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L242) · [Before (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L242)

```diff
-     const jw = sw.j.map((ww => `.${ww}`)).join(", "),
+     const zm = dm.h.map((mm => `.${mm}`)).join(", "),
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L265) · [Before (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L265)

```diff
-       return null !== dw && void 0 !== dw && dw.closest(jw) && !dw.closest(hw) ? ww : ww.replace(/\S/g, "*")
+       return null !== Hm && void 0 !== Hm && Hm.closest(zm) && !Hm.closest(Jm) ? mm : mm.replace(/\S/g, "*")
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L275) · [Before (L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L275)

```diff
-             maskTextFn: ww.showsChat ? Qw : null,
+             maskTextFn: mm.showsChat ? gm : null,
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L282-L283` → after: `L282-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L282-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L282-L283) · [Before (L282-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L282-L283)

```diff
-             blockSelector: [...kw, (dw = ww.ownOrigins, `img[src^="http"]${dw.map((ww=>`:not([src^="${ww}/"])`)).join("")}`)].join(", "),
-             maskTextSelector: ww.showsChat ? hw : `${hw}, ${jw}`,
+             blockSelector: [...rm, (Hm = mm.ownOrigins, `img[src^="http"]${Hm.map((mm=>`:not([src^="${mm}/"])`)).join("")}`)].join(", "),
+             maskTextSelector: mm.showsChat ? Jm : `${Jm}, ${zm}`,
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L285) · [Before (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L285)

```diff
-             maskInputFn: ww.showsInputs ? rw : null
+             maskInputFn: mm.showsInputs ? em : null
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L360-L373` → after: `L360-L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L360-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L360-L373) · [Before (L360-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L360-L373)

```diff
-     var ew = xw(6369),
-       Gw = xw(7453),
-       Fw = xw(7465),
-       Zw = xw(997),
-       Xw = xw(1005),
-       Bw = xw(6347),
-       Lw = xw(2488),
-       gw = xw(14154),
-       wd = xw(14150),
-       dd = xw(106),
-       xd = xw(1019),
-       sd = xw(1120),
-       Kd = xw(1023),
-       od = xw(7486);
+     var Vm = Um(6368),
+       Wm = Um(7450),
+       Om = Um(7469),
+       fm = Um(934),
+       Gm = Um(936),
+       wm = Um(6350),
+       Ym = Um(2347),
+       im = Um(14252),
+       mH = Um(14249),
+       HH = Um(92),
+       UH = Um(945),
+       dH = Um(1052),
+       xH = Um(950),
+       AH = Um(7494);
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L385` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L385) · [Before (L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L385)

```diff
-         ["device_pixel_ratio", Math.round(100 * (0, Kd.e)()) / 100],
+         ["device_pixel_ratio", Math.round(100 * (0, xH.f)()) / 100],
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L387` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L387) · [Before (L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L387)

```diff
-         ["display_gamut", null !== (ww = ["rec2020", "p3"].find((ww => matchMedia(`(color-gamut: ${ww})`).matches))) && void 0 !== ww ? ww : "srgb"],
+         ["display_gamut", null !== (mm = ["rec2020", "p3"].find((mm => matchMedia(`(color-gamut: ${mm})`).matches))) && void 0 !== mm ? mm : "srgb"],
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L398-L400` → after: `L398-L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L398-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L398-L400) · [Before (L398-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L398-L400)

```diff
-         ["gpu_family", (0, Xw.y)()],
-         ["gpu_class", (0, Zw.r)(ww)],
-         ["gpu_model", (0, Xw.B)()]
+         ["gpu_family", (0, Gm.x)()],
+         ["gpu_class", (0, fm.m)(mm)],
+         ["gpu_model", (0, Gm.A)()]
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L405` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L405) · [Before (L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L405)

```diff
-       return void 0 !== ww && Od.test(ww) ? ww : null
+       return void 0 !== mm && BH.test(mm) ? mm : null
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L412` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L412) · [Before (L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L412)

```diff
-         Promise.all([(0, wd.c)(), (0, od.w)()]).then((ww => {
+         Promise.all([(0, mH.b)(), (0, AH.t)()]).then((mm => {
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L418` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L418) · [Before (L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L418)

```diff
-               ow = null === ww ? null : (0, gw.e)(ww),
+               Am = null === mm ? null : (0, im.b)(mm),
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L420` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L420) · [Before (L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L420)

```diff
-               Ow = (0, gw.o)({
+               Bm = (0, im.i)({
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L424-L425` → after: `L424-L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L424-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L424-L425) · [Before (L424-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L424-L425)

```diff
-                 appIosVersion: sd.h,
-                 hintsPlatformVersion: null !== Kw && void 0 !== Kw ? Kw : void 0
+                 appIosVersion: dH.k,
+                 hintsPlatformVersion: null !== xm && void 0 !== xm ? xm : void 0
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L429-L430` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L429-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L429-L430) · [Before (L429-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L429-L430)

```diff
-               ["android_model", (0, od.c)()],
-               ["cpu_architecture", (0, od.l)()],
+               ["android_model", (0, AH.d)()],
+               ["cpu_architecture", (0, AH.i)()],
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L432-L435` → after: `L432-L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L432-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L432-L435) · [Before (L432-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L432-L435)

```diff
-               ["browser_full_version", null !== ow && null !== vw ? `${ow.brand.slice(0,40)} ${vw}` : null],
-               ["real_os_version", null !== (dw = null === Ww || void 0 === Ww ? void 0 : Ww.version) && void 0 !== dw ? dw : null],
-               ["real_os_version_source", null !== (xw = null === Ww || void 0 === Ww ? void 0 : Ww.source) && void 0 !== xw ? xw : null],
-               ["windows_release", "windows" === sw && null !== Kw ? (0, gw.s)(Kw) : null]
+               ["browser_full_version", null !== Am && null !== Dm ? `${Am.brand.slice(0,40)} ${Dm}` : null],
+               ["real_os_version", null !== (Hm = null === Pm || void 0 === Pm ? void 0 : Pm.version) && void 0 !== Hm ? Hm : null],
+               ["real_os_version_source", null !== (Um = null === Pm || void 0 === Pm ? void 0 : Pm.source) && void 0 !== Um ? Um : null],
+               ["windows_release", "windows" === dm && null !== xm ? (0, im.l)(xm) : null]
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L441` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L441) · [Before (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L441)

```diff
-             const xw = null !== (ww = null === (dw = Lw.appBridge.appHello) || void 0 === dw ? void 0 : dw.build) && void 0 !== ww ? ww : "";
+             const Um = null !== (mm = null === (Hm = Ym.appBridge.appHello) || void 0 === Hm ? void 0 : Hm.build) && void 0 !== mm ? mm : "";
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L443-L444` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L443-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L443-L444) · [Before (L443-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L443-L444)

```diff
-               ["app_version", (0, Gw.b)()],
-               ["app_build", vd.test(xw) ? xw : null]
+               ["app_version", (0, Wm.e)()],
+               ["app_build", DH.test(Um) ? Um : null]
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L447) · [Before (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L447)

```diff
-         })), (0, Bw.l)((ww => {
+         })), (0, wm.h)((mm => {
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L452` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L452) · [Before (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L452)

```diff
-         const dw = (0, ew.h)(ww, "DC");
+         const Hm = (0, Vm.j)(mm, "VL");
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L457` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L457) · [Before (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L457)

```diff
-           ["refresh_hz_band", (0, Fw.m)(xw)]
+           ["refresh_hz_band", (0, Om.k)(Um)]
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L464-L465` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L464-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L464-L465) · [Before (L464-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L464-L465)

```diff
-     var md = xw(483),
-       Dd = xw(879);
+     var aH = Um(478),
+       kH = Um(843);
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L491` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L491) · [Before (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L491)

```diff
-         panel_entry_reason: null !== (dw = xw.recording_reason) && void 0 !== dw ? dw : "unknown",
+         panel_entry_reason: null !== (Hm = Um.recording_reason) && void 0 !== Hm ? Hm : "unknown",
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L509) · [Before (L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L509)

```diff
-       for (const [sw, Kw] of Object.entries(dw)) xw[`${ww}${sw}`] = Kw;
+       for (const [dm, xm] of Object.entries(Hm)) Um[`${mm}${dm}`] = xm;
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L512-L513` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L512-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L512-L513) · [Before (L512-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L512-L513)

```diff
-     var nd = xw(1263),
-       Vd = xw(7928);
+     var sH = Um(1197),
+       pH = Um(7948);
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L525` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L525) · [Before (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L525)

```diff
-           suppressed: null !== (sw = null === (Kw = xw) || void 0 === Kw ? void 0 : Kw.suppressed) && void 0 !== sw ? sw : 0
+           suppressed: null !== (dm = null === (xm = Um) || void 0 === xm ? void 0 : xm.suppressed) && void 0 !== dm ? dm : 0
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L545) · [Before (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L545)

```diff
-       return sw.pathname = `${sw.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(dw)}`, sw.searchParams.set("timestamp", String(Math.round(xw - 5e3))), sw.toString()
+       return dm.pathname = `${dm.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(Hm)}`, dm.searchParams.set("timestamp", String(Math.round(Um - 5e3))), dm.toString()
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L560` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L560) · [Before (L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L560)

```diff
-           error_fingerprint: null !== (Kw = dw.fingerprint) && void 0 !== Kw ? Kw : null,
+           error_fingerprint: null !== (xm = Hm.fingerprint) && void 0 !== xm ? xm : null,
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L606` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L606) · [Before (L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L606)

```diff
-           this.unboundKeyPresses.set(xw, (null !== (dw = this.unboundKeyPresses.get(xw)) && void 0 !== dw ? dw : 0) + sw)
+           this.unboundKeyPresses.set(Um, (null !== (Hm = this.unboundKeyPresses.get(Um)) && void 0 !== Hm ? Hm : 0) + dm)
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L618` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L618) · [Before (L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L618)

```diff
-             first_game: null !== (ww = this.gamesJoined[0]) && void 0 !== ww ? ww : "",
+             first_game: null !== (mm = this.gamesJoined[0]) && void 0 !== mm ? mm : "",
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L653-L654` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L653-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L653-L654) · [Before (L653-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L653-L654)

```diff
-         const xw = null !== (dw = this.firstGame.leftAtMs) && void 0 !== dw ? dw : ww;
-         return null !== xw && xw - this.firstGame.joinedAtMs < sw.r
+         const Um = null !== (Hm = this.firstGame.leftAtMs) && void 0 !== Hm ? Hm : mm;
+         return null !== Um && Um - this.firstGame.joinedAtMs < dm.s
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L657-L661` → after: `L657-L661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L657-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L657-L661) · [Before (L657-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L657-L661)

```diff
-     var fd = xw(801),
-       Jd = xw(499),
-       pd = xw(161),
-       Td = xw(1390),
-       Ud = xw(156),
+     var vH = Um(780),
+       XH = Um(492),
+       tH = Um(151),
+       jH = Um(1299),
+       ZH = Um(144),
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L663-L664` → after: `L663-L664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L663-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L663-L664) · [Before (L663-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L663-L664)

```diff
-       jd = xw(2826),
-       hd = xw(1851),
+       nH = Um(2704),
+       oH = Um(1764),
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L666-L673` → after: `L666-L673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L666-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L666-L673) · [Before (L666-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L666-L673)

```diff
-       ud = xw(1847),
-       rd = xw(1693),
-       ld = xw(2109),
-       kd = xw(3252),
-       Qd = xw(2303),
-       Rd = xw(43332),
-       zd = xw(43323),
-       ed = xw(1760);
+       JH = Um(1762),
+       uH = Um(1603),
+       TH = Um(1991),
+       eH = Um(3187),
+       SH = Um(2179),
+       rH = Um(43619),
+       gH = Um(43617),
+       yH = Um(1669);
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L687) · [Before (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L687)

```diff
-             this.captureError("error", ww.message, ww.filename ? `${ww.filename}:${ww.lineno}:${ww.colno}` : null, dw instanceof Error ? dw.name : null, (0, zd.d)(ww))
+             this.captureError("error", mm.message, mm.filename ? `${mm.filename}:${mm.lineno}:${mm.colno}` : null, Hm instanceof Error ? Hm.name : null, (0, gH.b)(mm))
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L690-L691` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L690-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L690-L691) · [Before (L690-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L690-L691)

```diff
-             this.captureError("unhandled_rejection", dw instanceof Error ? dw.message : String(dw), null, dw instanceof Error ? dw.name : null, (0, zd.d)(ww))
-           })), qd.m.subscribe("unrecoverableError", (ww => {
+             this.captureError("unhandled_rejection", Hm instanceof Error ? Hm.message : String(Hm), null, Hm instanceof Error ? Hm.name : null, (0, gH.b)(mm))
+           })), zH.l.subscribe("unrecoverableError", (mm => {
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L702` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L702) · [Before (L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L702)

```diff
-                   vw = !(null !== sw && dw.startTime - sw.endMs < 50) || dw.duration >= 3 * (null !== (xw = null === (Kw = sw) || void 0 === Kw ? void 0 : Kw.durationMs) && void 0 !== xw ? xw : 0);
+                   Dm = !(null !== dm && Hm.startTime - dm.endMs < 50) || Hm.duration >= 3 * (null !== (Um = null === (xm = dm) || void 0 === xm ? void 0 : xm.durationMs) && void 0 !== Um ? Um : 0);
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L708` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L708) · [Before (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L708)

```diff
-                   mainThreadMs: (0, ed.j)(dw)
+                   mainThreadMs: (0, yH.m)(Hm)
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L721` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L721) · [Before (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L721)

```diff
-         const dw = (0, rd.Bb)().gameRender();
+         const Hm = (0, uH.vb)().gameRender();
```

#### 60. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L729` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L729) · [Before (L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L729)

```diff
-         const xw = null !== (ww = dw.contextEvents) && void 0 !== ww ? ww : dw.canvas;
+         const Um = null !== (mm = Hm.contextEvents) && void 0 !== mm ? mm : Hm.canvas;
```

#### 61. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L739` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L739) · [Before (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L739)

```diff
-         const Ow = this.errorThrottle.allow(`${ww}:${vw}`, Date.now());
+         const Bm = this.errorThrottle.allow(`${mm}:${Dm}`, Date.now());
```

#### 62. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L756` → after: `L756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L756) · [Before (L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L756)

```diff
-         (0, Qd.q)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(dw));
+         (0, SH.o)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(Hm));
```

#### 63. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L759` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L759) · [Before (L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L759)

```diff
-           cC: Math.round(dw),
+           fL: Math.round(Hm),
```

#### 64. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L766-L768` → after: `L766-L768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L766-L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L766-L768) · [Before (L766-L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L766-L768)

```diff
-     var Fd = xw(10262),
-       Zd = xw(486),
-       Xd = xw(1428);
+     var VH = Um(10343),
+       WH = Um(483),
+       OH = Um(1336);
```

#### 65. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L841` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L841) · [Before (L841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L841)

```diff
-         dw - (null !== xw && void 0 !== xw ? xw : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && sw && Kw && ow && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
+         Hm - (null !== Um && void 0 !== Um ? Um : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && dm && xm && Am && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
```

#### 66. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L855-L856` → after: `L855-L856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L855-L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L855-L856) · [Before (L855-L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L855-L856)

```diff
-     const dx = Fd.f.indexOf("first_input"),
-       xx = Fd.f.indexOf("first_move"),
+     const iH = VH.g.indexOf("first_input"),
+       mU = VH.g.indexOf("first_move"),
```

#### 67. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L864` → after: `L864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L864) · [Before (L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L864)

```diff
-         this.replay = ww, this.quitContext = dw, this.deps = xw, this.ladder = new Bd(Fd.d, "first_move"), this.frustration = void 0, this.frustrationThrottle = new Id({
+         this.replay = mm, this.quitContext = Hm, this.deps = Um, this.ladder = new fH(VH.c, "first_move"), this.frustration = void 0, this.frustrationThrottle = new MH({
```

#### 68. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L876` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L876) · [Before (L876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L876)

```diff
-         this.reachStep("page_loaded"), qd.m.subscribe("sessionReplayStayOpened", (ww => {
+         this.reachStep("page_loaded"), zH.l.subscribe("sessionReplayStayOpened", (mm => {
```

#### 69. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L878` → after: `L878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L878) · [Before (L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L878)

```diff
-         })), qd.m.subscribe("pointerLockUpdate", (ww => {
+         })), zH.l.subscribe("pointerLockUpdate", (mm => {
```

#### 70. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L880` → after: `L880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L880) · [Before (L880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L880)

```diff
-         })), qd.m.subscribe("localBlockMined", (() => {
+         })), zH.l.subscribe("localBlockMined", (() => {
```

#### 71. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L882` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L882) · [Before (L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L882)

```diff
-         })), qd.m.subscribe("blockChangeRefused", (() => {
+         })), zH.l.subscribe("blockChangeRefused", (() => {
```

#### 72. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L884` → after: `L884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L884) · [Before (L884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L884)

```diff
-         })), qd.m.subscribe("controlsTutorialShown", (ww => {
+         })), zH.l.subscribe("controlsTutorialShown", (mm => {
```

#### 73. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L886` → after: `L886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L886) · [Before (L886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L886)

```diff
-         })), qd.m.subscribe("showShopTouchTutorial", (() => {
+         })), zH.l.subscribe("showShopTouchTutorial", (() => {
```

#### 74. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L888` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L888) · [Before (L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L888)

```diff
-         })), qd.m.subscribe("appManagerUpdated|menuStack", (ww => {
+         })), zH.l.subscribe("appManagerUpdated|menuStack", (mm => {
```

#### 75. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L892` → after: `L892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L892) · [Before (L892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L892)

```diff
-         })), null === (ww = (0, Rd.b)()) || void 0 === ww || ww.onUnboundKey((() => {
+         })), null === (mm = (0, rH.d)()) || void 0 === mm || mm.onUnboundKey((() => {
```

#### 76. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L908` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L908) · [Before (L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L908)

```diff
-           ladder: new Bd(Fd.f, "first_move"),
+           ladder: new fH(VH.g, "first_move"),
```

#### 77. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L931` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L931) · [Before (L931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L931)

```diff
-           lastInputAtMs: Math.max(null !== (ww = this.quitContext.getLastInputAtMs()) && void 0 !== ww ? ww : 0, null !== (dw = null === (xw = this.currentStay) || void 0 === xw ? void 0 : xw.playableAtMs) && void 0 !== dw ? dw : 0),
+           lastInputAtMs: Math.max(null !== (mm = this.quitContext.getLastInputAtMs()) && void 0 !== mm ? mm : 0, null !== (Hm = null === (Um = this.currentStay) || void 0 === Um ? void 0 : Um.playableAtMs) && void 0 !== Hm ? Hm : 0),
```

#### 78. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L954` → after: `L954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L954) · [Before (L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L954)

```diff
-         const xw = (0, Xd.V)(ww);
+         const Um = (0, OH.T)(mm);
```

#### 79. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L957-L958` → after: `L957-L958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L957-L958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L957-L958) · [Before (L957-L958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L957-L958)

```diff
-         const sw = "pause" === xw.kind || xw.page === Zd.r.SETTINGS;
-         this.menuOpened("pause" === xw.kind ? "pause" : xw.page, sw ? "first_settings_open" : null), sw && !(0, Xd.j)(dw) && null !== this.currentStay && this.noteFrustration("menu_toggling")
+         const dm = "pause" === Um.kind || Um.page === WH.q.SETTINGS;
+         this.menuOpened("pause" === Um.kind ? "pause" : Um.page, dm ? "first_settings_open" : null), dm && !(0, OH.i)(Hm) && null !== this.currentStay && this.noteFrustration("menu_toggling")
```

#### 80. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L964` → after: `L964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L964) · [Before (L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L964)

```diff
-         const dw = `controls_tutorial_${ww}`;
+         const Hm = `controls_tutorial_${mm}`;
```

#### 81. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L993` → after: `L993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L993) · [Before (L993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L993)

```diff
-           furthest_step: null !== (ww = this.ladder.furthest) && void 0 !== ww ? ww : "",
+           furthest_step: null !== (mm = this.ladder.furthest) && void 0 !== mm ? mm : "",
```

#### 82. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L999` → after: `L999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L999) · [Before (L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L999)

```diff
-           step: Fd.d.indexOf(ww)
+           step: VH.c.indexOf(mm)
```

#### 83. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1006` → after: `L1006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1006) · [Before (L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1006)

```diff
-           furthestStep: null !== (xw = dw.ladder.furthest) && void 0 !== xw ? xw : void 0,
+           furthestStep: null !== (Um = Hm.ladder.furthest) && void 0 !== Um ? Um : void 0,
```

#### 84. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1032` → after: `L1032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1032) · [Before (L1032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1032)

```diff
-           sw = null !== (ww = null === (dw = this.currentStay) || void 0 === dw ? void 0 : dw.playableAtMs) && void 0 !== ww ? ww : null;
+           dm = null !== (mm = null === (Hm = this.currentStay) || void 0 === Hm ? void 0 : Hm.playableAtMs) && void 0 !== mm ? mm : null;
```

#### 85. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1052` → after: `L1052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1052) · [Before (L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1052)

```diff
-         if (0 === this.moveSubscriptions.length && (null !== (ww = null === (dw = this.currentStay) || void 0 === dw ? void 0 : dw.ladder.furthestStepIndex) && void 0 !== ww ? ww : 1 / 0) < xx) {
+         if (0 === this.moveSubscriptions.length && (null !== (mm = null === (Hm = this.currentStay) || void 0 === Hm ? void 0 : Hm.ladder.furthestStepIndex) && void 0 !== mm ? mm : 1 / 0) < mU) {
```

#### 86. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1056` → after: `L1056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1056) · [Before (L1056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1056)

```diff
-           this.moveSubscriptions = [qd.m.subscribe("usedKeyboard", ww), qd.m.subscribe("stickMoved", ww)]
+           this.moveSubscriptions = [zH.l.subscribe("usedKeyboard", mm), zH.l.subscribe("stickMoved", mm)]
```

#### 87. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1060` → after: `L1060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1060) · [Before (L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1060)

```diff
-         for (const ww of this.moveSubscriptions) qd.m.unsubscribe(ww);
+         for (const mm of this.moveSubscriptions) zH.l.unsubscribe(mm);
```

#### 88. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1069` → after: `L1069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1069) · [Before (L1069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1069)

```diff
-       return null !== (dw = vx.find((dw => ww.includes(dw)))) && void 0 !== dw ? dw : "none"
+       return null !== (Hm = xU.find((Hm => mm.includes(Hm)))) && void 0 !== Hm ? Hm : "none"
```

#### 89. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1123` → after: `L1123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1123) · [Before (L1123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1123)

```diff
-             return Wx(dw.lastHitchAtMs, ww.nowMs, 15e3) && Kw.push("quit_after_hitch"), Wx(dw.lastDeathAtMs, ww.nowMs, 15e3) && Kw.push("quit_after_death"), ww.loading ? Kw.push("quit_during_load") : "page" !== ww.quitFrom || ww.inGame && !ww.menuOpen || Kw.push("quit_in_menu"),  … [truncated]
+             return DU(Hm.lastHitchAtMs, mm.nowMs, 15e3) && xm.push("quit_after_hitch"), DU(Hm.lastDeathAtMs, mm.nowMs, 15e3) && xm.push("quit_after_death"), mm.loading ? xm.push("quit_during_load") : "page" !== mm.quitFrom || mm.inGame && !mm.menuOpen || xm.push("quit_in_menu"),  … [truncated]
```

#### 90. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1127` → after: `L1127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1127) · [Before (L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1127)

```diff
-             return Wx(dw.lastDeathAtMs, ww, 1e4) || Wx(null !== (xw = dw.lastErrorAtMs) && void 0 !== xw ? xw : null, ww, 1e4)
+             return DU(Hm.lastDeathAtMs, mm, 1e4) || DU(null !== (Um = Hm.lastErrorAtMs) && void 0 !== Um ? Um : null, mm, 1e4)
```

#### 91. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1138-L1139` → after: `L1138-L1139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1138-L1139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1138-L1139) · [Before (L1138-L1139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1138-L1139)

```diff
-         dw.includes("quit_during_load") && (sw.last_load_step = null !== (Kw = this.lastLoadStep) && void 0 !== Kw ? Kw : "none");
-         null !== ww.gameName && (sw.game_name_with_variation = ww.gameName, sw.game_name = (0, pd.Ib)(ww.gameName));
+         Hm.includes("quit_during_load") && (dm.last_load_step = null !== (xm = this.lastLoadStep) && void 0 !== xm ? xm : "none");
+         null !== mm.gameName && (dm.game_name_with_variation = mm.gameName, dm.game_name = (0, tH.Db)(mm.gameName));
```

#### 92. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1248` → after: `L1248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1248) · [Before (L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1248)

```diff
-     var Hx = xw(10271);
+     var LU = Um(10353);
```

#### 93. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1263-L1264` → after: `L1263-L1264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1263-L1264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1263-L1264) · [Before (L1263-L1264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1263-L1264)

```diff
-             in_game: "inGame" === Ad.c.get("gameState"),
-             menu_open: (0, Qd.q)(),
+             in_game: "inGame" === CH.d.get("gameState"),
+             menu_open: (0, SH.o)(),
```

#### 94. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1267` → after: `L1267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1267) · [Before (L1267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1267)

```diff
-         })), qd.m.subscribe("leaveGame", (() => {
+         })), zH.l.subscribe("leaveGame", (() => {
```

#### 95. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1275` → after: `L1275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1275) · [Before (L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1275)

```diff
-         const sw = (0, ud.e)().gameNameWithVariation;
+         const dm = (0, JH.b)().gameNameWithVariation;
```

#### 96. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1277-L1278` → after: `L1277-L1278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1277-L1278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1277-L1278) · [Before (L1277-L1278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1277-L1278)

```diff
-         const Kw = null !== (dw = (0, Hx.i)(ww)) && void 0 !== dw ? dw : ww;
-         this.counts.set(Kw, (null !== (xw = this.counts.get(Kw)) && void 0 !== xw ? xw : 0) + 1), this.timer ??= setTimeout((() => {
+         const xm = null !== (Hm = (0, LU.e)(mm)) && void 0 !== Hm ? Hm : mm;
+         this.counts.set(xm, (null !== (Um = this.counts.get(xm)) && void 0 !== Um ? Um : 0) + 1), this.timer ??= setTimeout((() => {
```

#### 97. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1296` → after: `L1296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1296) · [Before (L1296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1296)

```diff
-           game_name: null === this.game ? null : (0, pd.Ib)(this.game),
+           game_name: null === this.game ? null : (0, tH.Db)(this.game),
```

#### 98. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1302` → after: `L1302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1302) · [Before (L1302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1302)

```diff
-     var mx = xw(456);
+     var hU = Um(454);
```

#### 99. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1306` → after: `L1306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1306) · [Before (L1306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1306)

```diff
-       return null !== (dw = null === (xw = mx.n[ww]) || void 0 === xw ? void 0 : xw.toLowerCase()) && void 0 !== dw ? dw : String(ww)
+       return null !== (Hm = null === (Um = hU.n[mm]) || void 0 === Um ? void 0 : Um.toLowerCase()) && void 0 !== Hm ? Hm : String(mm)
```

#### 100. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1351` → after: `L1351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1351) · [Before (L1351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1351)

```diff
-     var tx = xw(836);
+     var kU = Um(801);
```

#### 101. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1391` → after: `L1391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1391) · [Before (L1391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1391)

```diff
-         const ww = (0, tx.d)();
+         const mm = (0, kU.c)();
```

#### 102. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1472` → after: `L1472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1472) · [Before (L1472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1472)

```diff
-             load_ms: Math.round(null !== (ww = null === (dw = Vx()) || void 0 === dw ? void 0 : dw.loadEventStart) && void 0 !== ww ? ww : performance.now())
+             load_ms: Math.round(null !== (mm = null === (Hm = NU()) || void 0 === Hm ? void 0 : Hm.loadEventStart) && void 0 !== mm ? mm : performance.now())
```

#### 103. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1482` → after: `L1482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1482) · [Before (L1482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1482)

```diff
-         this.replay = ww, this.quitContext = dw, this.settings = Ad.c.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
+         this.replay = mm, this.quitContext = Hm, this.settings = CH.d.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
```

#### 104. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1485` → after: `L1485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1485) · [Before (L1485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1485)

```diff
-         qd.m.subscribe("purchaseStarted", (ww => {
+         zH.l.subscribe("purchaseStarted", (mm => {
```

#### 105. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1492` → after: `L1492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1492) · [Before (L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1492)

```diff
-         })), qd.m.subscribe("purchaseEnded", (ww => {
+         })), zH.l.subscribe("purchaseEnded", (mm => {
```

#### 106. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1499` → after: `L1499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1499) · [Before (L1499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1499)

```diff
-         })), qd.m.subscribe("adRequested", (ww => {
+         })), zH.l.subscribe("adRequested", (mm => {
```

#### 107. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1509` → after: `L1509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1509) · [Before (L1509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1509)

```diff
-         })), qd.m.subscribe("appManagerUpdated|soundOnFromAd", (ww => {
+         })), zH.l.subscribe("appManagerUpdated|soundOnFromAd", (mm => {
```

#### 108. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1511-L1512` → after: `L1511-L1512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1511-L1512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1511-L1512) · [Before (L1511-L1512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1511-L1512)

```diff
-         })), qd.m.subscribe("appManagerUpdated|clientEscMenuOptions", (ww => {
-           Ad.c.isApplyingDefaults ? this.settings = ww : this.onSettingsChanged(ww)
+         })), zH.l.subscribe("appManagerUpdated|clientEscMenuOptions", (mm => {
+           CH.d.isApplyingDefaults ? this.settings = mm : this.onSettingsChanged(mm)
```

#### 109. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1520-L1521` → after: `L1520-L1521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1520-L1521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1520-L1521) · [Before (L1520-L1521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1520-L1521)

```diff
-           ad_kind: null !== (ww = null === sw || void 0 === sw ? void 0 : sw.adKind) && void 0 !== ww ? ww : "unknown",
-           provider: null !== (dw = null === sw || void 0 === sw ? void 0 : sw.provider) && void 0 !== dw ? dw : null,
+           ad_kind: null !== (mm = null === dm || void 0 === dm ? void 0 : dm.adKind) && void 0 !== mm ? mm : "unknown",
+           provider: null !== (Hm = null === dm || void 0 === dm ? void 0 : dm.provider) && void 0 !== Hm ? Hm : null,
```

#### 110. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1538` → after: `L1538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1538) · [Before (L1538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1538)

```diff
-           in_game: "inGame" === Ad.c.get("gameState")
+           in_game: "inGame" === CH.d.get("gameState")
```

#### 111. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1557` → after: `L1557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1557) · [Before (L1557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1557)

```diff
-         case Jd.b.DISCORD_GUILD:
+         case XH.e.DISCORD_GUILD:
```

#### 112. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1559` → after: `L1559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1559) · [Before (L1559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1559)

```diff
-         case Jd.b.DISCORD_DM:
+         case XH.e.DISCORD_DM:
```

#### 113. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1562` → after: `L1562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1562) · [Before (L1562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1562)

```diff
-           return (0, fd.D)(ww) ? "public" : "private"
+           return (0, vH.C)(mm) ? "public" : "private"
```

#### 114. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1580` → after: `L1580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1580) · [Before (L1580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1580)

```diff
-             qd.m.Mb("sessionReplayGameQuit", {
+             zH.l.Oh("sessionReplayGameQuit", {
```

#### 115. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1582` → after: `L1582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1582) · [Before (L1582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1582)

```diff
-               gameName: "string" === typeof sw ? sw : null
+               gameName: "string" === typeof dm ? dm : null
```

#### 116. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1585-L1586` → after: `L1585-L1586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1585-L1586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1585-L1586) · [Before (L1585-L1586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1585-L1586)

```diff
-           isMenuOpen: Qd.q,
-           isJoinAbandoned: kd.i,
+           isMenuOpen: SH.o,
+           isJoinAbandoned: eH.e,
```

#### 117. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1591-L1592` → after: `L1591-L1592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1591-L1592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1591-L1592) · [Before (L1591-L1592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1591-L1592)

```diff
-             isTouchScreen: () => Ad.c.get("isTouchScreen"),
-             getInputDevice: () => Ad.c.get("activeInputDevice"),
+             isTouchScreen: () => CH.d.get("isTouchScreen"),
+             getInputDevice: () => CH.d.get("activeInputDevice"),
```

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1596` → after: `L1596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1596) · [Before (L1596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1596)

```diff
-               qd.m.Mb("sessionReplayStayProgress", ww)
+               zH.l.Oh("sessionReplayStayProgress", mm)
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1602` → after: `L1602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1602) · [Before (L1602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1602)

```diff
-         const ww = (0, Rd.b)(),
+         const mm = (0, rH.d)(),
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1605-L1606` → after: `L1605-L1606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1605-L1606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1605-L1606) · [Before (L1605-L1606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1605-L1606)

```diff
-         const xw = Ad.c.get("gameState");
-         "inGame" === xw ? this.joinConnectedGame() : "loadingScreen" !== xw && "findingLobby" !== xw || this.leaves.joinStarted(), this.subscribeToGameFlow(), new Nx(this.replay, this.leaves.quitContext).start(), new Mx(this.replay).start(), this.health.start(), this.trackInput() … [truncated]
+         const Um = CH.d.get("gameState");
+         "inGame" === Um ? this.joinConnectedGame() : "loadingScreen" !== Um && "findingLobby" !== Um || this.leaves.joinStarted(), this.subscribeToGameFlow(), new pU(this.replay, this.leaves.quitContext).start(), new lU(this.replay).start(), this.health.start(), this.trackInput() … [truncated]
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1609` → after: `L1609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1609) · [Before (L1609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1609)

```diff
-           this.vI()
+           this.qN()
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1620` → after: `L1620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1620) · [Before (L1620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1620)

```diff
-           const sw = null !== (dw = null === (xw = this.flows.stay) || void 0 === xw ? void 0 : xw.playableAtMs) && void 0 !== dw ? dw : null;
+           const dm = null !== (Hm = null === (Um = this.flows.stay) || void 0 === Um ? void 0 : Um.playableAtMs) && void 0 !== Hm ? Hm : null;
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1629` → after: `L1629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1629) · [Before (L1629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1629)

```diff
-         qd.m.subscribe("joinedGame", (ww => {
+         zH.l.subscribe("joinedGame", (mm => {
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1634-L1635` → after: `L1634-L1635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1634-L1635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1634-L1635) · [Before (L1634-L1635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1634-L1635)

```diff
-           (0, kd.i)() || this.onJoinedGame(dw, xw)
-         })), qd.m.subscribe("leaveGame", (() => {
+           (0, eH.e)() || this.onJoinedGame(Hm, Um)
+         })), zH.l.subscribe("leaveGame", (() => {
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1637` → after: `L1637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1637) · [Before (L1637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1637)

```diff
-           const xw = null !== (ww = null === (dw = this.flows.stay) || void 0 === dw ? void 0 : dw.name) && void 0 !== ww ? ww : null;
+           const Um = null !== (mm = null === (Hm = this.flows.stay) || void 0 === Hm ? void 0 : Hm.name) && void 0 !== mm ? mm : null;
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1639` → after: `L1639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1639) · [Before (L1639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1639)

```diff
-         })), qd.m.subscribe("replayViewer|replayLoaded", (() => {
+         })), zH.l.subscribe("replayViewer|replayLoaded", (() => {
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1642` → after: `L1642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1642) · [Before (L1642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1642)

```diff
-         })), qd.m.subscribe("matchmakeAndPlayStepCompleted", (ww => {
+         })), zH.l.subscribe("matchmakeAndPlayStepCompleted", (mm => {
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1647` → after: `L1647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1647) · [Before (L1647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1647)

```diff
-         })), qd.m.subscribe("leftPlayPage", (() => {
+         })), zH.l.subscribe("leftPlayPage", (() => {
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1649` → after: `L1649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1649) · [Before (L1649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1649)

```diff
-         })), qd.m.subscribe("joinFailed", (ww => {
+         })), zH.l.subscribe("joinFailed", (mm => {
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1657` → after: `L1657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1657) · [Before (L1657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1657)

```diff
-             game_name_with_variation: (0, ud.e)().requestedGameNameWithVariation,
+             game_name_with_variation: (0, JH.b)().requestedGameNameWithVariation,
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1660` → after: `L1660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1660) · [Before (L1660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1660)

```diff
-         })), qd.m.subscribe("kickedForAfk", (() => {
+         })), zH.l.subscribe("kickedForAfk", (() => {
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1662-L1663` → after: `L1662-L1663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1662-L1663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1662-L1663) · [Before (L1662-L1663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1662-L1663)

```diff
-           this.leaves.kickedForAfk(null !== (ww = null === (dw = this.flows.stay) || void 0 === dw ? void 0 : dw.name) && void 0 !== ww ? ww : null)
-         })), qd.m.subscribe("unwantedLeftGame", (ww => {
+           this.leaves.kickedForAfk(null !== (mm = null === (Hm = this.flows.stay) || void 0 === Hm ? void 0 : Hm.name) && void 0 !== mm ? mm : null)
+         })), zH.l.subscribe("unwantedLeftGame", (mm => {
```

#### 133. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1670` → after: `L1670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1670) · [Before (L1670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1670)

```diff
-         })), qd.m.subscribe("appManagerUpdated|gameState", (ww => {
+         })), zH.l.subscribe("appManagerUpdated|gameState", (mm => {
```

#### 134. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1672` → after: `L1672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1672) · [Before (L1672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1672)

```diff
-             entry_source: Ad.c.get("gameEntrySource")
+             entry_source: CH.d.get("gameEntrySource")
```

#### 135. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1676` → after: `L1676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1676) · [Before (L1676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1676)

```diff
-         })), qd.m.subscribe("appManagerUpdated|gameEntrySource", (ww => {
+         })), zH.l.subscribe("appManagerUpdated|gameEntrySource", (mm => {
```

#### 136. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1680` → after: `L1680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1680) · [Before (L1680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1680)

```diff
-         })), qd.m.subscribe("sessionReplayPlayerKill", (ww => {
+         })), zH.l.subscribe("sessionReplayPlayerKill", (mm => {
```

#### 137. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1690` → after: `L1690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1690) · [Before (L1690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1690)

```diff
-         (0, kd.i)() || (0, ud.f)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
+         (0, eH.e)() || (0, JH.d)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
```

#### 138. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1696` → after: `L1696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1696) · [Before (L1696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1696)

```diff
-         if ((0, ud.f)()) return;
+         if ((0, JH.d)()) return;
```

#### 139. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1700` → after: `L1700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1700) · [Before (L1700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1700)

```diff
-         } = (0, ud.e)();
+         } = (0, JH.b)();
```

#### 140. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1705-L1707` → after: `L1705-L1707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1705-L1707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1705-L1707) · [Before (L1705-L1707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1705-L1707)

```diff
-         const xw = (0, fd.D)(dw),
-           sw = Ad.c.get("gameEntrySource");
-         this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, ww, "autoReconnect" === sw || "manualReconnect" === sw), "inGame" === Ad.c.get("gameState") && this.flows.gamePlayable();
+         const Um = (0, vH.C)(Hm),
+           dm = CH.d.get("gameEntrySource");
+         this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, mm, "autoReconnect" === dm || "manualReconnect" === dm), "inGame" === CH.d.get("gameState") && this.flows.gamePlayable();
```

#### 141. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1710` → after: `L1710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1710) · [Before (L1710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1710)

```diff
-             game_name: (0, pd.Ib)(ww),
+             game_name: (0, tH.Db)(mm),
```

#### 142. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1713-L1714` → after: `L1713-L1714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1713-L1714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1713-L1714) · [Before (L1713-L1714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1713-L1714)

```diff
-             game_analytics_id: (0, Td.g)(ww, xw),
-             is_custom_game: (0, Ud.m)(ww),
+             game_analytics_id: (0, jH.i)(mm, Um),
+             is_custom_game: (0, ZH.i)(mm),
```

#### 143. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1723` → after: `L1723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1723) · [Before (L1723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1723)

```diff
-           $screen_name: ow.is_custom_game ? `custom: ${ow.game_analytics_id}` : ow.game_name
+           $screen_name: Am.is_custom_game ? `custom: ${Am.game_analytics_id}` : Am.game_name
```

#### 144. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1773` → after: `L1773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1773) · [Before (L1773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1773)

```diff
-         this.flows.rb();
+         this.flows.Rb();
```

#### 145. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1775-L1776` → after: `L1775-L1776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1775-L1776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1775-L1776) · [Before (L1775-L1776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1775-L1776)

```diff
-         this.replay.addFpsSample(ow && xw && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / dw : null);
-         const vw = ow ? (0, hd.g)() : null;
+         this.replay.addFpsSample(Am && Um && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / Hm : null);
+         const Dm = Am ? (0, oH.c)() : null;
```

#### 146. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1778` → after: `L1778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1778) · [Before (L1778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1778)

```diff
-         (null !== vw && this.replay.addPingSample(vw), this.framesThisTick = 0, this.lastTickMs = ww, this.ticks++, this.ticks % 2 === 0) && (ow && (this.inputSinceActiveMarker || !0 === (null === (Ow = (0, Rd.b)()) || void 0 === Ow ? void 0 : Ow.isHeld())) && this.replay.addRepl … [truncated]
+         (null !== Dm && this.replay.addPingSample(Dm), this.framesThisTick = 0, this.lastTickMs = mm, this.ticks++, this.ticks % 2 === 0) && (Am && (this.inputSinceActiveMarker || !0 === (null === (Bm = (0, rH.d)()) || void 0 === Bm ? void 0 : Bm.isHeld())) && this.replay.addRepl … [truncated]
```

#### 147. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1782-L1786` → after: `L1782-L1786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1782-L1786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1782-L1786) · [Before (L1782-L1786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1782-L1786)

```diff
-     var Ex = xw(43279),
-       fx = xw(1600),
-       Jx = xw(1584),
-       px = xw(43282),
-       Tx = xw(43374);
+     var QU = Um(43575),
+       qU = Um(1493),
+       cU = Um(1478),
+       vU = Um(43579),
+       XU = Um(43655);
```

#### 148. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1805` → after: `L1805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1805) · [Before (L1805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1805)

```diff
-       return px.e.fetch(ww, {
+       return vU.g.fetch(mm, {
```

#### 149. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1811` → after: `L1811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1811) · [Before (L1811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1811)

```diff
-         signal: (0, fx.q)(3e4)
+         signal: (0, qU.D)(3e4)
```

#### 150. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1818` → after: `L1818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1818) · [Before (L1818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1818)

```diff
-         this.uploadToken = ww, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (dw = … [truncated]
+         this.uploadToken = mm, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (Hm = … [truncated]
```

#### 151. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1851-L1852` → after: `L1851-L1852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1851-L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1851-L1852) · [Before (L1851-L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1851-L1852)

```diff
-           sw = (0, px.h)(JSON.stringify(xw));
-         xw.properties.length > Ex.l || xw.event.length > Ex.i || ix(this.uploadToken) + sw > Ex.d ? console.warn(`Session replay timeline event ${xw.event.slice(0,Ex.i)} is too large for index-server; dropped.`) : (this.queue.push({
+           dm = (0, vU.j)(JSON.stringify(Um));
+         Um.properties.length > QU.j || Um.event.length > QU.g || jU(this.uploadToken) + dm > QU.d ? console.warn(`Session replay timeline event ${Um.event.slice(0,QU.g)} is too large for index-server; dropped.`) : (this.queue.push({
```

#### 152. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1901` → after: `L1901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1901) · [Before (L1901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1901)

```diff
-         for (; this.queue.length > 0 && dw.length < Ex.f && this.queue[0].uploadToken === ww.uploadToken && xw + this.queue[0].bytes <= 32768;) {
+         for (; this.queue.length > 0 && Hm.length < QU.e && this.queue[0].uploadToken === mm.uploadToken && Um + this.queue[0].bytes <= 32768;) {
```

#### 153. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1918-L1919` → after: `L1918-L1919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1918-L1919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1918-L1919) · [Before (L1918-L1919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1918-L1919)

```diff
-         for (const ow of ww.events)(++ow.attempts < 3 ? sw : Kw).push(ow);
-         Kw.length > 0 && (this.settle(ww, Kw), console.error(`Session replay timeline: dropped ${Kw.length} events after 3 attempts.`)), this.rejournal(ww, sw), this.retries.push(...sw), this.trimToCap()
+         for (const Am of mm.events)(++Am.attempts < 3 ? dm : xm).push(Am);
+         xm.length > 0 && (this.settle(mm, xm), console.error(`Session replay timeline: dropped ${xm.length} events after 3 attempts.`)), this.rejournal(mm, dm), this.retries.push(...dm), this.trimToCap()
```

#### 154. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1930` → after: `L1930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1930) · [Before (L1930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1930)

```diff
-           Kw = await this.post(this.url, sw, (0, px.h)(sw), dw), ow = await (0, Tx.e)(Kw)
+           xm = await this.post(this.url, dm, (0, vU.j)(dm), Hm), Am = await (0, XU.e)(xm)
```

#### 155. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1934` → after: `L1934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1934) · [Before (L1934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1934)

```diff
-         return "dropped" === ow.outcome ? console.error(`Session replay timeline upload failed with ${Kw.status}; dropped ${ww.events.length} events.`) : "refused" === ow.outcome && console.warn(`Session replay timeline refused: ${ow.reason}; dropping this recording's events.`),  … [truncated]
+         return "dropped" === Am.outcome ? console.error(`Session replay timeline upload failed with ${xm.status}; dropped ${mm.events.length} events.`) : "refused" === Am.outcome && console.warn(`Session replay timeline refused: ${Am.reason}; dropping this recording's events.`),  … [truncated]
```

#### 156. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1937-L1939` → after: `L1937-L1939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1937-L1939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1937-L1939) · [Before (L1937-L1939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1937-L1939)

```diff
-     var hx = xw(43257),
-       qx = xw(7896),
-       ux = xw(1696);
+     var oU = Um(43554),
+       zU = Um(7927),
+       JU = Um(1607);
```

#### 157. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1956` → after: `L1956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1956) · [Before (L1956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1956)

```diff
-                 supportedCompression: [Kw.e.GZipJS],
+                 supportedCompression: [xm.d.GZipJS],
```

#### 158. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1973` → after: `L1973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1973) · [Before (L1973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1973)

```diff
-           }(ww.posthog.projectApiKey), Kw.i.init(ww.posthog.projectApiKey, Rw({
+           }(mm.posthog.projectApiKey), xm.h.init(mm.posthog.projectApiKey, ym({
```

#### 159. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1979-L1981` → after: `L1979-L1981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1979-L1981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1979-L1981) · [Before (L1979-L1981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1979-L1981)

```diff
-             showsChat: (0, sw.D)(xw),
-             showsInputs: (0, sw.E)(xw),
-             allowAutomatedBrowsers: (0, qx.e)((0, qx.m)(), !1),
+             showsChat: (0, dm.H)(Um),
+             showsInputs: (0, dm.I)(Um),
+             allowAutomatedBrowsers: (0, zU.d)((0, zU.h)(), !1),
```

#### 160. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1990` → after: `L1990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1990) · [Before (L1990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1990)

```diff
-           })), Ow && Kw.i.startSessionRecording({
+           })), Bm && xm.h.startSessionRecording({
```

#### 161. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1992-L1993` → after: `L1992-L1993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1992-L1993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1992-L1993) · [Before (L1992-L1993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1992-L1993)

```diff
-           }), this.expectedSessionId = xw.recordingId, Kw.i.onSessionId((ww => {
-             ww !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${ww} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
+           }), this.expectedSessionId = Um.recordingId, xm.h.onSessionId((mm => {
+             mm !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${mm} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
```

#### 162. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2006` → after: `L2006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2006) · [Before (L2006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2006)

```diff
-               client_build: md.e
+               client_build: aH.d
```

#### 163. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2008` → after: `L2008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2008) · [Before (L2008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2008)

```diff
-             Kw.i.register(sw), null !== ww.videoStatus && Kw.i.register({
+             xm.h.register(dm), null !== mm.videoStatus && xm.h.register({
```

#### 164. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2010` → after: `L2010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2010) · [Before (L2010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2010)

```diff
-             }), Kw.i.setPersonProperties(sw, {
+             }), xm.h.setPersonProperties(dm, {
```

#### 165. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2018` → after: `L2018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2018) · [Before (L2018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2018)

```diff
-                 Kw.i.register({
+                 xm.h.register({
```

#### 166. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2022-L2024` → after: `L2022-L2024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2022-L2024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2022-L2024) · [Before (L2022-L2024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2022-L2024)

```diff
-               xw = (0, nd.v)();
-             null !== xw && dw(xw), (0, nd.r)(dw)
-           }(xw.anonymised), this.fpsMonitor = new ow.c({
+               Um = (0, sH.t)();
+             null !== Um && Hm(Um), (0, sH.p)(Hm)
+           }(Um.anonymised), this.fpsMonitor = new Am.b({
```

#### 167. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2028` → after: `L2028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2028) · [Before (L2028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2028)

```diff
-               }), qd.m.Mb("sessionReplayLowFps", {
+               }), zH.l.Oh("sessionReplayLowFps", {
```

#### 168. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2037` → after: `L2037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2037) · [Before (L2037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2037)

```diff
-               }), qd.m.Mb("sessionReplayLowFps", {
+               }), zH.l.Oh("sessionReplayLowFps", {
```

#### 169. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2042` → after: `L2042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2042) · [Before (L2042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2042)

```diff
-             dashboardHost: null !== (dw = ww.posthog.dashboardHost) && void 0 !== dw ? dw : ww.posthog.apiHost,
+             dashboardHost: null !== (Hm = mm.posthog.dashboardHost) && void 0 !== Hm ? Hm : mm.posthog.apiHost,
```

#### 170. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2044` → after: `L2044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2044) · [Before (L2044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2044)

```diff
-             getSessionId: () => Kw.i.get_session_id(),
+             getSessionId: () => xm.h.get_session_id(),
```

#### 171. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2053` → after: `L2053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2053) · [Before (L2053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2053)

```diff
-         Kw.i.capture(ww, dw)
+         xm.h.capture(mm, Hm)
```

#### 172. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2056` → after: `L2056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2056) · [Before (L2056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2056)

```diff
-         Kw.i.capture(ww, dw, {
+         xm.h.capture(mm, Hm, {
```

#### 173. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2062` → after: `L2062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2062) · [Before (L2062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2062)

```diff
-         Kw.i.capture(ww, dw, {
+         xm.h.capture(mm, Hm, {
```

#### 174. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2083` → after: `L2083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2083) · [Before (L2083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2083)

```diff
-         Kw.i.register({
+         xm.h.register({
```

#### 175. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2101` → after: `L2101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2101) · [Before (L2101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2101)

```diff
-         Kw.i.stopSessionRecording(), Kw.i.register({
+         xm.h.stopSessionRecording(), xm.h.register({
```

#### 176. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2106` → after: `L2106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2106) · [Before (L2106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2106)

```diff
-         this.stopDomRecording(), Kw.i.set_config({
+         this.stopDomRecording(), xm.h.set_config({
```

#### 177. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2115` → after: `L2115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2115) · [Before (L2115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2115)

```diff
-         return !(null === (ww = Kw.i.sessionRecording) || void 0 === ww || !ww.started) && (zw().rrweb.record.takeFullSnapshot(), !0)
+         return !(null === (mm = xm.h.sessionRecording) || void 0 === mm || !mm.started) && (Em().rrweb.record.takeFullSnapshot(), !0)
```

#### 178. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2145` → after: `L2145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2145) · [Before (L2145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2145)

```diff
-         return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || Kw.i.sessionRecordingStarted()) && null !== (dw = null === (xw = Kw.i.sessionRecording) || void 0 === xw ? void 0 : xw.tryAddCustomEvent(ww, sw)) && void 0 !== dw && dw
+         return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || xm.h.sessionRecordingStarted()) && null !== (Hm = null === (Um = xm.h.sessionRecording) || void 0 === Um ? void 0 : Um.tryAddCustomEvent(mm, dm)) && void 0 !== Hm && Hm
```

#### 179. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2148` → after: `L2148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2148) · [Before (L2148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2148)

```diff
-         this.unregisterGameContext(), this.gameContextKeys = Object.keys(dw), Kw.i.register(dw), this.firstGameJoined || (this.firstGameJoined = !0, Kw.i.setPersonProperties(void 0, {
+         this.unregisterGameContext(), this.gameContextKeys = Object.keys(Hm), xm.h.register(Hm), this.firstGameJoined || (this.firstGameJoined = !0, xm.h.setPersonProperties(void 0, {
```

#### 180. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2165` → after: `L2165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2165) · [Before (L2165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2165)

```diff
-         Kw.i.register(ww), dw && Kw.i.setPersonProperties(ww)
+         xm.h.register(mm), Hm && xm.h.setPersonProperties(mm)
```

#### 181. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2187-L2188` → after: `L2187-L2188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2187-L2188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2187-L2188) · [Before (L2187-L2188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2187-L2188)

```diff
-         dw !== this.lastTagsJson && (this.lastTagsJson = dw, Kw.i.register(ww), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
-           this.personUpdateTimer = null, Kw.i.setPersonProperties(this.tags.toProperties())
+         Hm !== this.lastTagsJson && (this.lastTagsJson = Hm, xm.h.register(mm), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
+           this.personUpdateTimer = null, xm.h.setPersonProperties(this.tags.toProperties())
```

#### 182. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2192` → after: `L2192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2192) · [Before (L2192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2192)

```diff
-         for (const ww of this.gameContextKeys) Kw.i.unregister(ww);
+         for (const mm of this.gameContextKeys) xm.h.unregister(mm);
```

#### 183. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2197` → after: `L2197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2197) · [Before (L2197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2197)

```diff
-   43257: (ww, dw, xw) => {
+   43554: (mm, Hm, Um) => {
```

#### 184. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2210` → after: `L2210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2210) · [Before (L2210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2210)

```diff
-   43282: (ww, dw, xw) => {
+   43579: (mm, Hm, Um) => {
```

#### 185. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2213-L2214` → after: `L2213-L2214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2213-L2214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2213-L2214) · [Before (L2213-L2214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2213-L2214)

```diff
-       e: () => vw,
-       h: () => ow
+       g: () => Dm,
+       j: () => Am
```

#### 186. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2216` → after: `L2216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2216) · [Before (L2216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2216)

```diff
-     var sw = xw(2399);
+     var dm = Um(2263);
```

#### 187. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2247` → after: `L2247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2247) · [Before (L2247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2247)

```diff
-         return (null !== (dw = this.inFlightLabels.get(ww)) && void 0 !== dw ? dw : 0) > 0
+         return (null !== (Hm = this.inFlightLabels.get(mm)) && void 0 !== Hm ? Hm : 0) > 0
```

#### 188. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2260` → after: `L2260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2260) · [Before (L2260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2260)

```diff
-         void 0 !== ww && this.inFlightLabels.set(ww, (null !== (xw = this.inFlightLabels.get(ww)) && void 0 !== xw ? xw : 0) + dw)
+         void 0 !== mm && this.inFlightLabels.set(mm, (null !== (Um = this.inFlightLabels.get(mm)) && void 0 !== Um ? Um : 0) + Hm)
```

#### 189. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2269` → after: `L2269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2269) · [Before (L2269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2269)

```diff
-   43374: (ww, dw, xw) => {
+   43655: (mm, Hm, Um) => {
```

#### 190. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2271` → after: `L2271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2271) · [Before (L2271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2271)

```diff
-       d: () => Ww,
+       c: () => Pm,
```

#### 191. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2273` → after: `L2273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2273) · [Before (L2273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2273)

```diff
-       i: () => vw
+       g: () => Dm
```

#### 192. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2275-L2276` → after: `L2275-L2276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2275-L2276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2275-L2276) · [Before (L2275-L2276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2275-L2276)

```diff
-     var sw = xw(43282),
-       Kw = xw(1600);
+     var dm = Um(43579),
+       xm = Um(1493);
```

#### 193. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2280` → after: `L2280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2280) · [Before (L2280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2280)

```diff
-       const ow = (0, sw.h)(JSON.stringify({
+       const Am = (0, dm.j)(JSON.stringify({
```

#### 194. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2289` → after: `L2289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2289) · [Before (L2289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2289)

```diff
-         const dw = (0, sw.h)(JSON.stringify(Sw)) + 1;
+         const Hm = (0, dm.j)(JSON.stringify(Lm)) + 1;
```

#### 195. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2315` → after: `L2315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2315) · [Before (L2315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2315)

```diff
-       const sw = (0, Kw.q)(ow);
+       const dm = (0, xm.D)(Am);
```

#### 196. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2323` → after: `L2323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2323) · [Before (L2323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2323)

```diff
-             signal: void 0 === xw ? sw : (0, Kw.k)([sw, xw])
+             signal: void 0 === Um ? dm : (0, xm.p)([dm, Um])
```

#### 197. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2329` → after: `L2329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2329) · [Before (L2329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2329)

```diff
-         return "refused" === vw || "dropped" === vw ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Ww&&void 0!==Ww?Ww:ow.status}`), vw) : "sent" === vw ? "uploaded" : "retryLater"
+         return "refused" === Dm || "dropped" === Dm ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Pm&&void 0!==Pm?Pm:Am.status}`), Dm) : "sent" === Dm ? "uploaded" : "retryLater"
```

#### 198. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2335` → after: `L2335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2335) · [Before (L2335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2335)

```diff
-   14150: (ww, dw, xw) => {
+   14249: (mm, Hm, Um) => {
```

#### 199. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2337` → after: `L2337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2337) · [Before (L2337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2337)

```diff
-       c: () => Kw
+       b: () => xm
```

#### 200. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2347` → after: `L2347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2347) · [Before (L2347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2347)

```diff
-           return `failed (${String(ww)})`
+           return `failed (${String(mm)})`
```

#### 201. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2352` → after: `L2352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2352) · [Before (L2352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2352)

```diff
-   43279: (ww, dw, xw) => {
+   43575: (mm, Hm, Um) => {
```

#### 202. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2355-L2358` → after: `L2355-L2358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2355-L2358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2355-L2358) · [Before (L2355-L2358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2355-L2358)

```diff
-       f: () => ow,
-       i: () => vw,
-       l: () => Ow,
-       n: () => sw
+       e: () => Am,
+       g: () => Dm,
+       j: () => Bm,
+       l: () => dm
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (damc28.c01b215b → sc9uua.5741bbec)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (134 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4)

```diff
-   43359: () => {
+   43643: () => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L26) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L26)

```diff
-           return "symbol" == ww(xw) ? xw : xw + ""
+           return "symbol" == mm(Um) ? Um : Um + ""
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L114) · [Before (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L114)

```diff
-       new RegExp(`^${Yw.source}`, "i"), new RegExp(Yw.source, "gi"), "0".repeat(32), "0".repeat(16);
+       new RegExp(`^${Rm.source}`, "i"), new RegExp(Rm.source, "gi"), "0".repeat(32), "0".repeat(16);
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L179) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L179)

```diff
-         const sw = `${ww}.${String(xw)}`;
+         const dm = `${mm}.${String(Um)}`;
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L213) · [Before (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L213)

```diff
-               return "function" == typeof ww ? null !== (dw = ww.__rrweb_layer__) && void 0 !== dw ? dw : ww.__posthog_layer__ : void 0
+               return "function" == typeof mm ? null !== (Hm = mm.__rrweb_layer__) && void 0 !== Hm ? Hm : mm.__posthog_layer__ : void 0
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L235) · [Before (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L235)

```diff
-             Pw = (null == ww ? void 0 : ww.toString().includes("[native code]")) ? ww : null
+             Km = (null == mm ? void 0 : mm.toString().includes("[native code]")) ? mm : null
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L306) · [Before (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L306)

```diff
-         }, Qw = [], Rw = 0, kw = (dw = ww) && dw > 0 ? dw : null, qw = Tw(), uw = Uw)
+         }, gm = [], ym = 0, rm = (Hm = mm) && Hm > 0 ? Hm : null, um = jm(), Tm = Zm)
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L317) · [Before (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L317)

```diff
-         } : (hw -= 1) > 0 ? rw : (rw.durationMs = Tw() - qw, rw.deferredStylesheetCount = Rw, Gw.deferredCount += Rw, kw = null, jw(rw.durationMs, uw) ? rw : lw = rw)
+         } : (Jm -= 1) > 0 ? em : (em.durationMs = jm() - um, em.deferredStylesheetCount = ym, Wm.deferredCount += ym, rm = null, zm(em.durationMs, Tm) ? em : Sm = em)
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L408) · [Before (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L408)

```diff
-           return "symbol" == Kd(dw) ? dw : dw + ""
+           return "symbol" == xH(Hm) ? Hm : Hm + ""
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L439-L440` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L439-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L439-L440) · [Before (L439-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L439-L440)

```diff
-         const xw = ["@import", `url(${JSON.stringify(ww.href)})`];
-         return "" === ww.layerName ? xw.push("layer") : ww.layerName && xw.push(`layer(${ww.layerName})`), ww.supportsText && xw.push(`supports(${ww.supportsText})`), ww.media.length && xw.push(ww.media.mediaText), xw.join(" ") + ";"
+         const Um = ["@import", `url(${JSON.stringify(mm.href)})`];
+         return "" === mm.layerName ? Um.push("layer") : mm.layerName && Um.push(`layer(${mm.layerName})`), mm.supportsText && Um.push(`supports(${mm.supportsText})`), mm.media.length && Um.push(mm.media.mediaText), Um.join(" ") + ";"
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L499) · [Before (L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L499)

```diff
-           return ww && null !== (dw = null === (xw = this.getMeta(ww)) || void 0 === xw ? void 0 : xw.id) && void 0 !== dw ? dw : -1
+           return mm && null !== (Hm = null === (Um = this.getMeta(mm)) || void 0 === Um ? void 0 : Um.id) && void 0 !== Hm ? Hm : -1
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L566) · [Before (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L566)

```diff
-         return sw ? Kw ? vw && Nd.has(Id(xw)) ? sw : "*".repeat(sw.length) : ow ? ow(xw, sw, dw) : sw : sw
+         return dm ? xm ? Dm && KH.has(MH(Um)) ? dm : "*".repeat(dm.length) : Am ? Am(Um, dm, Hm) : dm : dm
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L588-L590` → after: `L588-L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L588-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L588-L590) · [Before (L588-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L588-L590)

```diff
-           if (Jd.test(Ow) || pd.test(Ow)) return `url(${Ww}${Ow}${Ww})`;
-           if (Td.test(Ow)) return `url(${Ww}${Ow}${Ww})`;
-           if ("/" === Ow[0]) return `url(${Ww}${function(ww){let dw="";return dw=ww.indexOf("//")>-1?ww.split("/").slice(0,3).join("/"):ww.split("/")[0],dw=dw.split("?")[0],dw}(dw)+Ow}${Ww})`;
+           if (XH.test(Bm) || tH.test(Bm)) return `url(${Pm}${Bm}${Pm})`;
+           if (jH.test(Bm)) return `url(${Pm}${Bm}${Pm})`;
+           if ("/" === Bm[0]) return `url(${Pm}${function(mm){let Hm="";return Hm=mm.indexOf("//")>-1?mm.split("/").slice(0,3).join("/"):mm.split("/")[0],Hm=Hm.split("?")[0],Hm}(Hm)+Bm}${Pm})`;
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L595) · [Before (L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L595)

```diff
-           return `url(${Ww}${Sw.join("/")}${Ww})`
+           return `url(${Pm}${Lm.join("/")}${Pm})`
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L652-L653` → after: `L652-L653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L652-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L652-L653) · [Before (L652-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L652-L653)

```diff
-                   const vw = Kw.toDataURL(xw || "image/webp", null != sw ? sw : .4),
-                     Ow = dw.length > vw.length ? vw : dw;
+                   const Dm = xm.toDataURL(Um || "image/webp", null != dm ? dm : .4),
+                     Bm = Hm.length > Dm.length ? Dm : Hm;
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L712` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L712) · [Before (L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L712)

```diff
-         }(ww, sw) : "style" === xw ? Ud(sw, ed(ww)) : "object" === dw && "data" === xw ? zd(ww, sw) : sw : zd(ww, sw)
+         }(mm, dm) : "style" === Um ? ZH(dm, yH(mm)) : "object" === Hm && "data" === Um ? gH(mm, dm) : dm : gH(mm, dm)
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L742) · [Before (L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L742)

```diff
-               if (Kw.closest(`.${dw}`)) return !0
+               if (xm.closest(`.${Hm}`)) return !0
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L805` → after: `L805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L805) · [Before (L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L805)

```diff
-         if (iw >= aw) return Kx = !0, sx || (sx = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${aw}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
+         if (Cm >= nm) return UU = !0, HU || (HU = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${nm}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L967` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L967) · [Before (L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L967)

```diff
-                         console.warn(`Cannot inline img src=${sw}! Error: ${ww}`)
+                         console.warn(`Cannot inline img src=${dm}! Error: ${mm}`)
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L987-L990` → after: `L987-L990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L987-L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L987-L990) · [Before (L987-L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L987-L990)

```diff
-                     rr_width: `${dw}px`,
-                     rr_height: `${sw}px`,
-                     rr_left: `${Math.floor(Kw+((null===(Tw=xw.defaultView)||void 0===Tw?void 0:Tw.scrollX)||0))}px`,
-                     rr_top: `${Math.floor(ow+((null===(Uw=xw.defaultView)||void 0===Uw?void 0:Uw.scrollY)||0))}px`
+                     rr_width: `${Hm}px`,
+                     rr_height: `${dm}px`,
+                     rr_left: `${Math.floor(xm+((null===(jm=Um.defaultView)||void 0===jm?void 0:jm.scrollX)||0))}px`,
+                     rr_top: `${Math.floor(Am+((null===(Zm=Um.defaultView)||void 0===Zm?void 0:Zm.scrollY)||0))}px`
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1054` → after: `L1054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1054) · [Before (L1054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1054)

```diff
-                     console.warn(`Cannot get CSS styles from text's parentNode. Error: ${dw}`, ww)
+                     console.warn(`Cannot get CSS styles from text's parentNode. Error: ${Hm}`, mm)
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1114` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1114) · [Before (L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1114)

```diff
-                 return null !== (dw = null == sw ? void 0 : sw[1]) && void 0 !== dw ? dw : null
+                 return null !== (Hm = null == dm ? void 0 : dm[1]) && void 0 !== Hm ? Hm : null
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1500` → after: `L1500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1500) · [Before (L1500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1500)

```diff
-         return ww ? ww.nodeType === ww.ELEMENT_NODE ? ww : pw.parentElement(ww) : null
+         return mm ? mm.nodeType === mm.ELEMENT_NODE ? mm : tm.parentElement(mm) : null
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1554` → after: `L1554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1554) · [Before (L1554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1554)

```diff
-           return null !== (dw = this.styleIDMap.get(ww)) && void 0 !== dw ? dw : -1
+           return null !== (Hm = this.styleIDMap.get(mm)) && void 0 !== Hm ? Hm : -1
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1586` → after: `L1586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1586) · [Before (L1586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1586)

```diff
-         return "boolean" == typeof xw ? xw : function(ww) {
+         return "boolean" == typeof Um ? Um : function(mm) {
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1631` → after: `L1631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1631) · [Before (L1631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1631)

```diff
-         jx = (ww, dw) => `${ww}@${dw}`,
+         nU = (mm, Hm) => `${mm}@${Hm}`,
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1643` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1643) · [Before (L1643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1643)

```diff
-                 xw = Tw() - ww, sw = dw, hw > 0 || jw(xw, null != sw ? sw : Uw) || xw > ew.slowestBatchMs && (ew.slowestBatchMs = xw)
+                 Um = jm() - mm, dm = Hm, Jm > 0 || zm(Um, null != dm ? dm : Zm) || Um > Vm.slowestBatchMs && (Vm.slowestBatchMs = Um)
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1815` → after: `L1815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1815) · [Before (L1815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1815)

```diff
-                     vw = null !== (dw = ww.attributeNamespace) && void 0 !== dw ? dw : null;
+                     Dm = null !== (Hm = mm.attributeNamespace) && void 0 !== Hm ? Hm : null;
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1820-L1822` → after: `L1820-L1822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1820-L1822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1820-L1822) · [Before (L1820-L1822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1820-L1822)

```diff
-                       if ("http://www.w3.org/1999/xlink" === xw) return `xlink:${dw}`;
-                       if ("http://www.w3.org/XML/1998/namespace" === xw) return `xml:${dw}`;
-                       if ("http://www.w3.org/2000/xmlns/" === xw) return "xmlns" === dw ? dw : `xmlns:${dw}`;
+                       if ("http://www.w3.org/1999/xlink" === Um) return `xlink:${Hm}`;
+                       if ("http://www.w3.org/XML/1998/namespace" === Um) return `xml:${Hm}`;
+                       if ("http://www.w3.org/2000/xmlns/" === Um) return "xmlns" === Hm ? Hm : `xmlns:${Hm}`;
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1824` → after: `L1824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1824) · [Before (L1824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1824)

```diff
-                       return Kw ? `${Kw}:${dw}` : dw
+                       return xm ? `${xm}:${Hm}` : Hm
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1864` → after: `L1864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1864) · [Before (L1864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1864)

```diff
-                         sw !== dw.style.getPropertyValue(ww) || Kw !== dw.style.getPropertyPriority(ww) ? Sw.styleDiff[ww] = "" === Kw ? sw : [sw, Kw] : Sw._unchangedStyles[ww] = [sw, Kw]
+                         dm !== Hm.style.getPropertyValue(mm) || xm !== Hm.style.getPropertyPriority(mm) ? Lm.styleDiff[mm] = "" === xm ? dm : [dm, xm] : Lm._unchangedStyles[mm] = [dm, xm]
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2066` → after: `L2066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2066) · [Before (L2066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2066)

```diff
-             const Hw = `${Sw},${Cw}`;
+             const hm = `${Lm},${Fm}`;
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2117` → after: `L2117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2117) · [Before (L2117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2117)

```diff
-         vw = xw.getId("#document" === dw.nodeName ? dw : pw.host(dw));
+         Dm = Um.getId("#document" === Hm.nodeName ? Hm : tm.host(Hm));
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2383` → after: `L2383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2383) · [Before (L2383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2383)

```diff
-                 "radio" === tw && Mw && Yw && xw.querySelectorAll(`input[type="radio"][name="${Mw}"]`).forEach((ww => {
+                 "radio" === lm && Im && Rm && Um.querySelectorAll(`input[type="radio"][name="${Im}"]`).forEach((mm => {
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2552` → after: `L2552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2552) · [Before (L2552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2552)

```diff
-                 return ow.CSSStyleSheet.prototype.insertRule.apply(this, [`${ww} { ${dw} }`, xw])
+                 return Am.CSSStyleSheet.prototype.insertRule.apply(this, [`${mm} { ${Hm} }`, Um])
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2765` → after: `L2765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2765) · [Before (L2765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2765)

```diff
-                   fontSource: "string" == typeof dw ? dw : JSON.stringify(Array.from(new Uint8Array(dw)))
+                   fontSource: "string" == typeof Hm ? Hm : JSON.stringify(Array.from(new Uint8Array(Hm)))
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2813` → after: `L2813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2813) · [Before (L2813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2813)

```diff
-                 Fb: Ow
+                 ub: Bm
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2832` → after: `L2832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2832) · [Before (L2832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2832)

```diff
-                   console.warn(`Custom element callback failed for ${dw}`)
+                   console.warn(`Custom element callback failed for ${Hm}`)
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2838` → after: `L2838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2838) · [Before (L2838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2838)

```diff
-           for (const dw of ww.plugins) Hw(`plugin:${dw.name}`, (() => dw.observer(dw.callback, xw, dw.options)))
+           for (const Hm of mm.plugins) hm(`plugin:${Hm.name}`, (() => Hm.observer(Hm.callback, Um, Hm.options)))
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2873` → after: `L2873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2873) · [Before (L2873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2873)

```diff
-             return "number" != typeof dw || 0 > dw ? dw : null !== (sw = (xw || this.getLocalIdToRemoteIdMap(ww)).get(dw)) && void 0 !== sw ? sw : -1
+             return "number" != typeof Hm || 0 > Hm ? Hm : null !== (dm = (Um || this.getLocalIdToRemoteIdMap(mm)).get(Hm)) && void 0 !== dm ? dm : -1
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2906` → after: `L2906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2906) · [Before (L2906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2906)

```diff
-             return null !== (dw = null !== (xw = null === (sw = this.attachedIframes.get(ww)) || void 0 === sw ? void 0 : sw.element) && void 0 !== xw ? xw : this.iframeElementsById.get(ww)) && void 0 !== dw ? dw : null
+             return null !== (Hm = null !== (Um = null === (dm = this.attachedIframes.get(mm)) || void 0 === dm ? void 0 : dm.element) && void 0 !== Um ? Um : this.iframeElementsById.get(mm)) && void 0 !== Hm ? Hm : null
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3058` → after: `L3058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3058) · [Before (L3058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3058)

```diff
-                     return dw.data.Fb.forEach((dw => {
+                     return Hm.data.ub.forEach((Hm => {
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3159` → after: `L3159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3159) · [Before (L3159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3159)

```diff
-             const ow = null !== (xw = null === (Kw = pw.host(ww)) || void 0 === Kw ? void 0 : Kw.ownerDocument) && void 0 !== xw ? xw : dw,
+             const Am = null !== (Um = null === (xm = tm.host(mm)) || void 0 === xm ? void 0 : xm.ownerDocument) && void 0 !== Um ? Um : Hm,
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3334` → after: `L3334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3334) · [Before (L3334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3334)

```diff
-                     return dw && "object" == typeof dw ? dw : null
+                     return Hm && "object" == typeof Hm ? Hm : null
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3343` → after: `L3343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3343) · [Before (L3343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3343)

```diff
-                     usage: "number" == typeof ow.usage ? ow.usage | Ow : Ow
+                     usage: "number" == typeof Am.usage ? Am.usage | Bm : Bm
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3440` → after: `L3440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3440) · [Before (L3440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3440)

```diff
-         console.warn(`[replay] canvas capture: ${ww}`, ...xw)
+         console.warn(`[replay] canvas capture: ${mm}`, ...Um)
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3501` → after: `L3501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3501) · [Before (L3501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3501)

```diff
-               return Es(`disabled because the encode worker did not start. ${ys}`, ww), void Ww()
+               return qd(`disabled because the encode worker did not start. ${Qd}`, mm), void Pm()
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3506` → after: `L3506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3506) · [Before (L3506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3506)

```diff
-               bw = !0, Es(`stopped because the encode worker failed. ${ys}`, ww), cancelAnimationFrame(tw), null === (dw = Cw.terminate) || void 0 === dw || dw.call(Cw), this.resetFrameDedup = null
+               bm = !0, qd(`stopped because the encode worker failed. ${Qd}`, mm), cancelAnimationFrame(lm), null === (Hm = Fm.terminate) || void 0 === Hm || Hm.call(Fm), this.resetFrameDedup = null
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3734` → after: `L3734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3734) · [Before (L3734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3734)

```diff
-         as = class {
+         jd = class {
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3812` → after: `L3812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3812) · [Before (L3812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3812)

```diff
-                           if (dw.media && "string" == typeof dw.media.mediaText) return `@media ${dw.media.mediaText} {`;
+                           if (Hm.media && "string" == typeof Hm.media.mediaText) return `@media ${Hm.media.mediaText} {`;
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3816` → after: `L3816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3816) · [Before (L3816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3816)

```diff
-                             return `${ww.selectorText} {${xw?" "+xw:""}`
+                             return `${mm.selectorText} {${Um?" "+Um:""}`
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3818` → after: `L3818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3818) · [Before (L3818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3818)

```diff
-                           if ("containerName" in dw) return "string" != typeof dw.containerQuery || dw.containerName && !cd.test(dw.containerName) ? null : `@container ${dw.containerName?`${dw.containerName} `:""}${dw.containerQuery} {`;
+                           if ("containerName" in Hm) return "string" != typeof Hm.containerQuery || Hm.containerName && !IH.test(Hm.containerName) ? null : `@container ${Hm.containerName?`${Hm.containerName} `:""}${Hm.containerQuery} {`;
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3827` → after: `L3827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3827) · [Before (L3827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3827)

```diff
-                             return "" === sw || "Object" === sw || "CSSSupportsRule" === sw ? `@supports ${dw.conditionText} {` : null
+                             return "" === dm || "Object" === dm || "CSSSupportsRule" === dm ? `@supports ${Hm.conditionText} {` : null
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3829` → after: `L3829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3829) · [Before (L3829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3829)

```diff
-                           return "string" == typeof dw.name ? "keyText" in dw.cssRules[0] ? cd.test(dw.name) ? `@keyframes ${dw.name} {` : null : "" === dw.name ? "@layer {" : Md.test(dw.name) ? `@layer ${dw.name} {` : null : null
+                           return "string" == typeof Hm.name ? "keyText" in Hm.cssRules[0] ? IH.test(Hm.name) ? `@keyframes ${Hm.name} {` : null : "" === Hm.name ? "@layer {" : NH.test(Hm.name) ? `@layer ${Hm.name} {` : null : null
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3913` → after: `L3913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3913) · [Before (L3913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3913)

```diff
-                     let vw = ww > 0 ? ww : 1;
+                     let Dm = mm > 0 ? mm : 1;
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3942` → after: `L3942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3942) · [Before (L3942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3942)

```diff
-                   text: () => xw ? sw : null,
+                   text: () => Um ? dm : null,
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3981` → after: `L3981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3981) · [Before (L3981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3981)

```diff
-                   Cw && this.pendingDeferredSheets.delete(vw), jw(Hw = Tw() - Ww, null != (bw = Sw) ? bw : Uw) || (Gw.totalMs += Hw, Hw > Gw.slowestSliceMs && (Gw.slowestSliceMs = Hw))
+                   Fm && this.pendingDeferredSheets.delete(Dm), zm(hm = jm() - Pm, null != (bm = Lm) ? bm : Zm) || (Wm.totalMs += hm, hm > Wm.slowestSliceMs && (Wm.slowestSliceMs = hm))
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4187` → after: `L4187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4187) · [Before (L4187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4187)

```diff
-           } : void 0 !== Vw ? Vw : {
+           } : void 0 !== sm ? sm : {
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4259` → after: `L4259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4259) · [Before (L4259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4259)

```diff
-           md = new as({
+           aH = new jd({
```

#### 60. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4712` → after: `L4712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4712) · [Before (L4712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4712)

```diff
-                 ow = null !== (ww = null !== (dw = null !== (xw = null !== (sw = Kw.fullscreenElement) && void 0 !== sw ? sw : Kw.webkitFullscreenElement) && void 0 !== xw ? xw : Kw.mozFullScreenElement) && void 0 !== dw ? dw : Kw.msFullscreenElement) && void 0 !== ww ? ww : null … [truncated]
+                 Am = null !== (mm = null !== (Hm = null !== (Um = null !== (dm = xm.fullscreenElement) && void 0 !== dm ? dm : xm.webkitFullscreenElement) && void 0 !== Um ? Um : xm.mozFullScreenElement) && void 0 !== Hm ? Hm : xm.msFullscreenElement) && void 0 !== mm ? mm : null … [truncated]
```

#### 61. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4765` → after: `L4765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4765) · [Before (L4765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4765)

```diff
-       new RegExp(`^${Qs.source}`, "i"), new RegExp(Qs.source, "gi"), "0".repeat(32), "0".repeat(16);
+       new RegExp(`^${Td.source}`, "i"), new RegExp(Td.source, "gi"), "0".repeat(32), "0".repeat(16);
```

#### 62. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4788` → after: `L4788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4788) · [Before (L4788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4788)

```diff
-           return "symbol" == zs(dw) ? dw : dw + ""
+           return "symbol" == Sd(Hm) ? Hm : Hm + ""
```

#### 63. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4804` → after: `L4804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4804) · [Before (L4804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4804)

```diff
-             return this.functionName ? `${this.functionName} (${this.fileName}:${ww}:${dw})` : `${this.fileName}:${ww}:${dw}`
+             return this.functionName ? `${this.functionName} (${this.fileName}:${mm}:${Hm})` : `${this.fileName}:${mm}:${Hm}`
```

#### 64. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4817` → after: `L4817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4817) · [Before (L4817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4817)

```diff
-             if (!dw) throw new Error(`Cannot parse given url: ${ww}`);
+             if (!Hm) throw new Error(`Cannot parse given url: ${mm}`);
```

#### 65. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4919` → after: `L4919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4919) · [Before (L4919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4919)

```diff
-           Kw.length > 1 && (xw += `:eq(${Kw.indexOf(ww)})`), dw = xw + (dw ? ">" + dw : ""), ww = sw
+           xm.length > 1 && (Um += `:eq(${xm.indexOf(mm)})`), Hm = Um + (Hm ? ">" + Hm : ""), mm = dm
```

#### 66. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4957` → after: `L4957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4957) · [Before (L4957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4957)

```diff
-             return xw.stringLengthLimit && dw.length > xw.stringLengthLimit && (dw = `${dw.slice(0,xw.stringLengthLimit)}...`), dw
+             return Um.stringLengthLimit && Hm.length > Um.stringLengthLimit && (Hm = `${Hm.slice(0,Um.stringLengthLimit)}...`), Hm
```

#### 67. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5002` → after: `L5002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5002) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5002) · [Before (L5002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5002)

```diff
-             dw.reason instanceof Error ? (xw = dw.reason, Kw = [xK(`Uncaught (in promise) ${xw.name}: ${xw.message}`, sw.stringifyOptions)]) : (xw = new Error, Kw = [xK("Uncaught (in promise)", sw.stringifyOptions), xK(dw.reason, sw.stringifyOptions)]), ww({
+             Hm.reason instanceof Error ? (Um = Hm.reason, xm = [Yd(`Uncaught (in promise) ${Um.name}: ${Um.message}`, dm.stringifyOptions)]) : (Um = new Error, xm = [Yd("Uncaught (in promise)", dm.stringifyOptions), Yd(Hm.reason, dm.stringifyOptions)]), mm({
```

#### 68. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5064` → after: `L5064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5064) · [Before (L5064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5064)

```diff
-                   return "function" == typeof ww ? null !== (dw = ww.__rrweb_layer__) && void 0 !== dw ? dw : ww.__posthog_layer__ : void 0
+                   return "function" == typeof mm ? null !== (Hm = mm.__rrweb_layer__) && void 0 !== Hm ? Hm : mm.__posthog_layer__ : void 0
```

#### 69. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5086` → after: `L5086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5086) · [Before (L5086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5086)

```diff
-       const CK = null != oK ? oK : {},
+       const Bx = null != Ux ? Ux : {},
```

#### 70. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5104` → after: `L5104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5104) · [Before (L5104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5104)

```diff
-         return dw > xw && (sw.warn("min cannot be greater than max."), dw = xw), IK(ww) ? ww > xw ? (sw.warn(" cannot be  greater than max: " + xw + ". Using max value instead."), xw) : dw > ww ? (sw.warn(" cannot be less than min: " + dw + ". Using min value instead."), dw) : ww … [truncated]
+         return Hm > Um && (dm.warn("min cannot be greater than max."), Hm = Um), Nx(mm) ? mm > Um ? (dm.warn(" cannot be  greater than max: " + Um + ". Using max value instead."), Um) : Hm > mm ? (dm.warn(" cannot be less than min: " + Hm + ". Using min value instead."), Hm) : mm … [truncated]
```

#### 71. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5146` → after: `L5146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5146) · [Before (L5146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5146)

```diff
-           }(JK, `Native gzip produced invalid output: ${ww}`)
+           }(qx, `Native gzip produced invalid output: ${mm}`)
```

#### 72. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5245` → after: `L5245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5245) · [Before (L5245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5245)

```diff
-               xw.error(`You must initialize PostHog before calling ${ww}`)
+               Um.error(`You must initialize PostHog before calling ${mm}`)
```

#### 73. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5247` → after: `L5247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5247) · [Before (L5247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5247)

```diff
-             createLogger: (dw, xw) => hK(`${ww} ${dw}`, xw)
+             createLogger: (Hm, Um) => nx(`${mm} ${Hm}`, Um)
```

#### 74. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5266` → after: `L5266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5266) · [Before (L5266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5266)

```diff
-         } = null != sw ? sw : {};
+         } = null != dm ? dm : {};
```

#### 75. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5280` → after: `L5280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5280) · [Before (L5280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5280)

```diff
-           if (YK(ww)) return null !== (dw = ww.__posthog_layer__) && void 0 !== dw ? dw : ww.__rrweb_layer__
+           if (bx(mm)) return null !== (Hm = mm.__posthog_layer__) && void 0 !== Hm ? Hm : mm.__rrweb_layer__
```

#### 76. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5347` → after: `L5347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5347) · [Before (L5347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5347)

```diff
-             return MK(ww) && ww ? ww : dw
+             return Rx(mm) && mm ? mm : Hm
```

#### 77. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5374` → after: `L5374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5374) · [Before (L5374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5374)

```diff
-         return Math.min(Ko, null !== (dw = ww.payloadSizeLimitBytes) && void 0 !== dw ? dw : Ko)
+         return Math.min(mA, null !== (Hm = mm.payloadSizeLimitBytes) && void 0 !== Hm ? Hm : mA)
```

#### 78. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5406` → after: `L5406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5406) · [Before (L5406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5406)

```diff
-         return MK(Kw) && (Kw = parseInt(Kw)), Kw > xw ? `[SessionRecording] ${sw} body too large to record (${Kw} bytes)` : ww
+         return Rx(xm) && (xm = parseInt(xm)), xm > Um ? `[SessionRecording] ${dm} body too large to record (${xm} bytes)` : mm
```

#### 79. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5506` → after: `L5506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5506) · [Before (L5506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5506)

```diff
-         return NK(vw) ? vw : ow(vw)
+         return sx(Dm) ? Dm : Am(Dm)
```

#### 80. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5608` → after: `L5608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5608) · [Before (L5608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5608)

```diff
-         return `${ao}: ${ww}`
+         return `${tA}: ${mm}`
```

#### 81. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5612` → after: `L5612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5612) · [Before (L5612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5612)

```diff
-         return `[SessionReplay] Body too large to record (> ${ww} bytes)`
+         return `[SessionReplay] Body too large to record (> ${mm} bytes)`
```

#### 82. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5739` → after: `L5739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5739) · [Before (L5739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5739)

```diff
-             if (ow && vw) return `Content-Type ${ow} is not supported`;
+             if (Am && Dm) return `Content-Type ${Am} is not supported`;
```

#### 83. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6110` → after: `L6110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6110) · [Before (L6110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6110)

```diff
-         return 0 === dw ? nv : (null == ww ? void 0 : ww.get_property(xw ? sw + xw : Kw)) === ow ? cv : Mv
+         return 0 === Hm ? kD : (null == mm ? void 0 : mm.get_property(Um ? dm + Um : xm)) === Am ? bD : aD
```

#### 84. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6116` → after: `L6116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6116) · [Before (L6116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6116)

```diff
-           return "regex" === dw.matching && (null !== (sw = null == xw ? void 0 : xw.get(dw.url)) && void 0 !== sw ? sw : new RegExp(dw.url)).test(ww)
+           return "regex" === Hm.matching && (null !== (dm = null == Um ? void 0 : Um.get(Hm.url)) && void 0 !== dm ? dm : new RegExp(Hm.url)).test(mm)
```

#### 85. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6121` → after: `L6121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6121) · [Before (L6121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6121)

```diff
-         return ww.includes("trigger_activated") ? cv : ww.includes("trigger_pending") ? Mv : nv
+         return mm.includes("trigger_activated") ? bD : mm.includes("trigger_pending") ? aD : kD
```

#### 86. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6268` → after: `L6268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6268) · [Before (L6268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6268)

```diff
-                   ow = NK(dw) ? !0 === dw : xw ? dw === xw : !!dw
+                   Am = sx(Hm) ? !0 === Hm : Um ? Hm === Um : !!Hm
```

#### 87. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6381` → after: `L6381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6381) · [Before (L6381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6381)

```diff
-         return dw ? bv : "trigger_activated" === xw ? mv : "trigger_pending" === xw ? Dv : !1 === ww.isSampled ? Hv : mv
+         return Hm ? BD : "trigger_activated" === Um ? PD : "trigger_pending" === Um ? LD : !1 === mm.isSampled ? DD : PD
```

#### 88. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6392` → after: `L6392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6392) · [Before (L6392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6392)

```diff
-         return xw && "trigger_pending" === dw ? Dv : xw && "trigger_disabled" === dw || sw && !ww.isSampled ? Hv : !0 === ww.isSampled ? bv : mv
+         return Um && "trigger_pending" === Hm ? LD : Um && "trigger_disabled" === Hm || dm && !mm.isSampled ? DD : !0 === mm.isSampled ? BD : PD
```

#### 89. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6520` → after: `L6520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6520) · [Before (L6520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6520)

```diff
-           var sw = new(ww instanceof lv ? lv : ww instanceof kv ? kv : rv)(xw - dw);
+           var dm = new(mm instanceof zD ? zD : mm instanceof JD ? JD : oD)(Um - Hm);
```

#### 90. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6698` → after: `L6698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6698) · [Before (L6698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6698)

```diff
-             return (null !== (dw = null === (xw = ww.removes) || void 0 === xw ? void 0 : xw.length) && void 0 !== dw ? dw : 0) + (null !== (sw = null === (Kw = ww.attributes) || void 0 === Kw ? void 0 : Kw.length) && void 0 !== sw ? sw : 0) + (null !== (ow = null === (vw = ww.te … [truncated]
+             return (null !== (Hm = null === (Um = mm.removes) || void 0 === Um ? void 0 : Um.length) && void 0 !== Hm ? Hm : 0) + (null !== (dm = null === (xm = mm.attributes) || void 0 === xm ? void 0 : xm.length) && void 0 !== dm ? dm : 0) + (null !== (Am = null === (Dm = mm.te … [truncated]
```

#### 91. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6728-L6729` → after: `L6728-L6729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6728-L6729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6728-L6729) · [Before (L6728-L6729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6728-L6729)

```diff
-             bucketSize: null !== (xw = this.it.bucketSize) && void 0 !== xw ? xw : 100,
-             refillRate: null !== (sw = this.it.refillRate) && void 0 !== sw ? sw : 10,
+             bucketSize: null !== (Um = this.it.bucketSize) && void 0 !== Um ? Um : 100,
+             refillRate: null !== (dm = this.it.refillRate) && void 0 !== dm ? dm : 10,
```
