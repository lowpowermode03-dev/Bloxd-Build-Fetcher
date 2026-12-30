# Changed — Bundle Modifications Report (Part 121 / 140)

- **Updated at**: `2026-12-30T17:35 JST`
- **Part**: `121 / 140` (**381** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 120](part-120.md) · [Part 122 →](part-122.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderLite.js` (49qi7v.a32b8f7a → damc28.c01b215b · continued)

- **File**: `bundles/bloxd.io/chunks/js/renderLite.js` (73 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070)

#### 27. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L306) · [Before (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L306)

```diff
-       pK.push(null === aK ? "draws none yet" : `draws ${(0,rK.e)(aK)} (terrain ${aK.terrainOpaque}+${aK.terrainTransparent}, pack ${aK.terrainPack}, meshes ${aK.regular+aK.thin+aK.line+aK.text} (${aK.text} text, ${aK.thin} thin, ${aK.line} line), sky ${aK.earthSky+aK.skyMeshes},  … [truncated]
+       sw.push(null === Kw ? "draws none yet" : `draws ${(0,Ww.b)(Kw)} (terrain ${Kw.terrainOpaque}+${Kw.terrainTransparent}, pack ${Kw.terrainPack}, meshes ${Kw.regular+Kw.thin+Kw.line+Kw.text} (${Kw.text} text, ${Kw.thin} thin, ${Kw.line} line), sky ${Kw.earthSky+Kw.skyMeshes},  … [truncated]
```

#### 28. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L317) · [Before (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L317)

```diff
-           XK.push(`${rK} ${eK(KK,iK)}${void 0===QK?"":` of ${oK(wK,iK)}`}`)
+           vw.push(`${Ww} ${uw(ww,xw)}${void 0===Sw?"":` of ${rw(dw,xw)}`}`)
```

#### 29. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L319) · [Before (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L319)

```diff
-         return `gl calls ${eK(aK,iK)} a drawn frame (${XK.join(", ")}, other ${eK(AK,iK)})`
+         return `gl calls ${uw(Kw,xw)} a drawn frame (${vw.join(", ")}, other ${uw(ow,xw)})`
```

#### 30. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L322-L323` → after: `L322-L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L322-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L322-L323) · [Before (L322-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L322-L323)

```diff
-       const XK = null === wK.gpuBytesBefore ? "" : ` (${wK.gpuBytes>=wK.gpuBytesBefore?"+":"-"}${fK(Math.abs(wK.gpuBytes-wK.gpuBytesBefore))})`;
-       return pK.push(`gpu mem ${fK(wK.gpuBytes)} MiB${XK}`), pK.push(`pending ${wK.pending}`, "terrain " + (wK.terrainDrawn ? "drawn" : "not drawn yet")), wK.eventsUnlogged > 0 && pK.push(`${wK.eventsUnlogged} events unlogged`), pK.join("; ")
+       const vw = null === dw.gpuBytesBefore ? "" : ` (${dw.gpuBytes>=dw.gpuBytesBefore?"+":"-"}${qw(Math.abs(dw.gpuBytes-dw.gpuBytesBefore))})`;
+       return sw.push(`gpu mem ${qw(dw.gpuBytes)} MiB${vw}`), sw.push(`pending ${dw.pending}`, "terrain " + (dw.terrainDrawn ? "drawn" : "not drawn yet")), dw.eventsUnlogged > 0 && sw.push(`${dw.eventsUnlogged} events unlogged`), sw.join("; ")
```

#### 31. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L330` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L330) · [Before (L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L330)

```diff
-         return this.logged >= 20 || this.seen.has(KK) ? (this.unlogged++, null) : (this.seen.add(KK), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${KK}` : KK)
+         return this.logged >= 20 || this.seen.has(ww) ? (this.unlogged++, null) : (this.seen.add(ww), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${ww}` : ww)
```

#### 32. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L339` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L339) · [Before (L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L339)

```diff
-       (0, jK.l)("renderlite", KK)
+       (0, Dw.h)("renderlite", ww)
```

#### 33. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L343` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L343) · [Before (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L343)

```diff
-         this.frames = new dK, this.slowFrames = new hK, this.stalls = new OK, this.decodeLines = 0, this.events = new yK, this.programLines = new YK, this.compileSummary = new PK("webgpu compiles"), this.compileTimes = new uK, this.hidden = new RK.e, this.session = null, this.sam … [truncated]
+         this.frames = new hw, this.slowFrames = new Jw, this.stalls = new jw, this.decodeLines = 0, this.events = new Rw, this.programLines = new Iw, this.compileSummary = new nw("webgpu compiles"), this.compileTimes = new Vw, this.hidden = new tw.d, this.session = null, this.sam … [truncated]
```

#### 34. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L347` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L347) · [Before (L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L347)

```diff
-             return iK < 20 && KK.width * KK.height * 4 < 1048576 ? null : `image decode ${null===KK.url?"bytes":null!==(wK=KK.url.split("?")[0].split("/").pop())&&void 0!==wK?wK:KK.url} ${KK.width}x${KK.height} (${Math.round(KK.bytes/1024)} KB PNG) +${Math.round(KK.startMs)}: cal … [truncated]
+             return xw < 20 && ww.width * ww.height * 4 < 1048576 ? null : `image decode ${null===ww.url?"bytes":null!==(dw=ww.url.split("?")[0].split("/").pop())&&void 0!==dw?dw:ww.url} ${ww.width}x${ww.height} (${Math.round(ww.bytes/1024)} KB PNG) +${Math.round(ww.startMs)}: cal … [truncated]
```

#### 35. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L353` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L353) · [Before (L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L353)

```diff
-         }, this.wv = () => {
+         }, this.rb = () => {
```

#### 36. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L356` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L356) · [Before (L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L356)

```diff
-             aK = (0, UK.j)(),
+             Kw = (0, Hw.i)(),
```

#### 37. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L366-L367` → after: `L366-L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L366-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L366-L367) · [Before (L366-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L366-L367)

```diff
-           const QK = iK.headerWord(VK.mb.GpuTimed),
-             vK = iK.headerWord(VK.mb.GpuFrameUs),
+           const Sw = xw.headerWord(Ow.jb.GpuTimed),
+             bw = xw.headerWord(Ow.jb.GpuFrameUs),
```

#### 38. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L372` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L372) · [Before (L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L372)

```diff
-             jK = (0, rK.i)(aK.api),
+             Dw = (0, Ww.e)(Kw.api),
```

#### 39. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L375` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L375) · [Before (L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L375)

```diff
-           const RK = null !== (KK = null === (wK = (0, WK.ob)((0, pK.w)())) || void 0 === wK ? void 0 : wK.wG()) && void 0 !== KK ? KK : 0;
+           const tw = null !== (ww = null === (dw = (0, Cw.bb)((0, sw.w)())) || void 0 === dw ? void 0 : dw.hG()) && void 0 !== ww ? ww : 0;
```

#### 40. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L383-L384` → after: `L383-L384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L383-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L383-L384) · [Before (L383-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L383-L384)

```diff
-             pending: iK.headerWord(VK.mb.RenderPending),
-             terrainDrawn: 0 !== (iK.headerWord(VK.mb.LoadSteps) & VK.xb.TerrainDrawn),
+             pending: xw.headerWord(Ow.jb.RenderPending),
+             terrainDrawn: 0 !== (xw.headerWord(Ow.jb.LoadSteps) & Ow.xb.TerrainDrawn),
```

#### 41. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L389-L390` → after: `L389-L390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L389-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L389-L390) · [Before (L389-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L389-L390)

```diff
-           void 0 !== (null === cK || void 0 === cK ? void 0 : cK.meshMaterials) && (zK(`mesh materials ${cK.meshMaterials}`), delete cK.meshMaterials), this.gpuBytes = RK, this.windowStart = AK
-         }, this.webGpu = "webgpu" === (null === KK || void 0 === KK ? void 0 : KK.backend), zK(`${(0,qK.b)(KK)}; client ${aK.p.client} (${aK.p.reason})`), setInterval(this.wv, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, sK.m)(this.decoded)
+           void 0 !== (null === Mw || void 0 === Mw ? void 0 : Mw.meshMaterials) && (zw(`mesh materials ${Mw.meshMaterials}`), delete Mw.meshMaterials), this.gpuBytes = tw, this.windowStart = ow
+         }, this.webGpu = "webgpu" === (null === ww || void 0 === ww ? void 0 : ww.backend), zw(`${(0,Nw.c)(ww)}; client ${Kw.p.client} (${Kw.p.reason})`), setInterval(this.rb, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, mw.q)(this.decoded)
```

#### 42. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L397-L398` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L397-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L397-L398) · [Before (L397-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L397-L398)

```diff
-         const AK = KK.headerWord(VK.mb.RenderUs);
-         this.frames.frame(iK.coreStartMs, wK, "drawn" === wK ? AK : 0);
+         const ow = ww.headerWord(Ow.jb.RenderUs);
+         this.frames.frame(xw.coreStartMs, dw, "drawn" === dw ? ow : 0);
```

#### 43. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L407` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L407) · [Before (L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L407)

```diff
-             tickUs: KK.headerWord(VK.mb.TickUs),
+             tickUs: ww.headerWord(Ow.jb.TickUs),
```

#### 44. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L409` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L409) · [Before (L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L409)

```diff
-             ticks: KK.headerWord(VK.mb.TicksRun),
+             ticks: ww.headerWord(Ow.jb.TicksRun),
```

#### 45. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L411-L417` → after: `L411-L417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L411-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L411-L417) · [Before (L411-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L411-L417)

```diff
-             netUs: KK.headerWord(VK.mb.NetDrainUs),
-             netKept: KK.headerWord(VK.mb.NetInKept),
-             netStreak: KK.headerWord(VK.mb.NetKeptStreak),
-             sendsUs: KK.headerWord(VK.mb.RenderSendsUs),
-             prepUs: KK.headerWord(VK.mb.RenderPrepUs),
-             drawUs: KK.headerWord(VK.mb.RenderDrawUs),
-             emitUs: KK.headerWord(VK.mb.RenderEmitUs),
+             netUs: ww.headerWord(Ow.jb.NetDrainUs),
+             netKept: ww.headerWord(Ow.jb.NetInKept),
+             netStreak: ww.headerWord(Ow.jb.NetKeptStreak),
+             sendsUs: ww.headerWord(Ow.jb.RenderSendsUs),
+             prepUs: ww.headerWord(Ow.jb.RenderPrepUs),
+             drawUs: ww.headerWord(Ow.jb.RenderDrawUs),
+             emitUs: ww.headerWord(Ow.jb.RenderEmitUs),
```

#### 46. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L422` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L422) · [Before (L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L422)

```diff
-         const WK = (0, UK.j)(),
+         const Cw = (0, Hw.i)(),
```

#### 47. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L427-L429` → after: `L427-L429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L427-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L427-L429) · [Before (L427-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L427-L429)

```diff
-             census: !0 === (null === WK || void 0 === WK ? void 0 : WK.isCoreRunning) ? (0, rK.i)(WK.api) : null,
-             gpuTimed: KK.headerWord(VK.mb.GpuTimed),
-             gpuUs: KK.headerWord(VK.mb.GpuFrameUs)
+             census: !0 === (null === Cw || void 0 === Cw ? void 0 : Cw.isCoreRunning) ? (0, Ww.e)(Cw.api) : null,
+             gpuTimed: ww.headerWord(Ow.jb.GpuTimed),
+             gpuUs: ww.headerWord(Ow.jb.GpuFrameUs)
```

#### 48. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L440` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L440) · [Before (L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L440)

```diff
-           if (pK >= VK.J.RenderDeviceLost && pK <= VK.J.RenderSerialLinks) this.event(`render error ${(0,QK.ze)(pK)}${null!==(wK=null===(iK=(0,vK.k)(pK,aK))||void 0===iK?void 0:iK.words)&&void 0!==wK?wK:""} (detail ${aK})`)
+           if (sw >= Ow.I.RenderDeviceLost && sw <= Ow.I.RenderSerialLinks) this.event(`render error ${(0,Sw.Ie)(sw)}${null!==(dw=null===(xw=(0,bw.k)(sw,Kw))||void 0===xw?void 0:xw.words)&&void 0!==dw?dw:""} (detail ${Kw})`)
```

#### 49. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L444` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L444) · [Before (L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L444)

```diff
-         this.censusAtStart = null, this.event(`render reload: ${KK?"webgpu":"gl"} ${iK}, losses ${wK}${void 0===pK?"":`: ${pK}`}`)
+         this.censusAtStart = null, this.event(`render reload: ${ww?"webgpu":"gl"} ${xw}, losses ${dw}${void 0===sw?"":`: ${sw}`}`)
```

#### 50. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L448-L449` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L448-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L448-L449) · [Before (L448-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L448-L449)

```diff
-           aK = 3 === (null === pK || void 0 === pK ? void 0 : pK.length) ? `vertex arrays ${pK[0]}, keyed draws peak ${pK[1]} (sweep floor ${pK[2]})` : "vertex arrays unnoted";
-         this.censusAtStart = null, this.event(`gl context lost ${KK?"in game":"at home"}: ${aK}, render distance ${null!==iK&&void 0!==iK?iK:"none"}`)
+           Kw = 3 === (null === sw || void 0 === sw ? void 0 : sw.length) ? `vertex arrays ${sw[0]}, keyed draws peak ${sw[1]} (sweep floor ${sw[2]})` : "vertex arrays unnoted";
+         this.censusAtStart = null, this.event(`gl context lost ${ww?"in game":"at home"}: ${Kw}, render distance ${null!==xw&&void 0!==xw?xw:"none"}`)
```

#### 51. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L459` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L459) · [Before (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L459)

```diff
-           return `first view playable at ${wK} ms, ${null===iK?"player never bound":`${Math.round(iK)} ms since the player was bound`}, ${null!==aK?`by the ${aK.backstop} backstop, ${aK.cause}`:pK?"drawn whole":"no renderer"}`
+           return `first view playable at ${dw} ms, ${null===xw?"player never bound":`${Math.round(xw)} ms since the player was bound`}, ${null!==Kw?`by the ${Kw.backstop} backstop, ${Kw.cause}`:sw?"drawn whole":"no renderer"}`
```

#### 52. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L468-L470` → after: `L468-L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L468-L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L468-L470) · [Before (L468-L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L468-L470)

```diff
-         const aK = null !== pK && 0 !== pK.lastError ? `, last error ${(0,QK.ze)(pK.lastError)} (detail ${pK.lastErrorDetail})` : "",
-           AK = iK instanceof Error ? `${iK.name}: ${iK.message}` : null === iK || void 0 === iK ? "" : String(iK);
-         this.event(`core stopped at ${wK}${aK}${AK&&`: ${AK}`}`)
+         const Kw = null !== sw && 0 !== sw.lastError ? `, last error ${(0,Sw.Ie)(sw.lastError)} (detail ${sw.lastErrorDetail})` : "",
+           ow = xw instanceof Error ? `${xw.name}: ${xw.message}` : null === xw || void 0 === xw ? "" : String(xw);
+         this.event(`core stopped at ${dw}${Kw}${ow&&`: ${ow}`}`)
```

#### 53. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L479-L480` → after: `L479-L480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L479-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L479-L480) · [Before (L479-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L479-L480)

```diff
-           iK = (0, UK.j)();
-         this.censusAtStart = null === wK || wK.isStopped || !0 !== (null === iK || void 0 === iK ? void 0 : iK.isCoreRunning) ? null : (0, rK.i)(iK.api), null === wK || wK.isStopped ? this.sampled = null : (this.sampled = wK, this.gpuTimed = wK.headerWord(VK.mb.GpuTimed), this.gp … [truncated]
+           xw = (0, Hw.i)();
+         this.censusAtStart = null === dw || dw.isStopped || !0 !== (null === xw || void 0 === xw ? void 0 : xw.isCoreRunning) ? null : (0, Ww.e)(xw.api), null === dw || dw.isStopped ? this.sampled = null : (this.sampled = dw, this.gpuTimed = dw.headerWord(Ow.jb.GpuTimed), this.gp … [truncated]
```

#### 54. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L494-L495` → after: `L494-L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L494-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L494-L495) · [Before (L494-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L494-L495)

```diff
-           const KK = (0, AK.f)();
-           zK(`prejoin ${wK.prejoin}${null===KK?"":`; ${KK}`}`)
+           const ww = (0, ow.g)();
+           zw(`prejoin ${dw.prejoin}${null===ww?"":`; ${ww}`}`)
```

#### 55. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L497` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L497) · [Before (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L497)

```diff
-         void 0 !== (null === wK || void 0 === wK ? void 0 : wK.underwaterPrewarm) && wK.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = wK.underwaterPrewarm, zK(`underwater ${wK.underwaterPrewarm}`))
+         void 0 !== (null === dw || void 0 === dw ? void 0 : dw.underwaterPrewarm) && dw.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = dw.underwaterPrewarm, zw(`underwater ${dw.underwaterPrewarm}`))
```

#### 56. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L502` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L502) · [Before (L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L502)

```diff
-         this.gridLogged || void 0 === wK || (this.gridLogged = !0, zK(`gl1 grid ${wK}`))
+         this.gridLogged || void 0 === dw || (this.gridLogged = !0, zw(`gl1 grid ${dw}`))
```

#### 57. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L509-L511` → after: `L509-L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L509-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L509-L511) · [Before (L509-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L509-L511)

```diff
-           pK = (0, XK.p)(),
-           aK = void 0 === (null === iK || void 0 === iK ? void 0 : iK.parallelCompile) ? "" : `; parallel compile ${iK.parallelCompile}`;
-         zK(`renderer gl ${pK?`${pK.vendor} / ${pK.renderer}`:"(not read)"}; terrain fetch ${null!==(KK=null===iK||void 0===iK?void 0:iK.fetch)&&void 0!==KK?KK:"(not noted)"}${aK}`), zK(`renderer caps ${null!==(wK=null===iK||void 0===iK?void 0:iK.caps)&&void 0!==wK?wK:"(not noted) … [truncated]
+           sw = (0, vw.t)(),
+           Kw = void 0 === (null === xw || void 0 === xw ? void 0 : xw.parallelCompile) ? "" : `; parallel compile ${xw.parallelCompile}`;
+         zw(`renderer gl ${sw?`${sw.vendor} / ${sw.renderer}`:"(not read)"}; terrain fetch ${null!==(ww=null===xw||void 0===xw?void 0:xw.fetch)&&void 0!==ww?ww:"(not noted)"}${Kw}`), zw(`renderer caps ${null!==(dw=null===xw||void 0===xw?void 0:xw.caps)&&void 0!==dw?dw:"(not noted) … [truncated]
```

#### 58. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L520` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L520) · [Before (L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L520)

```diff
-   8342: (KK, wK, iK) => {
+   8251: (ww, dw, xw) => {
```

#### 59. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L522` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L522) · [Before (L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L522)

```diff
-       b: () => aK
+       c: () => Kw
```

#### 60. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L524` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L524) · [Before (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L524)

```diff
-     var pK = iK(6533);
+     var sw = xw(6474);
```

#### 61. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L528` → after: `L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L528) · [Before (L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L528)

```diff
-       let iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, pK.c)();
+       let xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, sw.e)();
```

#### 62. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L530-L533` → after: `L530-L533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L530-L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L530-L533) · [Before (L530-L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L530-L533)

```diff
-       const aK = KK.adapter ? `${KK.adapter.vendor}/${KK.adapter.architecture}` : "none",
-         AK = null !== (wK = KK.featureLevel) && void 0 !== wK ? wK : KK.adapter ? "core" : "none",
-         XK = null === iK ? "" : `, android_compat_webgpu_v1 ${iK}`;
-       return `backend ${KK.backend}: reason ${KK.reason}, source ${KK.source}, adapter ${aK}, featureLevel ${AK}${XK}`
+       const Kw = ww.adapter ? `${ww.adapter.vendor}/${ww.adapter.architecture}` : "none",
+         ow = null !== (dw = ww.featureLevel) && void 0 !== dw ? dw : ww.adapter ? "core" : "none",
+         vw = null === xw ? "" : `, android_compat_webgpu_v1 ${xw}`;
+       return `backend ${ww.backend}: reason ${ww.reason}, source ${ww.source}, adapter ${Kw}, featureLevel ${ow}${vw}`
```

#### 63. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L536` → after: `L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L536) · [Before (L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L536)

```diff
-   44858: (KK, wK, iK) => {
+   44885: (ww, dw, xw) => {
```

#### 64. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L539-L540` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L540) · [Before (L539-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L539-L540)

```diff
-       i: () => AK,
-       j: () => VK
+       h: () => Ow
```

#### 65. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L542-L543` → after: `L542-L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L542-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L542-L543) · [Before (L542-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L542-L543)

```diff
-     var pK = iK(44404),
-       aK = iK(42387);
+     var sw = xw(44435),
+       Kw = xw(42468);
```

#### 66. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L560-L561` → after: `L560-L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L560-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L560-L561) · [Before (L560-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L560-L561)

```diff
-       if (KK.queries.drawCensus() < pK.yb.BYTES) return null;
-       const wK = KK.memoryData(KK.scratch(), pK.yb.BYTES, 4, "the draw census");
+       if (ww.queries.drawCensus() < sw.Cb.BYTES) return null;
+       const dw = ww.memoryData(ww.scratch(), sw.Cb.BYTES, 4, "the draw census");
```

#### 67. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L563-L588` → after: `L563-L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L563-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L563-L588) · [Before (L563-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L563-L588)

```diff
-         terrainOpaque: pK.yb.terrainOpaque(wK, 0),
-         terrainTransparent: pK.yb.terrainTransparent(wK, 0),
-         terrainPack: pK.yb.terrainPack(wK, 0),
-         earthSky: pK.yb.earthSky(wK, 0),
-         skyMeshes: pK.yb.skyMeshes(wK, 0),
-         regular: pK.yb.regular(wK, 0),
-         thin: pK.yb.thin(wK, 0),
-         line: pK.yb.line(wK, 0),
-         text: pK.yb.text(wK, 0),
-         particles: pK.yb.particles(wK, 0),
-         terrainParts: pK.yb.terrainParts(wK, 0),
-         terrainCompiling: pK.yb.terrainCompiling(wK, 0),
-         ringCopiesMax: pK.yb.ringCopiesMax(wK, 0),
-         ringBusyWrites: pK.yb.ringBusyWrites(wK, 0),
-         glCalls: pK.yb.glCalls(wK, 0),
-         glDraws: pK.yb.glDraws(wK, 0),
- ... (10 more removed lines; see GitHub link above)
+         terrainOpaque: sw.Cb.terrainOpaque(dw, 0),
+         terrainTransparent: sw.Cb.terrainTransparent(dw, 0),
+         terrainPack: sw.Cb.terrainPack(dw, 0),
+         earthSky: sw.Cb.earthSky(dw, 0),
+         skyMeshes: sw.Cb.skyMeshes(dw, 0),
+         regular: sw.Cb.regular(dw, 0),
+         thin: sw.Cb.thin(dw, 0),
+         line: sw.Cb.line(dw, 0),
+         text: sw.Cb.text(dw, 0),
+         particles: sw.Cb.particles(dw, 0),
+         terrainParts: sw.Cb.terrainParts(dw, 0),
+         terrainCompiling: sw.Cb.terrainCompiling(dw, 0),
+         ringCopiesMax: sw.Cb.ringCopiesMax(dw, 0),
+         ringBusyWrites: sw.Cb.ringBusyWrites(dw, 0),
+         glCalls: sw.Cb.glCalls(dw, 0),
+         glDraws: sw.Cb.glDraws(dw, 0),
+ ... (10 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L608` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L608) · [Before (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L608)

```diff
-       const KK = (0, aK.j)();
+       const ww = (0, Kw.i)();
```

#### 69. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L626` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L626) · [Before (L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L626)

```diff
-           value: `${XK(wK)}`
+           value: `${vw(dw)}`
```

#### 70. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L629` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L629) · [Before (L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L629)

```diff
-           value: `${iK} opaque / ${pK} transparent (${aK} shader pack)`
+           value: `${xw} opaque / ${sw} transparent (${Kw} shader pack)`
```

#### 71. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L632` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L632) · [Before (L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L632)

```diff
-           value: `${QK} / ${WK}`
+           value: `${Sw} / ${Cw}`
```

#### 72. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L635` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L635) · [Before (L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L635)

```diff
-           value: `${vK} / ${UK}`
+           value: `${bw} / ${Hw}`
```

#### 73. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L638` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderLite.js#L638) · [Before (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderLite.js#L638)

```diff
-           value: `${VK+rK} / ${sK}`
+           value: `${Ow+Ww} / ${mw}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderProbe.js` (49qi7v.a32b8f7a → damc28.c01b215b)

- **File**: `bundles/bloxd.io/chunks/js/renderProbe.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff)

#### 1. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderProbe.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderProbe.js#L4)

```diff
-   56114: (KK, wK, iK) => {
+   55948: (ww, dw, xw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderProbe.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderProbe.js#L8-L11)

```diff
-     var pK = iK(432),
-       aK = iK(7529),
-       AK = iK(2373),
-       XK = iK(7649);
+     var sw = xw(483),
+       Kw = xw(7462),
+       ow = xw(2482),
+       vw = xw(7586);
```

#### 3. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderProbe.js#L24) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderProbe.js#L24)

```diff
-       return `${KK}; ${iK?`os ${iK.os}, gpu ${null!==(aK=iK.gpuFamily)&&void 0!==aK?aK:"unknown"} ${null!==(AK=iK.gpuModel)&&void 0!==AK?AK:"unknown"}`:"device unknown"}, version ${pK.b}; ${wK}`
+       return `${ww}; ${xw?`os ${xw.os}, gpu ${null!==(Kw=xw.gpuFamily)&&void 0!==Kw?Kw:"unknown"} ${null!==(ow=xw.gpuModel)&&void 0!==ow?ow:"unknown"}`:"device unknown"}, version ${sw.e}; ${dw}`
```

#### 4. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderProbe.js#L29) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderProbe.js#L29)

```diff
-       const iK = null !== (wK = null === KK || void 0 === KK ? void 0 : KK.backend) && void 0 !== wK ? wK : "none";
+       const xw = null !== (dw = null === ww || void 0 === ww ? void 0 : ww.backend) && void 0 !== dw ? dw : "none";
```

#### 5. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderProbe.js#L36) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderProbe.js#L36)

```diff
-         return void(0, AK.l)("renderprobe", `decode and particle probes not run: the renderer is ${iK}, and they read WebGL2's draws`)
+         return void(0, ow.h)("renderprobe", `decode and particle probes not run: the renderer is ${xw}, and they read WebGL2's draws`)
```

#### 6. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/renderProbe.js#L44) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/renderProbe.js#L44)

```diff
-         void 0 !== KK && (0, AK.l)("renderprobe", WK(vK, KK, (0, aK.e)(!1)))
+         void 0 !== ww && (0, ow.h)("renderprobe", Cw(bw, ww, (0, Kw.b)(!1)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (49qi7v.a32b8f7a → damc28.c01b215b)

- **File**: `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9)

#### 1. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L4)

```diff
-   66059: (KK, wK, iK) => {
+   65649: (ww, dw, xw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L9-L11) · [Before (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L9-L11)

```diff
-     var pK = iK(425),
-       aK = iK(4738),
-       AK = iK(54842);
+     var sw = xw(469),
+       Kw = xw(4770),
+       ow = xw(54737);
```

#### 3. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L20) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L20)

```diff
-         const pK = (0, aK.g)(KK);
+         const sw = (0, Kw.e)(ww);
```

#### 4. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L24) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L24)

```diff
-     }(0, AK.f)("skyblock", ((KK, wK) => {
+     }(0, ow.g)("skyblock", ((ww, dw) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/scrollDebug.js` (49qi7v.a32b8f7a → damc28.c01b215b)

- **File**: `bundles/bloxd.io/chunks/js/scrollDebug.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d)

#### 1. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/scrollDebug.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/scrollDebug.js#L4)

```diff
-   8350: (KK, wK, iK) => {
+   8254: (ww, dw, xw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L16-L17` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L16-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/scrollDebug.js#L16-L17) · [Before (L16-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/scrollDebug.js#L16-L17)

```diff
-     var pK = iK(26),
-       aK = iK(2373);
+     var sw = xw(14),
+       Kw = xw(2482);
```

#### 3. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/scrollDebug.js#L59) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/scrollDebug.js#L59)

```diff
-       return `${QK[KK]} ${wK}`
+       return `${Sw[ww]} ${dw}`
```

#### 4. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/scrollDebug.js#L71) · [Before (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/scrollDebug.js#L71)

```diff
-         return [jK(aK, `${AK?`${KK[aK]} -> ${wK[aK]}`:String(wK[aK])}${XK?` (via ${iK[aK]}..${pK[aK]})`:""}`)]
+         return [Dw(Kw, `${ow?`${ww[Kw]} -> ${dw[Kw]}`:String(dw[Kw])}${vw?` (via ${xw[Kw]}..${sw[Kw]})`:""}`)]
```

#### 5. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L81-L82` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L81-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/scrollDebug.js#L81-L82) · [Before (L81-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/scrollDebug.js#L81-L82)

```diff
-       const iK = (null !== (wK = KK.getAttribute("class")) && void 0 !== wK ? wK : "").trim().replace(/\s+/g, ".").slice(0, 40);
-       return `${KK.tagName.toLowerCase()}${iK?`.${iK}`:""}`
+       const xw = (null !== (dw = ww.getAttribute("class")) && void 0 !== dw ? dw : "").trim().replace(/\s+/g, ".").slice(0, 40);
+       return `${ww.tagName.toLowerCase()}${xw?`.${xw}`:""}`
```

#### 6. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/scrollDebug.js#L89) · [Before (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/scrollDebug.js#L89)

```diff
-         "auto" !== KK && iK.push(`${KK} on ${PK(pK)}`)
+         "auto" !== ww && xw.push(`${ww} on ${nw(sw)}`)
```

#### 7. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/scrollDebug.js#L91) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/scrollDebug.js#L91)

```diff
-       return `${PK(KK)} touch-action ${wK(KK)}${iK.length>0?` (${iK.join(", ")})`:""}`
+       return `${nw(ww)} touch-action ${dw(ww)}${xw.length>0?` (${xw.join(", ")})`:""}`
```

#### 8. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/scrollDebug.js#L110) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/scrollDebug.js#L110)

```diff
-           if (this.lines === VK) return this.capped = !0, void this.deps.log(`further changes unlogged: ${VK} lines logged`);
+           if (this.lines === Ow) return this.capped = !0, void this.deps.log(`further changes unlogged: ${Ow} lines logged`);
```

#### 9. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L112-L115` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L112-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/scrollDebug.js#L112-L115) · [Before (L112-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/scrollDebug.js#L112-L115)

```diff
-           const tK = null === rK ? "no touch yet" : `touch on ${rK.text}, ${Math.round(this.burstStartMs-rK.atMs)} ms before`,
-             uK = null === aK ? "" : `; inner scroll ${PK(aK)} scrollTop ${vK(aK.scrollTop,1)}`;
-           this.deps.log(`moved over ${Math.round(KK-this.burstStartMs)} ms; ${tK}${uK}: ${RK(pK,iK,QK,UK)}`)
-         }, this.last = KK.read(), this.low = this.last, this.high = this.last, KK.log(`start: ${tK(this.last)}`)
+           const Yw = null === Ww ? "no touch yet" : `touch on ${Ww.text}, ${Math.round(this.burstStartMs-Ww.atMs)} ms before`,
+             Vw = null === Kw ? "" : `; inner scroll ${nw(Kw)} scrollTop ${bw(Kw.scrollTop,1)}`;
+           this.deps.log(`moved over ${Math.round(ww-this.burstStartMs)} ms; ${Yw}${Vw}: ${tw(sw,xw,Sw,Hw)}`)
+         }, this.last = ww.read(), this.low = this.last, this.high = this.last, ww.log(`start: ${Yw(this.last)}`)
```

#### 10. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/scrollDebug.js#L125) · [Before (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/scrollDebug.js#L125)

```diff
-         this.low = cK(this.low, pK, Math.min), this.high = cK(this.high, pK, Math.max), this.innerScrolled = null !== KK && void 0 !== KK ? KK : this.innerScrolled
+         this.low = Mw(this.low, sw, Math.min), this.high = Mw(this.high, sw, Math.max), this.innerScrolled = null !== ww && void 0 !== ww ? ww : this.innerScrolled
```

#### 11. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/scrollDebug.js#L133) · [Before (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/scrollDebug.js#L133)

```diff
-         inGame: () => "inGame" === pK.e.get("gameState"),
+         inGame: () => "inGame" === sw.c.get("gameState"),
```

#### 12. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/scrollDebug.js#L136) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/scrollDebug.js#L136)

```diff
-           (0, aK.l)("scroll", KK)
+           (0, Kw.h)("scroll", ww)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (49qi7v.a32b8f7a → damc28.c01b215b)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (161 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L4)

```diff
-   14429: (KK, wK, iK) => {
+   14154: (ww, dw, xw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L6)

```diff
-       d: () => WK,
+       e: () => Cw,
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L8-L10) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L8-L10)

```diff
-       l: () => VK,
-       n: () => XK,
-       p: () => rK
+       k: () => Ow,
+       o: () => vw,
+       s: () => Ww
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L12) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L12)

```diff
-     var pK = iK(1026);
+     var sw = xw(1113);
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L29) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L29)

```diff
-         const wK = (0, pK.f)(KK.userAgent);
+         const dw = (0, sw.i)(ww.userAgent);
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L53) · [Before (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L53)

```diff
-           why: `the user agent says ${AK}, frozen from iOS 26`
+           why: `the user agent says ${ow}, frozen from iOS 26`
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L72-L74` → after: `L72-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L72-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L72-L74) · [Before (L72-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L72-L74)

```diff
-       if ("none" === wK.source) return wK.why ? `? (${wK.why})` : "?";
-       const iK = "client_hints" === wK.source && "windows" === KK.os ? `${rK(wK.version)}, ` : "";
-       return `${wK.version} (${iK}${AK[wK.source]})`
+       if ("none" === dw.source) return dw.why ? `? (${dw.why})` : "?";
+       const xw = "client_hints" === dw.source && "windows" === ww.os ? `${Ww(dw.version)}, ` : "";
+       return `${dw.version} (${xw}${ow[dw.source]})`
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L84) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L84)

```diff
-       return (null !== (wK = KK.fullVersionList) && void 0 !== wK ? wK : []).filter((KK => {
+       return (null !== (dw = ww.fullVersionList) && void 0 !== dw ? dw : []).filter((ww => {
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L100-L101` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L100-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L100-L101) · [Before (L100-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L100-L101)

```diff
-         }))) && void 0 !== wK ? wK : iK[0];
-       return null !== pK && void 0 !== pK ? pK : null
+         }))) && void 0 !== dw ? dw : xw[0];
+       return null !== sw && void 0 !== sw ? sw : null
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L110) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L110)

```diff
-         return `${wK} ${iK}`
+         return `${dw} ${xw}`
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L112) · [Before (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L112)

```diff
-       return `${KK.platform} ${KK.platformVersion||"?"}, ${wK.join(", ")||"?"}, ${KK.architecture||"?"} ${KK.bitness||"?"}-bit, model ${KK.model||"?"}, mobile ${KK.mobile}`
+       return `${ww.platform} ${ww.platformVersion||"?"}, ${dw.join(", ")||"?"}, ${ww.architecture||"?"} ${ww.bitness||"?"}-bit, model ${ww.model||"?"}, mobile ${ww.mobile}`
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L115) · [Before (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L115)

```diff
-   43307: (KK, wK, iK) => {
+   43362: (ww, dw, xw) => {
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L119-L121` → after: `L119-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L119-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L119-L121) · [Before (L119-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L119-L121)

```diff
-     var pK = iK(6341),
-       aK = iK(43310),
-       AK = iK(43294);
+     var sw = xw(6292),
+       Kw = xw(43368),
+       ow = xw(43352);
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L155-L156` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L155-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L155-L156) · [Before (L155-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L155-L156)

```diff
-       let iK = RK(`?${wK}`).slice(1);
-       return iK === wK && (iK = tK(wK)), iK === wK ? KK : encodeURIComponent(iK)
+       let xw = tw(`?${dw}`).slice(1);
+       return xw === dw && (xw = Yw(dw)), xw === dw ? ww : encodeURIComponent(xw)
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L162-L164` → after: `L162-L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L162-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L162-L164) · [Before (L162-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L162-L164)

```diff
-         const AK = (null !== (aK = jK(iK)) && void 0 !== aK ? aK : iK).toLowerCase();
-         if (VK.has(AK)) return `${wK}${iK}=${QK}`;
-         if (rK.has(AK) && "" !== pK) return `${wK}${iK}=<masked>`;
+         const ow = (null !== (Kw = Dw(xw)) && void 0 !== Kw ? Kw : xw).toLowerCase();
+         if (Ow.has(ow)) return `${dw}${xw}=${Sw}`;
+         if (Ww.has(ow) && "" !== sw) return `${dw}${xw}=<masked>`;
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L166-L167` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L166-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L166-L167) · [Before (L166-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L166-L167)

```diff
-         return XK === pK ? KK : `${wK}${iK}=${XK}`
-       })).replace(UK, `$1${QK}`) : KK
+         return vw === sw ? ww : `${dw}${xw}=${vw}`
+       })).replace(Hw, `$1${Sw}`) : ww
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L176) · [Before (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L176)

```diff
-       return sK.test(KK) ? QK : RK(KK)
+       return mw.test(ww) ? Sw : tw(ww)
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L200` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L200) · [Before (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L200)

```diff
-               iK && "object" === typeof iK && (wK.type === pK.d.Plugin && "string" === typeof KK.plugin && KK.plugin.includes("console") ? qK(iK) : YK(iK))
+               xw && "object" === typeof xw && (dw.type === sw.e.Plugin && "string" === typeof ww.plugin && ww.plugin.includes("console") ? Nw(xw) : Iw(xw))
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L213) · [Before (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L213)

```diff
-       return "style" === pK ? wK.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : hK.has(pK) && "A" !== iK.tagName ? PK(KK, wK) : IK.has(pK) || LK.has(pK) || pK.startsWith("data-pad-") && !HK.has(pK) ? wK : wK.replace(/\S/g, "*")
+       return "style" === sw ? dw.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : Jw.has(sw) && "A" !== xw.tagName ? nw(ww, dw) : yw.has(sw) || Ew.has(sw) || sw.startsWith("data-pad-") && !fw.has(sw) ? dw : dw.replace(/\S/g, "*")
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L224-L225` → after: `L224-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L224-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L224-L225) · [Before (L224-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L224-L225)

```diff
-       const [iK = "", ...pK] = wK.pathname.split("/").slice(1), aK = `/${iK}${pK.some((KK=>""!==KK))?"/*":""}`;
-       return KK.startsWith("/") ? aK : `${wK.origin}${aK}`
+       const [xw = "", ...sw] = dw.pathname.split("/").slice(1), Kw = `/${xw}${sw.some((ww=>""!==ww))?"/*":""}`;
+       return ww.startsWith("/") ? Kw : `${dw.origin}${Kw}`
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L240) · [Before (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L240)

```diff
-       }(KK.properties.$snapshot_data), JK(KK.properties), "$screen" === KK.event && String(KK.properties.$screen_name).startsWith("custom: ") && (KK.properties.$screen_name = `custom: ${String(KK.properties.game_analytics_id)}`), JK(KK.properties.$set), JK(KK.properties.$set_once … [truncated]
+       }(ww.properties.$snapshot_data), aw(ww.properties), "$screen" === ww.event && String(ww.properties.$screen_name).startsWith("custom: ") && (ww.properties.$screen_name = `custom: ${String(ww.properties.game_analytics_id)}`), aw(ww.properties.$set), aw(ww.properties.$set_once … [truncated]
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L242) · [Before (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L242)

```diff
-     const OK = pK.i.map((KK => `.${KK}`)).join(", "),
+     const jw = sw.j.map((ww => `.${ww}`)).join(", "),
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L265) · [Before (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L265)

```diff
-       return null !== wK && void 0 !== wK && wK.closest(OK) && !wK.closest(dK) ? KK : KK.replace(/\S/g, "*")
+       return null !== dw && void 0 !== dw && dw.closest(jw) && !dw.closest(hw) ? ww : ww.replace(/\S/g, "*")
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L275) · [Before (L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L275)

```diff
-             maskTextFn: KK.showsChat ? xK : null,
+             maskTextFn: ww.showsChat ? Qw : null,
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L282-L283` → after: `L282-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L282-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L282-L283) · [Before (L282-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L282-L283)

```diff
-             blockSelector: [...ZK, (wK = KK.ownOrigins, `img[src^="http"]${wK.map((KK=>`:not([src^="${KK}/"])`)).join("")}`)].join(", "),
-             maskTextSelector: KK.showsChat ? dK : `${dK}, ${OK}`,
+             blockSelector: [...kw, (dw = ww.ownOrigins, `img[src^="http"]${dw.map((ww=>`:not([src^="${ww}/"])`)).join("")}`)].join(", "),
+             maskTextSelector: ww.showsChat ? hw : `${hw}, ${jw}`,
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L285) · [Before (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L285)

```diff
-             maskInputFn: KK.showsInputs ? oK : null
+             maskInputFn: ww.showsInputs ? rw : null
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L360-L373` → after: `L360-L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L360-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L360-L373) · [Before (L360-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L360-L373)

```diff
-     var SK = iK(6423),
-       mK = iK(7522),
-       TK = iK(7532),
-       GK = iK(900),
-       EK = iK(905),
-       kK = iK(6402),
-       lK = iK(2380),
-       nK = iK(14429),
-       BK = iK(14420),
-       Kw = iK(96),
-       ww = iK(923),
-       iw = iK(1036),
-       pw = iK(929),
-       aw = iK(7553);
+     var ew = xw(6369),
+       Gw = xw(7453),
+       Fw = xw(7465),
+       Zw = xw(997),
+       Xw = xw(1005),
+       Bw = xw(6347),
+       Lw = xw(2488),
+       gw = xw(14154),
+       wd = xw(14150),
+       dd = xw(106),
+       xd = xw(1019),
+       sd = xw(1120),
+       Kd = xw(1023),
+       od = xw(7486);
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L383` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L383) · [Before (L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L383)

```diff
-       const wK = (0, ww.e)();
+       const dw = (0, xd.b)();
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L385` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L385) · [Before (L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L385)

```diff
-         ["device_pixel_ratio", Math.round(100 * (0, pw.g)()) / 100],
+         ["device_pixel_ratio", Math.round(100 * (0, Kd.e)()) / 100],
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L387` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L387) · [Before (L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L387)

```diff
-         ["display_gamut", null !== (KK = ["rec2020", "p3"].find((KK => matchMedia(`(color-gamut: ${KK})`).matches))) && void 0 !== KK ? KK : "srgb"],
+         ["display_gamut", null !== (ww = ["rec2020", "p3"].find((ww => matchMedia(`(color-gamut: ${ww})`).matches))) && void 0 !== ww ? ww : "srgb"],
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L398-L400` → after: `L398-L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L398-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L398-L400) · [Before (L398-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L398-L400)

```diff
-         ["gpu_family", (0, EK.t)()],
-         ["gpu_class", (0, GK.p)(KK)],
-         ["gpu_model", (0, EK.x)()]
+         ["gpu_family", (0, Xw.y)()],
+         ["gpu_class", (0, Zw.r)(ww)],
+         ["gpu_model", (0, Xw.B)()]
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L405` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L405) · [Before (L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L405)

```diff
-       return void 0 !== KK && Xw.test(KK) ? KK : null
+       return void 0 !== ww && Od.test(ww) ? ww : null
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L412` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L412) · [Before (L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L412)

```diff
-         Promise.all([(0, BK.b)(), (0, aw.s)()]).then((KK => {
+         Promise.all([(0, wd.c)(), (0, od.w)()]).then((ww => {
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L418` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L418) · [Before (L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L418)

```diff
-               AK = null === KK ? null : (0, nK.d)(KK),
+               ow = null === ww ? null : (0, gw.e)(ww),
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L420` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L420) · [Before (L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L420)

```diff
-               VK = (0, nK.n)({
+               Ow = (0, gw.o)({
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L424-L425` → after: `L424-L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L424-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L424-L425) · [Before (L424-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L424-L425)

```diff
-                 appIosVersion: iw.l,
-                 hintsPlatformVersion: null !== aK && void 0 !== aK ? aK : void 0
+                 appIosVersion: sd.h,
+                 hintsPlatformVersion: null !== Kw && void 0 !== Kw ? Kw : void 0
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L430` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L430) · [Before (L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L430)

```diff
-               ["cpu_architecture", (0, aw.i)()],
+               ["cpu_architecture", (0, od.l)()],
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L432-L435` → after: `L432-L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L432-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L432-L435) · [Before (L432-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L432-L435)

```diff
-               ["browser_full_version", null !== AK && null !== XK ? `${AK.brand.slice(0,40)} ${XK}` : null],
-               ["real_os_version", null !== (wK = null === rK || void 0 === rK ? void 0 : rK.version) && void 0 !== wK ? wK : null],
-               ["real_os_version_source", null !== (iK = null === rK || void 0 === rK ? void 0 : rK.source) && void 0 !== iK ? iK : null],
-               ["windows_release", "windows" === pK && null !== aK ? (0, nK.p)(aK) : null]
+               ["browser_full_version", null !== ow && null !== vw ? `${ow.brand.slice(0,40)} ${vw}` : null],
+               ["real_os_version", null !== (dw = null === Ww || void 0 === Ww ? void 0 : Ww.version) && void 0 !== dw ? dw : null],
+               ["real_os_version_source", null !== (xw = null === Ww || void 0 === Ww ? void 0 : Ww.source) && void 0 !== xw ? xw : null],
+               ["windows_release", "windows" === sw && null !== Kw ? (0, gw.s)(Kw) : null]
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L441` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L441) · [Before (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L441)

```diff
-             const iK = null !== (KK = null === (wK = lK.appBridge.appHello) || void 0 === wK ? void 0 : wK.build) && void 0 !== KK ? KK : "";
+             const xw = null !== (ww = null === (dw = Lw.appBridge.appHello) || void 0 === dw ? void 0 : dw.build) && void 0 !== ww ? ww : "";
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L443-L444` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L443-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L443-L444) · [Before (L443-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L443-L444)

```diff
-               ["app_version", (0, mK.e)()],
-               ["app_build", Aw.test(iK) ? iK : null]
+               ["app_version", (0, Gw.b)()],
+               ["app_build", vd.test(xw) ? xw : null]
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L447) · [Before (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L447)

```diff
-         })), (0, kK.j)((KK => {
+         })), (0, Bw.l)((ww => {
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L452` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L452) · [Before (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L452)

```diff
-         const wK = (0, SK.j)(KK, "eQ");
+         const dw = (0, ew.h)(ww, "DC");
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L457` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L457) · [Before (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L457)

```diff
-           ["refresh_hz_band", (0, TK.l)(iK)]
+           ["refresh_hz_band", (0, Fw.m)(xw)]
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L464-L465` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L464-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L464-L465) · [Before (L464-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L464-L465)

```diff
-     var vw = iK(432),
-       sw = iK(775);
+     var md = xw(483),
+       Dd = xw(879);
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L491` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L491) · [Before (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L491)

```diff
-         panel_entry_reason: null !== (wK = iK.recording_reason) && void 0 !== wK ? wK : "unknown",
+         panel_entry_reason: null !== (dw = xw.recording_reason) && void 0 !== dw ? dw : "unknown",
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L509) · [Before (L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L509)

```diff
-       for (const [pK, aK] of Object.entries(wK)) iK[`${KK}${pK}`] = aK;
+       for (const [sw, Kw] of Object.entries(dw)) xw[`${ww}${sw}`] = Kw;
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L512-L513` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L512-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L512-L513) · [Before (L512-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L512-L513)

```diff
-     var uw = iK(1193),
-       Yw = iK(8005);
+     var nd = xw(1263),
+       Vd = xw(7928);
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L525` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L525) · [Before (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L525)

```diff
-           suppressed: null !== (pK = null === (aK = iK) || void 0 === aK ? void 0 : aK.suppressed) && void 0 !== pK ? pK : 0
+           suppressed: null !== (sw = null === (Kw = xw) || void 0 === Kw ? void 0 : Kw.suppressed) && void 0 !== sw ? sw : 0
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L545) · [Before (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L545)

```diff
-       return pK.pathname = `${pK.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(wK)}`, pK.searchParams.set("timestamp", String(Math.round(iK - 5e3))), pK.toString()
+       return sw.pathname = `${sw.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(dw)}`, sw.searchParams.set("timestamp", String(Math.round(xw - 5e3))), sw.toString()
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L560` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L560) · [Before (L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L560)

```diff
-           error_fingerprint: null !== (aK = wK.fingerprint) && void 0 !== aK ? aK : null,
+           error_fingerprint: null !== (Kw = dw.fingerprint) && void 0 !== Kw ? Kw : null,
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L606` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L606) · [Before (L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L606)

```diff
-           this.unboundKeyPresses.set(iK, (null !== (wK = this.unboundKeyPresses.get(iK)) && void 0 !== wK ? wK : 0) + pK)
+           this.unboundKeyPresses.set(xw, (null !== (dw = this.unboundKeyPresses.get(xw)) && void 0 !== dw ? dw : 0) + sw)
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L618` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L618) · [Before (L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L618)

```diff
-             first_game: null !== (KK = this.gamesJoined[0]) && void 0 !== KK ? KK : "",
+             first_game: null !== (ww = this.gamesJoined[0]) && void 0 !== ww ? ww : "",
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L653-L673` → after: `L653-L673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L653-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L653-L673) · [Before (L653-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L653-L673)

```diff
-         const iK = null !== (wK = this.firstGame.leftAtMs) && void 0 !== wK ? wK : KK;
-         return null !== iK && iK - this.firstGame.joinedAtMs < pK.p
-       }
-     }
-     var hw = iK(710),
-       Nw = iK(446),
-       bw = iK(146),
-       Cw = iK(1309),
-       Dw = iK(140),
-       Jw = iK(26),
-       Mw = iK(2742),
-       Ow = iK(1794),
-       dw = iK(29),
-       fw = iK(1787),
-       ew = iK(1616),
-       ow = iK(2020),
- ... (5 more removed lines; see GitHub link above)
+         const xw = null !== (dw = this.firstGame.leftAtMs) && void 0 !== dw ? dw : ww;
+         return null !== xw && xw - this.firstGame.joinedAtMs < sw.r
+       }
+     }
+     var fd = xw(801),
+       Jd = xw(499),
+       pd = xw(161),
+       Td = xw(1390),
+       Ud = xw(156),
+       Ad = xw(14),
+       jd = xw(2826),
+       hd = xw(1851),
+       qd = xw(17),
+       ud = xw(1847),
+       rd = xw(1693),
+       ld = xw(2109),
+ ... (5 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L687) · [Before (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L687)

```diff
-             this.captureError("error", KK.message, KK.filename ? `${KK.filename}:${KK.lineno}:${KK.colno}` : null, wK instanceof Error ? wK.name : null, (0, yw.e)(KK))
+             this.captureError("error", ww.message, ww.filename ? `${ww.filename}:${ww.lineno}:${ww.colno}` : null, dw instanceof Error ? dw.name : null, (0, zd.d)(ww))
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L690` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L690) · [Before (L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L690)

```diff
-             this.captureError("unhandled_rejection", wK instanceof Error ? wK.message : String(wK), null, wK instanceof Error ? wK.name : null, (0, yw.e)(KK))
+             this.captureError("unhandled_rejection", dw instanceof Error ? dw.message : String(dw), null, dw instanceof Error ? dw.name : null, (0, zd.d)(ww))
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L702` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L702) · [Before (L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L702)

```diff
-                   XK = !(null !== pK && wK.startTime - pK.endMs < 50) || wK.duration >= 3 * (null !== (iK = null === (aK = pK) || void 0 === aK ? void 0 : aK.durationMs) && void 0 !== iK ? iK : 0);
+                   vw = !(null !== sw && dw.startTime - sw.endMs < 50) || dw.duration >= 3 * (null !== (xw = null === (Kw = sw) || void 0 === Kw ? void 0 : Kw.durationMs) && void 0 !== xw ? xw : 0);
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L708` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L708) · [Before (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L708)

```diff
-                   mainThreadMs: (0, zw.n)(wK)
+                   mainThreadMs: (0, ed.j)(dw)
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L721` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L721) · [Before (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L721)

```diff
-         const wK = (0, ew.sb)().gameRender();
+         const dw = (0, rd.Bb)().gameRender();
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L729` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L729) · [Before (L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L729)

```diff
-         const iK = null !== (KK = wK.contextEvents) && void 0 !== KK ? KK : wK.canvas;
+         const xw = null !== (ww = dw.contextEvents) && void 0 !== ww ? ww : dw.canvas;
```

#### 60. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L739` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L739) · [Before (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L739)

```diff
-         const VK = this.errorThrottle.allow(`${KK}:${XK}`, Date.now());
+         const Ow = this.errorThrottle.allow(`${ww}:${vw}`, Date.now());
```

#### 61. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L744` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L744) · [Before (L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L744)

```diff
-         }), this.replay.addReplayMarker(pK.n.error, {
+         }), this.replay.addReplayMarker(sw.q.error, {
```

#### 62. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L756` → after: `L756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L756) · [Before (L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L756)

```diff
-         (0, Zw.s)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(wK));
+         (0, Qd.q)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(dw));
```

#### 63. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L759` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L759) · [Before (L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L759)

```diff
-           ZQ: Math.round(wK),
+           cC: Math.round(dw),
```

#### 64. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L766-L768` → after: `L766-L768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L766-L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L766-L768) · [Before (L766-L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L766-L768)

```diff
-     var mw = iK(10454),
-       Tw = iK(438),
-       Gw = iK(1353);
+     var Fd = xw(10262),
+       Zd = xw(486),
+       Xd = xw(1428);
```

#### 65. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L841` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L841) · [Before (L841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L841)

```diff
-         wK - (null !== iK && void 0 !== iK ? iK : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && pK && aK && AK && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
+         dw - (null !== xw && void 0 !== xw ? xw : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && sw && Kw && ow && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
```

#### 66. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L855-L856` → after: `L855-L856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L855-L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L855-L856) · [Before (L855-L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L855-L856)

```diff
-     const Bw = mw.h.indexOf("first_input"),
-       Ki = mw.h.indexOf("first_move"),
+     const dx = Fd.f.indexOf("first_input"),
+       xx = Fd.f.indexOf("first_move"),
```

#### 67. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L864` → after: `L864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L864) · [Before (L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L864)

```diff
-         this.replay = KK, this.quitContext = wK, this.deps = iK, this.ladder = new Ew(mw.b, "first_move"), this.frustration = void 0, this.frustrationThrottle = new qw({
+         this.replay = ww, this.quitContext = dw, this.deps = xw, this.ladder = new Bd(Fd.d, "first_move"), this.frustration = void 0, this.frustrationThrottle = new Id({
```

#### 68. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L892` → after: `L892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L892) · [Before (L892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L892)

```diff
-         })), null === (KK = (0, xw.c)()) || void 0 === KK || KK.onUnboundKey((() => {
+         })), null === (ww = (0, Rd.b)()) || void 0 === ww || ww.onUnboundKey((() => {
```

#### 69. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L908` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L908) · [Before (L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L908)

```diff
-           ladder: new Ew(mw.h, "first_move"),
+           ladder: new Bd(Fd.f, "first_move"),
```

#### 70. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L931` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L931) · [Before (L931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L931)

```diff
-           lastInputAtMs: Math.max(null !== (KK = this.quitContext.getLastInputAtMs()) && void 0 !== KK ? KK : 0, null !== (wK = null === (iK = this.currentStay) || void 0 === iK ? void 0 : iK.playableAtMs) && void 0 !== wK ? wK : 0),
+           lastInputAtMs: Math.max(null !== (ww = this.quitContext.getLastInputAtMs()) && void 0 !== ww ? ww : 0, null !== (dw = null === (xw = this.currentStay) || void 0 === xw ? void 0 : xw.playableAtMs) && void 0 !== dw ? dw : 0),
```

#### 71. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L954` → after: `L954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L954) · [Before (L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L954)

```diff
-         const iK = (0, Gw.P)(KK);
+         const xw = (0, Xd.V)(ww);
```

#### 72. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L957-L958` → after: `L957-L958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L957-L958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L957-L958) · [Before (L957-L958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L957-L958)

```diff
-         const pK = "pause" === iK.kind || iK.page === Tw.q.SETTINGS;
-         this.menuOpened("pause" === iK.kind ? "pause" : iK.page, pK ? "first_settings_open" : null), pK && !(0, Gw.f)(wK) && null !== this.currentStay && this.noteFrustration("menu_toggling")
+         const sw = "pause" === xw.kind || xw.page === Zd.r.SETTINGS;
+         this.menuOpened("pause" === xw.kind ? "pause" : xw.page, sw ? "first_settings_open" : null), sw && !(0, Xd.j)(dw) && null !== this.currentStay && this.noteFrustration("menu_toggling")
```

#### 73. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L964` → after: `L964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L964) · [Before (L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L964)

```diff
-         const wK = `controls_tutorial_${KK}`;
+         const dw = `controls_tutorial_${ww}`;
```

#### 74. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L993` → after: `L993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L993) · [Before (L993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L993)

```diff
-           furthest_step: null !== (KK = this.ladder.furthest) && void 0 !== KK ? KK : "",
+           furthest_step: null !== (ww = this.ladder.furthest) && void 0 !== ww ? ww : "",
```

#### 75. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L998-L999` → after: `L998-L999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L998-L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L998-L999) · [Before (L998-L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L998-L999)

```diff
-         null !== this.ladder.reach(KK) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(pK.n.step, {
-           step: mw.b.indexOf(KK)
+         null !== this.ladder.reach(ww) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(sw.q.step, {
+           step: Fd.d.indexOf(ww)
```

#### 76. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1006` → after: `L1006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1006) · [Before (L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1006)

```diff
-           furthestStep: null !== (iK = wK.ladder.furthest) && void 0 !== iK ? iK : void 0,
+           furthestStep: null !== (xw = dw.ladder.furthest) && void 0 !== xw ? xw : void 0,
```

#### 77. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1032` → after: `L1032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1032) · [Before (L1032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1032)

```diff
-           pK = null !== (KK = null === (wK = this.currentStay) || void 0 === wK ? void 0 : wK.playableAtMs) && void 0 !== KK ? KK : null;
+           sw = null !== (ww = null === (dw = this.currentStay) || void 0 === dw ? void 0 : dw.playableAtMs) && void 0 !== ww ? ww : null;
```

#### 78. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1039-L1040` → after: `L1039-L1040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1039-L1040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1039-L1040) · [Before (L1039-L1040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1039-L1040)

```diff
-         this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(pK.n.frustration, {
-           signal: mw.f.indexOf(KK)
+         this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(sw.q.frustration, {
+           signal: Fd.e.indexOf(ww)
```

#### 79. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1052` → after: `L1052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1052) · [Before (L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1052)

```diff
-         if (0 === this.moveSubscriptions.length && (null !== (KK = null === (wK = this.currentStay) || void 0 === wK ? void 0 : wK.ladder.furthestStepIndex) && void 0 !== KK ? KK : 1 / 0) < Ki) {
+         if (0 === this.moveSubscriptions.length && (null !== (ww = null === (dw = this.currentStay) || void 0 === dw ? void 0 : dw.ladder.furthestStepIndex) && void 0 !== ww ? ww : 1 / 0) < xx) {
```

#### 80. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1069` → after: `L1069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1069) · [Before (L1069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1069)

```diff
-       return null !== (wK = Ai.find((wK => KK.includes(wK)))) && void 0 !== wK ? wK : "none"
+       return null !== (dw = vx.find((dw => ww.includes(dw)))) && void 0 !== dw ? dw : "none"
```

#### 81. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1123` → after: `L1123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1123) · [Before (L1123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1123)

```diff
-             return Vi(wK.lastHitchAtMs, KK.nowMs, 15e3) && aK.push("quit_after_hitch"), Vi(wK.lastDeathAtMs, KK.nowMs, 15e3) && aK.push("quit_after_death"), KK.loading ? aK.push("quit_during_load") : "page" !== KK.quitFrom || KK.inGame && !KK.menuOpen || aK.push("quit_in_menu"),  … [truncated]
+             return Wx(dw.lastHitchAtMs, ww.nowMs, 15e3) && Kw.push("quit_after_hitch"), Wx(dw.lastDeathAtMs, ww.nowMs, 15e3) && Kw.push("quit_after_death"), ww.loading ? Kw.push("quit_during_load") : "page" !== ww.quitFrom || ww.inGame && !ww.menuOpen || Kw.push("quit_in_menu"),  … [truncated]
```

#### 82. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1127` → after: `L1127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1127) · [Before (L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1127)

```diff
-             return Vi(wK.lastDeathAtMs, KK, 1e4) || Vi(null !== (iK = wK.lastErrorAtMs) && void 0 !== iK ? iK : null, KK, 1e4)
+             return Wx(dw.lastDeathAtMs, ww, 1e4) || Wx(null !== (xw = dw.lastErrorAtMs) && void 0 !== xw ? xw : null, ww, 1e4)
```

#### 83. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1138-L1139` → after: `L1138-L1139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1138-L1139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1138-L1139) · [Before (L1138-L1139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1138-L1139)

```diff
-         wK.includes("quit_during_load") && (pK.last_load_step = null !== (aK = this.lastLoadStep) && void 0 !== aK ? aK : "none");
-         null !== KK.gameName && (pK.game_name_with_variation = KK.gameName, pK.game_name = (0, bw.yb)(KK.gameName));
+         dw.includes("quit_during_load") && (sw.last_load_step = null !== (Kw = this.lastLoadStep) && void 0 !== Kw ? Kw : "none");
+         null !== ww.gameName && (sw.game_name_with_variation = ww.gameName, sw.game_name = (0, pd.Ib)(ww.gameName));
```

#### 84. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1248` → after: `L1248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1248) · [Before (L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1248)

```diff
-     var Wi = iK(10465);
+     var Hx = xw(10271);
```

#### 85. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1263-L1264` → after: `L1263-L1264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1263-L1264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1263-L1264) · [Before (L1263-L1264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1263-L1264)

```diff
-             in_game: "inGame" === Jw.e.get("gameState"),
-             menu_open: (0, Zw.s)(),
+             in_game: "inGame" === Ad.c.get("gameState"),
+             menu_open: (0, Qd.q)(),
```

#### 86. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1275` → after: `L1275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1275) · [Before (L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1275)

```diff
-         const pK = (0, fw.b)().gameNameWithVariation;
+         const sw = (0, ud.e)().gameNameWithVariation;
```

#### 87. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1277-L1278` → after: `L1277-L1278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1277-L1278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1277-L1278) · [Before (L1277-L1278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1277-L1278)

```diff
-         const aK = null !== (wK = (0, Wi.h)(KK)) && void 0 !== wK ? wK : KK;
-         this.counts.set(aK, (null !== (iK = this.counts.get(aK)) && void 0 !== iK ? iK : 0) + 1), this.timer ??= setTimeout((() => {
+         const Kw = null !== (dw = (0, Hx.i)(ww)) && void 0 !== dw ? dw : ww;
+         this.counts.set(Kw, (null !== (xw = this.counts.get(Kw)) && void 0 !== xw ? xw : 0) + 1), this.timer ??= setTimeout((() => {
```

#### 88. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1296` → after: `L1296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1296) · [Before (L1296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1296)

```diff
-           game_name: null === this.game ? null : (0, bw.yb)(this.game),
+           game_name: null === this.game ? null : (0, pd.Ib)(this.game),
```

#### 89. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1302` → after: `L1302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1302) · [Before (L1302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1302)

```diff
-     var vi = iK(414);
+     var mx = xw(456);
```

#### 90. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1306` → after: `L1306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1306) · [Before (L1306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1306)

```diff
-       return null !== (wK = null === (iK = vi.m[KK]) || void 0 === iK ? void 0 : iK.toLowerCase()) && void 0 !== wK ? wK : String(KK)
+       return null !== (dw = null === (xw = mx.n[ww]) || void 0 === xw ? void 0 : xw.toLowerCase()) && void 0 !== dw ? dw : String(ww)
```

#### 91. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1351` → after: `L1351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1351) · [Before (L1351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1351)

```diff
-     var ti = iK(732);
+     var tx = xw(836);
```

#### 92. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1391` → after: `L1391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1391) · [Before (L1391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1391)

```diff
-         const KK = (0, ti.b)();
+         const ww = (0, tx.d)();
```

#### 93. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1472` → after: `L1472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1472) · [Before (L1472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1472)

```diff
-             load_ms: Math.round(null !== (KK = null === (wK = ui()) || void 0 === wK ? void 0 : wK.loadEventStart) && void 0 !== KK ? KK : performance.now())
+             load_ms: Math.round(null !== (ww = null === (dw = Vx()) || void 0 === dw ? void 0 : dw.loadEventStart) && void 0 !== ww ? ww : performance.now())
```

#### 94. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1482` → after: `L1482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1482) · [Before (L1482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1482)

```diff
-         this.replay = KK, this.quitContext = wK, this.settings = Jw.e.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
+         this.replay = ww, this.quitContext = dw, this.settings = Ad.c.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
```

#### 95. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1512` → after: `L1512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1512) · [Before (L1512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1512)

```diff
-           Jw.e.isApplyingDefaults ? this.settings = KK : this.onSettingsChanged(KK)
+           Ad.c.isApplyingDefaults ? this.settings = ww : this.onSettingsChanged(ww)
```

#### 96. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1520-L1521` → after: `L1520-L1521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1520-L1521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1520-L1521) · [Before (L1520-L1521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1520-L1521)

```diff
-           ad_kind: null !== (KK = null === pK || void 0 === pK ? void 0 : pK.adKind) && void 0 !== KK ? KK : "unknown",
-           provider: null !== (wK = null === pK || void 0 === pK ? void 0 : pK.provider) && void 0 !== wK ? wK : null,
+           ad_kind: null !== (ww = null === sw || void 0 === sw ? void 0 : sw.adKind) && void 0 !== ww ? ww : "unknown",
+           provider: null !== (dw = null === sw || void 0 === sw ? void 0 : sw.provider) && void 0 !== dw ? dw : null,
```

#### 97. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1538` → after: `L1538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1538) · [Before (L1538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1538)

```diff
-           in_game: "inGame" === Jw.e.get("gameState")
+           in_game: "inGame" === Ad.c.get("gameState")
```

#### 98. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1556-L1557` → after: `L1556-L1557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1556-L1557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1556-L1557) · [Before (L1556-L1557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1556-L1557)

```diff
-       switch ((0, hw.q)(KK)) {
-         case Nw.e.DISCORD_GUILD:
+       switch ((0, fd.o)(ww)) {
+         case Jd.b.DISCORD_GUILD:
```

#### 99. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1559` → after: `L1559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1559) · [Before (L1559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1559)

```diff
-         case Nw.e.DISCORD_DM:
+         case Jd.b.DISCORD_DM:
```

#### 100. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1562` → after: `L1562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1562) · [Before (L1562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1562)

```diff
-           return (0, hw.B)(KK) ? "public" : "private"
+           return (0, fd.D)(ww) ? "public" : "private"
```

#### 101. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1580` → after: `L1580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1580) · [Before (L1580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1580)

```diff
-             dw.m.OU("sessionReplayGameQuit", {
+             qd.m.Mb("sessionReplayGameQuit", {
```

#### 102. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1582` → after: `L1582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1582) · [Before (L1582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1582)

```diff
-               gameName: "string" === typeof pK ? pK : null
+               gameName: "string" === typeof sw ? sw : null
```

#### 103. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1585-L1586` → after: `L1585-L1586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1585-L1586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1585-L1586) · [Before (L1585-L1586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1585-L1586)

```diff
-           isMenuOpen: Zw.s,
-           isJoinAbandoned: Fw.f,
+           isMenuOpen: Qd.q,
+           isJoinAbandoned: kd.i,
```

#### 104. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1591-L1592` → after: `L1591-L1592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1591-L1592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1591-L1592) · [Before (L1591-L1592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1591-L1592)

```diff
-             isTouchScreen: () => Jw.e.get("isTouchScreen"),
-             getInputDevice: () => Jw.e.get("activeInputDevice"),
+             isTouchScreen: () => Ad.c.get("isTouchScreen"),
+             getInputDevice: () => Ad.c.get("activeInputDevice"),
```

#### 105. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1596` → after: `L1596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1596) · [Before (L1596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1596)

```diff
-               dw.m.OU("sessionReplayStayProgress", KK)
+               qd.m.Mb("sessionReplayStayProgress", ww)
```

#### 106. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1602` → after: `L1602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1602) · [Before (L1602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1602)

```diff
-         const KK = (0, xw.c)(),
+         const ww = (0, Rd.b)(),
```

#### 107. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1605-L1606` → after: `L1605-L1606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1605-L1606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1605-L1606) · [Before (L1605-L1606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1605-L1606)

```diff
-         const iK = Jw.e.get("gameState");
-         "inGame" === iK ? this.joinConnectedGame() : "loadingScreen" !== iK && "findingLobby" !== iK || this.leaves.joinStarted(), this.subscribeToGameFlow(), new qi(this.replay, this.leaves.quitContext).start(), new ci(this.replay).start(), this.health.start(), this.trackInput() … [truncated]
+         const xw = Ad.c.get("gameState");
+         "inGame" === xw ? this.joinConnectedGame() : "loadingScreen" !== xw && "findingLobby" !== xw || this.leaves.joinStarted(), this.subscribeToGameFlow(), new Nx(this.replay, this.leaves.quitContext).start(), new Mx(this.replay).start(), this.health.start(), this.trackInput() … [truncated]
```

#### 108. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1620` → after: `L1620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1620) · [Before (L1620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1620)

```diff
-           const pK = null !== (wK = null === (iK = this.flows.stay) || void 0 === iK ? void 0 : iK.playableAtMs) && void 0 !== wK ? wK : null;
+           const sw = null !== (dw = null === (xw = this.flows.stay) || void 0 === xw ? void 0 : xw.playableAtMs) && void 0 !== dw ? dw : null;
```

#### 109. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1634` → after: `L1634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1634) · [Before (L1634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1634)

```diff
-           (0, Fw.f)() || this.onJoinedGame(wK, iK)
+           (0, kd.i)() || this.onJoinedGame(dw, xw)
```

#### 110. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1637` → after: `L1637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1637) · [Before (L1637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1637)

```diff
-           const iK = null !== (KK = null === (wK = this.flows.stay) || void 0 === wK ? void 0 : wK.name) && void 0 !== KK ? KK : null;
+           const xw = null !== (ww = null === (dw = this.flows.stay) || void 0 === dw ? void 0 : dw.name) && void 0 !== ww ? ww : null;
```

#### 111. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1657` → after: `L1657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1657) · [Before (L1657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1657)

```diff
-             game_name_with_variation: (0, fw.b)().requestedGameNameWithVariation,
+             game_name_with_variation: (0, ud.e)().requestedGameNameWithVariation,
```

#### 112. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1662` → after: `L1662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1662) · [Before (L1662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1662)

```diff
-           this.leaves.kickedForAfk(null !== (KK = null === (wK = this.flows.stay) || void 0 === wK ? void 0 : wK.name) && void 0 !== KK ? KK : null)
+           this.leaves.kickedForAfk(null !== (ww = null === (dw = this.flows.stay) || void 0 === dw ? void 0 : dw.name) && void 0 !== ww ? ww : null)
```

#### 113. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1672` → after: `L1672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1672) · [Before (L1672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1672)

```diff
-             entry_source: Jw.e.get("gameEntrySource")
+             entry_source: Ad.c.get("gameEntrySource")
```

#### 114. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1690` → after: `L1690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1690) · [Before (L1690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1690)

```diff
-         (0, Fw.f)() || (0, fw.f)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
+         (0, kd.i)() || (0, ud.f)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
```

#### 115. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1700` → after: `L1700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1700) · [Before (L1700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1700)

```diff
-         } = (0, fw.b)();
+         } = (0, ud.e)();
```

#### 116. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1705-L1707` → after: `L1705-L1707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1705-L1707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1705-L1707) · [Before (L1705-L1707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1705-L1707)

```diff
-         const iK = (0, hw.B)(wK),
-           pK = Jw.e.get("gameEntrySource");
-         this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, KK, "autoReconnect" === pK || "manualReconnect" === pK), "inGame" === Jw.e.get("gameState") && this.flows.gamePlayable();
+         const xw = (0, fd.D)(dw),
+           sw = Ad.c.get("gameEntrySource");
+         this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, ww, "autoReconnect" === sw || "manualReconnect" === sw), "inGame" === Ad.c.get("gameState") && this.flows.gamePlayable();
```

#### 117. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1710` → after: `L1710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1710) · [Before (L1710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1710)

```diff
-             game_name: (0, bw.yb)(KK),
+             game_name: (0, pd.Ib)(ww),
```

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1713-L1714` → after: `L1713-L1714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1713-L1714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1713-L1714) · [Before (L1713-L1714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1713-L1714)

```diff
-             game_analytics_id: (0, Cw.d)(KK, iK),
-             is_custom_game: (0, Dw.l)(KK),
+             game_analytics_id: (0, Td.g)(ww, xw),
+             is_custom_game: (0, Ud.m)(ww),
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1723` → after: `L1723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1723) · [Before (L1723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1723)

```diff
-           $screen_name: AK.is_custom_game ? `custom: ${AK.game_analytics_id}` : AK.game_name
+           $screen_name: ow.is_custom_game ? `custom: ${ow.game_analytics_id}` : ow.game_name
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1753` → after: `L1753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1753) · [Before (L1753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1753)

```diff
-             }), this.replay.addReplayMarker(pK.n.death, AK)
+             }), this.replay.addReplayMarker(sw.q.death, ow)
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1773` → after: `L1773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1773) · [Before (L1773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1773)

```diff
-         this.flows.wv();
+         this.flows.rb();
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1775-L1776` → after: `L1775-L1776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1775-L1776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1775-L1776) · [Before (L1775-L1776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1775-L1776)

```diff
-         this.replay.addFpsSample(AK && iK && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / wK : null);
-         const XK = AK ? (0, Ow.i)() : null;
+         this.replay.addFpsSample(ow && xw && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / dw : null);
+         const vw = ow ? (0, hd.g)() : null;
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1778` → after: `L1778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1778) · [Before (L1778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1778)

```diff
-         (null !== XK && this.replay.addPingSample(XK), this.framesThisTick = 0, this.lastTickMs = KK, this.ticks++, this.ticks % 2 === 0) && (AK && (this.inputSinceActiveMarker || !0 === (null === (VK = (0, xw.c)()) || void 0 === VK ? void 0 : VK.isHeld())) && this.replay.addRepl … [truncated]
+         (null !== vw && this.replay.addPingSample(vw), this.framesThisTick = 0, this.lastTickMs = ww, this.ticks++, this.ticks % 2 === 0) && (ow && (this.inputSinceActiveMarker || !0 === (null === (Ow = (0, Rd.b)()) || void 0 === Ow ? void 0 : Ow.isHeld())) && this.replay.addRepl … [truncated]
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1782-L1786` → after: `L1782-L1786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1782-L1786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1782-L1786) · [Before (L1782-L1786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1782-L1786)

```diff
-     var Li = iK(43224),
-       Hi = iK(1517),
-       Ni = iK(1505),
-       bi = iK(43229),
-       Ci = iK(43314);
+     var Ex = xw(43279),
+       fx = xw(1600),
+       Jx = xw(1584),
+       px = xw(43282),
+       Tx = xw(43374);
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1811` → after: `L1811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1811) · [Before (L1811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1811)

```diff
-         signal: (0, Hi.v)(3e4)
+         signal: (0, fx.q)(3e4)
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1818` → after: `L1818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1818) · [Before (L1818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1818)

```diff
-         this.uploadToken = KK, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (wK = … [truncated]
+         this.uploadToken = ww, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (dw = … [truncated]
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1852` → after: `L1852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1852) · [Before (L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1852)

```diff
-         iK.properties.length > Li.j || iK.event.length > Li.f || Ji(this.uploadToken) + pK > Li.b ? console.warn(`Session replay timeline event ${iK.event.slice(0,Li.f)} is too large for index-server; dropped.`) : (this.queue.push({
+         xw.properties.length > Ex.l || xw.event.length > Ex.i || ix(this.uploadToken) + sw > Ex.d ? console.warn(`Session replay timeline event ${xw.event.slice(0,Ex.i)} is too large for index-server; dropped.`) : (this.queue.push({
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1901` → after: `L1901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1901) · [Before (L1901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1901)

```diff
-         for (; this.queue.length > 0 && wK.length < Li.c && this.queue[0].uploadToken === KK.uploadToken && iK + this.queue[0].bytes <= 32768;) {
+         for (; this.queue.length > 0 && dw.length < Ex.f && this.queue[0].uploadToken === ww.uploadToken && xw + this.queue[0].bytes <= 32768;) {
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1918-L1919` → after: `L1918-L1919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1918-L1919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1918-L1919) · [Before (L1918-L1919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1918-L1919)

```diff
-         for (const AK of KK.events)(++AK.attempts < 3 ? pK : aK).push(AK);
-         aK.length > 0 && (this.settle(KK, aK), console.error(`Session replay timeline: dropped ${aK.length} events after 3 attempts.`)), this.rejournal(KK, pK), this.retries.push(...pK), this.trimToCap()
+         for (const ow of ww.events)(++ow.attempts < 3 ? sw : Kw).push(ow);
+         Kw.length > 0 && (this.settle(ww, Kw), console.error(`Session replay timeline: dropped ${Kw.length} events after 3 attempts.`)), this.rejournal(ww, sw), this.retries.push(...sw), this.trimToCap()
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1930` → after: `L1930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1930) · [Before (L1930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1930)

```diff
-           aK = await this.post(this.url, pK, (0, bi.h)(pK), wK), AK = await (0, Ci.c)(aK)
+           Kw = await this.post(this.url, sw, (0, px.h)(sw), dw), ow = await (0, Tx.e)(Kw)
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1934` → after: `L1934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1934) · [Before (L1934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1934)

```diff
-         return "dropped" === AK.outcome ? console.error(`Session replay timeline upload failed with ${aK.status}; dropped ${KK.events.length} events.`) : "refused" === AK.outcome && console.warn(`Session replay timeline refused: ${AK.reason}; dropping this recording's events.`),  … [truncated]
+         return "dropped" === ow.outcome ? console.error(`Session replay timeline upload failed with ${Kw.status}; dropped ${ww.events.length} events.`) : "refused" === ow.outcome && console.warn(`Session replay timeline refused: ${ow.reason}; dropping this recording's events.`),  … [truncated]
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1937-L1939` → after: `L1937-L1939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1937-L1939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1937-L1939) · [Before (L1937-L1939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1937-L1939)

```diff
-     var fi = iK(43205),
-       ei = iK(7973),
-       oi = iK(1625);
+     var hx = xw(43257),
+       qx = xw(7896),
+       ux = xw(1696);
```

#### 133. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1979-L1981` → after: `L1979-L1981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1979-L1981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1979-L1981) · [Before (L1979-L1981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1979-L1981)

```diff
-             showsChat: (0, pK.A)(iK),
-             showsInputs: (0, pK.B)(iK),
-             allowAutomatedBrowsers: (0, ei.b)((0, ei.h)(), !1),
+             showsChat: (0, sw.D)(xw),
+             showsInputs: (0, sw.E)(xw),
+             allowAutomatedBrowsers: (0, qx.e)((0, qx.m)(), !1),
```

#### 134. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1993` → after: `L1993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1993) · [Before (L1993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1993)

```diff
-             KK !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${KK} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
+             ww !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${ww} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
```

#### 135. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2006` → after: `L2006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2006) · [Before (L2006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2006)

```diff
-               client_build: vw.b
+               client_build: md.e
```

#### 136. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2019` → after: `L2019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2019) · [Before (L2019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2019)

```diff
-                   replay_visit_key: (0, Yw.e)(KK)
+                   replay_visit_key: (0, Vd.f)(ww)
```

#### 137. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2023` → after: `L2023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2023) · [Before (L2023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2023)

```diff
-             null !== iK && wK(iK), (0, uw.u)(wK)
+             null !== xw && dw(xw), (0, nd.r)(dw)
```

#### 138. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2028` → after: `L2028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2028) · [Before (L2028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2028)

```diff
-               }), dw.m.OU("sessionReplayLowFps", {
+               }), qd.m.Mb("sessionReplayLowFps", {
```

#### 139. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2037` → after: `L2037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2037) · [Before (L2037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2037)

```diff
-               }), dw.m.OU("sessionReplayLowFps", {
+               }), qd.m.Mb("sessionReplayLowFps", {
```

#### 140. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2042` → after: `L2042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2042) · [Before (L2042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2042)

```diff
-             dashboardHost: null !== (wK = KK.posthog.dashboardHost) && void 0 !== wK ? wK : KK.posthog.apiHost,
+             dashboardHost: null !== (dw = ww.posthog.dashboardHost) && void 0 !== dw ? dw : ww.posthog.apiHost,
```

#### 141. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2095` → after: `L2095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2095) · [Before (L2095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2095)

```diff
-         this.heldMarkers.add(pK.n.videoPaused, {
+         this.heldMarkers.add(sw.q.videoPaused, {
```

#### 142. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2134-L2135` → after: `L2134-L2135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2134-L2135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2134-L2135) · [Before (L2134-L2135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2134-L2135)

```diff
-         this.clockMarked = this.addReplayMarker(pK.n.clock, {
-           epochMs: (0, fi.e)(),
+         this.clockMarked = this.addReplayMarker(sw.q.clock, {
+           epochMs: (0, hx.c)(),
```

#### 143. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2197` → after: `L2197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2197) · [Before (L2197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2197)

```diff
-   43205: (KK, wK, iK) => {
+   43257: (ww, dw, xw) => {
```

#### 144. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2199` → after: `L2199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2199) · [Before (L2199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2199)

```diff
-       e: () => AK
+       c: () => ow
```

#### 145. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2210` → after: `L2210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2210) · [Before (L2210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2210)

```diff
-   43229: (KK, wK, iK) => {
+   43282: (ww, dw, xw) => {
```

#### 146. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2216` → after: `L2216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2216) · [Before (L2216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2216)

```diff
-     var pK = iK(2279);
+     var sw = xw(2399);
```

#### 147. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2240` → after: `L2240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2240) · [Before (L2240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2240)

```diff
-           if (XK(), null !== (rK = wK.signal) && void 0 !== rK && rK.aborted || (0, pK.e)()) throw QK;
+           if (vw(), null !== (Ww = dw.signal) && void 0 !== Ww && Ww.aborted || (0, sw.d)()) throw Sw;
```

#### 148. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2247` → after: `L2247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2247) · [Before (L2247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2247)

```diff
-         return (null !== (wK = this.inFlightLabels.get(KK)) && void 0 !== wK ? wK : 0) > 0
+         return (null !== (dw = this.inFlightLabels.get(ww)) && void 0 !== dw ? dw : 0) > 0
```

#### 149. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2260` → after: `L2260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2260) · [Before (L2260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2260)

```diff
-         void 0 !== KK && this.inFlightLabels.set(KK, (null !== (iK = this.inFlightLabels.get(KK)) && void 0 !== iK ? iK : 0) + wK)
+         void 0 !== ww && this.inFlightLabels.set(ww, (null !== (xw = this.inFlightLabels.get(ww)) && void 0 !== xw ? xw : 0) + dw)
```

#### 150. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2269` → after: `L2269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2269) · [Before (L2269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2269)

```diff
-   43314: (KK, wK, iK) => {
+   43374: (ww, dw, xw) => {
```

#### 151. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2271-L2273` → after: `L2271-L2273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2271-L2273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2271-L2273) · [Before (L2271-L2273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2271-L2273)

```diff
-       b: () => rK,
-       c: () => VK,
-       d: () => XK
+       d: () => Ww,
+       e: () => Ow,
+       i: () => vw
```

#### 152. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2275-L2276` → after: `L2275-L2276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2275-L2276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2275-L2276) · [Before (L2275-L2276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2275-L2276)

```diff
-     var pK = iK(43229),
-       aK = iK(1517);
+     var sw = xw(43282),
+       Kw = xw(1600);
```

#### 153. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2315` → after: `L2315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2315) · [Before (L2315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2315)

```diff
-       const pK = (0, aK.v)(AK);
+       const sw = (0, Kw.q)(ow);
```

#### 154. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2323` → after: `L2323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2323) · [Before (L2323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2323)

```diff
-             signal: void 0 === iK ? pK : (0, aK.n)([pK, iK])
+             signal: void 0 === xw ? sw : (0, Kw.k)([sw, xw])
```

#### 155. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2329` → after: `L2329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2329) · [Before (L2329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2329)

```diff
-         return "refused" === XK || "dropped" === XK ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==rK&&void 0!==rK?rK:AK.status}`), XK) : "sent" === XK ? "uploaded" : "retryLater"
+         return "refused" === vw || "dropped" === vw ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Ww&&void 0!==Ww?Ww:ow.status}`), vw) : "sent" === vw ? "uploaded" : "retryLater"
```

#### 156. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2335` → after: `L2335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2335) · [Before (L2335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2335)

```diff
-   14420: (KK, wK, iK) => {
+   14150: (ww, dw, xw) => {
```

#### 157. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2337` → after: `L2337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2337) · [Before (L2337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2337)

```diff
-       b: () => aK
+       c: () => Kw
```

#### 158. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2347` → after: `L2347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2347) · [Before (L2347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2347)

```diff
-           return `failed (${String(KK)})`
+           return `failed (${String(ww)})`
```

#### 159. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2352` → after: `L2352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2352) · [Before (L2352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2352)

```diff
-   43224: (KK, wK, iK) => {
+   43279: (ww, dw, xw) => {
```

#### 160. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2354-L2355` → after: `L2354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2354) · [Before (L2354-L2355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2354-L2355)

```diff
-       b: () => aK,
-       c: () => AK,
+       d: () => Kw,
```

#### 161. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2357-L2358` → after: `L2356-L2358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2356-L2358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2356-L2358) · [Before (L2357-L2358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2357-L2358)

```diff
-       j: () => VK,
-       k: () => pK
+       i: () => vw,
+       l: () => Ow,
+       n: () => sw
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (49qi7v.a32b8f7a → damc28.c01b215b)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (134 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4)

```diff
-   43302: () => {
+   43359: () => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L26) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L26)

```diff
-           return "symbol" == KK(iK) ? iK : iK + ""
+           return "symbol" == ww(xw) ? xw : xw + ""
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L114) · [Before (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L114)

```diff
-       new RegExp(`^${tK.source}`, "i"), new RegExp(tK.source, "gi"), "0".repeat(32), "0".repeat(16);
+       new RegExp(`^${Yw.source}`, "i"), new RegExp(Yw.source, "gi"), "0".repeat(32), "0".repeat(16);
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L179) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L179)

```diff
-         const pK = `${KK}.${String(iK)}`;
+         const sw = `${ww}.${String(xw)}`;
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L213) · [Before (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L213)

```diff
-               return "function" == typeof KK ? null !== (wK = KK.__rrweb_layer__) && void 0 !== wK ? wK : KK.__posthog_layer__ : void 0
+               return "function" == typeof ww ? null !== (dw = ww.__rrweb_layer__) && void 0 !== dw ? dw : ww.__posthog_layer__ : void 0
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L235) · [Before (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L235)

```diff
-             gK = (null == KK ? void 0 : KK.toString().includes("[native code]")) ? KK : null
+             Pw = (null == ww ? void 0 : ww.toString().includes("[native code]")) ? ww : null
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L306) · [Before (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L306)

```diff
-         }, xK = [], yK = 0, ZK = (wK = KK) && wK > 0 ? wK : null, fK = bK(), eK = CK)
+         }, Qw = [], Rw = 0, kw = (dw = ww) && dw > 0 ? dw : null, qw = Tw(), uw = Uw)
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L317) · [Before (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L317)

```diff
-         } : (dK -= 1) > 0 ? oK : (oK.durationMs = bK() - fK, oK.deferredStylesheetCount = yK, mK.deferredCount += yK, ZK = null, OK(oK.durationMs, eK) ? oK : FK = oK)
+         } : (hw -= 1) > 0 ? rw : (rw.durationMs = Tw() - qw, rw.deferredStylesheetCount = Rw, Gw.deferredCount += Rw, kw = null, jw(rw.durationMs, uw) ? rw : lw = rw)
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L408) · [Before (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L408)

```diff
-           return "symbol" == pw(wK) ? wK : wK + ""
+           return "symbol" == Kd(dw) ? dw : dw + ""
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L439-L440` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L439-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L439-L440) · [Before (L439-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L439-L440)

```diff
-         const iK = ["@import", `url(${JSON.stringify(KK.href)})`];
-         return "" === KK.layerName ? iK.push("layer") : KK.layerName && iK.push(`layer(${KK.layerName})`), KK.supportsText && iK.push(`supports(${KK.supportsText})`), KK.media.length && iK.push(KK.media.mediaText), iK.join(" ") + ";"
+         const xw = ["@import", `url(${JSON.stringify(ww.href)})`];
+         return "" === ww.layerName ? xw.push("layer") : ww.layerName && xw.push(`layer(${ww.layerName})`), ww.supportsText && xw.push(`supports(${ww.supportsText})`), ww.media.length && xw.push(ww.media.mediaText), xw.join(" ") + ";"
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L499) · [Before (L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L499)

```diff
-           return KK && null !== (wK = null === (iK = this.getMeta(KK)) || void 0 === iK ? void 0 : iK.id) && void 0 !== wK ? wK : -1
+           return ww && null !== (dw = null === (xw = this.getMeta(ww)) || void 0 === xw ? void 0 : xw.id) && void 0 !== dw ? dw : -1
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L566) · [Before (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L566)

```diff
-         return pK ? aK ? XK && gw.has(qw(iK)) ? pK : "*".repeat(pK.length) : AK ? AK(iK, pK, wK) : pK : pK
+         return sw ? Kw ? vw && Nd.has(Id(xw)) ? sw : "*".repeat(sw.length) : ow ? ow(xw, sw, dw) : sw : sw
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L588-L590` → after: `L588-L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L588-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L588-L590) · [Before (L588-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L588-L590)

```diff
-           if (Nw.test(VK) || bw.test(VK)) return `url(${rK}${VK}${rK})`;
-           if (Cw.test(VK)) return `url(${rK}${VK}${rK})`;
-           if ("/" === VK[0]) return `url(${rK}${function(KK){let wK="";return wK=KK.indexOf("//")>-1?KK.split("/").slice(0,3).join("/"):KK.split("/")[0],wK=wK.split("?")[0],wK}(wK)+VK}${rK})`;
+           if (Jd.test(Ow) || pd.test(Ow)) return `url(${Ww}${Ow}${Ww})`;
+           if (Td.test(Ow)) return `url(${Ww}${Ow}${Ww})`;
+           if ("/" === Ow[0]) return `url(${Ww}${function(ww){let dw="";return dw=ww.indexOf("//")>-1?ww.split("/").slice(0,3).join("/"):ww.split("/")[0],dw=dw.split("?")[0],dw}(dw)+Ow}${Ww})`;
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L595) · [Before (L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L595)

```diff
-           return `url(${rK}${QK.join("/")}${rK})`
+           return `url(${Ww}${Sw.join("/")}${Ww})`
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L652-L653` → after: `L652-L653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L652-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L652-L653) · [Before (L652-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L652-L653)

```diff
-                   const XK = aK.toDataURL(iK || "image/webp", null != pK ? pK : .4),
-                     VK = wK.length > XK.length ? XK : wK;
+                   const vw = Kw.toDataURL(xw || "image/webp", null != sw ? sw : .4),
+                     Ow = dw.length > vw.length ? vw : dw;
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L712` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L712) · [Before (L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L712)

```diff
-         }(KK, pK) : "style" === iK ? Dw(pK, zw(KK)) : "object" === wK && "data" === iK ? yw(KK, pK) : pK : yw(KK, pK)
+         }(ww, sw) : "style" === xw ? Ud(sw, ed(ww)) : "object" === dw && "data" === xw ? zd(ww, sw) : sw : zd(ww, sw)
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L742) · [Before (L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L742)

```diff
-               if (aK.closest(`.${wK}`)) return !0
+               if (Kw.closest(`.${dw}`)) return !0
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L805` → after: `L805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L805) · [Before (L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L805)

```diff
-         if (DK >= JK) return ii = !0, wi || (wi = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${JK}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
+         if (iw >= aw) return Kx = !0, sx || (sx = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${aw}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L967` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L967) · [Before (L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L967)

```diff
-                         console.warn(`Cannot inline img src=${pK}! Error: ${KK}`)
+                         console.warn(`Cannot inline img src=${sw}! Error: ${ww}`)
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L987-L990` → after: `L987-L990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L987-L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L987-L990) · [Before (L987-L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L987-L990)

```diff
-                     rr_width: `${wK}px`,
-                     rr_height: `${pK}px`,
-                     rr_left: `${Math.floor(aK+((null===(bK=iK.defaultView)||void 0===bK?void 0:bK.scrollX)||0))}px`,
-                     rr_top: `${Math.floor(AK+((null===(CK=iK.defaultView)||void 0===CK?void 0:CK.scrollY)||0))}px`
+                     rr_width: `${dw}px`,
+                     rr_height: `${sw}px`,
+                     rr_left: `${Math.floor(Kw+((null===(Tw=xw.defaultView)||void 0===Tw?void 0:Tw.scrollX)||0))}px`,
+                     rr_top: `${Math.floor(ow+((null===(Uw=xw.defaultView)||void 0===Uw?void 0:Uw.scrollY)||0))}px`
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1054` → after: `L1054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1054) · [Before (L1054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1054)

```diff
-                     console.warn(`Cannot get CSS styles from text's parentNode. Error: ${wK}`, KK)
+                     console.warn(`Cannot get CSS styles from text's parentNode. Error: ${dw}`, ww)
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1114` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1114) · [Before (L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1114)

```diff
-                 return null !== (wK = null == pK ? void 0 : pK[1]) && void 0 !== wK ? wK : null
+                 return null !== (dw = null == sw ? void 0 : sw[1]) && void 0 !== dw ? dw : null
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1500` → after: `L1500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1500) · [Before (L1500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1500)

```diff
-         return KK ? KK.nodeType === KK.ELEMENT_NODE ? KK : NK.parentElement(KK) : null
+         return ww ? ww.nodeType === ww.ELEMENT_NODE ? ww : pw.parentElement(ww) : null
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1554` → after: `L1554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1554) · [Before (L1554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1554)

```diff
-           return null !== (wK = this.styleIDMap.get(KK)) && void 0 !== wK ? wK : -1
+           return null !== (dw = this.styleIDMap.get(ww)) && void 0 !== dw ? dw : -1
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1586` → after: `L1586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1586) · [Before (L1586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1586)

```diff
-         return "boolean" == typeof iK ? iK : function(KK) {
+         return "boolean" == typeof xw ? xw : function(ww) {
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1631` → after: `L1631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1631) · [Before (L1631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1631)

```diff
-         di = (KK, wK) => `${KK}@${wK}`,
+         jx = (ww, dw) => `${ww}@${dw}`,
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1643` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1643) · [Before (L1643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1643)

```diff
-                 iK = bK() - KK, pK = wK, dK > 0 || OK(iK, null != pK ? pK : CK) || iK > SK.slowestBatchMs && (SK.slowestBatchMs = iK)
+                 xw = Tw() - ww, sw = dw, hw > 0 || jw(xw, null != sw ? sw : Uw) || xw > ew.slowestBatchMs && (ew.slowestBatchMs = xw)
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1815` → after: `L1815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1815) · [Before (L1815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1815)

```diff
-                     XK = null !== (wK = KK.attributeNamespace) && void 0 !== wK ? wK : null;
+                     vw = null !== (dw = ww.attributeNamespace) && void 0 !== dw ? dw : null;
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1820-L1822` → after: `L1820-L1822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1820-L1822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1820-L1822) · [Before (L1820-L1822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1820-L1822)

```diff
-                       if ("http://www.w3.org/1999/xlink" === iK) return `xlink:${wK}`;
-                       if ("http://www.w3.org/XML/1998/namespace" === iK) return `xml:${wK}`;
-                       if ("http://www.w3.org/2000/xmlns/" === iK) return "xmlns" === wK ? wK : `xmlns:${wK}`;
+                       if ("http://www.w3.org/1999/xlink" === xw) return `xlink:${dw}`;
+                       if ("http://www.w3.org/XML/1998/namespace" === xw) return `xml:${dw}`;
+                       if ("http://www.w3.org/2000/xmlns/" === xw) return "xmlns" === dw ? dw : `xmlns:${dw}`;
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1824` → after: `L1824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1824) · [Before (L1824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1824)

```diff
-                       return aK ? `${aK}:${wK}` : wK
+                       return Kw ? `${Kw}:${dw}` : dw
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1864` → after: `L1864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1864) · [Before (L1864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1864)

```diff
-                         pK !== wK.style.getPropertyValue(KK) || aK !== wK.style.getPropertyPriority(KK) ? QK.styleDiff[KK] = "" === aK ? pK : [pK, aK] : QK._unchangedStyles[KK] = [pK, aK]
+                         sw !== dw.style.getPropertyValue(ww) || Kw !== dw.style.getPropertyPriority(ww) ? Sw.styleDiff[ww] = "" === Kw ? sw : [sw, Kw] : Sw._unchangedStyles[ww] = [sw, Kw]
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2066` → after: `L2066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2066) · [Before (L2066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2066)

```diff
-             const UK = `${QK},${WK}`;
+             const Hw = `${Sw},${Cw}`;
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2117` → after: `L2117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2117) · [Before (L2117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2117)

```diff
-         XK = iK.getId("#document" === wK.nodeName ? wK : NK.host(wK));
+         vw = xw.getId("#document" === dw.nodeName ? dw : pw.host(dw));
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2383` → after: `L2383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2383) · [Before (L2383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2383)

```diff
-                 "radio" === RK && cK && tK && iK.querySelectorAll(`input[type="radio"][name="${cK}"]`).forEach((KK => {
+                 "radio" === tw && Mw && Yw && xw.querySelectorAll(`input[type="radio"][name="${Mw}"]`).forEach((ww => {
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2552` → after: `L2552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2552) · [Before (L2552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2552)

```diff
-                 return AK.CSSStyleSheet.prototype.insertRule.apply(this, [`${KK} { ${wK} }`, iK])
+                 return ow.CSSStyleSheet.prototype.insertRule.apply(this, [`${ww} { ${dw} }`, xw])
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2765` → after: `L2765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2765) · [Before (L2765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2765)

```diff
-                   fontSource: "string" == typeof wK ? wK : JSON.stringify(Array.from(new Uint8Array(wK)))
+                   fontSource: "string" == typeof dw ? dw : JSON.stringify(Array.from(new Uint8Array(dw)))
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2813` → after: `L2813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2813) · [Before (L2813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2813)

```diff
-                 bv: VK
+                 Fb: Ow
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2832` → after: `L2832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2832) · [Before (L2832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2832)

```diff
-                   console.warn(`Custom element callback failed for ${wK}`)
+                   console.warn(`Custom element callback failed for ${dw}`)
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2838` → after: `L2838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2838) · [Before (L2838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2838)

```diff
-           for (const wK of KK.plugins) UK(`plugin:${wK.name}`, (() => wK.observer(wK.callback, iK, wK.options)))
+           for (const dw of ww.plugins) Hw(`plugin:${dw.name}`, (() => dw.observer(dw.callback, xw, dw.options)))
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2873` → after: `L2873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2873) · [Before (L2873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2873)

```diff
-             return "number" != typeof wK || 0 > wK ? wK : null !== (pK = (iK || this.getLocalIdToRemoteIdMap(KK)).get(wK)) && void 0 !== pK ? pK : -1
+             return "number" != typeof dw || 0 > dw ? dw : null !== (sw = (xw || this.getLocalIdToRemoteIdMap(ww)).get(dw)) && void 0 !== sw ? sw : -1
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2906` → after: `L2906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2906) · [Before (L2906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2906)

```diff
-             return null !== (wK = null !== (iK = null === (pK = this.attachedIframes.get(KK)) || void 0 === pK ? void 0 : pK.element) && void 0 !== iK ? iK : this.iframeElementsById.get(KK)) && void 0 !== wK ? wK : null
+             return null !== (dw = null !== (xw = null === (sw = this.attachedIframes.get(ww)) || void 0 === sw ? void 0 : sw.element) && void 0 !== xw ? xw : this.iframeElementsById.get(ww)) && void 0 !== dw ? dw : null
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3058` → after: `L3058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3058) · [Before (L3058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3058)

```diff
-                     return wK.data.bv.forEach((wK => {
+                     return dw.data.Fb.forEach((dw => {
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3159` → after: `L3159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3159) · [Before (L3159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3159)

```diff
-             const AK = null !== (iK = null === (aK = NK.host(KK)) || void 0 === aK ? void 0 : aK.ownerDocument) && void 0 !== iK ? iK : wK,
+             const ow = null !== (xw = null === (Kw = pw.host(ww)) || void 0 === Kw ? void 0 : Kw.ownerDocument) && void 0 !== xw ? xw : dw,
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3334` → after: `L3334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3334) · [Before (L3334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3334)

```diff
-                     return wK && "object" == typeof wK ? wK : null
+                     return dw && "object" == typeof dw ? dw : null
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3343` → after: `L3343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3343) · [Before (L3343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3343)

```diff
-                     usage: "number" == typeof AK.usage ? AK.usage | VK : VK
+                     usage: "number" == typeof ow.usage ? ow.usage | Ow : Ow
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3440` → after: `L3440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3440) · [Before (L3440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3440)

```diff
-         console.warn(`[replay] canvas capture: ${KK}`, ...iK)
+         console.warn(`[replay] canvas capture: ${ww}`, ...xw)
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3501` → after: `L3501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3501) · [Before (L3501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3501)

```diff
-               return hp(`disabled because the encode worker did not start. ${Hp}`, KK), void rK()
+               return Es(`disabled because the encode worker did not start. ${ys}`, ww), void Ww()
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3506` → after: `L3506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3506) · [Before (L3506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3506)

```diff
-               vK = !0, hp(`stopped because the encode worker failed. ${Hp}`, KK), cancelAnimationFrame(RK), null === (wK = WK.terminate) || void 0 === wK || wK.call(WK), this.resetFrameDedup = null
+               bw = !0, Es(`stopped because the encode worker failed. ${ys}`, ww), cancelAnimationFrame(tw), null === (dw = Cw.terminate) || void 0 === dw || dw.call(Cw), this.resetFrameDedup = null
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3734` → after: `L3734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3734) · [Before (L3734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3734)

```diff
-         Jp = class {
+         as = class {
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3812` → after: `L3812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3812) · [Before (L3812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3812)

```diff
-                           if (wK.media && "string" == typeof wK.media.mediaText) return `@media ${wK.media.mediaText} {`;
+                           if (dw.media && "string" == typeof dw.media.mediaText) return `@media ${dw.media.mediaText} {`;
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3816` → after: `L3816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3816) · [Before (L3816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3816)

```diff
-                             return `${KK.selectorText} {${iK?" "+iK:""}`
+                             return `${ww.selectorText} {${xw?" "+xw:""}`
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3818` → after: `L3818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3818) · [Before (L3818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3818)

```diff
-                           if ("containerName" in wK) return "string" != typeof wK.containerQuery || wK.containerName && !Rw.test(wK.containerName) ? null : `@container ${wK.containerName?`${wK.containerName} `:""}${wK.containerQuery} {`;
+                           if ("containerName" in dw) return "string" != typeof dw.containerQuery || dw.containerName && !cd.test(dw.containerName) ? null : `@container ${dw.containerName?`${dw.containerName} `:""}${dw.containerQuery} {`;
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3827` → after: `L3827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3827) · [Before (L3827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3827)

```diff
-                             return "" === pK || "Object" === pK || "CSSSupportsRule" === pK ? `@supports ${wK.conditionText} {` : null
+                             return "" === sw || "Object" === sw || "CSSSupportsRule" === sw ? `@supports ${dw.conditionText} {` : null
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3829` → after: `L3829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3829) · [Before (L3829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3829)

```diff
-                           return "string" == typeof wK.name ? "keyText" in wK.cssRules[0] ? Rw.test(wK.name) ? `@keyframes ${wK.name} {` : null : "" === wK.name ? "@layer {" : Pw.test(wK.name) ? `@layer ${wK.name} {` : null : null
+                           return "string" == typeof dw.name ? "keyText" in dw.cssRules[0] ? cd.test(dw.name) ? `@keyframes ${dw.name} {` : null : "" === dw.name ? "@layer {" : Md.test(dw.name) ? `@layer ${dw.name} {` : null : null
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3913` → after: `L3913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3913) · [Before (L3913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3913)

```diff
-                     let XK = KK > 0 ? KK : 1;
+                     let vw = ww > 0 ? ww : 1;
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3942` → after: `L3942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3942) · [Before (L3942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3942)

```diff
-                   text: () => iK ? pK : null,
+                   text: () => xw ? sw : null,
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3981` → after: `L3981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3981) · [Before (L3981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3981)

```diff
-                   WK && this.pendingDeferredSheets.delete(XK), OK(UK = bK() - rK, null != (vK = QK) ? vK : CK) || (mK.totalMs += UK, UK > mK.slowestSliceMs && (mK.slowestSliceMs = UK))
+                   Cw && this.pendingDeferredSheets.delete(vw), jw(Hw = Tw() - Ww, null != (bw = Sw) ? bw : Uw) || (Gw.totalMs += Hw, Hw > Gw.slowestSliceMs && (Gw.slowestSliceMs = Hw))
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4187` → after: `L4187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4187) · [Before (L4187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4187)

```diff
-           } : void 0 !== uK ? uK : {
+           } : void 0 !== Vw ? Vw : {
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4259` → after: `L4259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4259) · [Before (L4259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4259)

```diff
-           vw = new Jp({
+           md = new as({
```

#### 60. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4712` → after: `L4712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4712) · [Before (L4712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4712)

```diff
-                 AK = null !== (KK = null !== (wK = null !== (iK = null !== (pK = aK.fullscreenElement) && void 0 !== pK ? pK : aK.webkitFullscreenElement) && void 0 !== iK ? iK : aK.mozFullScreenElement) && void 0 !== wK ? wK : aK.msFullscreenElement) && void 0 !== KK ? KK : null … [truncated]
+                 ow = null !== (ww = null !== (dw = null !== (xw = null !== (sw = Kw.fullscreenElement) && void 0 !== sw ? sw : Kw.webkitFullscreenElement) && void 0 !== xw ? xw : Kw.mozFullScreenElement) && void 0 !== dw ? dw : Kw.msFullscreenElement) && void 0 !== ww ? ww : null … [truncated]
```

#### 61. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4765` → after: `L4765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4765) · [Before (L4765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4765)

```diff
-       new RegExp(`^${Zp.source}`, "i"), new RegExp(Zp.source, "gi"), "0".repeat(32), "0".repeat(16);
+       new RegExp(`^${Qs.source}`, "i"), new RegExp(Qs.source, "gi"), "0".repeat(32), "0".repeat(16);
```

#### 62. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4788` → after: `L4788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4788) · [Before (L4788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4788)

```diff
-           return "symbol" == yp(wK) ? wK : wK + ""
+           return "symbol" == zs(dw) ? dw : dw + ""
```

#### 63. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4804` → after: `L4804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4804) · [Before (L4804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4804)

```diff
-             return this.functionName ? `${this.functionName} (${this.fileName}:${KK}:${wK})` : `${this.fileName}:${KK}:${wK}`
+             return this.functionName ? `${this.functionName} (${this.fileName}:${ww}:${dw})` : `${this.fileName}:${ww}:${dw}`
```

#### 64. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4817` → after: `L4817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4817) · [Before (L4817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4817)

```diff
-             if (!wK) throw new Error(`Cannot parse given url: ${KK}`);
+             if (!dw) throw new Error(`Cannot parse given url: ${ww}`);
```

#### 65. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4919` → after: `L4919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4919) · [Before (L4919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4919)

```diff
-           aK.length > 1 && (iK += `:eq(${aK.indexOf(KK)})`), wK = iK + (wK ? ">" + wK : ""), KK = pK
+           Kw.length > 1 && (xw += `:eq(${Kw.indexOf(ww)})`), dw = xw + (dw ? ">" + dw : ""), ww = sw
```

#### 66. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4957` → after: `L4957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4957) · [Before (L4957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4957)

```diff
-             return iK.stringLengthLimit && wK.length > iK.stringLengthLimit && (wK = `${wK.slice(0,iK.stringLengthLimit)}...`), wK
+             return xw.stringLengthLimit && dw.length > xw.stringLengthLimit && (dw = `${dw.slice(0,xw.stringLengthLimit)}...`), dw
```

#### 67. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5002` → after: `L5002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5002) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5002) · [Before (L5002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5002)

```diff
-             wK.reason instanceof Error ? (iK = wK.reason, aK = [Ka(`Uncaught (in promise) ${iK.name}: ${iK.message}`, pK.stringifyOptions)]) : (iK = new Error, aK = [Ka("Uncaught (in promise)", pK.stringifyOptions), Ka(wK.reason, pK.stringifyOptions)]), KK({
+             dw.reason instanceof Error ? (xw = dw.reason, Kw = [xK(`Uncaught (in promise) ${xw.name}: ${xw.message}`, sw.stringifyOptions)]) : (xw = new Error, Kw = [xK("Uncaught (in promise)", sw.stringifyOptions), xK(dw.reason, sw.stringifyOptions)]), ww({
```

#### 68. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5064` → after: `L5064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5064) · [Before (L5064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5064)

```diff
-                   return "function" == typeof KK ? null !== (wK = KK.__rrweb_layer__) && void 0 !== wK ? wK : KK.__posthog_layer__ : void 0
+                   return "function" == typeof ww ? null !== (dw = ww.__rrweb_layer__) && void 0 !== dw ? dw : ww.__posthog_layer__ : void 0
```

#### 69. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5086` → after: `L5086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5086) · [Before (L5086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5086)

```diff
-       const ra = null != pa ? pa : {},
+       const CK = null != oK ? oK : {},
```

#### 70. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5104` → after: `L5104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5104) · [Before (L5104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5104)

```diff
-         return wK > iK && (pK.warn("min cannot be greater than max."), wK = iK), ua(KK) ? KK > iK ? (pK.warn(" cannot be  greater than max: " + iK + ". Using max value instead."), iK) : wK > KK ? (pK.warn(" cannot be less than min: " + wK + ". Using min value instead."), wK) : KK … [truncated]
+         return dw > xw && (sw.warn("min cannot be greater than max."), dw = xw), IK(ww) ? ww > xw ? (sw.warn(" cannot be  greater than max: " + xw + ". Using max value instead."), xw) : dw > ww ? (sw.warn(" cannot be less than min: " + dw + ". Using min value instead."), dw) : ww … [truncated]
```

#### 71. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5146` → after: `L5146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5146) · [Before (L5146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5146)

```diff
-           }(Ha, `Native gzip produced invalid output: ${KK}`)
+           }(JK, `Native gzip produced invalid output: ${ww}`)
```

#### 72. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5245` → after: `L5245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5245) · [Before (L5245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5245)

```diff
-               iK.error(`You must initialize PostHog before calling ${KK}`)
+               xw.error(`You must initialize PostHog before calling ${ww}`)
```

#### 73. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5247` → after: `L5247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5247) · [Before (L5247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5247)

```diff
-             createLogger: (wK, iK) => Oa(`${KK} ${wK}`, iK)
+             createLogger: (dw, xw) => hK(`${ww} ${dw}`, xw)
```

#### 74. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5266` → after: `L5266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5266) · [Before (L5266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5266)

```diff
-         } = null != pK ? pK : {};
+         } = null != sw ? sw : {};
```

#### 75. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5280` → after: `L5280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5280) · [Before (L5280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5280)

```diff
-           if (sa(KK)) return null !== (wK = KK.__posthog_layer__) && void 0 !== wK ? wK : KK.__rrweb_layer__
+           if (YK(ww)) return null !== (dw = ww.__posthog_layer__) && void 0 !== dw ? dw : ww.__rrweb_layer__
```

#### 76. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5347` → after: `L5347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5347) · [Before (L5347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5347)

```diff
-             return Ra(KK) && KK ? KK : wK
+             return MK(ww) && ww ? ww : dw
```

#### 77. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5374` → after: `L5374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5374) · [Before (L5374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5374)

```diff
-         return Math.min(wA, null !== (wK = KK.payloadSizeLimitBytes) && void 0 !== wK ? wK : wA)
+         return Math.min(Ko, null !== (dw = ww.payloadSizeLimitBytes) && void 0 !== dw ? dw : Ko)
```

#### 78. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5406` → after: `L5406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5406) · [Before (L5406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5406)

```diff
-         return Ra(aK) && (aK = parseInt(aK)), aK > iK ? `[SessionRecording] ${pK} body too large to record (${aK} bytes)` : KK
+         return MK(Kw) && (Kw = parseInt(Kw)), Kw > xw ? `[SessionRecording] ${sw} body too large to record (${Kw} bytes)` : ww
```

#### 79. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5506` → after: `L5506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5506) · [Before (L5506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5506)

```diff
-         return Ya(XK) ? XK : AK(XK)
+         return NK(vw) ? vw : ow(vw)
```

#### 80. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5608` → after: `L5608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5608) · [Before (L5608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5608)

```diff
-         return `${CA}: ${KK}`
+         return `${ao}: ${ww}`
```

#### 81. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5612` → after: `L5612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5612) · [Before (L5612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5612)

```diff
-         return `[SessionReplay] Body too large to record (> ${KK} bytes)`
+         return `[SessionReplay] Body too large to record (> ${ww} bytes)`
```

#### 82. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5739` → after: `L5739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5739) · [Before (L5739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5739)

```diff
-             if (AK && XK) return `Content-Type ${AK} is not supported`;
+             if (ow && vw) return `Content-Type ${ow} is not supported`;
```

#### 83. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6110` → after: `L6110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6110) · [Before (L6110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6110)

```diff
-         return 0 === wK ? tX : (null == KK ? void 0 : KK.get_property(iK ? pK + iK : aK)) === AK ? sX : jX
+         return 0 === dw ? nv : (null == ww ? void 0 : ww.get_property(xw ? sw + xw : Kw)) === ow ? cv : Mv
```

#### 84. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6116` → after: `L6116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6116) · [Before (L6116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6116)

```diff
-           return "regex" === wK.matching && (null !== (pK = null == iK ? void 0 : iK.get(wK.url)) && void 0 !== pK ? pK : new RegExp(wK.url)).test(KK)
+           return "regex" === dw.matching && (null !== (sw = null == xw ? void 0 : xw.get(dw.url)) && void 0 !== sw ? sw : new RegExp(dw.url)).test(ww)
```

#### 85. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6121` → after: `L6121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6121) · [Before (L6121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6121)

```diff
-         return KK.includes("trigger_activated") ? sX : KK.includes("trigger_pending") ? jX : tX
+         return ww.includes("trigger_activated") ? cv : ww.includes("trigger_pending") ? Mv : nv
```

#### 86. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6268` → after: `L6268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6268) · [Before (L6268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6268)

```diff
-                   AK = Ya(wK) ? !0 === wK : iK ? wK === iK : !!wK
+                   ow = NK(dw) ? !0 === dw : xw ? dw === xw : !!dw
```

#### 87. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6381` → after: `L6381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6381) · [Before (L6381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6381)

```diff
-         return wK ? rX : "trigger_activated" === iK ? QX : "trigger_pending" === iK ? WX : !1 === KK.isSampled ? VX : QX
+         return dw ? bv : "trigger_activated" === xw ? mv : "trigger_pending" === xw ? Dv : !1 === ww.isSampled ? Hv : mv
```

#### 88. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6392` → after: `L6392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6392) · [Before (L6392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6392)

```diff
-         return iK && "trigger_pending" === wK ? WX : iK && "trigger_disabled" === wK || pK && !KK.isSampled ? VX : !0 === KK.isSampled ? rX : QX
+         return xw && "trigger_pending" === dw ? Dv : xw && "trigger_disabled" === dw || sw && !ww.isSampled ? Hv : !0 === ww.isSampled ? bv : mv
```

#### 89. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6520` → after: `L6520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6520) · [Before (L6520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6520)

```diff
-           var pK = new(KK instanceof fX ? fX : KK instanceof eX ? eX : dX)(iK - wK);
+           var sw = new(ww instanceof lv ? lv : ww instanceof kv ? kv : rv)(xw - dw);
```

#### 90. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6698` → after: `L6698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6698) · [Before (L6698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6698)

```diff
-             return (null !== (wK = null === (iK = KK.removes) || void 0 === iK ? void 0 : iK.length) && void 0 !== wK ? wK : 0) + (null !== (pK = null === (aK = KK.attributes) || void 0 === aK ? void 0 : aK.length) && void 0 !== pK ? pK : 0) + (null !== (AK = null === (XK = KK.te … [truncated]
+             return (null !== (dw = null === (xw = ww.removes) || void 0 === xw ? void 0 : xw.length) && void 0 !== dw ? dw : 0) + (null !== (sw = null === (Kw = ww.attributes) || void 0 === Kw ? void 0 : Kw.length) && void 0 !== sw ? sw : 0) + (null !== (ow = null === (vw = ww.te … [truncated]
```

#### 91. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6728-L6729` → after: `L6728-L6729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6728-L6729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6728-L6729) · [Before (L6728-L6729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6728-L6729)

```diff
-             bucketSize: null !== (iK = this.it.bucketSize) && void 0 !== iK ? iK : 100,
-             refillRate: null !== (pK = this.it.refillRate) && void 0 !== pK ? pK : 10,
+             bucketSize: null !== (xw = this.it.bucketSize) && void 0 !== xw ? xw : 100,
+             refillRate: null !== (sw = this.it.refillRate) && void 0 !== sw ? sw : 10,
```

#### 92. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6733` → after: `L6733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6733) · [Before (L6733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6733)

```diff
-           }), this.dt = null !== (aK = this.it.bytesBucketSize) && void 0 !== aK ? aK : 0, this.ht = null !== (AK = this.it.bytesRefillRate) && void 0 !== AK ? AK : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
+           }), this.dt = null !== (Kw = this.it.bytesBucketSize) && void 0 !== Kw ? Kw : 0, this.ht = null !== (ow = this.it.bytesRefillRate) && void 0 !== ow ? ow : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
```

#### 93. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6735` → after: `L6735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6735) · [Before (L6735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6735)

```diff
-           this.xt = ua(XK) && Number.isFinite(XK) && XK > 0 ? XK : 3e5
+           this.xt = IK(vw) && Number.isFinite(vw) && vw > 0 ? vw : 3e5
```

#### 94. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6858` → after: `L6858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6858) · [Before (L6858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6858)

```diff
-           const pK = "person" === KK.type ? iK : wK,
+           const sw = "person" === ww.type ? xw : dw,
```

#### 95. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6869` → after: `L6869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6869) · [Before (L6869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6869)

```diff
-         return wK ? KK : "!" + KK
+         return dw ? ww : "!" + ww
```

#### 96. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6904` → after: `L6904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6904) · [Before (L6904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6904)

```diff
-             return ua(iK) ? iK : null
+             return IK(xw) ? xw : null
```

#### 97. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6930` → after: `L6930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6930) · [Before (L6930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6930)

```diff
-             WK && (UK ? this.qt("sampled") : HV.warn(`Sample rate (${iK}) has determined that this sessionId (${KK}) will not be sent to the server.`)), null === (wK = this._instance.persistence) || void 0 === wK || wK.register({
+             Cw && (Hw ? this.qt("sampled") : TO.warn(`Sample rate (${xw}) has determined that this sessionId (${ww}) will not be sent to the server.`)), null === (dw = this._instance.persistence) || void 0 === dw || dw.register({
```

#### 98. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7008` → after: `L7008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7008) · [Before (L7008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7008)

```diff
-               return aK ? rX : pK ? WX : VX
+               return Kw ? bv : sw ? Dv : Hv
```

#### 99. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7069` → after: `L7069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7069) · [Before (L7069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7069)

```diff
-                 QK = "string" == typeof wK && wK !== KK, WK = ua(iK) && iK !== AK, rK = wK === KK && ua(iK) && iK === AK && Ya(pK) ? pK : null
+                 Sw = "string" == typeof dw && dw !== ww, Cw = IK(xw) && xw !== ow, Ww = dw === ww && IK(xw) && xw === ow && NK(sw) ? sw : null
```

#### 100. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7125` → after: `L7125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7125) · [Before (L7125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7125)

```diff
-             return this.Gt.flatMap((wK => "trigger_pending" !== wK.triggerStatusNoSideEffects(KK) ? [] : wK.getPendingTriggerConditions(KK).map((KK => `trigger group "${wK.group.name}": ${KK}`))))
+             return this.Gt.flatMap((dw => "trigger_pending" !== dw.triggerStatusNoSideEffects(ww) ? [] : dw.getPendingTriggerConditions(ww).map((ww => `trigger group "${dw.group.name}": ${ww}`))))
```

#### 101. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7280` → after: `L7280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7280) · [Before (L7280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7280)

```diff
-           aK = 0 > pK ? iK : iK.slice(pK + 1);
+           Kw = 0 > sw ? xw : xw.slice(sw + 1);
```

#### 102. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7282` → after: `L7282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7282) · [Before (L7282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7282)

```diff
-           return wK(aK) ? aK : void 0
+           return dw(Kw) ? Kw : void 0
```

#### 103. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7306` → after: `L7306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7306) · [Before (L7306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7306)

```diff
-           return aK.length ? aK : void 0
+           return Kw.length ? Kw : void 0
```

#### 104. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7318` → after: `L7318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7318) · [Before (L7318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7318)

```diff
-               iK = "string" == typeof KK ? [KK] : va(KK) ? KK : [],
+               xw = "string" == typeof ww ? [ww] : DK(ww) ? ww : [],
```

#### 105. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7330` → after: `L7330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7330) · [Before (L7330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7330)

```diff
-           const pK = "@type" === QK ? AK.length ? "string" == typeof aK ? AK[0] : AK : void 0 : "@id" === QK ? TV(yV(KK, QK), wK) : mV(yV(KK, QK), iK.maskUrl);
+           const sw = "@type" === Sw ? ow.length ? "string" == typeof Kw ? ow[0] : ow : void 0 : "@id" === Sw ? BO(GO(ww, Sw), dw) : XO(GO(ww, Sw), xw.maskUrl);
```

#### 106. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7348` → after: `L7348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7348) · [Before (L7348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7348)

```diff
-         return ta(rK) || EV(VK, "@graph", rK), Object.keys(VK).length ? VK : null
+         return cK(Ww) || gO(Ow, "@graph", Ww), Object.keys(Ow).length ? Ow : null
```

#### 107. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7534` → after: `L7534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7534) · [Before (L7534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7534)

```diff
-         return va(KK) && 0 === KK.length ? (sr = null !== (wK = sr) && void 0 !== wK ? wK : Wr([]), sr) : Wr(KK)
+         return DK(ww) && 0 === ww.length ? (cW = null !== (dw = cW) && void 0 !== dw ? dw : DW([]), cW) : DW(ww)
```

#### 108. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7544` → after: `L7544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7544) · [Before (L7544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7544)

```diff
-           return va(KK) && 0 === KK.length ? sr || (jr = null !== (wK = jr) && void 0 !== wK ? wK : Ur([]).then((KK => (sr = KK, KK))).catch((KK => {
+           return DK(ww) && 0 === ww.length ? cW || (MW = null !== (dw = MW) && void 0 !== dw ? dw : YW([]).then((ww => (cW = ww, ww))).catch((ww => {
```

#### 109. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7665` → after: `L7665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7665) · [Before (L7665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7665)

```diff
-           return ua(wK) ? wK : null
+           return IK(dw) ? dw : null
```

#### 110. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7669` → after: `L7669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7669) · [Before (L7669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7669)

```diff
-           return null !== (KK = null === (wK = this.re) || void 0 === wK ? void 0 : wK.getMinimumDuration(this.sessionId)) && void 0 !== KK ? KK : null
+           return null !== (ww = null === (dw = this.re) || void 0 === dw ? void 0 : dw.getMinimumDuration(this.sessionId)) && void 0 !== ww ? ww : null
```

#### 111. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7712` → after: `L7712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7712) · [Before (L7712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7712)

```diff
-             return ua(iK) && ua(pK) ? pK - iK : null
+             return IK(xw) && IK(sw) ? sw - xw : null
```

#### 112. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7757-L7760` → after: `L7757-L7760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7757-L7760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7757-L7760) · [Before (L7757-L7760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7757-L7760)

```diff
-             UK = null !== (AK = null == WK ? void 0 : WK.maskAllInputs) && void 0 !== AK ? AK : null == QK ? void 0 : QK.maskAllInputs,
-             vK = null !== (XK = null == WK ? void 0 : WK.maskTextSelector) && void 0 !== XK ? XK : null == QK ? void 0 : QK.maskTextSelector,
-             sK = null !== (VK = null == WK ? void 0 : WK.blockSelector) && void 0 !== VK ? VK : null == QK ? void 0 : QK.blockSelector,
-             jK = null !== (rK = null == WK ? void 0 : WK.maskAllElementAttributes) && void 0 !== rK ? rK : null == QK ? void 0 : QK.maskAllElementAttributes;
+             Hw = null !== (ow = null == Cw ? void 0 : Cw.maskAllInputs) && void 0 !== ow ? ow : null == Sw ? void 0 : Sw.maskAllInputs,
+             bw = null !== (vw = null == Cw ? void 0 : Cw.maskTextSelector) && void 0 !== vw ? vw : null == Sw ? void 0 : Sw.maskTextSelector,
+             mw = null !== (Ow = null == Cw ? void 0 : Cw.blockSelector) && void 0 !== Ow ? Ow : null == Sw ? void 0 : Sw.blockSelector,
+             Dw = null !== (Ww = null == Cw ? void 0 : Cw.maskAllElementAttributes) && void 0 !== Ww ? Ww : null == Sw ? void 0 : Sw.maskAllElementAttributes;
```

#### 113. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7797-L7799` → after: `L7797-L7799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7797-L7799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7797-L7799) · [Before (L7797-L7799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7797-L7799)

```diff
-             QK = null !== (wK = null !== (iK = null == VK ? void 0 : VK.recordCanvas) && void 0 !== iK ? iK : null == rK ? void 0 : rK.enabled) && void 0 !== wK && wK,
-             WK = null !== (pK = null !== (aK = null == VK ? void 0 : VK.canvasFps) && void 0 !== aK ? aK : null == rK ? void 0 : rK.fps) && void 0 !== pK ? pK : 4;
-           let UK = null !== (AK = null !== (XK = null == VK ? void 0 : VK.canvasQuality) && void 0 !== XK ? XK : null == rK ? void 0 : rK.quality) && void 0 !== AK ? AK : .4;
+             Sw = null !== (dw = null !== (xw = null == Ow ? void 0 : Ow.recordCanvas) && void 0 !== xw ? xw : null == Ww ? void 0 : Ww.enabled) && void 0 !== dw && dw,
+             Cw = null !== (sw = null !== (Kw = null == Ow ? void 0 : Ow.canvasFps) && void 0 !== Kw ? Kw : null == Ww ? void 0 : Ww.fps) && void 0 !== sw ? sw : 4;
+           let Hw = null !== (ow = null !== (vw = null == Ow ? void 0 : Ow.canvasQuality) && void 0 !== vw ? vw : null == Ww ? void 0 : Ww.quality) && void 0 !== ow ? ow : .4;
```

#### 114. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7814` → after: `L7814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7814) · [Before (L7814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7814)

```diff
-           return null != iK ? iK : wK
+           return null != xw ? xw : dw
```

#### 115. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7827` → after: `L7827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7827) · [Before (L7827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7827)

```diff
-             QK = !!(Ya(VK) ? VK : rK);
+             Sw = !!(NK(Ow) ? Ow : Ww);
```

#### 116. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7873` → after: `L7873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7873) · [Before (L7873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7873)

```diff
-                   return !iK && wK.isInitial ? iK : pK(pK({}, wK), {}, {
+                   return !xw && dw.isInitial ? xw : sw(sw({}, dw), {}, {
```

#### 117. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7891` → after: `L7891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7891) · [Before (L7891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7891)

```diff
-                   return Pa(XK) && AK ? (UA.add(AK), AK) : null != XK ? XK : void 0
+                   return VK(vw) && ow ? (Do.add(ow), ow) : null != vw ? vw : void 0
```

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7937` → after: `L7937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7937) · [Before (L7937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7937)

```diff
-             return null !== (iK = null == pK ? void 0 : pK.name) && void 0 !== iK ? iK : null == pK ? void 0 : pK.url
+             return null !== (xw = null == sw ? void 0 : sw.name) && void 0 !== xw ? xw : null == sw ? void 0 : sw.url
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8007` → after: `L8007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8007) · [Before (L8007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8007)

```diff
-             return ua(KK) && Number.isFinite(KK) && KK >= 1e3 && 36e5 >= KK ? KK : 6e4
+             return IK(ww) && Number.isFinite(ww) && ww >= 1e3 && 36e5 >= ww ? ww : 6e4
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8009` → after: `L8009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8009) · [Before (L8009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8009)

```diff
-           return null !== (wK = null === (iK = this._instance.config.session_recording) || void 0 === iK ? void 0 : iK.full_snapshot_interval_millis) && void 0 !== wK ? wK : 3e5
+           return null !== (dw = null === (xw = this._instance.config.session_recording) || void 0 === xw ? void 0 : xw.full_snapshot_interval_millis) && void 0 !== dw ? dw : 3e5
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8039` → after: `L8039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8039) · [Before (L8039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8039)

```diff
-               const iK = "url" === KK ? mA : TA;
+               const xw = "url" === ww ? Xo : Bo;
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8058` → after: `L8058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8058) · [Before (L8058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8058)

```diff
-             wK = ja(KK) ? KK : JSON.parse(KK)
+             dw = tK(ww) ? ww : JSON.parse(ww)
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8064` → after: `L8064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8064) · [Before (L8064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8064)

```diff
-             const pK = null !== (iK = wK.cache_timestamp) && void 0 !== iK ? iK : Date.now();
+             const sw = null !== (xw = dw.cache_timestamp) && void 0 !== xw ? xw : Date.now();
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8186-L8187` → after: `L8186-L8187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8186-L8187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8186-L8187) · [Before (L8186-L8187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8186-L8187)

```diff
-           const iK = `${this.sessionId}:${KK}`;
-           iK !== this.Vn && (this.Vn = iK, ar.info(`holding buffer: ${KK}. nothing is uploaded until the user interacts with the page`))
+           const xw = `${this.sessionId}:${ww}`;
+           xw !== this.Vn && (this.Vn = xw, WW.info(`holding buffer: ${ww}. nothing is uploaded until the user interacts with the page`))
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8342-L8343` → after: `L8342-L8343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8342-L8343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8342-L8343) · [Before (L8342-L8343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8342-L8343)

```diff
-           const uK = null !== (pK = null !== (aK = null !== (AK = null == RK ? void 0 : RK.currentSessionId) && void 0 !== AK ? AK : null == cK ? void 0 : cK.nextSessionId) && void 0 !== aK ? aK : null == PK ? void 0 : PK.sessionId) && void 0 !== pK ? pK : this.Xt,
-             YK = null !== (XK = null !== (VK = null !== (rK = null == RK ? void 0 : RK.currentWindowId) && void 0 !== rK ? rK : null == cK ? void 0 : cK.nextWindowId) && void 0 !== VK ? VK : null == PK ? void 0 : PK.windowId) && void 0 !== XK ? XK : this.je;
+           const Vw = null !== (sw = null !== (Kw = null !== (ow = null == tw ? void 0 : tw.currentSessionId) && void 0 !== ow ? ow : null == Mw ? void 0 : Mw.nextSessionId) && void 0 !== Kw ? Kw : null == nw ? void 0 : nw.sessionId) && void 0 !== sw ? sw : this.Xt,
+             Iw = null !== (vw = null !== (Ow = null !== (Ww = null == tw ? void 0 : tw.currentWindowId) && void 0 !== Ww ? Ww : null == Mw ? void 0 : Mw.nextWindowId) && void 0 !== Ow ? Ow : null == nw ? void 0 : nw.windowId) && void 0 !== vw ? vw : this.je;
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8436` → after: `L8436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8436) · [Before (L8436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8436)

```diff
-           return null !== (KK = null === (wK = this.re) || void 0 === wK ? void 0 : wK.getPendingTriggerConditions(this.sessionId)) && void 0 !== KK ? KK : []
+           return null !== (ww = null === (dw = this.re) || void 0 === dw ? void 0 : dw.getPendingTriggerConditions(this.sessionId)) && void 0 !== ww ? ww : []
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8447` → after: `L8447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8447) · [Before (L8447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8447)

```diff
-             pK = `${this.sessionId}:${iK}`;
+             sw = `${this.sessionId}:${xw}`;
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8450` → after: `L8450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8450) · [Before (L8450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8450)

```diff
-           }), ar.info(`buffering: ${iK}`))
+           }), WW.info(`buffering: ${xw}`))
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8649` → after: `L8649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8649) · [Before (L8649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8649)

```diff
-             const KK = null != UK ? UK : {},
+             const ww = null != Hw ? Hw : {},
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8671` → after: `L8671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8671) · [Before (L8671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8671)

```diff
-                 return null !== (pK = iK(KK)) && void 0 !== pK ? pK : null
+                 return null !== (sw = xw(ww)) && void 0 !== sw ? sw : null
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8676` → after: `L8676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8676) · [Before (L8676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8676)

```diff
-           }), this.ln && (wK.maskAllInputs = null === (aK = this.ln.maskAllInputs) || void 0 === aK || aK, wK.maskTextSelector = null !== (AK = this.ln.maskTextSelector) && void 0 !== AK ? AK : void 0, wK.blockSelector = null !== (XK = this.ln.blockSelector) && void 0 !== XK ? XK … [truncated]
+           }), this.ln && (dw.maskAllInputs = null === (Kw = this.ln.maskAllInputs) || void 0 === Kw || Kw, dw.maskTextSelector = null !== (ow = this.ln.maskTextSelector) && void 0 !== ow ? ow : void 0, dw.blockSelector = null !== (vw = this.ln.blockSelector) && void 0 !== vw ? vw … [truncated]
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8679` → after: `L8679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8679) · [Before (L8679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8679)

```diff
-           this.Bn = null !== (KK = this.Bn) && void 0 !== KK ? KK : new jV(rK, {
+           this.Bn = null !== (ww = this.Bn) && void 0 !== ww ? ww : new MO(Ww, {
```

#### 133. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8683` → after: `L8683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8683) · [Before (L8683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8683)

```diff
-               const iK = `Too many mutations on node '${KK}'. Rate limiting. This could be due to SVG animations or something similar`;
+               const xw = `Too many mutations on node '${ww}'. Rate limiting. This could be due to SVG animations or something similar`;
```

#### 134. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8713` → after: `L8713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8713) · [Before (L8713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8713)

```diff
-                 return wK.maskAllElementAttributes || wK.maskAttributeFn || (null == iK ? void 0 : iK.length) && !iK.includes("id") ? dV : iK => {
+                 return dw.maskAllElementAttributes || dw.maskAttributeFn || (null == xw ? void 0 : xw.length) && !xw.includes("id") ? rO : xw => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (49qi7v.a32b8f7a → damc28.c01b215b)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (162 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L4)

```diff
-   43181: (KK, wK, iK) => {
+   43228: (ww, dw, xw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L45-L48` → after: `L45-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L45-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L45-L48) · [Before (L45-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L45-L48)

```diff
-     var XK = iK(6341),
-       VK = iK(1794),
-       rK = iK(29),
-       QK = iK(39774);
+     var vw = xw(6292),
+       Ow = xw(1851),
+       Ww = xw(17),
+       Sw = xw(39856);
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L68) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L68)

```diff
-       return KK.type === XK.d.IncrementalSnapshot ? null === (wK = KK.data) || void 0 === wK ? void 0 : wK.source : void 0
+       return ww.type === vw.e.IncrementalSnapshot ? null === (dw = ww.data) || void 0 === dw ? void 0 : dw.source : void 0
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L82) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L82)

```diff
-           return sK.includes(RK(KK)) || KK.type === XK.d.Custom && (null === (wK = KK.data) || void 0 === wK ? void 0 : wK.tag) === XK.n.active
+           return mw.includes(tw(ww)) || ww.type === vw.e.Custom && (null === (dw = ww.data) || void 0 === dw ? void 0 : dw.tag) === vw.q.active
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L87) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L87)

```diff
-           if (KK.type === XK.d.Custom && "$json_ld" === (null === iK || void 0 === iK ? void 0 : iK.tag)) return;
+           if (ww.type === vw.e.Custom && "$json_ld" === (null === xw || void 0 === xw ? void 0 : xw.tag)) return;
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L94) · [Before (L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L94)

```diff
-         if (KK.type === XK.d.Plugin && "rrweb/console@1" === (null === pK || void 0 === pK ? void 0 : pK.plugin)) {
+         if (ww.type === vw.e.Plugin && "rrweb/console@1" === (null === sw || void 0 === sw ? void 0 : sw.plugin)) {
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L118-L119` → after: `L118-L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L118-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L118-L119) · [Before (L118-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L118-L119)

```diff
-         const wK = KK.slice(0, QK.m);
-         this.firstUrl ??= wK, this.urls.size < QK.l && !this.urls.has(wK) && this.urlsLength + wK.length <= QK.h && (this.urls.add(wK), this.urlsLength += wK.length)
+         const dw = ww.slice(0, Sw.l);
+         this.firstUrl ??= dw, this.urls.size < Sw.j && !this.urls.has(dw) && this.urlsLength + dw.length <= Sw.h && (this.urls.add(dw), this.urlsLength += dw.length)
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L132) · [Before (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L132)

```diff
-           if (aK = wK ? KK : aK, VK) null !== (AK = pK) && void 0 !== AK && AK.isActive && (iK += Math.max(1, pK.end - pK.start)), pK = {
+           if (Kw = dw ? ww : Kw, Ow) null !== (ow = sw) && void 0 !== ow && ow.isActive && (xw += Math.max(1, sw.end - sw.start)), sw = {
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L142) · [Before (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L142)

```diff
-     const PK = QK.f / 3;
+     const nw = Sw.g / 3;
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L164) · [Before (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L164)

```diff
-           !this.isEmpty && this.chars + aK.length > this.chunkChars && (pK.push(this.finish()), AK = !1), AK || (this.counter.addMessage(), AK = !0), this.counter.addEvent(KK), this.lines.push(aK), this.chars += aK.length, this.startMs = Math.min(this.startMs, KK.timestamp), this … [truncated]
+           !this.isEmpty && this.chars + Kw.length > this.chunkChars && (sw.push(this.finish()), ow = !1), ow || (this.counter.addMessage(), ow = !0), this.counter.addEvent(ww), this.lines.push(Kw), this.chars += Kw.length, this.startMs = Math.min(this.startMs, ww.timestamp), this … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L240) · [Before (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L240)

```diff
-       return XK.byteLength > QK.b || VK > QK.f ? (console.warn(`Session replay: dropped a ${VK}-byte page recording chunk, over the size limits`), null) : {
+       return vw.byteLength > Sw.e || Ow > Sw.g ? (console.warn(`Session replay: dropped a ${Ow}-byte page recording chunk, over the size limits`), null) : {
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L248` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L248) · [Before (L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L248)

```diff
-     var IK = iK(43183);
+     var yw = xw(43230);
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L292` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L292) · [Before (L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L292)

```diff
-               return wK.length <= QK.f || (console.warn(`Session replay: dropped a page recording chunk of ${wK.length} characters, over the size limits`), !1)
+               return dw.length <= Sw.g || (console.warn(`Session replay: dropped a page recording chunk of ${dw.length} characters, over the size limits`), !1)
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L326` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L326) · [Before (L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L326)

```diff
-           KK.packed ??= (0, IK.b)(KK.text.text)
+           ww.packed ??= (0, yw.c)(ww.text.text)
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L377-L385` → after: `L377-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L377-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L377-L385) · [Before (L377-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L377-L385)

```diff
-     var HK = iK(43201),
-       hK = iK(43219),
-       NK = iK(6843),
-       bK = iK(43205),
-       CK = iK(10454),
-       DK = iK(43212),
-       JK = iK(43229),
-       MK = iK(43234),
-       OK = iK(43242);
+     var fw = xw(43249),
+       Jw = xw(43270),
+       pw = xw(6768),
+       Tw = xw(43257),
+       Uw = xw(10262),
+       iw = xw(43264),
+       aw = xw(43282),
+       Aw = xw(43291),
+       jw = xw(43298);
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L403` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L403) · [Before (L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L403)

```diff
-         const aK = Math.round((0, bK.e)());
+         const Kw = Math.round((0, Tw.c)());
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L430` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L430) · [Before (L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L430)

```diff
-         KK > (null !== (iK = null === (pK = this.manifest.still) || void 0 === pK ? void 0 : pK.atMs) && void 0 !== iK ? iK : -1 / 0) && (this.manifest.still = {
+         ww > (null !== (xw = null === (sw = this.manifest.still) || void 0 === sw ? void 0 : sw.atMs) && void 0 !== xw ? xw : -1 / 0) && (this.manifest.still = {
```
