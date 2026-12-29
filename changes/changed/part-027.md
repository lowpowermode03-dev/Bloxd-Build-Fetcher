# Changed — Bundle Modifications Report (Part 027 / 100)

- **Updated at**: `2026-12-30T01:02 JST`
- **Part**: `27 / 100` (**280** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 026](part-026.md) · [Part 028 →](part-028.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/356.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/356.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7)

#### 4. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L17-L52` → after: `L28-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L28-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/356.js#L28-L42) · [Before (L17-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/356.js#L17-L52)

```diff
-       water: () => sZ(Promise.resolve().then((function() {
-         var ZZ = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
-         throw ZZ.code = "MODULE_NOT_FOUND", ZZ
-       }))),
-       sway: () => sZ(Promise.resolve().then((function() {
-         var ZZ = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
-         throw ZZ.code = "MODULE_NOT_FOUND", ZZ
-       }))),
-       crack: () => sZ(Promise.resolve().then((function() {
-         var ZZ = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
-         throw ZZ.code = "MODULE_NOT_FOUND", ZZ
-       }))),
-       vivid: () => sZ(Promise.resolve().then((function() {
-         var ZZ = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
-         throw ZZ.code = "MODULE_NOT_FOUND", ZZ
-       }))),
- ... (20 more removed lines; see GitHub link above)
+         override: "skip:override",
+         webgl_holdback: "skip:webgl_holdback",
+         ios: "skip:ios",
+         win_old_chromium: "skip:win_old_chromium",
+         intel_gen9: "skip:intel_gen9",
+         old_intel: "skip:old_intel",
+         gpu_class_verdict: "skip:gpu_class_verdict",
+         webgl_family: "skip:webgl_family",
+         Ro: "skip:gpu_class",
+         windows_intel_unprobed: "skip:windows_intel_unprobed",
+         windows_qualcomm: "skip:windows_qualcomm",
+         vega_igpu: "skip:vega_igpu",
+         unread: "skip:unread"
+       },
+       Xh = 134;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L55-L58` → after: `L45-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L45-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/356.js#L45-L70) · [Before (L55-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/356.js#L55-L58)

```diff
-       return "swizzle" === ZZ ? Promise.resolve([{
-         path: "surface.wgsl",
-         source: aZ
-       }]) : GZ[ZZ]()
+       if (hh.override()) return "override";
+       if (hh.heldBack()) return "webgl_holdback";
+       const bh = hh.os();
+       if ("ios" === bh) return "ios";
+       if ("windows" === bh) {
+         const bh = hh.chromiumMajor();
+         if (null !== bh && bh <= Xh) return "win_old_chromium"
+       }
+       if (!0 === hh.stored(oh.S)) return "intel_gen9";
+       const Bh = hh.stored(oh.U);
+       if (!0 === Bh || hh.oldIntelSeen()) return "old_intel";
+       const xh = hh.stored(oh.P);
+       if ("string" === typeof xh || !0 === xh) return "gpu_class_verdict";
+       if (!0 === hh.stored(oh._)) return "webgl_family";
+       const Vh = hh.gpuClass();
+       if (null === Vh) return "unknown";
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L60-L67` → after: `L72-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L72-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/356.js#L72-L155) · [Before (L60-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/356.js#L60-L67)

```diff
-     async function yZ() {
-       const [{
-         checkShaderPackPreset: ZZ
-       }, {
-         loadShaderPackPreset: fZ,
-         toStoredPreset: aZ
-       }] = await Promise.all([QZ.e(357).then((() => QZ(55040))), QZ.e(201).then((() => QZ(10884)))]);
-       return ZZ(new URLSearchParams(location.search)), aZ(await fZ("low"), null, "low")
+ 
+     function mh(hh, bh) {
+       const Bh = null === bh || void 0 === bh ? void 0 : bh.find((hh => {
+         let {
+           brand: bh
+         } = hh;
+         return "Chromium" === bh
+       }));
+       if (void 0 !== Bh) {
+         const hh = Number.parseInt(Bh.version, 10);
+         return Number.isFinite(hh) ? hh : null
+       }
+       if (/\b(Firefox|FxiOS|Edge)\//.test(hh)) return null;
+       const xh = /\bChrome\/(\d+)/.exec(hh);
+       return null === xh ? null : Number.parseInt(xh[1], 10)
+     }
+ ... (68 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/357.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/357.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/357.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/357.js#L4-L7)

```diff
-   55040: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       checkShaderPackPreset: () => sZ,
-       parseShaderPack: () => GZ
+   45762: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       reportOffGameLoss: () => Hh
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L9` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L8-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/357.js#L8-L22) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/357.js#L9)

```diff
-     var aZ = QZ(6246);
+     var xh = Bh(2450),
+       Vh = Bh(7378),
+       kh = Bh(7361),
+       Oh = Bh(34),
+       vh = Bh(1189),
+       Zh = Bh(6785),
+       Rh = Bh(2419),
+       nh = Bh(933);
+     const oh = 5,
+       Wh = "offGameLosses";
+     const Th = {
+       rust_webgpu: "WebGPU",
+       rust_webgl2: "WebGL",
+       rust_webgl1: "older WebGL"
+     };
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L12-L15` → after: `L25-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L25-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/357.js#L25-L59) · [Before (L12-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/357.js#L12-L15)

```diff
-       if (!ZZ.has("shaderPackPreset")) return;
-       if (null === (0, aZ.o)(ZZ)) throw new Error(`Unknown shaderPackPreset "${ZZ.get("shaderPackPreset")}" - use ${aZ.c.join(", ")}`);
-       const fZ = (0, aZ.j)(ZZ);
-       if (void 0 !== fZ) throw new Error(`shaderPackPreset= runs its own pack: drop ${fZ}`)
+       var bh;
+       const Bh = (0, vh.B)(),
+         kh = function() {
+           const hh = Oh.g.getItem(Wh);
+           return "string" === typeof(null === hh || void 0 === hh ? void 0 : hh.visit) && "number" === typeof hh.losses ? {
+             visit: hh.visit,
+             losses: hh.losses
+           } : null
+         }(),
+         Hh = "lost" === hh.what,
+         fh = Hh ? Bh : null !== (bh = null === kh || void 0 === kh ? void 0 : kh.visit) && void 0 !== bh ? bh : null;
+       if (null === fh) return;
+       const Xh = ((null === kh || void 0 === kh ? void 0 : kh.visit) === fh ? kh.losses : 0) + (Hh ? 1 : 0);
+       if (Hh && Oh.g.setItem(Wh, {
+           visit: fh,
+           losses: Xh
+ ... (19 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L19-L35` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/357.js#L63) · [Before (L19-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/357.js#L19-L35)

```diff
-       var fZ;
-       const QZ = ZZ.get("shaderPackUrl"),
-         sZ = null !== (fZ = ZZ.get("shaderPackMode")) && void 0 !== fZ ? fZ : "strict";
-       if (null === QZ) {
-         if (ZZ.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
-         return null
-       }
-       if ("lite" !== ZZ.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on WebGPU only");
-       if (! function(ZZ) {
-           return "strict" === ZZ || "allow" === ZZ
-         }(sZ)) throw new Error(`Unknown shaderPackMode "${sZ}" - use strict or allow`);
-       const GZ = (0, aZ.m)(ZZ);
-       if (void 0 !== GZ) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${GZ.trim()}`);
-       return {
-         url: QZ,
-         mode: sZ
- ... (1 more removed lines; see GitHub link above)
+       return "lost" === hh.what && void 0 !== hh.browserMessage ? (0, kh.q)(!1, hh.browserMessage, "destroyed" === hh.reason) : ""
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/358.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/358.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872)

#### 1. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/358.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/358.js#L4)

```diff
-   55093: (ZZ, fZ, QZ) => {
+   54835: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L1622-L2088` → after: `L9-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L9-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/358.js#L9-L63) · [Before (L1622-L2088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/358.js#L1622-L2088)

```diff
-       indentSize: 4,
-       tabSize: 4,
-       newLineCharacter: "\n",
-       convertTabsToSpaces: !0,
-       insertSpaceAfterCommaDelimiter: !0,
-       insertSpaceAfterSemicolonInForStatements: !0,
-       insertSpaceBeforeAndAfterBinaryOperators: !0,
-       insertSpaceAfterKeywordsInControlFlowStatements: !0,
-       insertSpaceAfterFunctionKeywordForAnonymousFunctions: !0,
-       insertSpaceBeforeFunctionParenthesis: !1,
-       insertSpaceAfterOpeningAndBeforeClosingNonemptyParenthesis: !1,
-       insertSpaceAfterOpeningAndBeforeClosingNonemptyBrackets: !1,
-       insertSpaceAfterOpeningAndBeforeClosingNonemptyBraces: !0,
-       insertSpaceAfterOpeningAndBeforeClosingTemplateStringBraces: !1,
-       insertSpaceAfterOpeningAndBeforeClosingJsxExpressionBraces: !1,
-       insertSpaceAfterTypeAssertion: !1,
- ... (451 more removed lines; see GitHub link above)
+       welcome: Bh.p + "static/media/welcome.be414805a7c783d387a7.svg",
+       games_10: Bh.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
+       games_25: Bh.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
+       games_100: Bh.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
+       games_1000: Bh.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
+       play_hour: Bh.p + "static/media/play_hour.e5c21282e59766955a85.svg",
+       play_3_hours: Bh.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
+       play_10_hours: Bh.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
+       first_win: Bh.p + "static/media/first_win.61235402b633372c130b.svg",
+       wins_25: Bh.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
+       wins_250: Bh.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
+       try_again: Bh.p + "static/media/try_again.cc21320de2af593b8f51.svg",
+       losses_100: Bh.p + "static/media/losses_100.f8513593a160579d325e.svg",
+       losses_1000: Bh.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
+       blocks_placed_100: Bh.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
+       blocks_placed_10000: Bh.p + "static/media/blocks_placed_10000.25722531aa0a3c7771a1.svg",
+ ... (39 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/359.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/359.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122)

#### 1. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L4-L15053` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L4-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/359.js#L4-L14) · [Before (L4-L15053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/359.js#L4-L15053)

```diff
-   55095: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => tf,
-       i: () => Wf,
-       l: () => hf,
-       m: () => rZ,
-       o: () => Hf,
-       s: () => NZ,
-       w: () => Cf
-     });
-     var aZ = QZ(55100),
-       sZ = QZ(55104),
-       GZ = QZ(55130);
-     class pZ {
-       constructor(ZZ, fZ, QZ, aZ) {
-         this.state = ZZ, this.pos = fZ, this.explicit = QZ, this.view = aZ, this.abortListeners = [], this.abortOnDocChange = !1
- ... (15034 more removed lines; see GitHub link above)
+   55170: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       harnessPackFiles: () => Oh,
+       harnessPresetPack: () => vh
+     });
+     const xh = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
+     async function Vh(hh) {
+       return [{
+         path: "pack.wgsl",
+         source: (await hh).default
+       }]
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L15055-L15416` → after: `L16-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L16-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/359.js#L16-L43) · [Before (L15055-L15416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/359.js#L15055-L15416)

```diff
- 
-     function CZ(ZZ, fZ, QZ) {
-       let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-         sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ZZ.length,
-         GZ = new KZ(aZ, Array.isArray(fZ) ? fZ : [fZ], QZ);
-       GZ.highlightRange(ZZ.cursor(), aZ, sZ, "", GZ.highlighters), GZ.flush(sZ)
-     }
-     gZ.empty = new gZ([], 2, null);
-     class KZ {
-       constructor(ZZ, fZ, QZ) {
-         this.at = ZZ, this.highlighters = fZ, this.span = QZ, this.class = ""
-       }
-       startSpan(ZZ, fZ) {
-         fZ != this.class && (this.flush(ZZ), ZZ > this.at && (this.at = ZZ), this.class = fZ)
-       }
-       flush(ZZ) {
- ... (346 more removed lines; see GitHub link above)
+     const kh = {
+       water: () => Vh(Promise.resolve().then((function() {
+         var hh = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
+         throw hh.code = "MODULE_NOT_FOUND", hh
+       }))),
+       sway: () => Vh(Promise.resolve().then((function() {
+         var hh = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
+         throw hh.code = "MODULE_NOT_FOUND", hh
+       }))),
+       crack: () => Vh(Promise.resolve().then((function() {
+         var hh = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
+         throw hh.code = "MODULE_NOT_FOUND", hh
+       }))),
+       vivid: () => Vh(Promise.resolve().then((function() {
+         var hh = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
+         throw hh.code = "MODULE_NOT_FOUND", hh
+ ... (12 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L15418-L15526` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/359.js#L45-L46) · [Before (L15418-L15526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/359.js#L15418-L15526)

```diff
-           from: ZZ.to,
-           insert: " " + aZ[fZ].close
-         }])))
-       };
-       if (1 != ZZ && sZ.some((ZZ => ZZ))) {
-         let ZZ = [];
-         for (let fZ, QZ = 0; QZ < sZ.length; QZ++)
-           if (fZ = sZ[QZ]) {
-             let sZ = aZ[QZ],
-               {
-                 open: GZ,
-                 close: pZ
-               } = fZ;
-             ZZ.push({
-               from: GZ.pos - sZ.open.length,
-               to: GZ.pos + GZ.margin
- ... (93 more removed lines; see GitHub link above)
+           path: "pack.wgsl",
+           source: hh.default
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L15528-L16059` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L48-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/359.js#L48-L50) · [Before (L15528-L16059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/359.js#L15528-L16059)

```diff
-           minDepth: Math.max,
-           newGroupDelay: Math.min,
-           joinToEvent: (ZZ, fZ) => (QZ, aZ) => ZZ(QZ, aZ) || fZ(QZ, aZ)
-         })
-       }),
-       cZ = pZ.G.define({
-         create: () => kZ.empty,
-         update(ZZ, fZ) {
-           let QZ = fZ.state.facet(JZ),
-             aZ = fZ.annotation(hZ);
-           if (aZ) {
-             let sZ = eZ.fromTransaction(fZ, aZ.selection),
-               GZ = aZ.side,
-               pZ = 0 == GZ ? ZZ.undone : ZZ.done;
-             return pZ = sZ ? MZ(pZ, pZ.length, QZ.minDepth, sZ) : tZ(pZ, fZ.startState.selection), new kZ(0 == GZ ? aZ.rest : pZ, 0 == GZ ? pZ : aZ.rest)
-           }
- ... (516 more removed lines; see GitHub link above)
+           path: "water.wgsl",
+           source: "#define WATER_CLOUDS\n"
+         }]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L16061-L16118` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/359.js#L52) · [Before (L16061-L16118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/359.js#L16061-L16118)

```diff
-       return fZ
-     }
- 
-     function tf(ZZ, fZ, QZ) {
-       if (ZZ.readOnly) return !1;
-       let aZ = [],
-         sZ = [];
-       for (let GZ of Ef(ZZ)) {
-         if (QZ ? GZ.to == ZZ.doc.length : 0 == GZ.from) continue;
-         let fZ = ZZ.doc.lineAt(QZ ? GZ.to + 1 : GZ.from - 1),
-           yZ = fZ.length + 1;
-         if (QZ) {
-           aZ.push({
-             from: GZ.to,
-             to: fZ.to
-           }, {
- ... (42 more removed lines; see GitHub link above)
+     };
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L16121-L16185` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L55-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/359.js#L55-L58) · [Before (L16121-L16185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/359.js#L16121-L16185)

```diff
-       return fZ => {
-         let {
-           state: QZ,
-           dispatch: aZ
-         } = fZ;
-         if (QZ.readOnly) return !1;
-         let sZ = QZ.changeByRange((fZ => {
-           let {
-             from: aZ,
-             to: sZ
-           } = fZ, GZ = QZ.doc.lineAt(aZ), yZ = !ZZ && aZ == sZ && function(ZZ, fZ) {
-             if (/\(\)|\[\]|\{\}/.test(ZZ.sliceDoc(fZ - 1, fZ + 1))) return {
-               from: fZ,
-               to: fZ
-             };
-             let QZ, aZ = (0, rZ.gb)(ZZ).resolveInner(fZ),
- ... (49 more removed lines; see GitHub link above)
+       return "swizzle" === hh ? Promise.resolve([{
+         path: "surface.wgsl",
+         source: xh
+       }]) : kh[hh]()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L16187-L16537` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L60-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/359.js#L60-L62) · [Before (L16187-L16537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/359.js#L16187-L16537)

```diff
-     const Vf = ZZ => {
-         let {
-           state: fZ,
-           dispatch: QZ
-         } = ZZ;
-         return !fZ.readOnly && (QZ(fZ.update(kf(fZ, ((ZZ, QZ) => {
-           QZ.push({
-             from: ZZ.from,
-             insert: fZ.facet(rZ.Z)
-           })
-         })), {
-           userEvent: "input.indent"
-         })), !0)
-       },
-       Df = ZZ => {
-         let {
- ... (335 more removed lines; see GitHub link above)
+     async function vh() {
+       const [{
+         checkShaderPackPreset: hh
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L16539-L17227` → after: `L64-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L64-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/359.js#L64-L67) · [Before (L16539-L17227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/359.js#L16539-L17227)

```diff
-         key: "Mod-Delete",
-         mac: "Alt-Delete",
-         run: ZZ => Xf(ZZ, !0),
-         preventDefault: !0
-       }, {
-         mac: "Mod-Backspace",
-         run: ZZ => Wf(ZZ, (fZ => {
-           let QZ = ZZ.moveToLineBoundary(fZ, !1).head;
-           return fZ.head > QZ ? QZ : Math.max(0, fZ.head - 1)
-         })),
-         preventDefault: !0
-       }, {
-         mac: "Mod-Delete",
-         run: ZZ => Wf(ZZ, (fZ => {
-           let QZ = ZZ.moveToLineBoundary(fZ, !0).head;
-           return fZ.head < QZ ? QZ : Math.min(ZZ.state.doc.length, fZ.head + 1)
- ... (673 more removed lines; see GitHub link above)
+         loadShaderPackPreset: bh,
+         toStoredPreset: xh
+       }] = await Promise.all([Bh.e(360).then((() => Bh(55173))), Bh.e(202).then((() => Bh(10911)))]);
+       return hh(new URLSearchParams(location.search)), xh(await bh("low"), null, "low")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/360.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/360.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L4-L28` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/360.js#L4-L7) · [Before (L4-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/360.js#L4-L28)

```diff
-   55100: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => hf,
-       g: () => dZ,
-       ChangeSet: () => EZ,
-       h: () => Xf,
-       k: () => DZ,
-       n: () => Hf,
-       q: () => FZ,
-       u: () => XZ,
-       w: () => sf,
-       B: () => Of,
-       A: () => Ff,
-       C: () => Uf,
-       E: () => Jf,
-       G: () => jZ,
- ... (9 more removed lines; see GitHub link above)
+   55173: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       checkShaderPackPreset: () => Vh,
+       parseShaderPack: () => kh
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L30-L31` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/360.js#L9) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/360.js#L30-L31)

```diff
-     let aZ = [],
-       sZ = [];
+     var xh = Bh(6290);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L34-L100` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L12-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/360.js#L12-L15) · [Before (L34-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/360.js#L34-L100)

```diff
-       if (ZZ < 768) return !1;
-       for (let fZ = 0, QZ = aZ.length;;) {
-         let GZ = fZ + QZ >> 1;
-         if (ZZ < aZ[GZ]) QZ = GZ;
-         else {
-           if (!(ZZ >= sZ[GZ])) return !0;
-           fZ = GZ + 1
-         }
-         if (fZ == QZ) return !1
-       }
-     }
- 
-     function pZ(ZZ) {
-       return ZZ >= 127462 && ZZ <= 127487
-     }(() => {
-       let ZZ = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7, … [truncated]
- ... (51 more removed lines; see GitHub link above)
+       if (!hh.has("shaderPackPreset")) return;
+       if (null === (0, xh.p)(hh)) throw new Error(`Unknown shaderPackPreset "${hh.get("shaderPackPreset")}" - use ${xh.c.join(", ")}`);
+       const bh = (0, xh.i)(hh);
+       if (void 0 !== bh) throw new Error(`shaderPackPreset= runs its own pack: drop ${bh}`)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L453-L1067` → after: `L20-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L20-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/360.js#L20-L24) · [Before (L453-L1067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/360.js#L453-L1067)

```diff
-       let sZ = ZZ.charCodeAt(fZ + 1);
-       return function(ZZ) {
-         return ZZ >= 56320 && ZZ < 57344
-       }(sZ) ? sZ - 56320 + (QZ - 55296 << 10) + 65536 : QZ
-     }
- 
-     function LZ(ZZ) {
-       return ZZ <= 65535 ? String.fromCharCode(ZZ) : (ZZ -= 65536, String.fromCharCode(55296 + (ZZ >> 10), 56320 + (1023 & ZZ)))
-     }
- 
-     function eZ(ZZ) {
-       return ZZ < 65536 ? 1 : 2
-     }
-     const MZ = /\r\n?|\n/;
-     var XZ = function(ZZ) {
-       return ZZ[ZZ.Simple = 0] = "Simple", ZZ[ZZ.TrackDel = 1] = "TrackDel", ZZ[ZZ.TrackBefore = 2] = "TrackBefore", ZZ[ZZ.TrackAfter = 3] = "TrackAfter", ZZ
- ... (599 more removed lines; see GitHub link above)
+       const Bh = hh.get("shaderPackUrl"),
+         Vh = null !== (bh = hh.get("shaderPackMode")) && void 0 !== bh ? bh : "strict";
+       if (null === Bh) {
+         if (hh.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
+         return null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L1070-L2143` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/360.js#L33-L34) · [Before (L1070-L2143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/360.js#L1070-L2143)

```diff
-         create(ZZ) {
-           for (let fZ of aZ) Nf(ZZ, fZ);
-           return ZZ.values[pZ] = yZ(ZZ), 1
-         },
-         update(ZZ, QZ) {
-           if (!lZ(ZZ, GZ)) return 0;
-           let aZ = yZ(ZZ);
-           return fZ.compare(aZ, ZZ.values[pZ]) ? 0 : (ZZ.values[pZ] = aZ, 1)
-         },
-         reconfigure(ZZ, sZ) {
-           let GZ = lZ(ZZ, aZ),
-             rZ = sZ.config.facets[fZ.id],
-             NZ = sZ.facet(fZ);
-           if (rZ && !GZ && TZ(QZ, rZ)) return ZZ.values[pZ] = NZ, 0;
-           let gZ = yZ(ZZ);
-           return fZ.compare(gZ, NZ) ? (ZZ.values[pZ] = NZ, 0) : (ZZ.values[pZ] = gZ, 1)
- ... (1058 more removed lines; see GitHub link above)
+         url: Bh,
+         mode: Vh
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/361.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/361.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/361.js#L4-L9) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/361.js#L4-L6)

```diff
-   55178: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => aZ
+   55206: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       fetchAndDecode: () => vh,
+       gunzipped: () => Oh,
+       moduleBuild: () => kh,
+       reportDataLoadFailureLater: () => Zh
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L8-L7472` → after: `L11-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L11-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/361.js#L11-L68) · [Before (L8-L7472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/361.js#L8-L7472)

```diff
-     const aZ = String.raw`interface Map<K, V> {
-     clear(): void;
-     /**
-      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
-      */
-     delete(key: K): boolean;
-     /**
-      * Executes a provided function once per each key/value pair in the Map, in insertion order.
-      */
-     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
-     /**
-      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
-      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
-      */
-     get(key: K): V | undefined;
-     /**
- ... (7449 more removed lines; see GitHub link above)
+     var xh = Bh(423);
+     const Vh = "[bloxd-wasm-client]";
+ 
+     function kh(hh) {
+       const bh = {
+         wasm: "unknown",
+         client: String(xh.c)
+       };
+       try {
+         var Bh;
+         bh.wasm = null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.nT()) && void 0 !== Bh ? Bh : bh.wasm
+       } catch {}
+       return bh
+     }
+     async function Oh(hh) {
+       if (hh.length < 2 || 31 !== hh[0] || 139 !== hh[1]) return hh;
+ ... (42 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/362.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/362.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L4-L9` → after: `L4-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L4-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/362.js#L4-L59) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/362.js#L4-L9)

```diff
-   55184: (ZZ, fZ, QZ) => {
-     function aZ() {
-       return aZ = Object.assign ? Object.assign.bind() : function(ZZ) {
-         for (var fZ = 1; fZ < arguments.length; fZ++) {
-           var QZ = arguments[fZ];
-           for (var aZ in QZ)({}).hasOwnProperty.call(QZ, aZ) && (ZZ[aZ] = QZ[aZ])
+   55235: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       default: () => xx
+     });
+     var xh = Bh(55242),
+       Vh = Bh(55287),
+       kh = Bh(55290),
+       Oh = Bh(52),
+       vh = Bh(66),
+       Zh = Bh(55300),
+       Rh = Bh(55304),
+       nh = Bh(8351),
+       oh = Bh(55311),
+       Wh = Bh(2601),
+       Th = Bh(55318),
+       Hh = Bh(55328),
+ ... (40 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L12` → after: `L62-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L62-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/362.js#L62-L71) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/362.js#L12)

```diff
-       }, aZ.apply(null, arguments)
+       }
+       eq(hh) {
+         return this.colour === hh.colour && this.playerName === hh.playerName && this.showName === hh.showName
+       }
+       get estimatedHeight() {
+         return -1
+       }
+       ignoreEvent() {
+         return !0
+       }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L14-L16` → after: `L73-L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L73-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/362.js#L73-L154) · [Before (L14-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/362.js#L14-L16)

```diff
-     QZ.d(fZ, {
-       e: () => CZ,
-       f: () => yZ
+ 
+     function Ph(hh, bh) {
+       const Bh = [],
+         xh = [];
+       for (const [, Oh] of hh) {
+         const hh = bh - Oh.lastMoved < Dh;
+         if (Bh.push({
+             pos: Oh.head,
+             decoration: dh.e.widget({
+               widget: new yh(Oh.colour, Oh.playerName, hh),
+               side: 1
+             })
+           }), Oh.anchor !== Oh.head) {
+           const hh = Math.min(Oh.anchor, Oh.head),
+             bh = Math.max(Oh.anchor, Oh.head);
+           xh.push({
+ ... (66 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L18-L32` → after: `L156-L257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L156-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/362.js#L156-L257) · [Before (L18-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/362.js#L18-L32)

```diff
-     var sZ = !1;
-     try {
-       sZ = "undefined" !== typeof localStorage
-     } catch (vZ) {}
-     var GZ = "undefined" !== typeof process,
-       pZ = sZ && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || GZ && {
-         NODE_ENV: "production",
-         PUBLIC_URL: "",
-         WDS_SOCKET_HOST: void 0,
-         WDS_SOCKET_PATH: void 0,
-         WDS_SOCKET_PORT: void 0,
-         FAST_REFRESH: !0,
-         REACT_APP_DEV_URLS: "false"
-       }.DEBUG ? console.log : function(ZZ) {
-         return ""
+     const Uh = ph.z.define(),
+       Ah = dh.e.mark({
+         class: "CodeInsertFlash"
+       }),
+       Mh = ph.B.define({
+         create: () => dh.e.none,
+         update(hh, bh) {
+           let Bh = hh.map(bh.changes);
+           for (const xh of bh.effects) xh.is(Uh) && (Bh = xh.value ? dh.e.set(Ah.range(xh.value.from, xh.value.to)) : dh.e.none);
+           return Bh
+         },
+         provide: hh => dh.j.Cb.from(hh)
+       }),
+       Eh = ph.B.define({
+         create: () => !1,
+         update: (hh, bh) => hh || void 0 !== bh.annotation(ph.F.userEvent) && !bh.annotation(ph.F.remote)
+ ... (86 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L35-L61` → after: `L290-L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L290-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/362.js#L290-L310) · [Before (L35-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/362.js#L35-L61)

```diff
-     function yZ(ZZ, fZ, QZ, sZ, GZ) {
-       void 0 === sZ && (sZ = {});
-       var pZ = aZ({}, gZ(QZ), sZ),
-         yZ = function(ZZ, fZ, QZ, sZ, GZ) {
-           var pZ = [].concat(fZ),
-             yZ = KZ(ZZ, QZ, sZ),
-             rZ = yZ.compilerHost,
-             NZ = yZ.updateFile,
-             gZ = yZ.deleteFile,
-             IZ = new Map,
-             CZ = 0,
-             vZ = aZ({}, rZ, {
-               getProjectVersion: function() {
-                 return CZ.toString()
-               },
-               getCompilationSettings: function() {
- ... (11 more removed lines; see GitHub link above)
+     function Zb(hh, bh) {
+       const {
+         t: Bh
+       } = (0, vb.D)();
+       (0, ih.h)("CodeEditorInsertText", (xh => {
+         let {
+           text: Vh,
+           focus: kh
+         } = xh;
+         const Oh = hh.current,
+           vh = null !== Oh && void 0 !== Oh && Oh.dom.isConnected ? function(hh, bh) {
+             if (!hb(hh)) return null;
+             const {
+               from: Bh,
+               to: xh
+             } = hh.selection.main, Vh = Bh + bh.length;
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L63-L64` → after: `L312-L313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L312-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/362.js#L312-L313) · [Before (L63-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/362.js#L63-L64)

```diff
-               getScriptVersion: function(ZZ) {
-                 return IZ.get(ZZ) || "0"
+               selection: {
+                 anchor: Vh
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L66` → after: `L315-L331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L315-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/362.js#L315-L331) · [Before (L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/362.js#L66)

```diff
-               writeFile: ZZ.writeFile
+               effects: [dh.j.scrollIntoView(Vh, {
+                 y: "center"
+               }), Uh.of({
+                 from: Bh,
+                 to: Vh
+               })],
+               userEvent: "input"
+             }
+           }(Oh.state, Vh) : null;
+         null !== Oh && null !== vh ? (Oh.dispatch(vh), kh && Oh.focus(), setTimeout((() => {
+           Oh.dom.isConnected && Oh.dispatch({
+             effects: Uh.of(null)
+           })
+         }), 1500)) : (0, Ob.j)(Vh).then((() => {
+           bh({
+             message: Bh("codeEditorWorld:pickCopied", {
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L68-L87` → after: `L333-L352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L333-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/362.js#L333-L352) · [Before (L68-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/362.js#L68-L87)

```diff
-             uZ = {
-               languageServiceHost: vZ,
-               updateFile: function(ZZ) {
-                 CZ++, IZ.set(ZZ.fileName, CZ.toString()), pZ.includes(ZZ.fileName) || pZ.push(ZZ.fileName), NZ(ZZ)
-               },
-               deleteFile: function(ZZ) {
-                 CZ++, IZ.set(ZZ.fileName, CZ.toString());
-                 var fZ = pZ.indexOf(ZZ.fileName); - 1 !== fZ && pZ.splice(fZ, 1), gZ(ZZ)
-               }
-             };
-           return uZ
-         }(ZZ, fZ, pZ, QZ, GZ),
-         rZ = yZ.languageServiceHost,
-         NZ = yZ.updateFile,
-         IZ = yZ.deleteFile,
-         CZ = QZ.createLanguageService(rZ),
- ... (4 more removed lines; see GitHub link above)
+             type: "success"
+           })
+         }), (hh => {
+           console.error("Pick could not copy the coordinates", hh), bh({
+             message: Bh("codeEditorWorld:pickPlaceCursor", {
+               coords: Vh
+             }),
+             type: "warning"
+           })
+         }))
+       }))
+     }
+     var Rb = Bh(43051);
+ 
+     function nb(hh, bh) {
+       var Bh;
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L89-L114` → after: `L354-L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L354-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/362.js#L354-L536) · [Before (L89-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/362.js#L89-L114)

```diff
-       return {
-         name: "vfs",
-         sys: ZZ,
-         languageService: CZ,
-         getSourceFile: function(ZZ) {
-           var fZ;
-           return null == (fZ = CZ.getProgram()) ? void 0 : fZ.getSourceFile(ZZ)
-         },
-         createFile: function(ZZ, fZ) {
-           NZ(QZ.createSourceFile(ZZ, fZ, pZ.target, !1))
-         },
-         updateFile: function(ZZ, fZ, aZ) {
-           var sZ = CZ.getProgram().getSourceFile(ZZ);
-           if (!sZ) throw new Error("Did not find a source file for " + ZZ);
-           var GZ = sZ.text,
-             pZ = null != aZ ? aZ : QZ.createTextSpan(0, GZ.length),
- ... (10 more removed lines; see GitHub link above)
+       if ("FunctionDeclaration" === hh.name || "VariableDeclaration" === hh.name) return hh.getChildren("VariableDefinition");
+       const Vh = "ExpressionStatement" === hh.name ? null === (Bh = hh.getChild("AssignmentExpression")) || void 0 === Bh ? void 0 : Bh.firstChild : null;
+       return "VariableName" === (null === Vh || void 0 === Vh ? void 0 : Vh.name) ? [Vh] : "MemberExpression" === (null === Vh || void 0 === Vh ? void 0 : Vh.name) && "globalThis." === bh(Vh.from, Vh.from + 11) && Vh.lastChild ? [Vh.lastChild] : []
+     }
+     var ob = Bh(42957);
+     const Wb = 3e3;
+ 
+     function Tb(hh) {
+       return hh >= 10 ? 5 * Math.round(hh / 5) : Math.max(1, Math.round(hh))
+     }
+ 
+     function Hb(hh) {
+       return hh < 10 ? Math.round(10 * hh) / 10 : hh < 1e3 ? Math.round(hh) : 100 * Math.round(hh / 100)
+     }
+ 
+     function tb(hh) {
+ ... (167 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L120` → after: `L571-L576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L571-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/362.js#L571-L576) · [Before (L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/362.js#L120)

```diff
-       throw new Error("Method '" + ZZ + "' is not implemented.")
+       let {
+         state: bh,
+         fresh: Bh,
+         errors: xh
+       } = hh;
+       return `WhatRan-${bh}${Bh?" WhatRanFresh":""}${xh>0?" WhatRanErrors":""}`
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L124-L128` → after: `L580-L628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L580-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/362.js#L580-L628) · [Before (L124-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/362.js#L124-L128)

```diff
-       return function() {
-         for (var QZ = arguments.length, aZ = new Array(QZ), sZ = 0; sZ < QZ; sZ++) aZ[sZ] = arguments[sZ];
-         var GZ = fZ.apply(void 0, aZ),
-           yZ = "string" === typeof GZ ? GZ.slice(0, 80) + "..." : GZ;
-         return pZ.apply(void 0, ["> " + ZZ].concat(aZ)), pZ("< " + yZ), GZ
+       let {
+         translate: Bh,
+         plainWords: xh
+       } = bh;
+       const Vh = hh.field(db);
+       if (null === Vh) return dh.e.none;
+       const kh = new Map(Vh.map((hh => [hh.callback, hh]))),
+         Oh = (bh, Bh) => hh.sliceDoc(bh, Bh),
+         vh = xh(),
+         Zh = [];
+       for (const {
+           callback: Rh,
+           from: nh,
+           to: oh
+         }
+         of
+ ... (33 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L151-L154` → after: `L634-L652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L634-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/362.js#L634-L652) · [Before (L151-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/362.js#L151-L154)

```diff
-       return {
-         args: [],
-         createDirectory: function() {
-           return rZ("createDirectory")
+       return ph.B.define({
+         create: bh => Fb(bh, hh),
+         update: (bh, Bh) => Bh.state.field(db) !== Bh.startState.field(db, !1) || Bh.docChanged || (0, qh.qb)(Bh.state) !== (0, qh.qb)(Bh.startState) ? Fb(Bh.state, hh) : bh,
+         provide: hh => dh.j.Cb.from(hh)
+       })
+     }
+     var qb = Bh(55284);
+     const zb = "#e45649",
+       cb = "#383a42",
+       Db = "#696c77",
+       jb = "#986801",
+       eb = "#e5e5e6",
+       Gb = "#fafafa",
+       yb = "#eaeaeb",
+       Pb = "#526fff",
+       rb = dh.j.theme({
+ ... (3 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L156-L184` → after: `L654-L655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L654-L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/362.js#L654-L655) · [Before (L156-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/362.js#L156-L184)

```diff
-         directoryExists: NZ("directoryExists", (function(fZ) {
-           return Array.from(ZZ.keys()).some((function(ZZ) {
-             return ZZ.startsWith(fZ)
-           }))
-         })),
-         exit: function() {
-           return rZ("exit")
-         },
-         fileExists: NZ("fileExists", (function(fZ) {
-           return ZZ.has(fZ) || ZZ.has(IZ(fZ))
-         })),
-         getCurrentDirectory: function() {
-           return "/"
-         },
-         getDirectories: function() {
-           return []
- ... (13 more removed lines; see GitHub link above)
+         ".cm-content": {
+           caretColor: Pb
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L186-L189` → after: `L657-L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L657-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/362.js#L657-L658) · [Before (L186-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/362.js#L186-L189)

```diff
-         newLine: "\n",
-         useCaseSensitiveFileNames: !0,
-         write: function() {
-           return rZ("write")
+         ".cm-cursor, .cm-dropCursor": {
+           borderLeftColor: Pb
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L191-L192` → after: `L660-L661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L660-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/362.js#L660-L661) · [Before (L191-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/362.js#L191-L192)

```diff
-         writeFile: function(fZ, QZ) {
-           ZZ.set(fZ, QZ)
+         "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
+           backgroundColor: "#d7d8de"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L194-L195` → after: `L663-L918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L663-L918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/362.js#L663-L918) · [Before (L194-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/362.js#L194-L195)

```diff
-         deleteFile: function(fZ) {
-           ZZ.delete(fZ)
+         ".cm-panels": {
+           backgroundColor: "#f0f0f1",
+           color: cb
+         },
+         ".cm-panels.cm-panels-top": {
+           borderBottom: "2px solid #d4d4d6"
+         },
+         ".cm-panels.cm-panels-bottom": {
+           borderTop: "2px solid #d4d4d6"
+         },
+         ".cm-searchMatch": {
+           backgroundColor: "#72a1ff40",
+           outline: "1px solid #457dff"
+         },
+         ".cm-searchMatch.cm-searchMatch-selected": {
+           backgroundColor: "#6199ff2f"
+ ... (240 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L201` → after: `L987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/362.js#L987) · [Before (L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/362.js#L201)

```diff
-       var sZ = new Map;
+       const xh = (0, ob.k)(hh.kind);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L203-L211` → after: `L989-L1195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L989-L1195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/362.js#L989-L1195) · [Before (L203-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/362.js#L203-L211)

```diff
-         compilerHost: aZ({}, ZZ, {
-           getCanonicalFileName: function(ZZ) {
-             return ZZ
-           },
-           getDefaultLibFileName: function() {
-             return "/" + QZ.getDefaultLibFileName(fZ)
-           },
-           getNewLine: function() {
-             return ZZ.newLine
+         line: bh,
+         kind: xh ? "error" : "log",
+         anchor: Bh,
+         ...void 0 !== hh.callback ? {
+           callback: hh.callback
+         } : {},
+         text: xh ? (0, xB.e)(hh.text).text : hh.text,
+         raw: hh.text,
+         count: hh.count,
+         lastAt: hh.lastAt,
+         emptyValue: xh && /\b(?:undefined|null)\b/.test(hh.text),
+         entryIds: [hh.id]
+       }
+     }
+ 
+     function tB(hh) {
+ ... (191 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L213-L215` → after: `L1197-L1227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R1197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L1197-L1227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/362.js#L1197-L1227) · [Before (L213-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/362.js#L213-L215)

```diff
-           getSourceFile: function(aZ, GZ) {
-             var pZ, yZ;
-             return sZ.get(aZ) || (yZ = QZ.createSourceFile(aZ, ZZ.readFile(aZ), null != (pZ = null != GZ ? GZ : fZ.target) ? pZ : gZ(QZ).target, !1), sZ.set(yZ.fileName, yZ), yZ)
+           update(bh, Bh) {
+             let xh = bh;
+             Bh.docChanged && (xh = {
+               ...xh,
+               changes: xh.changes.compose(Bh.changes)
+             });
+             for (const hh of Bh.effects)
+               if (hh.is(iB)) {
+                 const {
+                   runKey: bh,
+                   notes: Vh
+                 } = hh.value, kh = bh !== xh.runKey;
+                 kh && null !== xh.runKey && (xh = {
+                   ...xh,
+                   ran: Bh.state.doc,
+                   changes: ph.ChangeSet.empty(Bh.state.doc.length),
+ ... (15 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L217-L219` → after: `L1229-L1239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R1229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L1229-L1239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/362.js#L1229-L1239) · [Before (L217-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/362.js#L217-L219)

```diff
-           useCaseSensitiveFileNames: function() {
-             return ZZ.useCaseSensitiveFileNames
-           }
+           provide: hh => dh.ob.compute([hh], (bh => {
+             const {
+               openLine: Bh,
+               placed: xh
+             } = bh.field(hh), Vh = xh.find((hh => hh.line === Bh));
+             return Vh ? {
+               pos: bh.doc.line(Vh.lineNow).to,
+               above: !1,
+               create: vh(Vh.line)
+             } : null
+           }))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L221-L223` → after: `L1241-L1330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R1241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L1241-L1330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/362.js#L1241-L1330) · [Before (L221-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/362.js#L221-L223)

```diff
-         updateFile: function(fZ) {
-           var QZ = sZ.has(fZ.fileName);
-           return ZZ.writeFile(fZ.fileName, fZ.text), sZ.set(fZ.fileName, fZ), QZ
+         Oh = new Map;
+ 
+       function vh(hh) {
+         let bh = Oh.get(hh);
+         return bh || (bh = bh => {
+           const Bh = new mB((() => {
+               bh.dispatch({
+                 effects: YB.of(null)
+               })
+             })),
+             xh = bh => {
+               const xh = bh.field(kh).placed.find((bh => bh.line === hh));
+               xh && Bh.show(xh)
+             };
+           return xh(bh.state), {
+             dom: Bh.dom,
+ ... (74 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L225-L227` → after: `L1332-L1529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R1332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L1332-L1529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/362.js#L1332-L1529) · [Before (L225-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/362.js#L225-L227)

```diff
-         deleteFile: function(fZ) {
-           var QZ = sZ.has(fZ.fileName);
-           return sZ.delete(fZ.fileName), ZZ.deleteFile(fZ.fileName), QZ
+         initialSpacer: () => new dB(null),
+         domEventHandlers: {
+           mousedown: (hh, bh, Bh) => {
+             const xh = ((hh, bh) => {
+               const {
+                 placed: Bh,
+                 openLine: xh
+               } = hh.state.field(kh), Vh = Bh.find((hh => hh.lineNow === bh));
+               return !!Vh && (hh.dispatch({
+                 effects: YB.of(xh === Vh.line ? null : Vh.line)
+               }), !0)
+             })(hh, hh.state.doc.lineAt(bh.from).number);
+             return xh && Bh.preventDefault(), xh
+           }
+         }
+       })]
+ ... (182 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/363.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/363.js` (733 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede)

#### 1. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4-L2269` → after: `L4-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L4-L79) · [Before (L4-L2269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4-L2269)

```diff
-   55206: (ZZ, fZ, QZ) => {
-     var aZ = "/index.js",
-       sZ = {};
-     (ZZ => {
-       var fZ = Object.defineProperty,
-         sZ = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (ZZ, QZ) => {
-           for (var aZ in QZ) fZ(ZZ, aZ, {
-             get: QZ[aZ],
-             enumerable: !0
-           })
-         }),
-         GZ = {};
-       sZ(GZ, {
-         ANONYMOUS: () => l8,
-         AccessFlags: () => IG,
-         AssertionLevel: () => JQ,
- ... (2250 more removed lines; see GitHub link above)
+   55242: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => ab,
+       c: () => Yb,
+       e: () => Kb,
+       i: () => Zh,
+       k: () => Nb,
+       l: () => Rh,
+       m: () => Wb
+     });
+     var xh = Bh(55245),
+       Vh = Bh(55253),
+       kh = Bh(55272);
+     class Oh {
+       constructor(hh, bh, Bh, xh) {
+         this.state = hh, this.pos = bh, this.explicit = Bh, this.view = xh, this.abortListeners = [], this.abortOnDocChange = !1
+ ... (60 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2272-L2277` → after: `L83-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L83-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L83-L89) · [Before (L2272-L2277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2272-L2277)

```diff
-       function CZ(ZZ, fZ) {
-         if (void 0 !== ZZ)
-           for (let QZ = 0; QZ < ZZ.length; QZ++) {
-             const aZ = fZ(ZZ[QZ], QZ);
-             if (aZ) return aZ
-           }
+     function Rh(hh, bh) {
+       return Bh => {
+         for (let bh = (0, kh.qb)(Bh.state).resolveInner(Bh.pos, -1); bh; bh = bh.parent) {
+           if (hh.indexOf(bh.name) > -1) return null;
+           if (bh.type.isTop) break
+         }
+         return bh(Bh)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2279-L2284` → after: `L91-L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L91-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L91-L127) · [Before (L2279-L2284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2279-L2284)

```diff
- 
-       function KZ(ZZ, fZ) {
-         if (void 0 !== ZZ)
-           for (let QZ = ZZ.length - 1; QZ >= 0; QZ--) {
-             const aZ = fZ(ZZ[QZ], QZ);
-             if (aZ) return aZ
+     }
+     class nh {
+       constructor(hh, bh, Bh, xh) {
+         this.completion = hh, this.source = bh, this.match = Bh, this.score = xh
+       }
+     }
+ 
+     function oh(hh) {
+       return hh.selection.main.from
+     }
+ 
+     function Wh(hh, bh) {
+       var Bh;
+       let {
+         source: xh
+       } = hh, Vh = bh && "^" != xh[0], kh = "$" != xh[xh.length - 1];
+ ... (21 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2286-L2292` → after: `L129-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L129-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L129-L176) · [Before (L2286-L2292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2286-L2292)

```diff
-       }
- 
-       function vZ(ZZ, fZ) {
-         if (void 0 !== ZZ)
-           for (let QZ = 0; QZ < ZZ.length; QZ++) {
-             const aZ = fZ(ZZ[QZ], QZ);
-             if (void 0 !== aZ) return aZ
+         })),
+         scrollIntoView: !0,
+         userEvent: "input.complete"
+       }
+     }
+     const th = new WeakMap;
+ 
+     function fh(hh) {
+       if (!Array.isArray(hh)) return hh;
+       let bh = th.get(hh);
+       return bh || th.set(hh, bh = Zh(hh)), bh
+     }
+     const Xh = xh.z.define(),
+       Kh = xh.z.define();
+     class mh {
+       constructor(hh) {
+ ... (32 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2294-L2299` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L178) · [Before (L2294-L2299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2294-L2299)

```diff
-       }
- 
-       function uZ(ZZ, fZ) {
-         for (const QZ of ZZ) {
-           const ZZ = fZ(QZ);
-           if (void 0 !== ZZ) return ZZ
+           return this.ret(Oh, [0, kh])
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2301-L2345` → after: `L180-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L180-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L180-L187) · [Before (L2301-L2345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2301-L2345)

```diff
-       }
- 
-       function qZ(ZZ, fZ, QZ) {
-         let aZ = QZ;
-         if (ZZ) {
-           let QZ = 0;
-           for (const sZ of ZZ) aZ = fZ(aZ, sZ, QZ), QZ++
-         }
-         return aZ
-       }
- 
-       function zZ(ZZ, fZ, QZ) {
-         const aZ = [];
-         oa.assertEqual(ZZ.length, fZ.length);
-         for (let sZ = 0; sZ < ZZ.length; sZ++) aZ.push(QZ(ZZ[sZ], fZ[sZ], sZ));
-         return aZ
- ... (29 more removed lines; see GitHub link above)
+         let vh = hh.indexOf(this.pattern);
+         if (0 == vh) return this.ret(hh.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
+         let Zh = bh.length,
+           Rh = 0;
+         if (vh < 0) {
+           for (let kh = 0, Oh = Math.min(hh.length, 200); kh < Oh && Rh < Zh;) {
+             let Oh = (0, xh.H)(hh, kh);
+             Oh != bh[Rh] && Oh != Bh[Rh] || (Vh[Rh++] = kh), kh += (0, xh.K)(Oh)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2349-L2361` → after: `L259-L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L259-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L259-L261) · [Before (L2349-L2361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2349-L2361)

```diff
-       function cZ(ZZ, fZ, QZ) {
-         if (void 0 === ZZ) return -1;
-         for (let aZ = QZ ?? 0; aZ < ZZ.length; aZ++)
-           if (fZ(ZZ[aZ], aZ)) return aZ;
-         return -1
-       }
- 
-       function bZ(ZZ, fZ, QZ) {
-         if (void 0 === ZZ) return -1;
-         for (let aZ = QZ ?? ZZ.length - 1; aZ >= 0; aZ--)
-           if (fZ(ZZ[aZ], aZ)) return aZ;
-         return -1
-       }
+     function Ch(hh, bh) {
+       return hh ? bh ? hh + " " + bh : hh : bh
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2363-L2368` → after: `L263-L365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L263-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L263-L365) · [Before (L2363-L2368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2363-L2368)

```diff
-       function AZ(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cQ;
-         if (void 0 !== ZZ)
-           for (let aZ = 0; aZ < ZZ.length; aZ++)
-             if (QZ(ZZ[aZ], fZ)) return !0;
-         return !1
+     function ih(hh, bh, Bh, xh, kh, Oh) {
+       let vh, Zh, Rh = hh.textDirection == Vh.h.RTL,
+         nh = Rh,
+         oh = !1,
+         Wh = "top",
+         Th = bh.left - kh.left,
+         Hh = kh.right - bh.right,
+         th = xh.right - xh.left,
+         fh = xh.bottom - xh.top;
+       if (nh && Th < Math.min(th, Hh) ? nh = !1 : !nh && Hh < Math.min(th, Th) && (nh = !0), th <= (nh ? Th : Hh)) vh = Math.max(kh.top, Math.min(Bh.top, kh.bottom - fh)) - bh.top, Zh = Math.min(400, nh ? Th : Hh);
+       else {
+         oh = !0, Zh = Math.min(400, (Rh ? bh.right : kh.right - bh.left) - 30);
+         let hh = kh.bottom - bh.bottom;
+         hh >= fh || hh > bh.top ? vh = Bh.bottom - bh.top : (Wh = "bottom", vh = bh.bottom - Bh.top)
+       }
+       return {
+ ... (87 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2370-L2374` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L367-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L367-L368) · [Before (L2370-L2374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2370-L2374)

```diff
- 
-       function WZ(ZZ, fZ, QZ) {
-         for (let aZ = QZ ?? 0; aZ < ZZ.length; aZ++)
-           if (AZ(fZ, ZZ.charCodeAt(aZ))) return aZ;
-         return -1
+       mount() {
+         this.updateSel()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2376-L2383` → after: `L370-L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L370-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L370-L373) · [Before (L2376-L2383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2376-L2383)

```diff
- 
-       function SZ(ZZ, fZ) {
-         let QZ = 0;
-         if (void 0 !== ZZ)
-           for (let aZ = 0; aZ < ZZ.length; aZ++) {
-             fZ(ZZ[aZ], aZ) && QZ++
-           }
-         return QZ
+       showOptions(hh, bh) {
+         this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(hh, bh, this.range)), this.list.addEventListener("scroll", (() => {
+           this.info && this.view.requestMeasure(this.placeInfoReq)
+         }))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2385-L2398` → after: `L375-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L375-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L375-L385) · [Before (L2385-L2398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2385-L2398)

```diff
- 
-       function LZ(ZZ, fZ) {
-         if (void 0 !== ZZ) {
-           const QZ = ZZ.length;
-           let aZ = 0;
-           for (; aZ < QZ && fZ(ZZ[aZ]);) aZ++;
-           if (aZ < QZ) {
-             const sZ = ZZ.slice(0, aZ);
-             for (aZ++; aZ < QZ;) {
-               const QZ = ZZ[aZ];
-               fZ(QZ) && sZ.push(QZ), aZ++
-             }
-             return sZ
-           }
+       update(hh) {
+         var bh;
+         let Bh = hh.state.field(this.stateField),
+           xh = hh.startState.field(this.stateField);
+         if (this.updateTooltipClass(hh.state), Bh != xh) {
+           let {
+             options: Vh,
+             selected: kh,
+             disabled: Oh
+           } = Bh.open;
+           xh.open && xh.open.options == Vh || (this.range = Qh(Vh.length, kh, hh.state.facet(lh).maxRenderedOptions), this.showOptions(Vh, Bh.id)), this.updateSel(), Oh != (null === (bh = xh.open) || void 0 === bh ? void 0 : bh.disabled) && this.dom.classList.toggle("cm-tooltip-a … [truncated]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2402-L2406` → after: `L388-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L388-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L388-L394) · [Before (L2402-L2406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2402-L2406)

```diff
- 
-       function eZ(ZZ, fZ) {
-         let QZ = 0;
-         for (let aZ = 0; aZ < ZZ.length; aZ++) fZ(ZZ[aZ], aZ, ZZ) && (ZZ[QZ] = ZZ[aZ], QZ++);
-         ZZ.length = QZ
+       updateTooltipClass(hh) {
+         let bh = this.tooltipClass(hh);
+         if (bh != this.currentClass) {
+           for (let hh of this.currentClass.split(" ")) hh && this.dom.classList.remove(hh);
+           for (let hh of bh.split(" ")) hh && this.dom.classList.add(hh);
+           this.currentClass = bh
+         }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2408-L2410` → after: `L396-L397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L396-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L396-L397) · [Before (L2408-L2410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2408-L2410)

```diff
- 
-       function MZ(ZZ) {
-         ZZ.length = 0
+       positioned(hh) {
+         this.space = hh, this.info && this.view.requestMeasure(this.placeInfoReq)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2412-L2417` → after: `L399-L416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L399-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L399-L416) · [Before (L2412-L2417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2412-L2417)

```diff
- 
-       function XZ(ZZ, fZ) {
-         let QZ;
-         if (void 0 !== ZZ) {
-           QZ = [];
-           for (let aZ = 0; aZ < ZZ.length; aZ++) QZ.push(fZ(ZZ[aZ], aZ))
+       updateSel() {
+         let hh = this.view.state.field(this.stateField),
+           bh = hh.open;
+         (bh.selected > -1 && bh.selected < this.range.from || bh.selected >= this.range.to) && (this.range = Qh(bh.options.length, bh.selected, this.view.state.facet(lh).maxRenderedOptions), this.showOptions(bh.options, hh.id));
+         let Bh = this.updateSelectedOption(bh.selected);
+         if (Bh) {
+           this.destroyInfo();
+           let {
+             completion: xh
+           } = bh.options[bh.selected], {
+             info: kh
+           } = xh;
+           if (!kh) return;
+           let Oh = "string" === typeof kh ? document.createTextNode(kh) : kh(xh);
+           if (!Oh) return;
+           "then" in Oh ? Oh.then((bh => {
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2421-L2435` → after: `L419-L455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L419-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L419-L455) · [Before (L2421-L2435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2421-L2435)

```diff
- 
-       function* dZ(ZZ, fZ) {
-         for (const QZ of ZZ) yield fZ(QZ)
-       }
- 
-       function EZ(ZZ, fZ) {
-         if (void 0 !== ZZ)
-           for (let QZ = 0; QZ < ZZ.length; QZ++) {
-             const aZ = ZZ[QZ],
-               sZ = fZ(aZ, QZ);
-             if (aZ !== sZ) {
-               const aZ = ZZ.slice(0, QZ);
-               for (aZ.push(sZ), QZ++; QZ < ZZ.length; QZ++) aZ.push(fZ(ZZ[QZ], QZ));
-               return aZ
-             }
+       addInfoPane(hh, bh) {
+         this.destroyInfo();
+         let Bh = this.info = document.createElement("div");
+         if (Bh.className = "cm-tooltip cm-completionInfo", Bh.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != hh.nodeType) Bh.appendChild(hh), this.infoDestroy = null;
+         else {
+           let {
+             dom: bh,
+             destroy: xh
+           } = hh;
+           Bh.appendChild(bh), this.infoDestroy = xh || null
+         }
+         this.dom.appendChild(Bh), this.view.requestMeasure(this.placeInfoReq)
+       }
+       updateSelectedOption(hh) {
+         let bh = null;
+         for (let Bh = this.list.firstChild, xh = this.range.from; Bh; Bh = Bh.nextSibling, xh++) "LI" == Bh.nodeName && Bh.id ? xh == hh ? Bh.hasAttribute("aria-selected") || (Bh.setAttribute("aria-selected", "true"), bh = Bh) : Bh.hasAttribute("aria-selected") && (Bh.removeAttri … [truncated]
+ ... (21 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2446` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L458) · [Before (L2446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2446)

```diff
-         return fZ
+         return xh.top > Math.min(Vh.bottom, bh.bottom) - 10 || xh.bottom < Math.max(Vh.top, bh.top) + 10 ? null : this.view.state.facet(lh).positionInfo(this.view, bh, xh, Bh, Vh, this.dom)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2448-L2456` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L460-L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L460-L461) · [Before (L2448-L2456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2448-L2456)

```diff
- 
-       function iZ(ZZ, fZ) {
-         let QZ;
-         if (void 0 !== ZZ)
-           for (let aZ = 0; aZ < ZZ.length; aZ++) {
-             const sZ = fZ(ZZ[aZ], aZ);
-             sZ && (QZ = sQ(sZ) ? gf(QZ, sZ) : yf(QZ, sZ))
-           }
-         return QZ ?? NZ
+       placeInfo(hh) {
+         this.info && (hh ? (hh.style && (this.info.style.cssText = hh.style), this.info.className = "cm-tooltip cm-completionInfo " + (hh.class || "")) : this.info.style.cssText = "top: -1e6px")
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2458-L2464` → after: `L463-L482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L463-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L463-L482) · [Before (L2458-L2464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2458-L2464)

```diff
- 
-       function HZ(ZZ, fZ) {
-         const QZ = [];
-         if (void 0 !== ZZ)
-           for (let aZ = 0; aZ < ZZ.length; aZ++) {
-             const sZ = fZ(ZZ[aZ], aZ);
-             sZ && (sQ(sZ) ? gf(QZ, sZ) : QZ.push(sZ))
+       createListBox(hh, bh, Bh) {
+         const xh = document.createElement("ul");
+         xh.id = bh, xh.setAttribute("role", "listbox"), xh.setAttribute("aria-expanded", "true"), xh.setAttribute("aria-label", this.view.state.phrase("Completions")), xh.addEventListener("mousedown", (hh => {
+           hh.target == xh && hh.preventDefault()
+         }));
+         let Vh = null;
+         for (let kh = Bh.from; kh < Bh.to; kh++) {
+           let {
+             completion: Oh,
+             match: vh
+           } = hh[kh], {
+             section: Zh
+           } = Oh;
+           if (Zh) {
+             let hh = "string" == typeof Zh ? Zh : Zh.name;
+             if (hh != Vh && (kh > Bh.from || 0 == Bh.from))
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2466-L2482` → after: `L484-L490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L484-L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L484-L490) · [Before (L2466-L2482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2466-L2482)

```diff
-         return QZ
-       }
- 
-       function* PZ(ZZ, fZ) {
-         for (const QZ of ZZ) {
-           const ZZ = fZ(QZ);
-           ZZ && (yield* ZZ)
-         }
-       }
- 
-       function UZ(ZZ, fZ) {
-         let QZ;
-         if (void 0 !== ZZ)
-           for (let aZ = 0; aZ < ZZ.length; aZ++) {
-             const sZ = ZZ[aZ],
-               GZ = fZ(sZ, aZ);
- ... (1 more removed lines; see GitHub link above)
+           const Rh = xh.appendChild(document.createElement("li"));
+           Rh.id = bh + "-" + kh, Rh.setAttribute("role", "option");
+           let nh = this.optionClass(Oh);
+           nh && (Rh.className = nh);
+           for (let hh of this.optionContent) {
+             let bh = hh(Oh, this.view.state, this.view, vh);
+             bh && Rh.appendChild(bh)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2494` → after: `L493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L493) · [Before (L2494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2494)

```diff
-         return QZ
+         return Bh.from && xh.classList.add("cm-completionListIncompleteTop"), Bh.to < hh.length && xh.classList.add("cm-completionListIncompleteBottom"), xh
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2496-L2504` → after: `L495-L496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L495-L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L495-L496) · [Before (L2496-L2504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2496-L2504)

```diff
- 
-       function VZ(ZZ, fZ) {
-         const QZ = [];
-         if (void 0 !== ZZ)
-           for (let aZ = 0; aZ < ZZ.length; aZ++) {
-             const sZ = fZ(ZZ[aZ], aZ);
-             void 0 !== sZ && QZ.push(sZ)
-           }
-         return QZ
+       destroyInfo() {
+         this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2506-L2511` → after: `L498-L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L498-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L498-L499) · [Before (L2506-L2511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2506-L2511)

```diff
- 
-       function* DZ(ZZ, fZ) {
-         for (const QZ of ZZ) {
-           const ZZ = fZ(QZ);
-           void 0 !== ZZ && (yield ZZ)
-         }
+       destroy() {
+         this.destroyInfo()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2514-L2518` → after: `L503-L505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L503-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L503-L505) · [Before (L2514-L2518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2514-L2518)

```diff
-       function YZ(ZZ, fZ, QZ) {
-         if (ZZ.has(fZ)) return ZZ.get(fZ);
-         const aZ = QZ();
-         return ZZ.set(fZ, aZ), aZ
-       }
+     function ph(hh, bh) {
+       return Bh => new Lh(Bh, hh, bh)
+     }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2520-L2521` → after: `L507-L512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L507-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L507-L512) · [Before (L2520-L2521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2520-L2521)

```diff
-       function OZ(ZZ, fZ) {
-         return !ZZ.has(fZ) && (ZZ.add(fZ), !0)
+     function dh(hh) {
+       return 100 * (hh.boost || 0) + (hh.apply ? 10 : 0) + (hh.info ? 5 : 0) + (hh.type ? 1 : 0)
+     }
+     class Ih {
+       constructor(hh, bh, Bh, xh, Vh, kh) {
+         this.options = hh, this.attrs = bh, this.tooltip = Bh, this.timestamp = xh, this.selected = Vh, this.disabled = kh
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2523-L2525` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L514-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L514-L515) · [Before (L2523-L2525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2523-L2525)

```diff
- 
-       function* FZ(ZZ) {
-         yield ZZ
+       setSelected(hh, bh) {
+         return hh == this.selected || hh >= this.options.length ? this : new Ih(this.options, Nh(bh, hh), this.tooltip, this.timestamp, hh, this.disabled)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2527-L2543` → after: `L517-L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L517-L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L517-L566) · [Before (L2527-L2543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2527-L2543)

```diff
- 
-       function TZ(ZZ, fZ, QZ) {
-         let aZ;
-         if (void 0 !== ZZ) {
-           aZ = [];
-           const sZ = ZZ.length;
-           let GZ, pZ, yZ = 0,
-             rZ = 0;
-           for (; yZ < sZ;) {
-             for (; rZ < sZ;) {
-               if (pZ = fZ(ZZ[rZ], rZ), 0 === rZ) GZ = pZ;
-               else if (pZ !== GZ) break;
-               rZ++
-             }
-             if (yZ < rZ) {
-               const fZ = QZ(ZZ.slice(yZ, rZ), GZ, yZ, rZ);
- ... (1 more removed lines; see GitHub link above)
+       static build(hh, bh, Bh, xh, Vh, kh) {
+         if (xh && !kh && hh.some((hh => hh.isPending))) return xh.setDisabled();
+         let Oh = function(hh, bh) {
+           let Bh = [],
+             xh = null,
+             Vh = null,
+             kh = hh => {
+               Bh.push(hh);
+               let {
+                 section: bh
+               } = hh.completion;
+               if (bh) {
+                 xh || (xh = []);
+                 let hh = "string" == typeof bh ? bh : bh.name;
+                 xh.some((bh => bh.name == hh)) || xh.push("string" == typeof bh ? {
+                   name: hh
+ ... (34 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2548` → after: `L588-L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L588-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L588-L592) · [Before (L2548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2548)

```diff
-         return aZ
+         return new Ih(Oh, Nh(Bh, vh), {
+           pos: hh.reduce(((hh, bh) => bh.hasResult() ? Math.min(hh, bh.from) : hh), 1e8),
+           create: jh,
+           above: Vh.aboveCursor
+         }, xh ? xh.timestamp : Date.now(), vh, !1)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2550-L2557` → after: `L594-L598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L594-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L594-L598) · [Before (L2550-L2557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2550-L2557)

```diff
- 
-       function RZ(ZZ, fZ) {
-         if (void 0 === ZZ) return;
-         const QZ = new Map;
-         return ZZ.forEach(((ZZ, aZ) => {
-           const [sZ, GZ] = fZ(aZ, ZZ);
-           QZ.set(sZ, GZ)
-         })), QZ
+       map(hh) {
+         return new Ih(this.options, this.attrs, {
+           ...this.tooltip,
+           pos: hh.mapPos(this.tooltip.pos)
+         }, this.timestamp, this.selected, this.disabled)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2559-L2566` → after: `L600-L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L600-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L600-L601) · [Before (L2559-L2566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2559-L2566)

```diff
- 
-       function mZ(ZZ, fZ) {
-         if (void 0 !== ZZ) {
-           if (void 0 === fZ) return ZZ.length > 0;
-           for (let QZ = 0; QZ < ZZ.length; QZ++)
-             if (fZ(ZZ[QZ])) return !0
-         }
-         return !1
+       setDisabled() {
+         return new Ih(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2568-L2572` → after: `L603-L606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L603-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L603-L606) · [Before (L2568-L2572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2568-L2572)

```diff
- 
-       function lZ(ZZ, fZ, QZ) {
-         let aZ;
-         for (let sZ = 0; sZ < ZZ.length; sZ++) fZ(ZZ[sZ]) ? aZ = void 0 === aZ ? sZ : aZ : void 0 !== aZ && (QZ(aZ, sZ), aZ = void 0);
-         void 0 !== aZ && QZ(aZ, ZZ.length)
+     }
+     class Jh {
+       constructor(hh, bh, Bh) {
+         this.active = hh, this.id = bh, this.open = Bh
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2574-L2576` → after: `L608-L609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L608-L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L608-L609) · [Before (L2574-L2576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2574-L2576)

```diff
- 
-       function xZ(ZZ, fZ) {
-         return void 0 === fZ || 0 === fZ.length ? ZZ : void 0 === ZZ || 0 === ZZ.length ? fZ : [...ZZ, ...fZ]
+       static start() {
+         return new Jh(gh, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2579` → after: `L644-L681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L644-L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L644-L681) · [Before (L2579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2579)

```diff
-       function wZ(ZZ, fZ) {
+     function Nh(hh, bh) {
+       let Bh = {
+         "aria-autocomplete": "list",
+         "aria-haspopup": "listbox",
+         "aria-controls": hh
+       };
+       return bh > -1 && (Bh["aria-activedescendant"] = hh + "-" + bh), Bh
+     }
+     const gh = [];
+ 
+     function Fh(hh, bh) {
+       if (hh.isUserEvent("input.complete")) {
+         let Bh = hh.annotation(Th);
+         if (Bh && bh.activateOnCompletion(Bh)) return 12
+       }
+       let Bh = hh.isUserEvent("input.type");
+ ... (22 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2582-L2584` → after: `L684-L685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L684-L685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L684-L685) · [Before (L2582-L2584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2582-L2584)

```diff
- 
-       function jZ(ZZ) {
-         return ZZ.map(wZ)
+       updateFor(hh, bh) {
+         return this.map(hh.changes)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2586-L2599` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L687-L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L687-L688) · [Before (L2586-L2599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2586-L2599)

```diff
- 
-       function BZ(ZZ, fZ, QZ) {
-         const aZ = jZ(ZZ);
-         ! function(ZZ, fZ, QZ) {
-           fZ.sort(((fZ, aZ) => QZ(ZZ[fZ], ZZ[aZ]) || SQ(fZ, aZ)))
-         }(ZZ, aZ, QZ);
-         let sZ = ZZ[aZ[0]];
-         const GZ = [aZ[0]];
-         for (let pZ = 1; pZ < aZ.length; pZ++) {
-           const QZ = aZ[pZ],
-             yZ = ZZ[QZ];
-           fZ(sZ, yZ) || (GZ.push(QZ), sZ = yZ)
-         }
-         return GZ.sort(), GZ.map((fZ => ZZ[fZ]))
+       map(hh) {
+         return this
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2601-L2607` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L690-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L690-L691) · [Before (L2601-L2607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2601-L2607)

```diff
- 
-       function Zf(ZZ, fZ, QZ) {
-         return 0 === ZZ.length ? [] : 1 === ZZ.length ? ZZ.slice() : QZ ? BZ(ZZ, fZ, QZ) : function(ZZ, fZ) {
-           const QZ = [];
-           for (let aZ = 0; aZ < ZZ.length; aZ++) If(QZ, ZZ[aZ], fZ);
-           return QZ
-         }(ZZ, fZ)
+       touches(hh) {
+         return hh.changes.touchesRange(oh(hh.state))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2609-L2611` → after: `L693-L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L693-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L693-L696) · [Before (L2609-L2611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2609-L2611)

```diff
- 
-       function ff() {
-         return []
+     }
+     class qh extends sh {
+       constructor(hh, bh, Bh, xh, Vh, kh) {
+         super(hh, 3, bh), this.limit = Bh, this.result = xh, this.from = Vh, this.to = kh
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2613-L2625` → after: `L698-L699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L698-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L698-L699) · [Before (L2613-L2625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2613-L2625)

```diff
- 
-       function Qf(ZZ, fZ, QZ, aZ, sZ) {
-         if (0 === ZZ.length) return ZZ.push(fZ), !0;
-         const GZ = ef(ZZ, fZ, vQ, QZ);
-         if (GZ < 0) {
-           if (aZ && !sZ) {
-             const QZ = ~GZ;
-             if (QZ > 0 && aZ(fZ, ZZ[QZ - 1])) return !1;
-             if (QZ < ZZ.length && aZ(fZ, ZZ[QZ])) return ZZ.splice(QZ, 1, fZ), !0
-           }
-           return ZZ.splice(~GZ, 0, fZ), !0
-         }
-         return !!sZ && (ZZ.splice(GZ, 0, fZ), !0)
+       hasResult() {
+         return !0
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2628-L2640` → after: `L734-L836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L734-L836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L734-L836) · [Before (L2628-L2640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2628-L2640)

```diff
-       function af(ZZ, fZ, QZ) {
-         return function(ZZ, fZ) {
-           if (0 === ZZ.length) return NZ;
-           let QZ = ZZ[0];
-           const aZ = [QZ];
-           for (let sZ = 1; sZ < ZZ.length; sZ++) {
-             const GZ = ZZ[sZ];
-             switch (fZ(GZ, QZ)) {
-               case !0:
-               case 0:
-                 continue;
-               case -1:
-                 return oa.fail("Array is unsorted.")
+     function Dh(hh, bh) {
+       const Bh = bh.completion.apply || bh.completion.label;
+       let xh = hh.state.field(ch).active.find((hh => hh.source == bh.source));
+       return xh instanceof qh && ("string" == typeof Bh ? hh.dispatch({
+         ...Hh(hh.state, Bh, xh.from, xh.to),
+         annotations: Th.of(bh.completion)
+       }) : Bh(hh, bh.completion, xh.from, xh.to), !0)
+     }
+     const jh = ph(ch, Dh);
+ 
+     function eh(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
+       return Bh => {
+         let xh = Bh.state.field(ch, !1);
+         if (!xh || !xh.open || xh.open.disabled || Date.now() - xh.open.timestamp < Bh.state.facet(lh).interactionDelay) return !1;
+         let kh, Oh = 1;
+ ... (87 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2642` → after: `L838-L984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L838-L984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L838-L984) · [Before (L2642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2642)

```diff
-             aZ.push(QZ = GZ)
+             let Oh = xh.active.find((hh => hh.source == kh.active.source));
+             if (Oh && Oh.isPending)
+               if (null == kh.done) {
+                 let hh = new sh(kh.active.source, 0);
+                 for (let bh of kh.updates) hh = hh.update(bh, Bh);
+                 hh.isPending || bh.push(hh)
+               } else this.startQuery(Oh)
+           }(bh.length || xh.open && xh.open.disabled) && this.view.dispatch({
+             effects: zh.of(bh)
+           })
+         }
+       }, {
+         eventHandlers: {
+           blur(hh) {
+             let bh = this.view.state.field(ch, !1);
+             if (bh && bh.tooltip && this.view.state.facet(lh).closeOnBlur) {
+ ... (131 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2644-L2654` → after: `L986-L1077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L986-L1077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L986-L1077) · [Before (L2644-L2654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2644-L2654)

```diff
-           return aZ
-         }(Kf(ZZ, fZ), QZ ?? fZ ?? EQ)
-       }
- 
-       function sf(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cQ;
-         if (void 0 === ZZ || void 0 === fZ) return ZZ === fZ;
-         if (ZZ.length !== fZ.length) return !1;
-         for (let aZ = 0; aZ < ZZ.length; aZ++)
-           if (!QZ(ZZ[aZ], fZ[aZ], aZ)) return !1;
-         return !0
+         },
+         ".cm-completionIcon-class": {
+           "&:after": {
+             content: "'\u25cb'"
+           }
+         },
+         ".cm-completionIcon-interface": {
+           "&:after": {
+             content: "'\u25cc'"
+           }
+         },
+         ".cm-completionIcon-variable": {
+           "&:after": {
+             content: "'\ud835\udc65'"
+           }
+         },
+ ... (76 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2656-L2662` → after: `L1079-L1103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1079-L1103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1079-L1103) · [Before (L2656-L2662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2656-L2662)

```diff
- 
-       function Gf(ZZ) {
-         let fZ;
-         if (void 0 !== ZZ)
-           for (let QZ = 0; QZ < ZZ.length; QZ++) {
-             const aZ = ZZ[QZ];
-             (fZ ?? !aZ) && (fZ ?? (fZ = ZZ.slice(0, QZ)), aZ && fZ.push(aZ))
+       static parse(hh) {
+         let bh, Bh = [],
+           xh = [],
+           Vh = [];
+         for (let kh of hh.split(/\r\n?|\n/)) {
+           for (; bh = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(kh);) {
+             let hh = bh[1] ? +bh[1] : null,
+               Oh = bh[2] || bh[3] || "",
+               vh = -1,
+               Zh = Oh.replace(/\\[{}]/g, (hh => hh[1]));
+             for (let bh = 0; bh < Bh.length; bh++)(null != hh ? Bh[bh].seq == hh : Zh && Bh[bh].name == Zh) && (vh = bh);
+             if (vh < 0) {
+               let bh = 0;
+               for (; bh < Bh.length && (null == hh || null != Bh[bh].seq && Bh[bh].seq < hh);) bh++;
+               Bh.splice(bh, 0, {
+                 seq: hh,
+ ... (9 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2664` → after: `L1105-L1110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1105-L1110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1105-L1110) · [Before (L2664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2664)

```diff
-         return fZ ?? ZZ
+           kh = kh.replace(/\\([{}])/g, ((hh, bh, Bh) => {
+             for (let kh of Vh) kh.line == xh.length && kh.from > Bh && (kh.from--, kh.to--);
+             return bh
+           })), xh.push(kh)
+         }
+         return new uh(xh, Vh)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2666-L2679` → after: `L1112-L1120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1112-L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1112-L1120) · [Before (L2666-L2679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2666-L2679)

```diff
- 
-       function pf(ZZ, fZ, QZ) {
-         if (!fZ || !ZZ || 0 === fZ.length || 0 === ZZ.length) return fZ;
-         const aZ = [];
-         ZZ: for (let sZ = 0, GZ = 0; GZ < fZ.length; GZ++) {
-           GZ > 0 && oa.assertGreaterThanOrEqual(QZ(fZ[GZ], fZ[GZ - 1]), 0);
-           fZ: for (const pZ = sZ; sZ < ZZ.length; sZ++) switch (sZ > pZ && oa.assertGreaterThanOrEqual(QZ(ZZ[sZ], ZZ[sZ - 1]), 0), QZ(fZ[GZ], ZZ[sZ])) {
-             case -1:
-               aZ.push(fZ[GZ]);
-               continue ZZ;
-             case 0:
-               continue ZZ;
-             case 1:
-               continue fZ
+     }
+     let hb = Vh.e.widget({
+         widget: new class extends Vh.t {
+           toDOM() {
+             let hh = document.createElement("span");
+             return hh.className = "cm-snippetFieldPosition", hh
+           }
+           ignoreEvent() {
+             return !1
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2682` → after: `L1123-L1129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1123-L1129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1123-L1129) · [Before (L2682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2682)

```diff
-         return aZ
+       }),
+       bb = Vh.e.mark({
+         class: "cm-snippetField"
+       });
+     class Bb {
+       constructor(hh, bh) {
+         this.eW = hh, this.active = bh, this.deco = Vh.e.set(hh.map((hh => (hh.from == hh.to ? hb : bb).range(hh.from, hh.to))), !0)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2684-L2686` → after: `L1131-L1138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1131-L1138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1131-L1138) · [Before (L2684-L2686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2684-L2686)

```diff
- 
-       function yf(ZZ, fZ) {
-         return void 0 === fZ ? ZZ : void 0 === ZZ ? [fZ] : (ZZ.push(fZ), ZZ)
+       map(hh) {
+         let bh = [];
+         for (let Bh of this.eW) {
+           let xh = Bh.map(hh);
+           if (!xh) return null;
+           bh.push(xh)
+         }
+         return new Bb(bh, this.active)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2688-L2690` → after: `L1140-L1141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1140-L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1140-L1141) · [Before (L2688-L2690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2688-L2690)

```diff
- 
-       function rf(ZZ, fZ) {
-         return void 0 === ZZ ? fZ : void 0 === fZ ? ZZ : sQ(ZZ) ? sQ(fZ) ? xZ(ZZ, fZ) : yf(ZZ, fZ) : sQ(fZ) ? yf(fZ, ZZ) : [ZZ, fZ]
+       selectionInsideField(hh) {
+         return hh.eW.every((hh => this.eW.some((bh => bh.field == this.active && bh.from <= hh.from && bh.to >= hh.to))))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2693-L2694` → after: `L1160-L1186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1160-L1186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1160-L1186) · [Before (L2693-L2694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2693-L2694)

```diff
-       function Nf(ZZ, fZ) {
-         return fZ < 0 ? ZZ.length + fZ : fZ
+     function Ob(hh, bh) {
+       return xh.j.create(hh.filter((hh => hh.field == bh)).map((hh => xh.j.range(hh.from, hh.to))))
+     }
+ 
+     function vb(hh) {
+       let bh = uh.parse(hh);
+       return (hh, Bh, Vh, kh) => {
+         let {
+           text: Oh,
+           eW: vh
+         } = bh.instantiate(hh.state, Vh), {
+           main: Zh
+         } = hh.state.selection, Rh = {
+           changes: {
+             from: Vh,
+             to: kh == Zh.from ? Zh.to : kh,
+ ... (11 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2697-L2701` → after: `L1190-L1272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1190-L1272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1190-L1272) · [Before (L2697-L2701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2697-L2701)

```diff
-       function gf(ZZ, fZ, QZ, aZ) {
-         if (void 0 === fZ || 0 === fZ.length) return ZZ;
-         if (void 0 === ZZ) return fZ.slice(QZ, aZ);
-         QZ = void 0 === QZ ? 0 : Nf(fZ, QZ), aZ = void 0 === aZ ? fZ.length : Nf(fZ, aZ);
-         for (let sZ = QZ; sZ < aZ && sZ < fZ.length; sZ++) void 0 !== fZ[sZ] && ZZ.push(fZ[sZ]);
+     function Zb(hh) {
+       return bh => {
+         let {
+           state: Bh,
+           dispatch: xh
+         } = bh, Vh = Bh.field(kb, !1);
+         if (!Vh || hh < 0 && 0 == Vh.active) return !1;
+         let kh = Vh.active + hh,
+           Oh = hh > 0 && !Vh.eW.some((bh => bh.field == kh + hh));
+         return xh(Bh.update({
+           selection: Ob(Vh.eW, kh),
+           effects: xb.of(Oh ? null : new Bb(Vh.eW, kh)),
+           scrollIntoView: !0
+         })), !0
+       }
+     }
+ ... (67 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2705-L2706` → after: `L1591-L1655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1591-L1655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1591-L1655) · [Before (L2705-L2706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2705-L2706)

```diff
-       function If(ZZ, fZ, QZ) {
-         return !AZ(ZZ, fZ, QZ) && (ZZ.push(fZ), !0)
+     function Rh() {
+       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return [Zh, Oh.of(Object.assign({
+         generatedID: Math.floor(1e9 * Math.random()).toString(36)
+       }, hh))]
+     }
+ 
+     function nh(hh, bh) {
+       let {
+         version: Bh,
+         unconfirmed: Rh
+       } = hh.field(Zh), {
+         clientID: nh
+       } = hh.facet(Oh);
+       Bh += bh.length;
+       let oh = [],
+ ... (49 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2708-L2710` → after: `L1657-L1658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1657-L1658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1657-L1658) · [Before (L2708-L2710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2708-L2710)

```diff
- 
-       function Cf(ZZ, fZ, QZ) {
-         return void 0 !== ZZ ? (If(ZZ, fZ, QZ), ZZ) : [fZ]
+       get context() {
+         return this.curContext ? this.curContext.context : null
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2712-L2714` → after: `L1660-L1661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1660-L1661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1660-L1661) · [Before (L2712-L2714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2712-L2714)

```diff
- 
-       function Kf(ZZ, fZ) {
-         return 0 === ZZ.length ? NZ : ZZ.slice().sort(fZ)
+       pushState(hh, bh) {
+         this.stack.push(this.state, bh, this.bufferBase + this.buffer.length), this.state = hh
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2716-L2718` → after: `L1663-L1714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1663-L1714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1663-L1714) · [Before (L2716-L2718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2716-L2718)

```diff
- 
-       function* vf(ZZ) {
-         for (let fZ = ZZ.length - 1; fZ >= 0; fZ--) yield ZZ[fZ]
+       reduce(hh) {
+         var bh;
+         let Bh = hh >> 19,
+           xh = 65535 & hh,
+           {
+             parser: Vh
+           } = this.p,
+           kh = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
+           Oh = Vh.dynamicPrecedence(xh);
+         if (Oh && (this.score += Oh), 0 == Bh) return this.pushState(Vh.getGoto(this.state, xh, !0), this.reducePos), xh < Vh.minRepeatTerm && this.storeNode(xh, this.reducePos, this.reducePos, kh ? 8 : 4, !0), void this.reduceContext(xh, this.reducePos);
+         let vh = this.stack.length - 3 * (Bh - 1) - (262144 & hh ? 6 : 0),
+           Zh = vh ? this.stack[vh - 2] : this.p.eW[0].from,
+           Rh = this.reducePos - Zh;
+         Rh >= 2e3 && !(null === (bh = this.p.parser.nodeSet.types[xh]) || void 0 === bh ? void 0 : bh.isAnonymous) && (Zh == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = Rh) : this.p.lastBigReductionSize < Rh && (this.p.bigReductionCou … [truncated]
+         let nh = vh ? this.stack[vh - 1] : 0,
+           oh = this.bufferBase + this.buffer.length - nh;
+ ... (36 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2720-L2724` → after: `L1716-L1769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1716-L1769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1716-L1769) · [Before (L2720-L2724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2720-L2724)

```diff
- 
-       function uf(ZZ, fZ, QZ, aZ) {
-         for (; QZ < aZ;) {
-           if (ZZ[QZ] !== fZ[QZ]) return !1;
-           QZ++
+       shift(hh, bh, Bh, xh) {
+         if (131072 & hh) this.pushState(65535 & hh, this.pos);
+         else if (0 == (262144 & hh)) {
+           let Vh = hh,
+             {
+               parser: kh
+             } = this.p;
+           this.pos = xh;
+           let Oh = kh.stateFlag(Vh, 1);
+           !Oh && (xh > Bh || bh <= kh.maxNode) && (this.reducePos = xh), this.pushState(Vh, Oh ? Bh : Math.min(Bh, this.reducePos)), this.shiftContext(bh, Bh), bh <= kh.maxNode && this.buffer.push(bh, Bh, xh, 4)
+         } else this.pos = xh, this.shiftContext(bh, Bh), bh <= this.p.parser.maxNode && this.buffer.push(bh, Bh, xh, 4)
+       }
+       apply(hh, bh, Bh, xh) {
+         65536 & hh ? this.reduce(hh) : this.shift(hh, bh, Bh, xh)
+       }
+       useNode(hh, bh) {
+ ... (38 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2726` → after: `L1771-L1778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1771-L1778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1771-L1778) · [Before (L2726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2726)

```diff
-         return !0
+         let Bh = [];
+         for (let xh = 0; xh < bh.length && Bh.length < 4; xh += 2) {
+           let hh = bh[xh + 1];
+           if (hh == this.state) continue;
+           let Vh = this.split();
+           Vh.pushState(hh, this.pos), Vh.storeNode(0, Vh.pos, Vh.pos, 4, !0), Vh.shiftContext(bh[xh], this.pos), Vh.reducePos = this.pos, Vh.score -= 200, Bh.push(Vh)
+         }
+         return Bh
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2728-L2733` → after: `L1780-L1796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1780-L1796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1780-L1796) · [Before (L2728-L2733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2728-L2733)

```diff
-       var qf = Array.prototype.at ? (ZZ, fZ) => null == ZZ ? void 0 : ZZ.at(fZ) : (ZZ, fZ) => {
-         if (void 0 !== ZZ && (fZ = Nf(ZZ, fZ)) < ZZ.length) return ZZ[fZ]
-       };
- 
-       function zf(ZZ) {
-         return void 0 === ZZ || 0 === ZZ.length ? void 0 : ZZ[0]
+       forceReduce() {
+         let {
+           parser: hh
+         } = this.p, bh = hh.stateSlot(this.state, 5);
+         if (0 == (65536 & bh)) return !1;
+         if (!hh.validAction(this.state, bh)) {
+           let Bh = bh >> 19,
+             xh = 65535 & bh,
+             Vh = this.stack.length - 3 * Bh;
+           if (Vh < 0 || hh.getGoto(this.stack[Vh], xh, !1) < 0) {
+             let hh = this.findForcedReduction();
+             if (null == hh) return !1;
+             bh = hh
+           }
+           this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2735-L2738` → after: `L1798-L1817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1798-L1817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1798-L1817) · [Before (L2735-L2738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2735-L2738)

```diff
- 
-       function hf(ZZ) {
-         if (void 0 !== ZZ)
-           for (const fZ of ZZ) return fZ
+       findForcedReduction() {
+         let {
+           parser: hh
+         } = this.p, bh = [], Bh = (xh, Vh) => {
+           if (!bh.includes(xh)) return bh.push(xh), hh.allActions(xh, (bh => {
+             if (393216 & bh);
+             else if (65536 & bh) {
+               let Bh = (bh >> 19) - Vh;
+               if (Bh > 1) {
+                 let xh = 65535 & bh,
+                   Vh = this.stack.length - 3 * Bh;
+                 if (Vh >= 0 && hh.getGoto(this.stack[Vh], xh, !1) >= 0) return Bh << 19 | 65536 | xh
+               }
+             } else {
+               let hh = Bh(bh, Vh + 1);
+               if (null != hh) return hh
+ ... (4 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2740-L2742` → after: `L1819-L1824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1819-L1824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1819-L1824) · [Before (L2740-L2742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2740-L2742)

```diff
- 
-       function of(ZZ) {
-         return oa.assert(0 !== ZZ.length), ZZ[0]
+       forceAll() {
+         for (; !this.p.parser.stateFlag(this.state, 2);)
+           if (!this.forceReduce()) {
+             this.storeNode(0, this.pos, this.pos, 4, !0);
+             break
+           } return this
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2744-L2747` → after: `L1826-L1831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1826-L1831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1826-L1831) · [Before (L2744-L2747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2744-L2747)

```diff
- 
-       function nf(ZZ) {
-         for (const fZ of ZZ) return fZ;
-         oa.fail("iterator is empty")
+       get deadEnd() {
+         if (3 != this.stack.length) return !1;
+         let {
+           parser: hh
+         } = this.p;
+         return 65535 == hh.data[hh.stateSlot(this.state, 1)] && !hh.stateSlot(this.state, 4)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2749-L2751` → after: `L1833-L1834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1833-L1834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1833-L1834) · [Before (L2749-L2751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2749-L2751)

```diff
- 
-       function Jf(ZZ) {
-         return void 0 === ZZ || 0 === ZZ.length ? void 0 : ZZ[ZZ.length - 1]
+       restart() {
+         this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2753-L2755` → after: `L1836-L1840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1836-L1840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1836-L1840) · [Before (L2753-L2755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2753-L2755)

```diff
- 
-       function bf(ZZ) {
-         return oa.assert(0 !== ZZ.length), ZZ[ZZ.length - 1]
+       sameState(hh) {
+         if (this.state != hh.state || this.stack.length != hh.stack.length) return !1;
+         for (let bh = 0; bh < this.stack.length; bh += 3)
+           if (this.stack[bh] != hh.stack[bh]) return !1;
+         return !0
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2757-L2759` → after: `L1842-L1843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1842-L1843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1842-L1843) · [Before (L2757-L2759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2757-L2759)

```diff
- 
-       function Af(ZZ) {
-         return void 0 !== ZZ && 1 === ZZ.length ? ZZ[0] : void 0
+       get parser() {
+         return this.p.parser
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2761-L2763` → after: `L1845-L1846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1845-L1846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1845-L1846) · [Before (L2761-L2763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2761-L2763)

```diff
- 
-       function Wf(ZZ) {
-         return oa.checkDefined(Af(ZZ))
+       dialectEnabled(hh) {
+         return this.p.parser.dialect.flags[hh]
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2765-L2767` → after: `L1848-L1849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1848-L1849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1848-L1849) · [Before (L2765-L2767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2765-L2767)

```diff
- 
-       function Sf(ZZ) {
-         return void 0 !== ZZ && 1 === ZZ.length ? ZZ[0] : ZZ
+       shiftContext(hh, bh) {
+         this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, hh, this, this.p.stream.reset(bh)))
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2769-L2772` → after: `L1851-L1852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1851-L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1851-L1852) · [Before (L2769-L2772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2769-L2772)

```diff
- 
-       function Lf(ZZ, fZ, QZ) {
-         const aZ = ZZ.slice(0);
-         return aZ[fZ] = QZ, aZ
+       reduceContext(hh, bh) {
+         this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, hh, this, this.p.stream.reset(bh)))
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2774-L2776` → after: `L1854-L1856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1854-L1856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1854-L1856) · [Before (L2774-L2776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2774-L2776)

```diff
- 
-       function ef(ZZ, fZ, QZ, aZ, sZ) {
-         return Mf(ZZ, QZ(fZ), QZ, aZ, sZ)
+       emitContext() {
+         let hh = this.buffer.length - 1;
+         (hh < 0 || -3 != this.buffer[hh]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2778-L2795` → after: `L1858-L1860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1858-L1860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1858-L1860) · [Before (L2778-L2795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2778-L2795)

```diff
- 
-       function Mf(ZZ, fZ, QZ, aZ, sZ) {
-         if (!mZ(ZZ)) return -1;
-         let GZ = sZ ?? 0,
-           pZ = ZZ.length - 1;
-         for (; GZ <= pZ;) {
-           const sZ = GZ + (pZ - GZ >> 1);
-           switch (aZ(QZ(ZZ[sZ], sZ), fZ)) {
-             case -1:
-               GZ = sZ + 1;
-               break;
-             case 0:
-               return sZ;
-             case 1:
-               pZ = sZ - 1
-           }
- ... (2 more removed lines; see GitHub link above)
+       emitLookAhead() {
+         let hh = this.buffer.length - 1;
+         (hh < 0 || -4 != this.buffer[hh]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2797-L2807` → after: `L1862-L1865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1862-L1865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1862-L1865) · [Before (L2797-L2807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2797-L2807)

```diff
- 
-       function Xf(ZZ, fZ, QZ, aZ, sZ) {
-         if (ZZ && ZZ.length > 0) {
-           const GZ = ZZ.length;
-           if (GZ > 0) {
-             let pZ = void 0 === aZ || aZ < 0 ? 0 : aZ;
-             const yZ = void 0 === sZ || pZ + sZ > GZ - 1 ? GZ - 1 : pZ + sZ;
-             let rZ;
-             for (arguments.length <= 2 ? (rZ = ZZ[pZ], pZ++) : rZ = QZ; pZ <= yZ;) rZ = fZ(rZ, ZZ[pZ], pZ), pZ++;
-             return rZ
-           }
+       updateContext(hh) {
+         if (hh != this.curContext.context) {
+           let bh = new kh(this.curContext.tracker, hh);
+           bh.hash != this.curContext.hash && this.emitContext(), this.curContext = bh
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2811-L2814` → after: `L1868-L1869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1868-L1869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1868-L1869) · [Before (L2811-L2814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2811-L2814)

```diff
-       var df = Object.prototype.hasOwnProperty;
- 
-       function Ef(ZZ, fZ) {
-         return df.call(ZZ, fZ)
+       setLookAhead(hh) {
+         return !(hh <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = hh, !0)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2816-L2818` → after: `L1871-L1872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1871-L1872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1871-L1872) · [Before (L2816-L2818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2816-L2818)

```diff
- 
-       function tf(ZZ, fZ) {
-         return df.call(ZZ, fZ) ? ZZ[fZ] : void 0
+       close() {
+         this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2820-L2824` → after: `L1874-L1877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1874-L1877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1874-L1877) · [Before (L2820-L2824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2820-L2824)

```diff
- 
-       function Hf(ZZ) {
-         const fZ = [];
-         for (const QZ in ZZ) df.call(ZZ, QZ) && fZ.push(QZ);
-         return fZ
+     }
+     class kh {
+       constructor(hh, bh) {
+         this.tracker = hh, this.context = bh, this.hash = hh.strict ? hh.hash(bh) : 0
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2826-L2833` → after: `L1879-L1882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1879-L1882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1879-L1882) · [Before (L2826-L2833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2826-L2833)

```diff
- 
-       function Pf(ZZ) {
-         const fZ = [];
-         do {
-           const QZ = Object.getOwnPropertyNames(ZZ);
-           for (const ZZ of QZ) If(fZ, ZZ)
-         } while (ZZ = Object.getPrototypeOf(ZZ));
-         return fZ
+     }
+     class Oh {
+       constructor(hh) {
+         this.start = hh, this.state = hh.state, this.stack = hh.stack, this.base = this.stack.length
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2835-L2839` → after: `L1884-L1889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1884-L1889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1884-L1889) · [Before (L2835-L2839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2835-L2839)

```diff
- 
-       function Uf(ZZ) {
-         const fZ = [];
-         for (const QZ in ZZ) df.call(ZZ, QZ) && fZ.push(ZZ[QZ]);
-         return fZ
+       reduce(hh) {
+         let bh = 65535 & hh,
+           Bh = hh >> 19;
+         0 == Bh ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (Bh - 1);
+         let xh = this.start.p.parser.getGoto(this.stack[this.base - 3], bh, !0);
+         this.state = xh
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2841-L2845` → after: `L1891-L1894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1891-L1894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1891-L1894) · [Before (L2841-L2845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2841-L2845)

```diff
- 
-       function kf(ZZ, fZ) {
-         const QZ = new Array(ZZ);
-         for (let aZ = 0; aZ < ZZ; aZ++) QZ[aZ] = fZ(aZ);
-         return QZ
+     }
+     class vh {
+       constructor(hh, bh, Bh) {
+         this.stack = hh, this.pos = bh, this.index = Bh, this.buffer = hh.buffer, 0 == this.index && this.maybeNext()
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2847-L2851` → after: `L1896-L1898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1896-L1898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1896-L1898) · [Before (L2847-L2851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2847-L2851)

```diff
- 
-       function Vf(ZZ, fZ) {
-         const QZ = [];
-         for (const aZ of ZZ) QZ.push(fZ ? fZ(aZ) : aZ);
-         return QZ
+       static create(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hh.bufferBase + hh.buffer.length;
+         return new vh(hh, bh, bh - hh.bufferBase)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2853-L2859` → after: `L1900-L1902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1900-L1902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1900-L1902) · [Before (L2853-L2859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2853-L2859)

```diff
- 
-       function Df(ZZ) {
-         for (var fZ = arguments.length, QZ = new Array(fZ > 1 ? fZ - 1 : 0), aZ = 1; aZ < fZ; aZ++) QZ[aZ - 1] = arguments[aZ];
-         for (const sZ of QZ)
-           if (void 0 !== sZ)
-             for (const fZ in sZ) Ef(sZ, fZ) && (ZZ[fZ] = sZ[fZ]);
-         return ZZ
+       maybeNext() {
+         let hh = this.stack.parent;
+         null != hh && (this.index = this.stack.bufferBase - hh.bufferBase, this.stack = hh, this.buffer = hh.buffer)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2861-L2872` → after: `L1904-L1914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1904-L1914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1904-L1914) · [Before (L2861-L2872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2861-L2872)

```diff
- 
-       function Yf(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cQ;
-         if (ZZ === fZ) return !0;
-         if (!ZZ || !fZ) return !1;
-         for (const aZ in ZZ)
-           if (df.call(ZZ, aZ)) {
-             if (!df.call(fZ, aZ)) return !1;
-             if (!QZ(ZZ[aZ], fZ[aZ])) return !1
-           } for (const aZ in fZ)
-           if (df.call(fZ, aZ) && !df.call(ZZ, aZ)) return !1;
-         return !0
+       get id() {
+         return this.buffer[this.index - 4]
+       }
+       get start() {
+         return this.buffer[this.index - 3]
+       }
+       get end() {
+         return this.buffer[this.index - 2]
+       }
+       get size() {
+         return this.buffer[this.index - 1]
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2875-L2881` → after: `L1924-L1968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1924-L1968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1924-L1968) · [Before (L2875-L2881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2875-L2881)

```diff
-       function Of(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vQ;
-         const aZ = new Map;
-         for (let sZ = 0; sZ < ZZ.length; sZ++) {
-           const GZ = ZZ[sZ],
-             pZ = fZ(GZ);
-           void 0 !== pZ && aZ.set(pZ, QZ(GZ))
+     function Zh(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
+       if ("string" != typeof hh) return hh;
+       let Bh = null;
+       for (let xh = 0, Vh = 0; xh < hh.length;) {
+         let kh = 0;
+         for (;;) {
+           let bh = hh.charCodeAt(xh++),
+             Bh = !1;
+           if (126 == bh) {
+             kh = 65535;
+             break
+           }
+           bh >= 92 && bh--, bh >= 34 && bh--;
+           let Vh = bh - 32;
+           if (Vh >= 46 && (Vh -= 46, Bh = !0), kh += Vh, Bh) break;
+ ... (29 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2885-L2891` → after: `L1972-L1990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1972-L1990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1972-L1990) · [Before (L2885-L2891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2885-L2891)

```diff
- 
-       function Ff(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vQ;
-         const aZ = [];
-         for (let sZ = 0; sZ < ZZ.length; sZ++) {
-           const GZ = ZZ[sZ];
-           aZ[fZ(GZ)] = QZ(GZ)
+       clipPos(hh) {
+         if (hh >= this.range.from && hh < this.range.to) return hh;
+         for (let bh of this.eW)
+           if (bh.to > hh) return Math.max(hh, bh.from);
+         return this.end
+       }
+       peek(hh) {
+         let bh, Bh, xh = this.chunkOff + hh;
+         if (xh >= 0 && xh < this.chunk.length) bh = this.pos + hh, Bh = this.chunk.charCodeAt(xh);
+         else {
+           let xh = this.resolveOffset(hh, 1);
+           if (null == xh) return -1;
+           if (bh = xh, bh >= this.chunk2Pos && bh < this.chunk2Pos + this.chunk2.length) Bh = this.chunk2.charCodeAt(bh - this.chunk2Pos);
+           else {
+             let hh = this.rangeIndex,
+               xh = this.range;
+ ... (3 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2893` → after: `L1992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1992) · [Before (L2893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2893)

```diff
-         return aZ
+         return bh >= this.token.lookAhead && (this.token.lookAhead = bh + 1), Bh
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2895-L2901` → after: `L1994-L2014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1994-L2014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L1994-L2014) · [Before (L2895-L2901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2895-L2901)

```diff
- 
-       function Tf(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vQ;
-         const aZ = Bf();
-         for (let sZ = 0; sZ < ZZ.length; sZ++) {
-           const GZ = ZZ[sZ];
-           aZ.add(fZ(GZ), QZ(GZ))
+       acceptToken(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           Bh = bh ? this.resolveOffset(bh, -1) : this.pos;
+         if (null == Bh || Bh < this.token.start) throw new RangeError("Token end out of bounds");
+         this.token.value = hh, this.token.end = Bh
+       }
+       acceptTokenTo(hh, bh) {
+         this.token.value = hh, this.token.end = bh
+       }
+       getChunk() {
+         if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
+           let {
+             chunk: hh,
+             chunkPos: bh
+           } = this;
+           this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = hh, this.chunk2Pos = bh, this.chunkOff = this.pos - this.chunkPos
+ ... (5 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2905-L2908` → after: `L2017-L2018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2017-L2018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2017-L2018) · [Before (L2905-L2908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2905-L2908)

```diff
- 
-       function Rf(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vQ;
-         return Vf(Tf(ZZ, fZ).values(), QZ)
+       readNext() {
+         return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2910-L2919` → after: `L2020-L2026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2020-L2026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2020-L2026) · [Before (L2910-L2919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2910-L2919)

```diff
- 
-       function mf(ZZ, fZ) {
-         const QZ = {};
-         if (void 0 !== ZZ)
-           for (let aZ = 0; aZ < ZZ.length; aZ++) {
-             const sZ = ZZ[aZ],
-               GZ = `${fZ(sZ)}`;
-             (QZ[GZ] ?? (QZ[GZ] = [])).push(sZ)
-           }
-         return QZ
+       advance() {
+         let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+         for (this.chunkOff += hh; this.pos + hh >= this.range.to;) {
+           if (this.rangeIndex == this.eW.length - 1) return this.setDone();
+           hh -= this.range.to - this.pos, this.range = this.eW[++this.rangeIndex], this.pos = this.range.from
+         }
+         return this.pos += hh, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2921-L2925` → after: `L2028-L2029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2028-L2029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2028-L2029) · [Before (L2921-L2925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2921-L2925)

```diff
- 
-       function lf(ZZ) {
-         const fZ = {};
-         for (const QZ in ZZ) df.call(ZZ, QZ) && (fZ[QZ] = ZZ[QZ]);
-         return fZ
+       setDone() {
+         return this.pos = this.chunkPos = this.end, this.range = this.eW[this.rangeIndex = this.eW.length - 1], this.chunk = "", this.next = -1
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2927-L2931` → after: `L2031-L2048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2031-L2048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2031-L2048) · [Before (L2927-L2931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2927-L2931)

```diff
- 
-       function xf(ZZ, fZ) {
-         const QZ = {};
-         for (const aZ in fZ) df.call(fZ, aZ) && (QZ[aZ] = fZ[aZ]);
-         for (const aZ in ZZ) df.call(ZZ, aZ) && (QZ[aZ] = ZZ[aZ]);
+       reset(hh, bh) {
+         if (bh ? (this.token = bh, bh.start = hh, bh.lookAhead = hh + 1, bh.value = bh.extended = -1) : this.token = nh, this.pos != hh) {
+           if (this.pos = hh, hh == this.end) return this.setDone(), this;
+           for (; hh < this.range.from;) this.range = this.eW[--this.rangeIndex];
+           for (; hh >= this.range.to;) this.range = this.eW[++this.rangeIndex];
+           hh >= this.chunkPos && hh < this.chunkPos + this.chunk.length ? this.chunkOff = hh - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
+         }
+         return this
+       }
+       read(hh, bh) {
+         if (hh >= this.chunkPos && bh <= this.chunkPos + this.chunk.length) return this.chunk.slice(hh - this.chunkPos, bh - this.chunkPos);
+         if (hh >= this.chunk2Pos && bh <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(hh - this.chunk2Pos, bh - this.chunk2Pos);
+         if (hh >= this.range.from && bh <= this.range.to) return this.input.read(hh, bh);
+         let Bh = "";
+         for (let xh of this.eW) {
+           if (xh.from >= bh) break;
+ ... (2 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2934-L2936` → after: `L2051-L2054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2051-L2054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2051-L2054) · [Before (L2934-L2936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2934-L2936)

```diff
- 
-       function wf(ZZ, fZ) {
-         for (const QZ in fZ) df.call(fZ, QZ) && (ZZ[QZ] = fZ[QZ])
+     }
+     class Wh {
+       constructor(hh, bh) {
+         this.data = hh, this.id = bh
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2938-L2940` → after: `L2056-L2086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2056-L2086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2056-L2086) · [Before (L2938-L2940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2938-L2940)

```diff
- 
-       function jf(ZZ, fZ) {
-         return null == fZ ? void 0 : fZ.bind(ZZ)
+       token(hh, bh) {
+         let {
+           parser: Bh
+         } = bh.p;
+         th(this.data, hh, bh, this.id, Bh.data, Bh.tokenPrecTable)
+       }
+     }
+     Wh.prototype.contextual = Wh.prototype.fallback = Wh.prototype.extend = !1;
+     class Th {
+       constructor(hh, bh, Bh) {
+         this.precTable = bh, this.elseToken = Bh, this.data = "string" == typeof hh ? Zh(hh) : hh
+       }
+       token(hh, bh) {
+         let Bh = hh.pos,
+           xh = 0;
+         for (;;) {
+ ... (15 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2943-L2945` → after: `L2090-L2170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2090-L2170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2090-L2170) · [Before (L2943-L2945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2943-L2945)

```diff
-       function Bf() {
-         const ZZ = new Map;
-         return ZZ.add = ZQ, ZZ.remove = fQ, ZZ
+     function th(hh, bh, Bh, xh, Vh, kh) {
+       let Oh = 0,
+         vh = 1 << xh,
+         {
+           dialect: Zh
+         } = Bh.p.parser;
+       hh: for (; 0 != (vh & hh[Oh]);) {
+         let Bh = hh[Oh + 1];
+         for (let oh = Oh + 3; oh < Bh; oh += 2)
+           if ((hh[oh + 1] & vh) > 0) {
+             let Bh = hh[oh];
+             if (Zh.allows(Bh) && (-1 == bh.token.value || bh.token.value == Bh || Xh(Bh, bh.token.value, Vh, kh))) {
+               bh.acceptToken(Bh);
+               break
+             }
+           } let xh = bh.next,
+ ... (65 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2947-L2950` → after: `L2172-L2206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2172-L2206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2172-L2206) · [Before (L2947-L2950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2947-L2950)

```diff
- 
-       function ZQ(ZZ, fZ) {
-         let QZ = this.get(ZZ);
-         return void 0 !== QZ ? QZ.push(fZ) : this.set(ZZ, QZ = [fZ]), QZ
+       nextFragment() {
+         let hh = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
+         if (hh) {
+           for (this.safeFrom = hh.openStart ? wh(hh.tree, hh.from + hh.offset, 1) - hh.offset : hh.from, this.safeTo = hh.openEnd ? wh(hh.tree, hh.to + hh.offset, -1) - hh.offset : hh.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
+           this.trees.push(hh.tree), this.start.push(-hh.offset), this.index.push(0), this.nextStart = this.safeFrom
+         } else this.nextStart = 1e9
+       }
+       nodeAt(hh) {
+         if (hh < this.nextStart) return null;
+         for (; this.fragment && this.safeTo <= hh;) this.nextFragment();
+         if (!this.fragment) return null;
+         for (;;) {
+           let bh = this.trees.length - 1;
+           if (bh < 0) return this.nextFragment(), null;
+           let Bh = this.trees[bh],
+             Vh = this.index[bh];
+ ... (19 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2952-L2955` → after: `L2208-L2211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2208-L2211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2208-L2211) · [Before (L2952-L2955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2952-L2955)

```diff
- 
-       function fQ(ZZ, fZ) {
-         const QZ = this.get(ZZ);
-         void 0 !== QZ && (BQ(QZ, fZ), QZ.length || this.delete(ZZ))
+     }
+     class Ch {
+       constructor(hh, bh) {
+         this.stream = bh, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = hh.tokenizers.map((hh => new Rh))
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2957-L2963` → after: `L2213-L2232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2213-L2232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2213-L2232) · [Before (L2957-L2963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2957-L2963)

```diff
- 
-       function QQ(ZZ) {
-         const fZ = (null == ZZ ? void 0 : ZZ.slice()) ?? [];
-         let QZ = 0;
- 
-         function aZ() {
-           return QZ === fZ.length
+       getActions(hh) {
+         let bh = 0,
+           Bh = null,
+           {
+             parser: xh
+           } = hh.p,
+           {
+             tokenizers: Vh
+           } = xh,
+           kh = xh.stateSlot(hh.state, 3),
+           Oh = hh.curContext ? hh.curContext.hash : 0,
+           vh = 0;
+         for (let Zh = 0; Zh < Vh.length; Zh++) {
+           if (0 == (1 << Zh & kh)) continue;
+           let xh = Vh[Zh],
+             Rh = this.tokens[Zh];
+ ... (4 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2965-L2974` → after: `L2234-L2258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2234-L2258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2234-L2258) · [Before (L2965-L2974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2965-L2974)

```diff
-         return {
-           enqueue: function() {
-             fZ.push(...arguments)
-           },
-           dequeue: function() {
-             if (aZ()) throw new Error("Queue is empty");
-             const ZZ = fZ[QZ];
-             if (fZ[QZ] = void 0, QZ++, QZ > 100 && QZ > fZ.length >> 1) {
-               const ZZ = fZ.length - QZ;
-               fZ.copyWithin(0, QZ), fZ.length = ZZ, QZ = 0
+         for (; this.actions.length > bh;) this.actions.pop();
+         return vh && hh.setLookAhead(vh), Bh || hh.pos != this.stream.end || (Bh = new Rh, Bh.value = hh.p.parser.eofTerm, Bh.start = Bh.end = hh.pos, bh = this.addActions(hh, Bh.value, Bh.end, bh)), this.mainToken = Bh, this.actions
+       }
+       getMainToken(hh) {
+         if (this.mainToken) return this.mainToken;
+         let bh = new Rh,
+           {
+             pos: Bh,
+             p: xh
+           } = hh;
+         return bh.start = Bh, bh.end = Math.min(Bh + 1, xh.stream.end), bh.value = Bh == xh.stream.end ? xh.parser.eofTerm : 0, bh
+       }
+       updateCachedToken(hh, bh, Bh) {
+         let xh = this.stream.clipPos(Bh.pos);
+         if (bh.token(this.stream.reset(xh, hh), Bh), hh.value > -1) {
+           let {
+ ... (9 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2976-L2979` → after: `L2260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2260) · [Before (L2976-L2979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2976-L2979)

```diff
-             return ZZ
-           },
-           isEmpty: aZ
-         }
+         } else hh.value = 0, hh.end = this.stream.clipPos(xh + 1)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2981-L2987` → after: `L2262-L2307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2262-L2307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2262-L2307) · [Before (L2981-L2987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2981-L2987)

```diff
- 
-       function aQ(ZZ, fZ) {
-         const QZ = new Map;
-         let aZ = 0;
- 
-         function* sZ() {
-           for (const ZZ of QZ.values()) sQ(ZZ) ? yield* ZZ: yield ZZ
+       putAction(hh, bh, Bh, xh) {
+         for (let Vh = 0; Vh < xh; Vh += 3)
+           if (this.actions[Vh] == hh) return xh;
+         return this.actions[xh++] = hh, this.actions[xh++] = bh, this.actions[xh++] = Bh, xh
+       }
+       addActions(hh, bh, Bh, xh) {
+         let {
+           state: Vh
+         } = hh, {
+           parser: kh
+         } = hh.p, {
+           data: Oh
+         } = kh;
+         for (let vh = 0; vh < 2; vh++)
+           for (let hh = kh.stateSlot(Vh, vh ? 2 : 1);; hh += 3) {
+             if (65535 == Oh[hh]) {
+ ... (30 more added lines; see GitHub link above)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2989-L3003` → after: `L2309-L2318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2309-L2318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2309-L2318) · [Before (L2989-L3003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L2989-L3003)

```diff
-         const GZ = {
-           has(aZ) {
-             const sZ = ZZ(aZ);
-             if (!QZ.has(sZ)) return !1;
-             const GZ = QZ.get(sZ);
-             return sQ(GZ) ? AZ(GZ, aZ, fZ) : fZ(GZ, aZ)
-           },
-           add(sZ) {
-             const GZ = ZZ(sZ);
-             if (QZ.has(GZ)) {
-               const ZZ = QZ.get(GZ);
-               if (sQ(ZZ)) AZ(ZZ, sZ, fZ) || (ZZ.push(sZ), aZ++);
-               else {
-                 const pZ = ZZ;
-                 fZ(pZ, sZ) || (QZ.set(GZ, [pZ, sZ]), aZ++)
+         for (let kh = 0; kh < Bh.length; kh++) {
+           let Oh = Bh[kh];
+           for (;;) {
+             if (this.tokens.mainToken = null, Oh.pos > xh) Vh.push(Oh);
+             else {
+               if (this.advanceStack(Oh, Vh, Bh)) continue;
+               {
+                 hh || (hh = [], bh = []), hh.push(Oh);
+                 let Bh = this.tokens.getMainToken(Oh);
+                 bh.push(Bh.value, Bh.end)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3018-L3023` → after: `L2321-L2330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2321-L2330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2321-L2330) · [Before (L3018-L3023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3018-L3023)

```diff
-             return !1
-           },
-           clear() {
-             QZ.clear(), aZ = 0
-           },
-           get size() {
+             break
+           }
+         }
+         if (!Vh.length) {
+           let bh = hh && function(hh) {
+             let bh = null;
+             for (let Bh of hh) {
+               let hh = Bh.p.stoppedAt;
+               (Bh.pos == Bh.p.stream.end || null != hh && Bh.pos > hh) && Bh.p.parser.stateFlag(Bh.state, 2) && (!bh || bh.score < Bh.score) && (bh = Bh)
+             }
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3025-L3031` → after: `L2332-L2356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2332-L2356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2332-L2356) · [Before (L3025-L3031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3025-L3031)

```diff
-           },
-           forEach(ZZ) {
-             for (const fZ of Vf(QZ.values()))
-               if (sQ(fZ))
-                 for (const QZ of fZ) ZZ(QZ, QZ, GZ);
-               else {
-                 ZZ(fZ, fZ, GZ)
+           }(hh);
+           if (bh) return Kh && console.log("Finish with " + this.stackID(bh)), this.stackToTree(bh);
+           if (this.parser.strict) throw Kh && hh && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + xh);
+           this.recovering || (this.recovering = 5)
+         }
+         if (this.recovering && hh) {
+           let Bh = null != this.stoppedAt && hh[0].pos > this.stoppedAt ? hh[0] : this.runRecovery(hh, bh, Vh);
+           if (Bh) return Kh && console.log("Force-finish " + this.stackID(Bh)), this.stackToTree(Bh.forceAll())
+         }
+         if (this.recovering) {
+           let hh = 1 == this.recovering ? 1 : 3 * this.recovering;
+           if (Vh.length > hh)
+             for (Vh.sort(((hh, bh) => bh.score - hh.score)); Vh.length > hh;) Vh.pop();
+           Vh.some((hh => hh.reducePos > xh)) && this.recovering--
+         } else if (Vh.length > 1) {
+           hh: for (let hh = 0; hh < Vh.length - 1; hh++) {
+ ... (9 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3033-L3042` → after: `L2358-L2364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2358-L2364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2358-L2364) · [Before (L3033-L3042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3033-L3042)

```diff
-           },
-           keys: () => sZ(),
-           values: () => sZ(),
-           * entries() {
-             for (const ZZ of sZ()) yield [ZZ, ZZ]
-           },
-           [Symbol.iterator]: () => sZ(),
-           [Symbol.toStringTag]: QZ[Symbol.toStringTag]
-         };
-         return GZ
+             }
+           }
+           Vh.length > 12 && (Vh.sort(((hh, bh) => bh.score - hh.score)), Vh.splice(12, Vh.length - 12))
+         }
+         this.minStackPos = Vh[0].pos;
+         for (let kh = 1; kh < Vh.length; kh++) Vh[kh].pos < this.minStackPos && (this.minStackPos = Vh[kh].pos);
+         return null
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3044-L3046` → after: `L2366-L2368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2366-L2368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2366-L2368) · [Before (L3044-L3046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3044-L3046)

```diff
- 
-       function sQ(ZZ) {
-         return Array.isArray(ZZ)
+       stopAt(hh) {
+         if (null != this.stoppedAt && this.stoppedAt < hh) throw new RangeError("Can't move stoppedAt forward");
+         this.stoppedAt = hh
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3048-L3050` → after: `L2370-L2404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2370-L2404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2370-L2404) · [Before (L3048-L3050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3048-L3050)

```diff
- 
-       function GQ(ZZ) {
-         return sQ(ZZ) ? ZZ : [ZZ]
+       advanceStack(hh, bh, Bh) {
+         let Vh = hh.pos,
+           {
+             parser: kh
+           } = this,
+           Oh = Kh ? this.stackID(hh) + " -> " : "";
+         if (null != this.stoppedAt && Vh > this.stoppedAt) return hh.forceReduce() ? hh : null;
+         if (this.fragments) {
+           let bh = hh.curContext && hh.curContext.tracker.strict,
+             Bh = bh ? hh.curContext.hash : 0;
+           for (let vh = this.fragments.nodeAt(Vh); vh;) {
+             let Vh = this.parser.nodeSet.types[vh.type.id] == vh.type ? kh.getGoto(hh.state, vh.type.id) : -1;
+             if (Vh > -1 && vh.length && (!bh || (vh.prop(xh.e.contextHash) || 0) == Bh)) return hh.useNode(vh, Vh), Kh && console.log(Oh + this.stackID(hh) + ` (via reuse of ${kh.getName(vh.type.id)})`), !0;
+             if (!(vh instanceof xh.v) || 0 == vh.children.length || vh.positions[0] > 0) break;
+             let Zh = vh.children[0];
+             if (!(Zh instanceof xh.v && 0 == vh.positions[0])) break;
+ ... (19 more added lines; see GitHub link above)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3052-L3054` → after: `L2406-L2411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2406-L2411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2406-L2411) · [Before (L3052-L3054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3052-L3054)

```diff
- 
-       function pQ(ZZ) {
-         return "string" === typeof ZZ
+       advanceFully(hh, bh) {
+         let Bh = hh.pos;
+         for (;;) {
+           if (!this.advanceStack(hh, null, null)) return !1;
+           if (hh.pos > Bh) return Yh(hh, bh), !0
+         }
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3056-L3058` → after: `L2413-L2434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2413-L2434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2413-L2434) · [Before (L3056-L3058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3056-L3058)

```diff
- 
-       function yQ(ZZ) {
-         return "number" === typeof ZZ
+       runRecovery(hh, bh, Bh) {
+         let xh = null,
+           Vh = !1;
+         for (let kh = 0; kh < hh.length; kh++) {
+           let Oh = hh[kh],
+             vh = bh[kh << 1],
+             Zh = bh[1 + (kh << 1)],
+             Rh = Kh ? this.stackID(Oh) + " -> " : "";
+           if (Oh.deadEnd) {
+             if (Vh) continue;
+             if (Vh = !0, Oh.restart(), Kh && console.log(Rh + this.stackID(Oh) + " (restarted)"), this.advanceFully(Oh, Bh)) continue
+           }
+           let nh = Oh.split(),
+             oh = Rh;
+           for (let hh = 0; hh < 10 && nh.forceReduce(); hh++) {
+             if (Kh && console.log(oh + this.stackID(nh) + " (via force-reduce)"), this.advanceFully(nh, Bh)) break;
+ ... (6 more added lines; see GitHub link above)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3060-L3062` → after: `L2436-L2446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2436-L2446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2436-L2446) · [Before (L3060-L3062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3060-L3062)

```diff
- 
-       function rQ(ZZ, fZ) {
-         return void 0 !== ZZ && fZ(ZZ) ? ZZ : void 0
+       stackToTree(hh) {
+         return hh.close(), xh.v.build({
+           buffer: vh.create(hh),
+           nodeSet: this.parser.nodeSet,
+           topID: this.topTerm,
+           maxBufferLength: this.parser.bufferLength,
+           reused: this.reused,
+           start: this.eW[0].from,
+           length: hh.pos - this.eW[0].from,
+           minRepeatType: this.parser.minRepeatTerm
+         })
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3064-L3066` → after: `L2448-L2450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2448-L2450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2448-L2450) · [Before (L3064-L3066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3064-L3066)

```diff
- 
-       function NQ(ZZ, fZ) {
-         return void 0 !== ZZ && fZ(ZZ) ? ZZ : oa.fail(`Invalid cast. The supplied value ${ZZ} did not pass the test '${oa.getFunctionName(fZ)}'.`)
+       stackID(hh) {
+         let bh = (mh || (mh = new WeakMap)).get(hh);
+         return bh || mh.set(hh, bh = String.fromCodePoint(this.nextStackID++)), bh + hh
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3069-L3073` → after: `L2454-L2478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2454-L2478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2454-L2478) · [Before (L3069-L3073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3069-L3073)

```diff
-       function gQ(ZZ) {}
- 
-       function IQ() {
-         return !1
-       }
+     function Yh(hh, bh) {
+       for (let Bh = 0; Bh < bh.length; Bh++) {
+         let xh = bh[Bh];
+         if (xh.pos == hh.pos && xh.sameState(hh)) return void(bh[Bh].score < hh.score && (bh[Bh] = hh))
+       }
+       bh.push(hh)
+     }
+     class Qh {
+       constructor(hh, bh, Bh) {
+         this.source = hh, this.flags = bh, this.disabled = Bh
+       }
+       allows(hh) {
+         return !this.disabled || 0 == this.disabled[hh]
+       }
+     }
+     const Lh = hh => hh;
+ ... (9 more added lines; see GitHub link above)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3075-L3076` → after: `L2480-L2508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2480-L2508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2480-L2508) · [Before (L3075-L3076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3075-L3076)

```diff
-       function CQ() {
-         return !0
+         function kh(hh, bh, Bh) {
+           Vh[hh].push([bh, bh.deserialize(String(Bh))])
+         }
+         if (hh.nodeProps)
+           for (let vh of hh.nodeProps) {
+             let hh = vh[0];
+             "string" == typeof hh && (hh = xh.e[hh]);
+             for (let bh = 1; bh < vh.length;) {
+               let Bh = vh[bh++];
+               if (Bh >= 0) kh(Bh, hh, vh[bh++]);
+               else {
+                 let xh = vh[bh + -Bh];
+                 for (let Vh = -Bh; Vh > 0; Vh--) kh(vh[bh++], hh, xh);
+                 bh++
+               }
+             }
+ ... (13 more added lines; see GitHub link above)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3078-L3081` → after: `L2510-L2512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2510-L2512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2510-L2512) · [Before (L3078-L3081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3078-L3081)

```diff
- 
-       function KQ() {}
- 
-       function vQ(ZZ) {
+       createParse(hh, bh, Bh) {
+         let xh = new ih(this, hh, bh, Bh);
+         for (let Vh of this.wrappers) xh = Vh(xh, hh, bh, Bh);
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3084-L3086` → after: `L2515-L2542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2515-L2542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2515-L2542) · [Before (L3084-L3086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3084-L3086)

```diff
- 
-       function uQ(ZZ) {
-         return ZZ.toLowerCase()
+       getGoto(hh, bh) {
+         let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           xh = this.goto;
+         if (bh >= xh[0]) return -1;
+         for (let Vh = xh[bh + 1];;) {
+           let bh = xh[Vh++],
+             kh = 1 & bh,
+             Oh = xh[Vh++];
+           if (kh && Bh) return Oh;
+           for (let Bh = Vh + (bh >> 1); Vh < Bh; Vh++)
+             if (xh[Vh] == hh) return Oh;
+           if (kh) return -1
+         }
+       }
+       hasAction(hh, bh) {
+         let Bh = this.data;
+ ... (12 more added lines; see GitHub link above)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3088-L3091` → after: `L2544-L2545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2544-L2545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2544-L2545) · [Before (L3088-L3091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3088-L3091)

```diff
-       var qQ = /[^\u0130\u0131\u00DFa-z0-9\\/:\-_. ]+/g;
- 
-       function zQ(ZZ) {
-         return qQ.test(ZZ) ? ZZ.replace(qQ, uQ) : ZZ
+       stateSlot(hh, bh) {
+         return this.states[6 * hh + bh]
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3093-L3095` → after: `L2547-L2548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2547-L2548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2547-L2548) · [Before (L3093-L3095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3093-L3095)

```diff
- 
-       function hQ() {
-         throw new Error("Not implemented")
+       stateFlag(hh, bh) {
+         return (this.stateSlot(hh, 0) & bh) > 0
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3097-L3100` → after: `L2550-L2551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2550-L2551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2550-L2551) · [Before (L3097-L3100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3097-L3100)

```diff
- 
-       function oQ(ZZ) {
-         let fZ;
-         return () => (ZZ && (fZ = ZZ(), ZZ = void 0), fZ)
+       validAction(hh, bh) {
+         return !!this.allActions(hh, (hh => hh == bh || null))
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3102-L3108` → after: `L2553-L2561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2553-L2561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2553-L2561) · [Before (L3102-L3108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3102-L3108)

```diff
- 
-       function nQ(ZZ) {
-         const fZ = new Map;
-         return QZ => {
-           const aZ = `${typeof QZ}:${QZ}`;
-           let sZ = fZ.get(aZ);
-           return void 0 !== sZ || fZ.has(aZ) || (sZ = ZZ(QZ), fZ.set(aZ, sZ)), sZ
+       allActions(hh, bh) {
+         let Bh = this.stateSlot(hh, 4),
+           xh = Bh ? bh(Bh) : void 0;
+         for (let Vh = this.stateSlot(hh, 1); null == xh; Vh += 3) {
+           if (65535 == this.data[Vh]) {
+             if (1 != this.data[Vh + 1]) break;
+             Vh = dh(this.data, Vh + 2)
+           }
+           xh = bh(dh(this.data, Vh + 1))
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3111-L3114` → after: `L2565-L2577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2565-L2577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2565-L2577) · [Before (L3111-L3114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3111-L3114)

```diff
-       var JQ = (ZZ => (ZZ[ZZ.None = 0] = "None", ZZ[ZZ.Normal = 1] = "Normal", ZZ[ZZ.Aggressive = 2] = "Aggressive", ZZ[ZZ.VeryAggressive = 3] = "VeryAggressive", ZZ))(JQ || {});
- 
-       function cQ(ZZ, fZ) {
-         return ZZ === fZ
+       nextStates(hh) {
+         let bh = [];
+         for (let Bh = this.stateSlot(hh, 1);; Bh += 3) {
+           if (65535 == this.data[Bh]) {
+             if (1 != this.data[Bh + 1]) break;
+             Bh = dh(this.data, Bh + 2)
+           }
+           if (0 == (1 & this.data[Bh + 2])) {
+             let hh = this.data[Bh + 1];
+             bh.some(((bh, Bh) => 1 & Bh && bh == hh)) || bh.push(this.data[Bh], hh)
+           }
+         }
+         return bh
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3116-L3118` → after: `L2579-L2596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2579-L2596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2579-L2596) · [Before (L3116-L3118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3116-L3118)

```diff
- 
-       function bQ(ZZ, fZ) {
-         return ZZ === fZ || void 0 !== ZZ && void 0 !== fZ && ZZ.toUpperCase() === fZ.toUpperCase()
+       configure(hh) {
+         let bh = Object.assign(Object.create(ph.prototype), this);
+         if (hh.props && (bh.nodeSet = this.nodeSet.extend(...hh.props)), hh.top) {
+           let Bh = this.topRules[hh.top];
+           if (!Bh) throw new RangeError(`Invalid top rule name ${hh.top}`);
+           bh.top = Bh
+         }
+         return hh.tokenizers && (bh.tokenizers = this.tokenizers.map((bh => {
+           let Bh = hh.tokenizers.find((hh => hh.from == bh));
+           return Bh ? Bh.to : bh
+         }))), hh.specializers && (bh.specializers = this.specializers.slice(), bh.specializerSpecs = this.specializerSpecs.map(((Bh, xh) => {
+           let Vh = hh.specializers.find((hh => hh.from == Bh.external));
+           if (!Vh) return Bh;
+           let kh = Object.assign(Object.assign({}, Bh), {
+             external: Vh.to
+           });
+ ... (2 more added lines; see GitHub link above)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3120-L3122` → after: `L2598-L2599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2598-L2599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2598-L2599) · [Before (L3120-L3122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3120-L3122)

```diff
- 
-       function AQ(ZZ, fZ) {
-         return cQ(ZZ, fZ)
+       hasWrappers() {
+         return this.wrappers.length > 0
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3124-L3126` → after: `L2601-L2602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2601-L2602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2601-L2602) · [Before (L3124-L3126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3124-L3126)

```diff
- 
-       function WQ(ZZ, fZ) {
-         return ZZ === fZ ? 0 : void 0 === ZZ ? -1 : void 0 === fZ ? 1 : ZZ < fZ ? -1 : 1
+       getName(hh) {
+         return this.termNames ? this.termNames[hh] : String(hh <= this.maxNode && this.nodeSet.types[hh].name || hh)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3128-L3130` → after: `L2604-L2605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2604-L2605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2604-L2605) · [Before (L3128-L3130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3128-L3130)

```diff
- 
-       function SQ(ZZ, fZ) {
-         return WQ(ZZ, fZ)
+       get eofTerm() {
+         return this.maxNode + 1
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3132-L3134` → after: `L2607-L2608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2607-L2608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2607-L2608) · [Before (L3132-L3134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3132-L3134)

```diff
- 
-       function LQ(ZZ, fZ) {
-         return SQ(null == ZZ ? void 0 : ZZ.start, null == fZ ? void 0 : fZ.start) || SQ(null == ZZ ? void 0 : ZZ.length, null == fZ ? void 0 : fZ.length)
+       get topNode() {
+         return this.nodeSet.types[this.top[1]]
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3136-L3139` → after: `L2610-L2612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2610-L2612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2610-L2612) · [Before (L3136-L3139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3136-L3139)

```diff
- 
-       function eQ(ZZ, fZ, QZ) {
-         for (let aZ = 0; aZ < ZZ.length; aZ++) fZ = Math.max(fZ, QZ(ZZ[aZ]));
-         return fZ
+       dynamicPrecedence(hh) {
+         let bh = this.dynamicPrecedences;
+         return null == bh ? 0 : bh[hh] || 0
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3141-L3143` → after: `L2614-L2629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2614-L2629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2614-L2629) · [Before (L3141-L3143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3141-L3143)

```diff
- 
-       function MQ(ZZ, fZ) {
-         return Xf(ZZ, ((ZZ, QZ) => -1 === fZ(ZZ, QZ) ? ZZ : QZ))
+       parseDialect(hh) {
+         let bh = Object.keys(this.dialects),
+           Bh = bh.map((() => !1));
+         if (hh)
+           for (let Vh of hh.split(" ")) {
+             let hh = bh.indexOf(Vh);
+             hh >= 0 && (Bh[hh] = !0)
+           }
+         let xh = null;
+         for (let Vh = 0; Vh < bh.length; Vh++)
+           if (!Bh[Vh])
+             for (let hh, Bh = this.dialects[bh[Vh]]; 65535 != (hh = this.data[Bh++]);)(xh || (xh = new Uint8Array(this.maxTerm + 1)))[hh] = 1;
+         return new Qh(hh, Bh, xh)
+       }
+       static deserialize(hh) {
+         return new ph(hh)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3146-L3148` → after: `L2633-L2635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2633-L2635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2633-L2635) · [Before (L3146-L3148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3146-L3148)

```diff
-       function XQ(ZZ, fZ) {
-         return ZZ === fZ ? 0 : void 0 === ZZ ? -1 : void 0 === fZ ? 1 : (ZZ = ZZ.toUpperCase()) < (fZ = fZ.toUpperCase()) ? -1 : ZZ > fZ ? 1 : 0
-       }
+     function dh(hh, bh) {
+       return hh[bh] | hh[bh + 1] << 16
+     }
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3150-L3151` → after: `L2637-L2640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2637-L2640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2637-L2640) · [Before (L3150-L3151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3150-L3151)

```diff
-       function dQ(ZZ, fZ) {
-         return ZZ === fZ ? 0 : void 0 === ZZ ? -1 : void 0 === fZ ? 1 : (ZZ = ZZ.toLowerCase()) < (fZ = fZ.toLowerCase()) ? -1 : ZZ > fZ ? 1 : 0
+     function Ih(hh) {
+       if (hh.external) {
+         let bh = hh.extend ? 1 : 0;
+         return (Bh, xh) => hh.external(Bh, xh) << 1 | bh
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3154-L3156` → after: `L2692-L2993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2692-L2993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2692-L2993) · [Before (L3154-L3156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3154-L3156)

```diff
-       function EQ(ZZ, fZ) {
-         return WQ(ZZ, fZ)
-       }
+     function qh(hh, bh) {
+       return hh >= 65 && hh <= 90 || hh >= 97 && hh <= 122 || 95 == hh || hh >= 192 || !bh && hh >= 48 && hh <= 57
+     }
+     const zh = new Hh(((hh, bh) => {
+         if (60 != hh.next || !bh.dialectEnabled(0)) return;
+         if (hh.advance(), 47 == hh.next) return;
+         let Bh = 0;
+         for (; Sh.indexOf(hh.next) > -1;) hh.advance(), Bh++;
+         if (qh(hh.next, !0)) {
+           for (hh.advance(), Bh++; qh(hh.next, !1);) hh.advance(), Bh++;
+           for (; Sh.indexOf(hh.next) > -1;) hh.advance(), Bh++;
+           if (44 == hh.next) return;
+           for (let bh = 0;; bh++) {
+             if (7 == bh) {
+               if (!qh(hh.next, !0)) return;
+               break
+ ... (286 more added lines; see GitHub link above)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3158-L3174` → after: `L2995-L2999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2995-L2999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L2995-L2999) · [Before (L3158-L3174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3158-L3174)

```diff
-       function tQ(ZZ) {
-         return ZZ ? XQ : EQ
-       }
-       var iQ, HQ, PQ = (() => function(ZZ) {
-         const fZ = new Intl.Collator(ZZ, {
-           usage: "sort",
-           sensitivity: "variant",
-           numeric: !0
-         }).compare;
-         return (ZZ, QZ) => function(ZZ, fZ, QZ) {
-           if (ZZ === fZ) return 0;
-           if (void 0 === ZZ) return -1;
-           if (void 0 === fZ) return 1;
-           const aZ = QZ(ZZ, fZ);
-           return aZ < 0 ? -1 : aZ > 0 ? 1 : 0
-         }(ZZ, QZ, fZ)
- ... (1 more removed lines; see GitHub link above)
+     function xb(hh, bh) {
+       let Bh = Eh.get(bh);
+       if (Bh) return Bh;
+       let Vh = [],
+         kh = !0;
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3176-L3177` → after: `L3001-L3006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3001-L3006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3001-L3006) · [Before (L3176-L3177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3176-L3177)

```diff
-       function UQ() {
-         return HQ
+       function Oh(bh, Bh) {
+         let xh = hh.sliceString(bh.from, bh.to);
+         Vh.push({
+           label: xh,
+           type: Bh
+         })
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3179-L3181` → after: `L3008-L3283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3008-L3283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3008-L3283) · [Before (L3179-L3181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3179-L3181)

```diff
- 
-       function kQ(ZZ) {
-         HQ !== ZZ && (HQ = ZZ, iQ = void 0)
+       return bh.cursor(xh.d.IncludeAnonymous).iterate((bh => {
+         if (kh) kh = !1;
+         else if (bh.name) {
+           let hh = Bb[bh.name];
+           if (hh && hh(bh, Oh) || uh.has(bh.name)) return !1
+         } else if (bh.to - bh.from > 8192) {
+           for (let Bh of xb(hh, bh.node)) Vh.push(Bh);
+           return !1
+         }
+       })), Eh.set(bh, Vh), Vh
+     }
+     const Vb = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
+       kb = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", … [truncated]
+ 
+     function Ob(hh) {
+       let bh = (0, yh.qb)(hh.state).resolveInner(hh.pos, -1);
+ ... (260 more added lines; see GitHub link above)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3183-L3185` → after: `L3285-L3286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3285-L3286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3285-L3286) · [Before (L3183-L3185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3183-L3185)

```diff
- 
-       function VQ(ZZ, fZ) {
-         return iQ ?? (iQ = PQ(HQ)), iQ(ZZ, fZ)
+       isActiveAt(hh, bh) {
+         return Th(hh, bh, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(Rh) == this.data
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3187-L3189` → after: `L3288-L3325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3288-L3325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3288-L3325) · [Before (L3187-L3189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3187-L3189)

```diff
- 
-       function DQ(ZZ, fZ, QZ, aZ) {
-         return ZZ === fZ ? 0 : void 0 === ZZ ? -1 : void 0 === fZ ? 1 : aZ(ZZ[QZ], fZ[QZ])
+       findRegions(hh) {
+         let bh = hh.facet(Lh);
+         if ((null === bh || void 0 === bh ? void 0 : bh.data) == this.data) return [{
+           from: 0,
+           to: hh.doc.length
+         }];
+         if (!bh || !bh.allowsNesting) return [];
+         let Bh = [],
+           xh = (hh, bh) => {
+             if (hh.prop(Rh) == this.data) return void Bh.push({
+               from: bh,
+               to: bh + hh.length
+             });
+             let kh = hh.prop(Vh.e.mounted);
+             if (kh) {
+               if (kh.tree.prop(Rh) == this.data) {
+ ... (22 more added lines; see GitHub link above)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3191-L3193` → after: `L3327-L3328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3327-L3328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3327-L3328) · [Before (L3191-L3193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3191-L3193)

```diff
- 
-       function YQ(ZZ, fZ) {
-         return SQ(ZZ ? 1 : 0, fZ ? 1 : 0)
+       get allowsNesting() {
+         return !0
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3195-L3206` → after: `L3330-L3438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3330-L3438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3330-L3438) · [Before (L3195-L3206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3195-L3206)

```diff
- 
-       function OQ(ZZ, fZ, QZ) {
-         const aZ = Math.max(2, Math.floor(.34 * ZZ.length));
-         let sZ, GZ = Math.floor(.4 * ZZ.length) + 1;
-         for (const pZ of fZ) {
-           const fZ = QZ(pZ);
-           if (void 0 !== fZ && Math.abs(fZ.length - ZZ.length) <= aZ) {
-             if (fZ === ZZ) continue;
-             if (fZ.length < 3 && fZ.toLowerCase() !== ZZ.toLowerCase()) continue;
-             const QZ = FQ(ZZ, fZ, GZ - .1);
-             if (void 0 === QZ) continue;
-             oa.assert(QZ < GZ), GZ = QZ, sZ = pZ
+     }
+ 
+     function Th(hh, bh, Bh) {
+       let xh = hh.facet(Lh),
+         kh = th(hh).topNode;
+       if (!xh || xh.allowsNesting)
+         for (let Oh = kh; Oh; Oh = Oh.enter(bh, Bh, Vh.d.ExcludeBuffers | Vh.d.EnterBracketed)) Oh.type.isTop && (kh = Oh);
+       return kh
+     }
+     Wh.setState = kh.z.define();
+     class Hh extends Wh {
+       constructor(hh, bh, Bh) {
+         super(hh, bh, [], Bh), this.parser = bh
+       }
+       static define(hh) {
+         let bh = nh(hh.languageData);
+ ... (93 more added lines; see GitHub link above)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3211-L3227` → after: `L3461-L3488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3461-L3488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3461-L3488) · [Before (L3211-L3227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3211-L3227)

```diff
- 
-       function FQ(ZZ, fZ, QZ) {
-         let aZ = new Array(fZ.length + 1),
-           sZ = new Array(fZ.length + 1);
-         const GZ = QZ + .01;
-         for (let yZ = 0; yZ <= fZ.length; yZ++) aZ[yZ] = yZ;
-         for (let yZ = 1; yZ <= ZZ.length; yZ++) {
-           const pZ = ZZ.charCodeAt(yZ - 1),
-             rZ = Math.ceil(yZ > QZ ? yZ - QZ : 1),
-             NZ = Math.floor(fZ.length > QZ + yZ ? QZ + yZ : fZ.length);
-           sZ[0] = yZ;
-           let gZ = yZ;
-           for (let ZZ = 1; ZZ < rZ; ZZ++) sZ[ZZ] = GZ;
-           for (let QZ = rZ; QZ <= NZ; QZ++) {
-             const GZ = ZZ[yZ - 1].toLowerCase() === fZ[QZ - 1].toLowerCase() ? aZ[QZ - 1] + .1 : aZ[QZ - 1] + 2,
-               rZ = pZ === fZ.charCodeAt(QZ - 1) ? aZ[QZ - 1] : Math.min(aZ[QZ] + 1, sZ[QZ - 1] + 1, GZ);
- ... (1 more removed lines; see GitHub link above)
+       changes(hh, bh) {
+         let {
+           fragments: Bh,
+           tree: xh,
+           treeLen: kh,
+           viewport: Oh,
+           skipped: vh
+         } = this;
+         if (this.takeTree(), !hh.empty) {
+           let bh = [];
+           if (hh.iterChangedRanges(((hh, Bh, xh, Vh) => bh.push({
+               fromA: hh,
+               toA: Bh,
+               fromB: xh,
+               toB: Vh
+             }))), Bh = Vh.t.applyChanges(Bh, bh), xh = Vh.v.empty, kh = 0, Oh = {
+ ... (12 more added lines; see GitHub link above)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3234-L3235` → after: `L3491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3491) · [Before (L3234-L3235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3234-L3235)

```diff
-         const pZ = aZ[fZ.length];
-         return pZ > QZ ? void 0 : pZ
+         return new wh(this.parser, bh, Bh, xh, kh, Oh, vh, this.scheduleOn)
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3237-L3240` → after: `L3493-L3504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3493-L3504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3493-L3504) · [Before (L3237-L3240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3237-L3240)

```diff
- 
-       function TQ(ZZ, fZ, QZ) {
-         const aZ = ZZ.length - fZ.length;
-         return aZ >= 0 && (QZ ? bQ(ZZ.slice(aZ), fZ) : ZZ.indexOf(fZ, aZ) === aZ)
+       updateViewport(hh) {
+         if (this.viewport.from == hh.from && this.viewport.to == hh.to) return !1;
+         this.viewport = hh;
+         let bh = this.skipped.length;
+         for (let Bh = 0; Bh < this.skipped.length; Bh++) {
+           let {
+             from: bh,
+             to: xh
+           } = this.skipped[Bh];
+           bh < hh.to && xh > hh.from && (this.fragments = lh(this.fragments, bh, xh), this.skipped.splice(Bh--, 1))
+         }
+         return !(this.skipped.length >= bh) && (this.reset(), !0)
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3242-L3244` → after: `L3506-L3507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3506-L3507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3506-L3507) · [Before (L3242-L3244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3242-L3244)

```diff
- 
-       function RQ(ZZ, fZ) {
-         return TQ(ZZ, fZ) ? ZZ.slice(0, ZZ.length - fZ.length) : ZZ
+       reset() {
+         this.parse && (this.takeTree(), this.parse = null)
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3246-L3248` → after: `L3509-L3513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3509-L3513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3509-L3513) · [Before (L3246-L3248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3246-L3248)

```diff
- 
-       function mQ(ZZ, fZ) {
-         return TQ(ZZ, fZ) ? ZZ.slice(0, ZZ.length - fZ.length) : void 0
+       skipUntilInView(hh, bh) {
+         this.skipped.push({
+           from: hh,
+           to: bh
+         })
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3250-L3263` → after: `L3515-L3532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3515-L3532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3515-L3532) · [Before (L3250-L3263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3250-L3263)

```diff
- 
-       function lQ(ZZ) {
-         let fZ = ZZ.length;
-         for (let QZ = fZ - 1; QZ > 0; QZ--) {
-           let aZ = ZZ.charCodeAt(QZ);
-           if (aZ >= 48 && aZ <= 57)
-             do {
-               --QZ, aZ = ZZ.charCodeAt(QZ)
-             } while (QZ > 0 && aZ >= 48 && aZ <= 57);
-           else {
-             if (!(QZ > 4) || 110 !== aZ && 78 !== aZ) break;
-             if (--QZ, aZ = ZZ.charCodeAt(QZ), 105 !== aZ && 73 !== aZ) break;
-             if (--QZ, aZ = ZZ.charCodeAt(QZ), 109 !== aZ && 77 !== aZ) break;
-             --QZ, aZ = ZZ.charCodeAt(QZ)
+       static getSkippingParser(hh) {
+         return new class extends Vh.r {
+           createParse(bh, Bh, xh) {
+             let kh = xh[0].from,
+               Oh = xh[xh.length - 1].to;
+             return {
+               parsedPos: kh,
+               advance() {
+                 let bh = mh;
+                 if (bh) {
+                   for (let hh of xh) bh.tempSkipped.push(hh);
+                   hh && (bh.scheduleOn = bh.scheduleOn ? Promise.all([bh.scheduleOn, hh]) : hh)
+                 }
+                 return this.parsedPos = Oh, new Vh.v(Vh.m.none, [], [], Oh - kh)
+               },
+               stoppedAt: null,
+ ... (2 more added lines; see GitHub link above)
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3270-L3274` → after: `L3536-L3539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3536-L3539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3536-L3539) · [Before (L3270-L3274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3270-L3274)

```diff
- 
-       function xQ(ZZ, fZ) {
-         for (let QZ = 0; QZ < ZZ.length; QZ++)
-           if (ZZ[QZ] === fZ) return wQ(ZZ, QZ), !0;
-         return !1
+       isDone(hh) {
+         hh = Math.min(hh, this.state.doc.length);
+         let bh = this.fragments;
+         return this.treeLen >= hh && bh.length && 0 == bh[0].from && bh[0].to >= hh
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3276-L3279` → after: `L3541-L3542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3541-L3542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3541-L3542) · [Before (L3276-L3279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3276-L3279)

```diff
- 
-       function wQ(ZZ, fZ) {
-         for (let QZ = fZ; QZ < ZZ.length - 1; QZ++) ZZ[QZ] = ZZ[QZ + 1];
-         ZZ.pop()
+       static get() {
+         return mh
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3282-L3283` → after: `L3669-L3690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3669-L3690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3669-L3690) · [Before (L3282-L3283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3282-L3283)

```diff
-       function jQ(ZZ, fZ) {
-         ZZ[fZ] = ZZ[ZZ.length - 1], ZZ.pop()
+     function Jh(hh) {
+       let bh = hh.facet(Ih);
+       return 9 == bh.charCodeAt(0) ? hh.tabSize * bh.length : bh.length
+     }
+ 
+     function Sh(hh, bh) {
+       let Bh = "",
+         xh = hh.tabSize,
+         Vh = hh.facet(Ih)[0];
+       if ("\t" == Vh) {
+         for (; bh >= xh;) Bh += "\t", bh -= xh;
+         Vh = " "
+       }
+       for (let kh = 0; kh < bh; kh++) Bh += Vh;
+       return Bh
+     }
+ ... (6 more added lines; see GitHub link above)
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3285-L3291` → after: `L3692-L3710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3692-L3710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3692-L3710) · [Before (L3285-L3291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3285-L3291)

```diff
- 
-       function BQ(ZZ, fZ) {
-         return function(ZZ, fZ) {
-           for (let QZ = 0; QZ < ZZ.length; QZ++)
-             if (fZ(ZZ[QZ])) return jQ(ZZ, QZ), !0;
-           return !1
-         }(ZZ, (ZZ => ZZ === fZ))
+       let Bh = th(hh.state);
+       return Bh.length >= bh ? function(hh, bh, Bh) {
+         let xh = bh.resolveStack(Bh),
+           Vh = bh.resolveInner(Bh, -1).resolve(Bh, 0).enterUnfinishedNodesBefore(Bh);
+         if (Vh != xh.node) {
+           let hh = [];
+           for (let bh = Vh; bh && !(bh.from < xh.node.from || bh.to > xh.node.to || bh.from == xh.node.from && bh.type == xh.node.type); bh = bh.parent) hh.push(bh);
+           for (let bh = hh.length - 1; bh >= 0; bh--) xh = {
+             node: hh[bh],
+             next: xh
+           }
+         }
+         return Fh(xh, hh, Bh)
+       }(hh, Bh, bh) : null
+     }
+     class Nh {
+ ... (3 more added lines; see GitHub link above)
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3293-L3295` → after: `L3712-L3728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3712-L3728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3712-L3728) · [Before (L3293-L3295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3293-L3295)

```diff
- 
-       function Za(ZZ) {
-         return ZZ ? vQ : zQ
+       lineAt(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           Bh = this.state.doc.lineAt(hh),
+           {
+             simulateBreak: xh,
+             simulateDoubleBreak: Vh
+           } = this.options;
+         return null != xh && xh >= Bh.from && xh <= Bh.to ? Vh && xh == hh ? {
+           text: "",
+           from: hh
+         } : (bh < 0 ? xh < hh : xh <= hh) ? {
+           text: Bh.text.slice(xh - Bh.from),
+           from: xh
+         } : {
+           text: Bh.text.slice(0, xh - Bh.from),
+           from: Bh.from
+ ... (1 more added lines; see GitHub link above)
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3297-L3298` → after: `L3730-L3732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3730-L3732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3730-L3732) · [Before (L3297-L3298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3297-L3298)

```diff
- 
-       function fa(ZZ) {
+       textAfterPos(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         if (this.options.simulateDoubleBreak && hh == this.options.simulateBreak) return "";
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3300-L3307` → after: `L3734-L3737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3734-L3737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3734-L3737) · [Before (L3300-L3307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3300-L3307)

```diff
-           prefix: fZ,
-           suffix: QZ
-         } = ZZ;
-         return `${fZ}*${QZ}`
-       }
- 
-       function Qa(ZZ, fZ) {
-         return oa.assert(ya(ZZ, fZ)), fZ.substring(ZZ.prefix.length, fZ.length - ZZ.suffix.length)
+           text: Bh,
+           from: xh
+         } = this.lineAt(hh, bh);
+         return Bh.slice(hh - xh, Math.min(Bh.length, hh + 100 - xh))
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3309-L3315` → after: `L3739-L3762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3739-L3762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3739-L3762) · [Before (L3309-L3315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3309-L3315)

```diff
- 
-       function aa(ZZ, fZ, QZ) {
-         let aZ, sZ = -1;
-         for (let GZ = 0; GZ < ZZ.length; GZ++) {
-           const pZ = ZZ[GZ],
-             yZ = fZ(pZ);
-           yZ.prefix.length > sZ && ya(yZ, QZ) && (sZ = yZ.prefix.length, aZ = pZ)
+       column(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           {
+             text: Bh,
+             from: xh
+           } = this.lineAt(hh, bh),
+           Vh = this.countColumn(Bh, hh - xh),
+           kh = this.options.overrideIndentation ? this.options.overrideIndentation(xh) : -1;
+         return kh > -1 && (Vh += kh - this.countColumn(Bh, Bh.search(/\S|$/))), Vh
+       }
+       countColumn(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hh.length;
+         return (0, kh.Q)(hh, this.state.tabSize, bh)
+       }
+       lineIndent(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+ ... (8 more added lines; see GitHub link above)
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3317` → after: `L3764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3764) · [Before (L3317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3317)

```diff
-         return aZ
+         return this.countColumn(Bh, Bh.search(/\S|$/))
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3319-L3321` → after: `L3766-L3767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3766-L3767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3766-L3767) · [Before (L3319-L3321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3319-L3321)

```diff
- 
-       function sa(ZZ, fZ, QZ) {
-         return QZ ? bQ(ZZ.slice(0, fZ.length), fZ) : 0 === ZZ.lastIndexOf(fZ, 0)
+       get simulatedBreak() {
+         return this.options.simulateBreak || null
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3324-L3325` → after: `L3772-L3775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3772-L3775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3772-L3775) · [Before (L3324-L3325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3324-L3325)

```diff
-       function Ga(ZZ, fZ) {
-         return sa(ZZ, fZ) ? ZZ.substr(fZ.length) : ZZ
+     function Fh(hh, bh, Bh) {
+       for (let xh = hh; xh; xh = xh.next) {
+         let hh = sh(xh.node);
+         if (hh) return hh(zh.create(bh, Bh, xh))
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3328-L3330` → after: `L3780-L3789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3780-L3789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3780-L3789) · [Before (L3328-L3330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3328-L3330)

```diff
-       function pa(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vQ;
-         return sa(QZ(ZZ), QZ(fZ)) ? ZZ.substring(fZ.length) : void 0
+     function sh(hh) {
+       let bh = hh.type.prop(gh);
+       if (bh) return bh;
+       let Bh, xh = hh.firstChild;
+       if (xh && (Bh = xh.type.prop(Vh.e.closedBy))) {
+         let bh = hh.lastChild,
+           xh = bh && Bh.indexOf(bh.name) > -1;
+         return hh => jh(hh, !0, 1, void 0, xh && ! function(hh) {
+           return hh.pos == hh.options.simulateBreak && hh.options.simulateDoubleBreak
+         }(hh) ? bh.from : void 0)
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3333-L3338` → after: `L3794-L3799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3794-L3799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3794-L3799) · [Before (L3333-L3338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3333-L3338)

```diff
-       function ya(ZZ, fZ) {
-         let {
-           prefix: QZ,
-           suffix: aZ
-         } = ZZ;
-         return fZ.length >= QZ.length + aZ.length && sa(fZ, QZ) && TQ(fZ, aZ)
+     function qh() {
+       return 0
+     }
+     class zh extends Nh {
+       constructor(hh, bh, Bh) {
+         super(hh.state, hh.options), this.base = hh, this.pos = bh, this.context = Bh
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3340-L3342` → after: `L3801-L3802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3801-L3802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3801-L3802) · [Before (L3340-L3342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3340-L3342)

```diff
- 
-       function ra(ZZ, fZ) {
-         return QZ => ZZ(QZ) && fZ(QZ)
+       get node() {
+         return this.context.node
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3344-L3352` → after: `L3804-L3805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3804-L3805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3804-L3805) · [Before (L3344-L3352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3344-L3352)

```diff
- 
-       function Na() {
-         for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
-         return function() {
-           let ZZ;
-           for (const QZ of fZ)
-             if (ZZ = QZ(...arguments), ZZ) return ZZ;
-           return ZZ
-         }
+       static create(hh, bh, Bh) {
+         return new zh(hh, bh, Bh)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3354-L3358` → after: `L3807-L3808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3807-L3808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3807-L3808) · [Before (L3354-L3358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3354-L3358)

```diff
- 
-       function ga(ZZ) {
-         return function() {
-           return !ZZ(...arguments)
-         }
+       get textAfter() {
+         return this.textAfterPos(this.pos)
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3360-L3364` → after: `L3810-L3811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3810-L3811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3810-L3811) · [Before (L3360-L3364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3360-L3364)

```diff
- 
-       function Ia(ZZ) {}
- 
-       function Ca(ZZ) {
-         return void 0 === ZZ ? void 0 : [ZZ]
+       get baseIndent() {
+         return this.baseIndentFor(this.node)
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3367-L3381` → after: `L3873-L3880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3873-L3880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3873-L3880) · [Before (L3367-L3381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3367-L3381)

```diff
-       function Ka(ZZ, fZ, QZ, aZ, sZ, GZ) {
-         GZ ?? (GZ = gQ);
-         let pZ = 0,
-           yZ = 0;
-         const rZ = ZZ.length,
-           NZ = fZ.length;
-         let gZ = !1;
-         for (; pZ < rZ && yZ < NZ;) {
-           const rZ = ZZ[pZ],
-             NZ = fZ[yZ],
-             IZ = QZ(rZ, NZ); - 1 === IZ ? (aZ(rZ), pZ++, gZ = !0) : 1 === IZ ? (sZ(NZ), yZ++, gZ = !0) : (GZ(NZ, rZ), pZ++, yZ++)
-         }
-         for (; pZ < rZ;) aZ(ZZ[pZ++]), gZ = !0;
-         for (; yZ < NZ;) sZ(fZ[yZ++]), gZ = !0;
-         return gZ
+     function Gh() {
+       let {
+         except: hh,
+         units: bh = 1
+       } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return Bh => {
+         let xh = hh && hh.test(Bh.textAfter);
+         return Bh.baseIndent + (xh ? 0 : bh * Bh.unit)
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3384-L3392` → after: `L3885-L3916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3885-L3916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3885-L3916) · [Before (L3384-L3392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3384-L3392)

```diff
-       function va(ZZ) {
-         const fZ = [];
-         return ua(ZZ, fZ, void 0, 0), fZ
-       }
- 
-       function ua(ZZ, fZ, QZ, aZ) {
-         for (const sZ of ZZ[aZ]) {
-           let GZ;
-           QZ ? (GZ = QZ.slice(), GZ.push(sZ)) : GZ = [sZ], aZ === ZZ.length - 1 ? fZ.push(GZ) : ua(ZZ, fZ, GZ, aZ + 1)
+     function Ph() {
+       return kh.k.transactionFilter.of((hh => {
+         if (!hh.docChanged || !hh.isUserEvent("input.type") && !hh.isUserEvent("input.complete")) return hh;
+         let bh = hh.startState.languageDataAt("indentOnInput", hh.startState.selection.main.head);
+         if (!bh.length) return hh;
+         let Bh = hh.newDoc,
+           {
+             head: xh
+           } = hh.newSelection.main,
+           Vh = Bh.lineAt(xh);
+         if (xh > Vh.from + yh) return hh;
+         let kh = Bh.sliceString(Vh.from, xh);
+         if (!bh.some((hh => hh.test(kh)))) return hh;
+         let {
+           state: Oh
+         } = hh, vh = -1, Zh = [];
+ ... (16 more added lines; see GitHub link above)
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3395-L3401` → after: `L3946-L3958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3946-L3958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3946-L3958) · [Before (L3395-L3401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3395-L3401)

```diff
- 
-       function qa(ZZ, fZ) {
-         if (void 0 !== ZZ) {
-           const QZ = ZZ.length;
-           let aZ = 0;
-           for (; aZ < QZ && fZ(ZZ[aZ]);) aZ++;
-           return ZZ.slice(0, aZ)
+       return function(hh, bh, Bh) {
+         let xh = th(hh);
+         if (xh.length < Bh) return null;
+         let Vh = null;
+         for (let kh = xh.resolveStack(Bh, 1); kh; kh = kh.next) {
+           let Oh = kh.node;
+           if (Oh.to <= Bh || Oh.from > Bh) continue;
+           if (Vh && Oh.from < bh) break;
+           let vh = Oh.type.prop(Uh);
+           if (vh && (Oh.to < xh.length - 50 || xh.length == hh.doc.length || !Mh(Oh))) {
+             let xh = vh(Oh, hh);
+             xh && xh.from <= Bh && xh.from >= bh && xh.to > Bh && (Vh = xh)
+           }
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3403` → after: `L3960-L3977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3960-L3977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3960-L3977) · [Before (L3403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3403)

```diff
-       }
+         return Vh
+       }(hh, bh, Bh)
+     }
+ 
+     function uh(hh, bh) {
+       let Bh = bh.mapPos(hh.from, 1),
+         xh = bh.mapPos(hh.to, -1);
+       return Bh >= xh ? void 0 : {
+         from: Bh,
+         to: xh
+       }
+     }
+     const hb = kh.z.define({
+         map: uh
+       }),
+       bb = kh.z.define({
+ ... (2 more added lines; see GitHub link above)
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3405-L3410` → after: `L3979-L4078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3979-L4078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L3979-L4078) · [Before (L3405-L3410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3405-L3410)

```diff
-       function za(ZZ, fZ) {
-         if (void 0 !== ZZ) {
-           const QZ = ZZ.length;
-           let aZ = 0;
-           for (; aZ < QZ && fZ(ZZ[aZ]);) aZ++;
-           return ZZ.slice(aZ)
+     function Bb(hh) {
+       let bh = [];
+       for (let {
+           head: Bh
+         }
+         of hh.state.selection.eW) bh.some((hh => hh.from <= Bh && hh.to >= Bh)) || bh.push(hh.lineBlockAt(Bh));
+       return bh
+     }
+     const xb = kh.B.define({
+       create: () => Oh.e.none,
+       update(hh, bh) {
+         bh.isUserEvent("delete") && bh.changes.iterChangedRanges(((bh, Bh) => hh = Vb(hh, bh, Bh))), hh = hh.map(bh.changes);
+         for (let Bh of bh.effects)
+           if (Bh.is(hb) && !Ob(hh, Bh.value.from, Bh.value.to)) {
+             let {
+               preparePlaceholder: xh
+ ... (84 more added lines; see GitHub link above)
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3412-L3422` → after: `L4080-L4092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4080-L4092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L4080-L4092) · [Before (L3412-L3422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3412-L3422)

```diff
-       }
- 
-       function ha() {
-         return "undefined" !== typeof process && !!process.nextTick && !process.browser && !0
-       }
-       var oa, na = (ZZ => (ZZ[ZZ.Off = 0] = "Off", ZZ[ZZ.Error = 1] = "Error", ZZ[ZZ.Warning = 2] = "Warning", ZZ[ZZ.Info = 3] = "Info", ZZ[ZZ.Verbose = 4] = "Verbose", ZZ))(na || {});
-       (ZZ => {
-         let fZ = 0;
- 
-         function QZ(fZ) {
-           return ZZ.currentLogLevel <= fZ
+       }, {
+         key: "Ctrl-Shift-]",
+         mac: "Cmd-Alt-]",
+         run: hh => {
+           if (!hh.state.field(xb, !1)) return !1;
+           let bh = [];
+           for (let Bh of Bb(hh)) {
+             let xh = kb(hh.state, Bh.from, Bh.to);
+             xh && bh.push(bb.of(xh), Zb(hh, xh, !1))
+           }
+           return bh.length && hh.dispatch({
+             effects: bh
+           }), bh.length > 0
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3424-L3426` → after: `L4094-L4122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4094-L4122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L4094-L4122) · [Before (L3424-L3426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3424-L3426)

```diff
- 
-         function aZ(fZ, aZ) {
-           ZZ.loggingHost && QZ(fZ) && ZZ.loggingHost.log(fZ, aZ)
+       }, {
+         key: "Ctrl-Alt-[",
+         run: hh => {
+           let {
+             state: bh
+           } = hh, Bh = [];
+           for (let xh = 0; xh < bh.doc.length;) {
+             let Vh = hh.lineBlockAt(xh),
+               kh = Eh(bh, Vh.from, Vh.to);
+             kh && Bh.push(hb.of(kh)), xh = (kh ? hh.lineBlockAt(kh.to) : Vh).to + 1
+           }
+           return Bh.length && hh.dispatch({
+             effects: vb(hh.state, Bh)
+           }), !!Bh.length
+         }
+       }, {
+ ... (13 more added lines; see GitHub link above)
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3429-L3442` → after: `L4134-L4258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4134-L4258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L4134-L4258) · [Before (L3429-L3442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3429-L3442)

```diff
-         function sZ(ZZ) {
-           aZ(3, ZZ)
-         }
-         var GZ;
-         ZZ.currentLogLevel = 2, ZZ.isDebugging = !1, ZZ.shouldLog = QZ, ZZ.log = sZ, (GZ = sZ = ZZ.log || (ZZ.log = {})).error = function(ZZ) {
-           aZ(1, ZZ)
-         }, GZ.warn = function(ZZ) {
-           aZ(2, ZZ)
-         }, GZ.log = function(ZZ) {
-           aZ(3, ZZ)
-         }, GZ.trace = function(ZZ) {
-           aZ(4, ZZ)
-         };
-         const pZ = {};
+     function Wb(hh) {
+       let bh = [xb, mb];
+       return hh && bh.push(ob.of(hh)), bh
+     }
+ 
+     function Tb(hh, bh) {
+       let {
+         state: Bh
+       } = hh, xh = Bh.facet(ob), Vh = bh => {
+         let Bh = hh.lineBlockAt(hh.posAtDOM(bh.target)),
+           xh = kb(hh.state, Bh.from, Bh.to);
+         xh && hh.dispatch({
+           effects: bb.of(xh)
+         }), bh.preventDefault()
+       };
+       if (xh.placeholderDOM) return xh.placeholderDOM(hh, Vh, bh);
+ ... (109 more added lines; see GitHub link above)
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3445-L3465` → after: `L4261-L4262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4261-L4262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L4261-L4262) · [Before (L3445-L3465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3445-L3465)

```diff
-           return fZ >= ZZ
-         }
- 
-         function rZ(fZ, QZ) {
-           return !!yZ(fZ) || (pZ[QZ] = {
-             level: fZ,
-             assertion: ZZ[QZ]
-           }, ZZ[QZ] = gQ, !1)
-         }
- 
-         function NZ(ZZ, fZ) {
-           const QZ = new Error(ZZ ? `Debug Failure. ${ZZ}` : "Debug Failure.");
-           throw Error.captureStackTrace && Error.captureStackTrace(QZ, fZ || NZ), QZ
-         }
- 
-         function gZ(ZZ, fZ, QZ, aZ) {
- ... (5 more removed lines; see GitHub link above)
+           let bh = Zh.c.newName();
+           return (Bh || (Bh = Object.create(null)))["." + bh] = hh, bh
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3468-L3470` → after: `L4285-L4408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4285-L4408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L4285-L4408) · [Before (L3468-L3470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3468-L3470)

```diff
-         function CZ(ZZ, fZ, QZ) {
-           for (const aZ of ZZ) IZ(aZ, fZ, QZ || CZ)
-         }
+     function ib(hh) {
+       let bh = hh.facet(lb);
+       return bh.length ? bh : hh.facet(Cb)
+     }
+ 
+     function Yb(hh, bh) {
+       let Bh, xh = [Lb];
+       return hh instanceof wb && (hh.module && xh.push(Oh.j.styleModule.of(hh.module)), Bh = hh.themeType), (null === bh || void 0 === bh ? void 0 : bh.fallback) ? xh.push(Cb.of(hh)) : Bh ? xh.push(lb.computeN([Oh.j.darkTheme], (bh => bh.facet(Oh.j.darkTheme) == ("dark" == Bh) ?  … [truncated]
+     }
+     class Qb {
+       constructor(hh) {
+         this.markCache = Object.create(null), this.tree = th(hh.state), this.Cb = this.buildDeco(hh, ib(hh.state)), this.decoratedTo = hh.viewport.to
+       }
+       update(hh) {
+         let bh = th(hh.state),
+           Bh = ib(hh.state),
+ ... (108 more added lines; see GitHub link above)
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3472-L3474` → after: `L4410-L4468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4410-L4468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L4410-L4468) · [Before (L3472-L3474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3472-L3474)

```diff
-         function KZ(ZZ) {
-           let fZ = arguments.length > 2 ? arguments[2] : void 0;
-           return NZ(`${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"Illegal value:"} ${"object"===typeof ZZ&&Ef(ZZ,"kind")&&Ef(ZZ,"pos")?"SyntaxKind: "+nZ(ZZ.kind):JSON.stringify(ZZ)}`, fZ || KZ)
+     function gb(hh) {
+       let bh = [],
+         Bh = hh.matched ? ab : Nb;
+       return bh.push(Bh.range(hh.start.from, hh.start.to)), hh.end && bh.push(Bh.range(hh.end.from, hh.end.to)), bh
+     }
+ 
+     function Fb(hh) {
+       let bh = [],
+         Bh = hh.facet(Sb);
+       for (let xh of hh.selection.eW) {
+         if (!xh.empty) continue;
+         let Vh = jb(hh, xh.head, -1, Bh) || xh.head > 0 && jb(hh, xh.head - 1, 1, Bh) || Bh.afterCursor && (jb(hh, xh.head, 1, Bh) || xh.head < hh.doc.length && jb(hh, xh.head + 1, -1, Bh));
+         Vh && (bh = bh.concat(Bh.renderMatch(Vh, hh)))
+       }
+       return Oh.e.set(bh, !0)
+     }
+ ... (43 more added lines; see GitHub link above)
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3476-L3485` → after: `L4470-L4500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4470-L4500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L4470-L4500) · [Before (L3476-L3485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3476-L3485)

```diff
- 
-         function vZ(ZZ) {}
- 
-         function uZ(ZZ) {
-           if ("function" !== typeof ZZ) return "";
-           if (Ef(ZZ, "name")) return ZZ.name;
-           {
-             const fZ = Function.prototype.toString.call(ZZ),
-               QZ = /^function\s+([\w$]+)\s*\(/.exec(fZ);
-             return QZ ? QZ[1] : ""
+       }
+       return function(hh, bh, Bh, xh, Vh, kh, Oh) {
+         if (Bh < 0 ? !bh : bh == hh.doc.length) return null;
+         let vh = Bh < 0 ? hh.sliceDoc(bh - 1, bh) : hh.sliceDoc(bh, bh + 1),
+           Zh = Oh.indexOf(vh);
+         if (Zh < 0 || Zh % 2 == 0 != Bh > 0) return null;
+         let Rh = {
+             from: Bh < 0 ? bh - 1 : bh,
+             to: Bh > 0 ? bh + 1 : bh
+           },
+           nh = hh.doc.iterRange(bh, Bh > 0 ? hh.doc.length : 0),
+           oh = 0;
+         for (let Wh = 0; !nh.next().done && Wh <= kh;) {
+           let hh = nh.value;
+           Bh < 0 && (Wh += hh.length);
+           let kh = bh + Wh * Bh;
+ ... (15 more added lines; see GitHub link above)
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3489-L3498` → after: `L4511-L4531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4511-L4531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L4511-L4531) · [Before (L3489-L3498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3489-L3498)

```diff
-         function qZ() {
-           let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-             fZ = arguments.length > 2 ? arguments[2] : void 0;
-           const QZ = function(ZZ) {
-             const fZ = hZ.get(ZZ);
-             if (fZ) return fZ;
-             const QZ = [];
-             for (const sZ in ZZ) {
-               const fZ = ZZ[sZ];
-               "number" === typeof fZ && QZ.push([fZ, sZ])
+     function eb(hh, bh, Bh, xh, Vh, kh, Oh) {
+       let vh = xh.parent,
+         Zh = {
+           from: Vh.from,
+           to: Vh.to
+         },
+         Rh = 0,
+         nh = null === vh || void 0 === vh ? void 0 : vh.cursor();
+       if (nh && (Bh < 0 ? nh.childBefore(xh.from) : nh.childAfter(xh.to)))
+         do {
+           if (Bh < 0 ? nh.to <= xh.from : nh.from >= xh.to) {
+             if (0 == Rh && kh.indexOf(nh.type.name) > -1 && nh.from < nh.to) {
+               let hh = Db(nh);
+               return {
+                 start: Zh,
+                 end: hh ? {
+ ... (5 more added lines; see GitHub link above)
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3500-L3509` → after: `L4533-L4546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4533-L4546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L4533-L4546) · [Before (L3500-L3509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3500-L3509)

```diff
-             const aZ = Kf(QZ, ((ZZ, fZ) => SQ(ZZ[0], fZ[0])));
-             return hZ.set(ZZ, aZ), aZ
-           }(arguments.length > 1 ? arguments[1] : void 0);
-           if (0 === ZZ) return QZ.length > 0 && 0 === QZ[0][0] ? QZ[0][1] : "0";
-           if (fZ) {
-             const fZ = [];
-             let aZ = ZZ;
-             for (const [sZ, GZ] of QZ) {
-               if (sZ > ZZ) break;
-               0 !== sZ && sZ & ZZ && (fZ.push(GZ), aZ &= ~sZ)
+             if (cb(nh.type, Bh, Oh)) Rh++;
+             else if (cb(nh.type, -Bh, Oh)) {
+               if (0 == Rh) {
+                 let hh = Db(nh);
+                 return {
+                   start: Zh,
+                   end: hh && hh.from < hh.to ? {
+                     from: hh.from,
+                     to: hh.to
+                   } : void 0,
+                   matched: !1
+                 }
+               }
+               Rh--
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3511-L3524` → after: `L4548-L4644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4548-L4644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L4548-L4644) · [Before (L3511-L3524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3511-L3524)

```diff
-             if (0 === aZ) return fZ.join("|")
-           } else
-             for (const [aZ, sZ] of QZ)
-               if (aZ === ZZ) return sZ;
-           return ZZ.toString()
-         }
-         ZZ.getAssertionLevel = function() {
-           return fZ
-         }, ZZ.setAssertionLevel = function(QZ) {
-           const aZ = fZ;
-           if (fZ = QZ, QZ > aZ)
-             for (const fZ of Hf(pZ)) {
-               const aZ = pZ[fZ];
-               void 0 !== aZ && ZZ[fZ] !== aZ.assertion && QZ >= aZ.level && (ZZ[fZ] = aZ, pZ[fZ] = void 0)
+           }
+         } while (Bh < 0 ? nh.prevSibling() : nh.nextSibling());
+       return {
+         start: Zh,
+         matched: !1
+       }
+     }
+     const Gb = Object.create(null),
+       yb = [Vh.m.none],
+       Pb = [],
+       rb = Object.create(null),
+       Ub = Object.create(null);
+     for (let [Eb, ub] of [
+         ["variable", "variableName"],
+         ["variable-2", "variableName.special"],
+         ["string-2", "string.special"],
+ ... (81 more added lines; see GitHub link above)
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3526-L3530` → after: `L4646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L4646) · [Before (L3526-L3530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3526-L3530)

```diff
-         }, ZZ.shouldAssert = yZ, ZZ.fail = NZ, ZZ.failBadSyntaxKind = function ZZ(fZ, QZ, aZ) {
-           return NZ(`${QZ||"Unexpected node."}\r\nNode ${nZ(fZ.kind)} was unexpected.`, aZ || ZZ)
-         }, ZZ.assert = gZ, ZZ.assertEqual = function ZZ(fZ, QZ, aZ, sZ, GZ) {
-           if (fZ !== QZ) {
-             NZ(`Expected ${fZ} === ${QZ}. ${aZ?sZ?`${aZ} ${sZ}`:aZ:""}`, GZ || ZZ)
+             nh.push(Bh), Vh++, bh = Math.min(Bh.to, bh)
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3532-L3564` → after: `L4648-L4676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4648-L4676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L4648-L4676) · [Before (L3532-L3564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3532-L3564)

```diff
-         }, ZZ.assertLessThan = function ZZ(fZ, QZ, aZ, sZ) {
-           fZ >= QZ && NZ(`Expected ${fZ} < ${QZ}. ${aZ||""}`, sZ || ZZ)
-         }, ZZ.assertLessThanOrEqual = function ZZ(fZ, QZ, aZ) {
-           fZ > QZ && NZ(`Expected ${fZ} <= ${QZ}`, aZ || ZZ)
-         }, ZZ.assertGreaterThanOrEqual = function ZZ(fZ, QZ, aZ) {
-           fZ < QZ && NZ(`Expected ${fZ} >= ${QZ}`, aZ || ZZ)
-         }, ZZ.assertIsDefined = IZ, ZZ.checkDefined = function ZZ(fZ, QZ, aZ) {
-           return IZ(fZ, QZ, aZ || ZZ), fZ
-         }, ZZ.assertEachIsDefined = CZ, ZZ.checkEachDefined = function ZZ(fZ, QZ, aZ) {
-           return CZ(fZ, QZ, aZ || ZZ), fZ
-         }, ZZ.assertNever = KZ, ZZ.assertEachNode = function ZZ(fZ, QZ, aZ, sZ) {
-           rZ(1, "assertEachNode") && gZ(void 0 === QZ || oZ(fZ, QZ), aZ || "Unexpected node.", (() => `Node array did not pass test '${uZ(QZ)}'.`), sZ || ZZ)
-         }, ZZ.assertNode = function ZZ(fZ, QZ, aZ, sZ) {
-           rZ(1, "assertNode") && gZ(void 0 !== fZ && (void 0 === QZ || QZ(fZ)), aZ || "Unexpected node.", (() => `Node ${nZ(null==fZ?void 0:fZ.kind)} did not pass test '${uZ(QZ)}'.`), sZ || ZZ)
-         }, ZZ.assertNotNode = function ZZ(fZ, QZ, aZ, sZ) {
-           rZ(1, "assertNotNode") && gZ(void 0 === fZ || void 0 === QZ || !QZ(fZ), aZ || "Unexpected node.", (() => `Node ${nZ(fZ.kind)} should not have passed test '${uZ(QZ)}'.`), sZ || ZZ)
- ... (17 more removed lines; see GitHub link above)
+           bh = Math.min(bh, Hh);
+           let kh = !1;
+           if (nh.some((Bh => Bh.from == hh && (Bh.to == bh || bh == Hh))) && (kh = hh == bh, !kh && bh - hh < 10)) {
+             let Bh = hh - (Th + Wh.value.length);
+             Bh > 0 && (Wh.next(Bh), Th = hh);
+             for (let xh = hh;;) {
+               if (xh >= bh) {
+                 kh = !0;
+                 break
+               }
+               if (!Wh.lineBreak && Th + Wh.value.length > xh) break;
+               xh = Th + Wh.value.length, Th += Wh.value.length, Wh.next()
+             }
+           }
+           let vh = Nh(nh);
+           if (kh) Rh.add(hh, hh, xh.e.widget({
+ ... (13 more added lines; see GitHub link above)
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3567-L3569` → after: `L4683-L4737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4683-L4737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L4683-L4737) · [Before (L3567-L3569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3567-L3569)

```diff
-         function cZ(ZZ) {
-           return qZ(ZZ, Ls, !0)
-         }
+     function Zh(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+         Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+         xh = null;
+       return hh.between(Bh, 1e9, ((hh, Bh, Vh) => {
+         let {
+           spec: kh
+         } = Vh;
+         if (!(bh && kh.diagnostics.indexOf(bh) < 0))
+           if (xh) {
+             if (kh.diagnostics.indexOf(xh.diagnostic) < 0) return !1;
+             xh = new Oh(xh.from, Bh, xh.diagnostic)
+           } else xh = new Oh(hh, Bh, bh || kh.diagnostics[0])
+       })), xh
+     }
+ 
+ ... (39 more added lines; see GitHub link above)
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3571-L3572` → after: `L4739-L4797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4739-L4797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L4739-L4797) · [Before (L3571-L3572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3571-L3572)

```diff
-         function bZ(ZZ) {
-           return qZ(ZZ, VG, !0)
+     function fh(hh, bh, Bh) {
+       let xh, {
+           diagnostics: Vh
+         } = hh.state.field(Hh),
+         kh = -1,
+         Oh = -1;
+       Vh.between(bh - (Bh < 0 ? 1 : 0), bh + (Bh > 0 ? 1 : 0), ((hh, Vh, vh) => {
+         let {
+           spec: Zh
+         } = vh;
+         if (bh >= hh && bh <= Vh && (hh == Vh || (bh > hh || Bh > 0) && (bh < Vh || Bh < 0))) return xh = Zh.diagnostics, kh = hh, Oh = Vh, !1
+       }));
+       let vh = hh.state.facet(lh).tooltipFilter;
+       return xh && vh && (xh = vh(xh, hh.state)), xh ? {
+         pos: kh,
+         end: Oh,
+ ... (43 more added lines; see GitHub link above)
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3574-L3576` → after: `L4799-L4834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4799-L4834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L4799-L4834) · [Before (L3574-L3576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3574-L3576)

```diff
- 
-         function AZ(ZZ) {
-           return qZ(ZZ, YG, !0)
+       }],
+       wh = xh.r.fromClass(class {
+         constructor(hh) {
+           this.view = hh, this.timeout = -1, this.set = !0;
+           let {
+             delay: bh
+           } = hh.state.facet(lh);
+           this.lintTime = Date.now() + bh, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, bh)
+         }
+         run() {
+           clearTimeout(this.timeout);
+           let hh = Date.now();
+           if (hh < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - hh);
+           else {
+             this.set = !1;
+             let {
+ ... (20 more added lines; see GitHub link above)
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3578-L3580` → after: `L4836-L4838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4836-L4838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L4836-L4838) · [Before (L3578-L3580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3578-L3580)

```diff
- 
-         function WZ(ZZ) {
-           return qZ(ZZ, aG, !0)
+         update(hh) {
+           let bh = hh.state.facet(lh);
+           (hh.docChanged || bh != hh.startState.facet(lh) || bh.needsRefresh && bh.needsRefresh(hh)) && (this.lintTime = Date.now() + bh.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, bh.delay)))
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3582-L3584` → after: `L4840-L4841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4840-L4841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L4840-L4841) · [Before (L3582-L3584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3582-L3584)

```diff
- 
-         function SZ(ZZ) {
-           return qZ(ZZ, yG, !0)
+         force() {
+           this.set && (this.lintTime = Date.now(), this.run())
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3586-L3588` → after: `L4843-L4844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4843-L4844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L4843-L4844) · [Before (L3586-L3588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3586-L3588)

```diff
- 
-         function LZ(ZZ) {
-           return qZ(ZZ, uG, !0)
+         destroy() {
+           clearTimeout(this.timeout)
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3590-L3592` → after: `L4846-L4882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4846-L4882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L4846-L4882) · [Before (L3590-L3592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3590-L3592)

```diff
- 
-         function eZ(ZZ) {
-           return qZ(ZZ, rG, !0)
+       });
+     const lh = Vh.m.define({
+       combine: hh => ({
+         sources: hh.map((hh => hh.source)).filter((hh => null != hh)),
+         ...(0, Vh.N)(hh.map((hh => hh.config)), {
+           delay: 750,
+           markerFilter: null,
+           tooltipFilter: null,
+           needsRefresh: null,
+           hideOn: () => null
+         }, {
+           delay: Math.max,
+           markerFilter: Ch,
+           tooltipFilter: Ch,
+           needsRefresh: (hh, bh) => hh ? bh ? Bh => hh(Bh) || bh(Bh) : hh : bh,
+           hideOn: (hh, bh) => hh ? bh ? (Bh, xh, Vh) => hh(Bh, xh, Vh) || bh(Bh, xh, Vh) : hh : bh,
+ ... (21 more added lines; see GitHub link above)
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3594-L3596` → after: `L4884-L4890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4884-L4890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L4884-L4890) · [Before (L3594-L3596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3594-L3596)

```diff
- 
-         function MZ(ZZ) {
-           return qZ(ZZ, Hs, !0)
+         of hh) {
+         for (let hh = 0; hh < Bh.length; hh++) {
+           let xh = Bh[hh];
+           if (/[a-zA-Z]/.test(xh) && !bh.some((hh => hh.toLowerCase() == xh.toLowerCase()))) {
+             bh.push(xh);
+             continue hh
+           }
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3598-L3613` → after: `L4892-L4895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4892-L4895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L4892-L4895) · [Before (L3598-L3613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3598-L3613)

```diff
-         ZZ.formatSyntaxKind = nZ, ZZ.formatSnippetKind = function(ZZ) {
-           return qZ(ZZ, DG, !1)
-         }, ZZ.formatScriptKind = function(ZZ) {
-           return qZ(ZZ, tG, !1)
-         }, ZZ.formatNodeFlags = JZ, ZZ.formatNodeCheckFlags = function(ZZ) {
-           return qZ(ZZ, pG, !0)
-         }, ZZ.formatModifierFlags = cZ, ZZ.formatTransformFlags = bZ, ZZ.formatEmitFlags = AZ, ZZ.formatSymbolFlags = WZ, ZZ.formatTypeFlags = SZ, ZZ.formatSignatureFlags = LZ, ZZ.formatObjectFlags = eZ, ZZ.formatFlowFlags = MZ, ZZ.formatRelationComparisonResult = function(ZZ) {
-           return qZ(ZZ, Ms, !0)
-         }, ZZ.formatCheckMode = function(ZZ) {
-           return qZ(ZZ, lO, !0)
-         }, ZZ.formatSignatureCheckMode = function(ZZ) {
-           return qZ(ZZ, xO, !0)
-         }, ZZ.formatTypeFacts = function(ZZ) {
-           return qZ(ZZ, RO, !0)
-         };
-         let dZ, EZ, tZ = !1;
+         bh.push("")
+       }
+       return bh
+     }
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3615-L3631` → after: `L4897-L4973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4897-L4973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L4897-L4973) · [Before (L3615-L3631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3615-L3631)

```diff
-         function iZ(ZZ) {
-           "__debugFlowFlags" in ZZ || Object.defineProperties(ZZ, {
-             __tsDebuggerDisplay: {
-               value() {
-                 const ZZ = 2 & this.flags ? "FlowStart" : 4 & this.flags ? "FlowBranchLabel" : 8 & this.flags ? "FlowLoopLabel" : 16 & this.flags ? "FlowAssignment" : 32 & this.flags ? "FlowTrueCondition" : 64 & this.flags ? "FlowFalseCondition" : 128 & this.flags ? "FlowSwitchCl … [truncated]
-                   fZ = -2048 & this.flags;
-                 return `${ZZ}${fZ?` (${MZ(fZ)})`:""}`
-               }
-             },
-             __debugFlowFlags: {
-               get() {
-                 return qZ(this.flags, Hs, !0)
-               }
-             },
-             __debugToString: {
-               value() {
- ... (1 more removed lines; see GitHub link above)
+     function Qh(hh, bh, Bh) {
+       var xh;
+       let Vh = Bh ? Yh(bh.actions) : [];
+       return (0, kh.b)("li", {
+         class: "cm-diagnostic cm-diagnostic-" + bh.severity
+       }, (0, kh.b)("span", {
+         class: "cm-diagnosticText"
+       }, bh.renderMessage ? bh.renderMessage(hh) : bh.message), null === (xh = bh.actions) || void 0 === xh ? void 0 : xh.map(((Bh, xh) => {
+         let Oh = !1,
+           vh = xh => {
+             if (xh.preventDefault(), Oh) return;
+             Oh = !0;
+             let Vh = Zh(hh.state.field(Hh).diagnostics, bh);
+             Vh && Bh.apply(hh, Vh.from, Vh.to)
+           },
+           {
+ ... (61 more added lines; see GitHub link above)
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3634-L3862` → after: `L4977-L4979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4977-L4979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L4977-L4979) · [Before (L3634-L3862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3634-L3862)

```diff
-           })
-         }
- 
-         function HZ(ZZ) {
-           "__tsDebuggerDisplay" in ZZ || Object.defineProperties(ZZ, {
-             __tsDebuggerDisplay: {
-               value: ZZ => `NodeArray ${ZZ=String(ZZ).replace(/(?:,[\s\w]+:[^,]+)+\]$/,"]")}`
-             }
-           })
-         }
-         ZZ.attachFlowNodeDebugInfo = function(ZZ) {
-           return tZ && ("function" === typeof Object.setPrototypeOf ? (dZ || (dZ = Object.create(Object.prototype), iZ(dZ)), Object.setPrototypeOf(ZZ, dZ)) : iZ(ZZ)), ZZ
-         }, ZZ.attachNodeArrayDebugInfo = function(ZZ) {
-           tZ && ("function" === typeof Object.setPrototypeOf ? (EZ || (EZ = Object.create(Array.prototype), HZ(EZ)), Object.setPrototypeOf(ZZ, EZ)) : HZ(ZZ))
-         }, ZZ.enableDebugInfo = function() {
-           if (tZ) return;
- ... (213 more removed lines; see GitHub link above)
+           },
+           onclick: hh => {
+             for (let bh = 0; bh < this.items.length; bh++) this.items[bh].dom.contains(hh.target) && this.moveSelection(bh)
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3864-L3868` → after: `L4981-L5033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4981-L5033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L4981-L5033) · [Before (L3864-L3868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3864-L3868)

```diff
- 
-           function vZ(ZZ) {
-             const fZ = [];
-             for (const QZ of ZZ.edges) QZ.target === ZZ && fZ.push(QZ.source);
-             return fZ
+         }), this.dom = (0, kh.b)("div", {
+           class: "cm-panel-lint"
+         }, this.list, (0, kh.b)("button", {
+           type: "button",
+           name: "close",
+           "aria-label": this.view.state.phrase("close"),
+           onclick: () => Kh(this.view)
+         }, "\xd7")), this.update()
+       }
+       get selectedIndex() {
+         let hh = this.view.state.field(Hh).selected;
+         if (!hh) return -1;
+         for (let bh = 0; bh < this.items.length; bh++)
+           if (this.items[bh].diagnostic == hh.diagnostic) return bh;
+         return -1
+       }
+ ... (37 more added lines; see GitHub link above)
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3871-L3901` → after: `L5040-L5066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5040-L5066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L5040-L5066) · [Before (L3871-L3901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3871-L3901)

```diff
-           function uZ(ZZ, fZ) {
-             const QZ = aZ(ZZ);
-             let sZ = yZ[QZ];
-             if (sZ && fZ.has(ZZ)) return sZ.circular = !0, sZ = {
-               id: -1,
-               flowNode: ZZ,
-               edges: [],
-               text: "",
-               lane: -1,
-               endLane: -1,
-               level: -1,
-               circular: "circularity"
-             }, rZ.push(sZ), sZ;
-             if (fZ.add(ZZ), !sZ)
-               if (yZ[QZ] = sZ = {
-                   id: QZ,
- ... (15 more removed lines; see GitHub link above)
+         function bh() {
+           let bh = hh;
+           hh = bh.nextSibling, bh.remove()
+         }
+         for (let Bh of this.items)
+           if (Bh.dom.parentNode == this.list) {
+             for (; hh != Bh.dom;) bh();
+             hh = Bh.dom.nextSibling
+           } else this.list.insertBefore(Bh.dom, hh);
+         for (; hh;) bh()
+       }
+       moveSelection(hh) {
+         if (this.selectedIndex < 0) return;
+         let bh = Zh(this.view.state.field(Hh).diagnostics, this.items[hh].diagnostic);
+         bh && this.view.dispatch({
+           selection: {
+ ... (11 more added lines; see GitHub link above)
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3903-L3910` → after: `L5068-L5070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5068-L5070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L5068-L5070) · [Before (L3903-L3910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3903-L3910)

```diff
-           function qZ(ZZ, fZ, QZ) {
-             const aZ = uZ(fZ, QZ),
-               sZ = {
-                 source: ZZ,
-                 target: aZ
-               };
-             NZ.push(sZ), ZZ.edges.push(sZ), aZ.edges.push(sZ)
-           }
+     function Ih(hh) {
+       return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(hh)}</svg>')`
+     }
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3912-L3917` → after: `L5072-L5201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5072-L5201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L5072-L5201) · [Before (L3912-L3917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3912-L3917)

```diff
-           function zZ(ZZ) {
-             if (-1 !== ZZ.level) return ZZ.level;
-             let fZ = 0;
-             for (const QZ of vZ(ZZ)) fZ = Math.max(fZ, zZ(QZ) + 1);
-             return ZZ.level = fZ
-           }
+     function Jh(hh) {
+       return Ih(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${hh}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
+     }
+     const Sh = xh.j.baseTheme({
+       ".cm-diagnostic": {
+         padding: "3px 6px 3px 8px",
+         marginLeft: "-1px",
+         display: "block",
+         whiteSpace: "pre-wrap"
+       },
+       ".cm-diagnostic-error": {
+         borderLeft: "5px solid #d11"
+       },
+       ".cm-diagnostic-warning": {
+         borderLeft: "5px solid orange"
+       },
+ ... (114 more added lines; see GitHub link above)
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3919-L3921` → after: `L5203-L5205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5203-L5205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L5203-L5205) · [Before (L3919-L3921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3919-L3921)

```diff
-           function hZ(ZZ) {
-             return Wv(Zv(ZZ), ZZ, !1)
-           }
+     function ah(hh) {
+       return "error" == hh ? 4 : "warning" == hh ? 3 : "info" == hh ? 2 : 1
+     }
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3923-L3947` → after: `L5207-L5273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5207-L5273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L5207-L5273) · [Before (L3923-L3947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3923-L3947)

```diff
-           function oZ(ZZ, fZ) {
-             let QZ = function(ZZ) {
-               if (2 & ZZ) return "Start";
-               if (4 & ZZ) return "Branch";
-               if (8 & ZZ) return "Loop";
-               if (16 & ZZ) return "Assignment";
-               if (32 & ZZ) return "True";
-               if (64 & ZZ) return "False";
-               if (128 & ZZ) return "SwitchClause";
-               if (256 & ZZ) return "ArrayMutation";
-               if (512 & ZZ) return "Call";
-               if (1024 & ZZ) return "ReduceLabel";
-               if (1 & ZZ) return "Unreachable";
-               throw new Error
-             }(ZZ.flags);
-             if (fZ && (QZ = `${QZ}#${aZ(ZZ)}`), 128 & ZZ.flags) {
- ... (9 more removed lines; see GitHub link above)
+     function Nh(hh) {
+       let bh = "hint",
+         Bh = 1;
+       for (let xh of hh) {
+         let hh = ah(xh.severity);
+         hh > Bh && (Bh = hh, bh = xh.severity)
+       }
+       return bh
+     }
+     xh.n;
+     const gh = [Hh, xh.j.Cb.compute([Hh], (hh => {
+       let {
+         selected: bh,
+         panel: Bh
+       } = hh.field(Hh);
+       return bh && Bh && bh.from != bh.to ? xh.e.set([th.range(bh.from, bh.to)]) : xh.e.none
+ ... (51 more added lines; see GitHub link above)
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3949-L3979` → after: `L5275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L5275) · [Before (L3949-L3979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3949-L3979)

```diff
-               QZ += ` (${fZ.join(", ")})`
-             } else(function(ZZ) {
-               return !!(882 & ZZ.flags)
-             })(ZZ) && ZZ.node && (QZ += ` (${hZ(ZZ.node)})`);
-             return "circularity" === fZ ? `Circular(${QZ})` : QZ
-           }
- 
-           function nZ(ZZ) {
-             switch (ZZ) {
-               case 3:
-                 return "\u2502";
-               case 12:
-                 return "\u2500";
-               case 5:
-                 return "\u256f";
-               case 9:
- ... (15 more removed lines; see GitHub link above)
+               kh == Bh && Vh < bh.length && bh.charCodeAt(Vh) == hh && kh++
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3981` → after: `L5277-L5334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5277-L5334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L5277-L5334) · [Before (L3981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3981)

```diff
-             return " "
+         }
+       }
+       match(hh, bh, Bh) {
+         let xh = null;
+         for (let Vh = 0; Vh < this.matches.length; Vh += 2) {
+           let bh = this.matches[Vh],
+             kh = !1;
+           this.query.charCodeAt(bh) == hh && (bh == this.query.length - 1 ? xh = {
+             from: this.matches[Vh + 1],
+             to: Bh
+           } : (this.matches[Vh]++, kh = !0)), kh || (this.matches.splice(Vh, 2), Vh -= 2)
+         }
+         return this.query.charCodeAt(0) == hh && (1 == this.query.length ? xh = {
+           from: bh,
+           to: Bh
+         } : this.matches.push(1, bh)), xh && this.test && !this.test(xh.from, xh.to, this.buffer, this.bufferStart) && (xh = null), xh
+ ... (42 more added lines; see GitHub link above)
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3984-L3989` → after: `L5410-L5419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5410-L5419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L5410-L5419) · [Before (L3984-L3989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3984-L3989)

```diff
-           function JZ(ZZ, fZ) {
-             if (ZZ.fill) ZZ.fill(fZ);
-             else
-               for (let QZ = 0; QZ < ZZ.length; QZ++) ZZ[QZ] = fZ;
-             return ZZ
-           }
+     function Xh(hh) {
+       let bh = [Ch, lh];
+       return hh && bh.push(fh.of(hh)), bh
+     }
+     const Kh = xh.e.mark({
+         class: "cm-selectionMatch"
+       }),
+       mh = xh.e.mark({
+         class: "cm-selectionMatch cm-selectionMatch-main"
+       });
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3991-L3996` → after: `L5421-L5426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5421-L5426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L5421-L5426) · [Before (L3991-L3996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3991-L3996)

```diff
-           function cZ(ZZ, fZ) {
-             if (ZZ.repeat) return fZ > 0 ? ZZ.repeat(fZ) : "";
-             let QZ = "";
-             for (; QZ.length < fZ;) QZ += ZZ;
-             return QZ
-           }
+     function wh(hh, bh, Bh, xh) {
+       return (0 == Bh || hh(bh.sliceDoc(Bh - 1, Bh)) != Vh.g.Word) && (xh == bh.doc.length || hh(bh.sliceDoc(xh, xh + 1)) != Vh.g.Word)
+     }
+     const lh = xh.r.fromClass(class {
+         constructor(hh) {
+           this.Cb = this.getDeco(hh)
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3998-L4106` → after: `L5428-L5429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5428-L5429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L5428-L5429) · [Before (L3998-L4106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L3998-L4106)

```diff
-         ZZ.DebugTypeMapper = PZ, ZZ.attachDebugPrototypeIfDebug = function(fZ) {
-           return ZZ.isDebugging ? Object.setPrototypeOf(fZ, PZ.prototype) : fZ
-         }, ZZ.printControlFlowGraph = function(ZZ) {
-           return console.log(UZ(ZZ))
-         }, ZZ.formatControlFlowGraph = UZ
-       })(oa || (oa = {}));
-       var Ja = /^(0|[1-9]\d*)(?:\.(0|[1-9]\d*)(?:\.(0|[1-9]\d*)(?:-([a-z0-9-.]+))?(?:\+([a-z0-9-.]+))?)?)?$/i,
-         ca = /^(?:0|[1-9]\d*|[a-z-][a-z0-9-]*)(?:\.(?:0|[1-9]\d*|[a-z-][a-z0-9-]*))*$/i,
-         ba = /^(?:0|[1-9]\d*|[a-z-][a-z0-9-]*)$/i,
-         Aa = /^[a-z0-9-]+(?:\.[a-z0-9-]+)*$/i,
-         Wa = /^[a-z0-9-]+$/i,
-         Sa = /^(?:0|[1-9]\d*)$/,
-         La = class ZZ {
-           constructor(ZZ) {
-             let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-               QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
- ... (93 more removed lines; see GitHub link above)
+         update(hh) {
+           (hh.selectionSet || hh.docChanged || hh.viewportChanged) && (this.Cb = this.getDeco(hh.view))
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4108-L4111` → after: `L5431-L5452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5431-L5452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L5431-L5452) · [Before (L4108-L4111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4108-L4111)

```diff
-       }
-       var Xa = class ZZ {
-           constructor(ZZ) {
-             this._alternatives = ZZ ? oa.checkDefined(Pa(ZZ), "Invalid range spec.") : NZ
+         getDeco(hh) {
+           let bh = hh.state.facet(fh),
+             {
+               state: Bh
+             } = hh,
+             kh = Bh.selection;
+           if (kh.eW.length > 1) return xh.e.none;
+           let Oh, Zh = kh.main,
+             Rh = null;
+           if (Zh.empty) {
+             if (!bh.highlightWordAroundCursor) return xh.e.none;
+             let hh = Bh.wordAt(Zh.head);
+             if (!hh) return xh.e.none;
+             Rh = Bh.charCategorizer(Zh.head), Oh = Bh.sliceDoc(hh.from, hh.to)
+           } else {
+             let hh = Zh.to - Zh.from;
+ ... (6 more added lines; see GitHub link above)
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4113-L4117` → after: `L5454-L5462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5454-L5462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L5454-L5462) · [Before (L4113-L4117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4113-L4117)

```diff
-           static tryParse(fZ) {
-             const QZ = Pa(fZ);
-             if (QZ) {
-               const fZ = new ZZ("");
-               return fZ._alternatives = QZ, fZ
+           let nh = [];
+           for (let Vh of hh.HBh) {
+             let hh = new vh(Bh.doc, Oh, Vh.from, Vh.to);
+             for (; !hh.next().done;) {
+               let {
+                 from: Vh,
+                 to: kh
+               } = hh.value;
+               if ((!Rh || wh(Rh, Bh, Vh, kh)) && (Zh.empty && Vh <= Zh.from && kh >= Zh.to ? nh.push(mh.range(Vh, kh)) : (Vh >= Zh.to || kh <= Zh.from) && nh.push(Kh.range(Vh, kh)), nh.length > bh.maxMatches)) return xh.e.none
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4120-L4131` → after: `L5465-L5472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5465-L5472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L5465-L5472) · [Before (L4120-L4131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4120-L4131)

```diff
-           test(ZZ) {
-             return "string" === typeof ZZ && (ZZ = new ea(ZZ)),
-               function(ZZ, fZ) {
-                 if (0 === fZ.length) return !0;
-                 for (const QZ of fZ)
-                   if (Oa(ZZ, QZ)) return !0;
-                 return !1
-               }(ZZ, this._alternatives)
-           }
-           toString() {
-             return XZ(this._alternatives, Ta).join(" || ") || "*"
-           }
+           return xh.e.set(nh)
+         }
+       }, {
+         Cb: hh => hh.Cb
+       }),
+       Ch = xh.j.baseTheme({
+         ".cm-selectionMatch": {
+           backgroundColor: "#99ff7780"
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4133-L4153` → after: `L5474-L5475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5474-L5475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L5474-L5475) · [Before (L4133-L4153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4133-L4153)

```diff
-         da = /\|\|/,
-         Ea = /\s+/,
-         ta = /^([x*0]|[1-9]\d*)(?:\.([x*0]|[1-9]\d*)(?:\.([x*0]|[1-9]\d*)(?:-([a-z0-9-.]+))?(?:\+([a-z0-9-.]+))?)?)?$/i,
-         ia = /^\s*([a-z0-9-+.*]+)\s+-\s+([a-z0-9-+.*]+)\s*$/i,
-         Ha = /^([~^<>=]|<=|>=)?\s*([a-z0-9-+.*]+)$/i;
- 
-       function Pa(ZZ) {
-         const fZ = [];
-         for (let QZ of ZZ.trim().split(da)) {
-           if (!QZ) continue;
-           const ZZ = [];
-           QZ = QZ.trim();
-           const aZ = ia.exec(QZ);
-           if (aZ) {
-             if (!ka(aZ[1], aZ[2], ZZ)) return
-           } else
- ... (5 more removed lines; see GitHub link above)
+         ".cm-searchMatch .cm-selectionMatch": {
+           backgroundColor: "transparent"
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4155` → after: `L5477-L5497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5477-L5497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L5477-L5497) · [Before (L4155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4155)

```diff
-         return fZ
+       });
+     const ih = Vh.m.define({
+       combine: hh => (0, Vh.N)(hh, {
+         top: !1,
+         caseSensitive: !1,
+         literal: !1,
+         regexp: !1,
+         wholeWord: !1,
+         createPanel: hh => new hb(hh),
+         scrollToMatch: hh => xh.j.scrollIntoView(hh)
+       })
+     });
+     class Yh {
+       constructor(hh) {
+         this.search = hh.search, this.caseSensitive = !!hh.caseSensitive, this.literal = !!hh.literal, this.regexp = !!hh.regexp, this.replace = hh.replace || "", this.valid = !!this.search && (!this.regexp || function(hh) {
+           try {
+ ... (5 more added lines; see GitHub link above)
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4157-L4167` → after: `L5499-L5500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5499-L5500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L5499-L5500) · [Before (L4157-L4167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4157-L4167)

```diff
- 
-       function Ua(ZZ) {
-         const fZ = ta.exec(ZZ);
-         if (!fZ) return;
-         const [, QZ, aZ = "*", sZ = "*", GZ, pZ] = fZ;
-         return {
-           version: new ea(Da(QZ) ? 0 : parseInt(QZ, 10), Da(QZ) || Da(aZ) ? 0 : parseInt(aZ, 10), Da(QZ) || Da(aZ) || Da(sZ) ? 0 : parseInt(sZ, 10), GZ, pZ),
-           major: QZ,
-           minor: aZ,
-           patch: sZ
-         }
+       unquote(hh) {
+         return this.literal ? hh : hh.replace(/\\([nrt\\])/g, ((hh, bh) => "n" == bh ? "\n" : "r" == bh ? "\r" : "t" == bh ? "\t" : "\\"))
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4169-L4174` → after: `L5502-L5503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5502-L5503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L5502-L5503) · [Before (L4169-L4174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4169-L4174)

```diff
- 
-       function ka(ZZ, fZ, QZ) {
-         const aZ = Ua(ZZ);
-         if (!aZ) return !1;
-         const sZ = Ua(fZ);
-         return !!sZ && (Da(aZ.major) || QZ.push(Ya(">=", aZ.version)), Da(sZ.major) || QZ.push(Da(sZ.minor) ? Ya("<", sZ.version.increment("major")) : Da(sZ.patch) ? Ya("<", sZ.version.increment("minor")) : Ya("<=", sZ.version)), !0)
+       eq(hh) {
+         return this.search == hh.search && this.replace == hh.replace && this.caseSensitive == hh.caseSensitive && this.regexp == hh.regexp && this.wholeWord == hh.wholeWord && this.test == hh.test
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4176-L4219` → after: `L5505-L5506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5505-L5506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L5505-L5506) · [Before (L4176-L4219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4176-L4219)

```diff
- 
-       function Va(ZZ, fZ, QZ) {
-         const aZ = Ua(fZ);
-         if (!aZ) return !1;
-         const {
-           version: sZ,
-           major: GZ,
-           minor: pZ,
-           patch: yZ
-         } = aZ;
-         if (Da(GZ)) "<" !== ZZ && ">" !== ZZ || QZ.push(Ya("<", ea.zero));
-         else switch (ZZ) {
-           case "~":
-             QZ.push(Ya(">=", sZ)), QZ.push(Ya("<", sZ.increment(Da(pZ) ? "major" : "minor")));
-             break;
-           case "^":
- ... (28 more removed lines; see GitHub link above)
+       create() {
+         return this.regexp ? new Sh(this) : new ph(this)
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4221-L4223` → after: `L5508-L5514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5508-L5514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L5508-L5514) · [Before (L4221-L4223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4221-L4223)

```diff
- 
-       function Da(ZZ) {
-         return "*" === ZZ || "x" === ZZ || "X" === ZZ
+       getCursor(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           Bh = arguments.length > 2 ? arguments[2] : void 0,
+           xh = hh.doc ? hh : Vh.k.create({
+             doc: hh
+           });
+         return null == Bh && (Bh = xh.doc.length), this.regexp ? dh(this, xh, bh, Bh) : Lh(this, xh, bh, Bh)
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4226-L4229` → after: `L5523-L5554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5523-L5554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L5523-L5554) · [Before (L4226-L4229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4226-L4229)

```diff
-       function Ya(ZZ, fZ) {
-         return {
-           operator: ZZ,
-           operand: fZ
+     function Lh(hh, bh, Bh, xh) {
+       let kh;
+       var Oh, Zh;
+       return hh.wholeWord && (Oh = bh.doc, Zh = bh.charCategorizer(bh.selection.main.head), kh = (hh, bh, Bh, xh) => ((xh > hh || xh + Bh.length < bh) && (xh = Math.max(0, hh - 2), Bh = Oh.sliceString(xh, Math.min(Oh.length, bh + 2))), (Zh(Ih(Bh, hh - xh)) != Vh.g.Word || Zh(Jh(B … [truncated]
+         return (xh, Vh, kh, Oh) => {
+           if (Bh && !Bh(xh, Vh, kh, Oh)) return !1;
+           let vh = xh >= Oh && Vh <= Oh + kh.length ? kh.slice(xh - Oh, Vh - Oh) : bh.doc.sliceString(xh, Vh);
+           return hh(vh, bh, xh, Vh)
+         }
+       }(hh.test, bh, kh)), new vh(bh.doc, hh.unquoted, Bh, xh, hh.caseSensitive ? void 0 : hh => hh.toLowerCase(), kh)
+     }
+     class ph extends Qh {
+       constructor(hh) {
+         super(hh)
+       }
+       nextMatch(hh, bh, Bh) {
+ ... (16 more added lines; see GitHub link above)
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4232-L4236` → after: `L5557-L5559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5557-L5559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L5557-L5559) · [Before (L4232-L4236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4232-L4236)

```diff
- 
-       function Oa(ZZ, fZ) {
-         for (const QZ of fZ)
-           if (!Fa(ZZ, QZ.operator, QZ.operand)) return !1;
-         return !0
+       prevMatch(hh, bh, Bh) {
+         let xh = this.prevMatchInRange(hh, 0, bh);
+         return xh || (xh = this.prevMatchInRange(hh, Math.max(0, Bh - this.spec.unquoted.length), hh.doc.length)), !xh || xh.from == bh && xh.to == Bh ? null : xh
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4238-L4253` → after: `L5561-L5569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5561-L5569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L5561-L5569) · [Before (L4238-L4253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4238-L4253)

```diff
- 
-       function Fa(ZZ, fZ, QZ) {
-         const aZ = ZZ.compareTo(QZ);
-         switch (fZ) {
-           case "<":
-             return aZ < 0;
-           case "<=":
-             return aZ <= 0;
-           case ">":
-             return aZ > 0;
-           case ">=":
-             return aZ >= 0;
-           case "=":
-             return 0 === aZ;
-           default:
-             return oa.assertNever(fZ)
+       getReplacement(hh) {
+         return this.spec.unquote(this.spec.replace)
+       }
+       matchAll(hh, bh) {
+         let Bh = Lh(this.spec, hh, 0, hh.doc.length),
+           xh = [];
+         for (; !Bh.next().done;) {
+           if (xh.length >= bh) return null;
+           xh.push(Bh.value)
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4256-L4258` → after: `L5573-L5624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5573-L5624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L5573-L5624) · [Before (L4256-L4258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4256-L4258)

```diff
- 
-       function Ta(ZZ) {
-         return XZ(ZZ, Ra).join(" ")
+       highlight(hh, bh, Bh, xh) {
+         let Vh = Lh(this.spec, hh, Math.max(0, bh - this.spec.unquoted.length), Math.min(Bh + this.spec.unquoted.length, hh.doc.length));
+         for (; !Vh.next().done;) xh(Vh.value.from, Vh.value.to)
+       }
+     }
+ 
+     function dh(hh, bh, Bh, xh) {
+       let kh;
+       var Oh;
+       return hh.wholeWord && (Oh = bh.charCategorizer(bh.selection.main.head), kh = (hh, bh, Bh) => !Bh[0].length || (Oh(Ih(Bh.input, Bh.index)) != Vh.g.Word || Oh(Jh(Bh.input, Bh.index)) != Vh.g.Word) && (Oh(Jh(Bh.input, Bh.index + Bh[0].length)) != Vh.g.Word || Oh(Ih(Bh.input,  … [truncated]
+         return (xh, Vh, kh) => (!Bh || Bh(xh, Vh, kh)) && hh(kh[0], bh, xh, Vh)
+       }(hh.test, bh, kh)), new nh(bh.doc, hh.search, {
+         ignoreCase: !hh.caseSensitive,
+         test: kh
+       }, Bh, xh)
+     }
+ ... (36 more added lines; see GitHub link above)
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4260-L4293` → after: `L5626-L5632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5626-L5632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L5626-L5632) · [Before (L4260-L4293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4260-L4293)

```diff
- 
-       function Ra(ZZ) {
-         return `${ZZ.operator}${ZZ.operand}`
-       }
-       var ma = function() {
-           const ZZ = function() {
-             if (ha()) try {
-               const {
-                 performance: ZZ
-               } = QZ(55209);
-               if (ZZ) return {
-                 shouldWriteNativeEvents: !1,
-                 performance: ZZ
-               }
-             } catch {}
-             if ("object" === typeof performance) return {
- ... (18 more removed lines; see GitHub link above)
+       matchAll(hh, bh) {
+         let Bh = dh(this.spec, hh, 0, hh.doc.length),
+           xh = [];
+         for (; !Bh.next().done;) {
+           if (xh.length >= bh) return null;
+           xh.push(Bh.value)
+         }
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4296-L4297` → after: `L5635-L5693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5635-L5693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L5635-L5693) · [Before (L4296-L4297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4296-L4297)

```diff
-       var wa, ja, Ba = la ? () => la.now() : Date.now,
-         Zs = {};
+       highlight(hh, bh, Bh, xh) {
+         let Vh = dh(this.spec, hh, Math.max(0, bh - 250), Math.min(Bh + 250, hh.doc.length));
+         for (; !Vh.next().done;) xh(Vh.value.from, Vh.value.to)
+       }
+     }
+     const ah = Vh.z.define(),
+       Nh = Vh.z.define(),
+       gh = Vh.B.define({
+         create: hh => new Fh(rh(hh).create(), null),
+         update(hh, bh) {
+           for (let Bh of bh.effects) Bh.is(ah) ? hh = new Fh(Bh.value.create(), hh.panel) : Bh.is(Nh) && (hh = new Fh(hh.query, Bh.value ? Ph : null));
+           return hh
+         },
+         provide: hh => xh.lb.from(hh, (hh => hh.panel))
+       });
+     class Fh {
+ ... (43 more added lines; see GitHub link above)
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4299-L4300` → after: `L5695-L5698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5695-L5698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L5695-L5698) · [Before (L4299-L4300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4299-L4300)

```diff
-       function fs(ZZ, fZ, QZ, aZ) {
-         return ZZ ? Qs(fZ, QZ, aZ) : Gs
+     function ch(hh) {
+       return bh => {
+         let Bh = bh.state.field(gh, !1);
+         return Bh && Bh.query.spec.valid ? hh(bh, Bh) : Mh(bh)
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4302-L4310` → after: `L5700-L5783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5700-L5783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L5700-L5783) · [Before (L4302-L4310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4302-L4310)

```diff
- 
-       function Qs(ZZ, fZ, QZ) {
-         let aZ = 0;
-         return {
-           enter: function() {
-             1 === ++aZ && Is(fZ)
-           },
-           exit: function() {
-             0 === --aZ ? (Is(QZ), Cs(ZZ, fZ, QZ)) : aZ < 0 && oa.fail("enter/exit count does not match.")
+     }
+     const Dh = ch(((hh, bh) => {
+         let {
+           query: Bh
+         } = bh, {
+           to: xh
+         } = hh.state.selection.main, kh = Bh.nextMatch(hh.state, xh, xh);
+         if (!kh) return !1;
+         let Oh = Vh.j.single(kh.from, kh.to),
+           vh = hh.state.facet(ih);
+         return hh.dispatch({
+           selection: Oh,
+           effects: [Vb(hh, kh), vh.scrollToMatch(Oh.main, hh)],
+           userEvent: "select.search"
+         }), Ah(hh), !0
+       })),
+ ... (68 more added lines; see GitHub link above)
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4313-L4332` → after: `L5928-L5974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5928-L5974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L5928-L5974) · [Before (L4313-L4332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4313-L4332)

```diff
-       }
-       sZ(Zs, {
-         clearMarks: () => hs,
-         clearMeasures: () => zs,
-         createTimer: () => Qs,
-         createTimerIf: () => fs,
-         disable: () => cs,
-         enable: () => ns,
-         forEachMark: () => qs,
-         forEachMeasure: () => us,
-         getCount: () => Ks,
-         getDuration: () => vs,
-         isEnabled: () => os,
-         mark: () => Is,
-         measure: () => Cs,
-         nullTimer: () => Gs
- ... (4 more removed lines; see GitHub link above)
+       }, {
+         key: "Mod-d",
+         run: hh => {
+           let {
+             state: bh,
+             dispatch: Bh
+           } = hh, {
+             eW: kh
+           } = bh.selection;
+           if (kh.some((hh => hh.from === hh.to))) return (hh => {
+             let {
+               state: bh,
+               dispatch: Bh
+             } = hh, {
+               selection: xh
+             } = bh, kh = Vh.j.create(xh.eW.map((hh => bh.wordAt(hh.head) || Vh.j.cursor(hh.head))), xh.mainIndex);
+ ... (31 more added lines; see GitHub link above)
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4334-L4338` → after: `L5976-L5981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5976-L5981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L5976-L5981) · [Before (L4334-L4338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4334-L4338)

```diff
-         ps = !1,
-         ys = Ba(),
-         rs = new Map,
-         Ns = new Map,
-         gs = new Map;
+         preventDefault: !0
+       }];
+     class hb {
+       constructor(hh) {
+         this.view = hh;
+         let bh = this.query = hh.state.field(gh).query.spec;
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4340-L4343` → after: `L5983-L5989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR5983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L5983-L5989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L5983-L5989) · [Before (L4340-L4343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4340-L4343)

```diff
-       function Is(ZZ) {
-         if (ps) {
-           const fZ = Ns.get(ZZ) ?? 0;
-           Ns.set(ZZ, fZ + 1), rs.set(ZZ, Ba()), null == ja || ja.mark(ZZ), "function" === typeof onProfilerEvent && onProfilerEvent(ZZ)
+         function Bh(hh, bh, Bh) {
+           return (0, kh.b)("button", {
+             class: "cm-button",
+             name: hh,
+             onclick: bh,
+             type: "button"
+           }, Bh)
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4347-L4352` → after: `L6071-L6252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6071-L6252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L6071-L6252) · [Before (L4347-L4352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4347-L4352)

```diff
-       function Cs(ZZ, fZ, QZ) {
-         if (ps) {
-           const aZ = (void 0 !== QZ ? rs.get(QZ) : void 0) ?? Ba(),
-             sZ = (void 0 !== fZ ? rs.get(fZ) : void 0) ?? ys,
-             GZ = gs.get(ZZ) || 0;
-           gs.set(ZZ, GZ + (aZ - sZ)), null == ja || ja.measure(ZZ, fZ, QZ)
+     function bb(hh, bh) {
+       return hh.state.phrase(bh)
+     }
+     const Bb = 30,
+       xb = /[\s\.,:;?!]/;
+ 
+     function Vb(hh, bh) {
+       let {
+         from: Bh,
+         to: Vh
+       } = bh, kh = hh.state.doc.lineAt(Bh), Oh = hh.state.doc.lineAt(Vh).to, vh = Math.max(kh.from, Bh - Bb), Zh = Math.min(Oh, Vh + Bb), Rh = hh.state.sliceDoc(vh, Zh);
+       if (vh != kh.from)
+         for (let xh = 0; xh < Bb; xh++)
+           if (!xb.test(Rh[xh + 1]) && xb.test(Rh[xh])) {
+             Rh = Rh.slice(xh);
+             break
+ ... (166 more added lines; see GitHub link above)
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4355-L4357` → after: `L6321-L6322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6321-L6322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L6321-L6322) · [Before (L4355-L4357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4355-L4357)

```diff
- 
-       function Ks(ZZ) {
-         return Ns.get(ZZ) || 0
+       updateDOM(hh, bh, Bh) {
+         return !1
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4359-L4361` → after: `L6324-L6334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6324-L6334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L6324-L6334) · [Before (L4359-L4361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4359-L4361)

```diff
- 
-       function vs(ZZ) {
-         return gs.get(ZZ) || 0
+       compare(hh) {
+         return this == hh || this.constructor == hh.constructor && this.eq(hh)
+       }
+       get estimatedHeight() {
+         return -1
+       }
+       get lineBreaks() {
+         return 0
+       }
+       ignoreEvent(hh) {
+         return !0
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4364-L4365` → after: `L6447-L6455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6447-L6455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L6447-L6455) · [Before (L4364-L4365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4364-L4365)

```diff
-       function us(ZZ) {
-         gs.forEach(((fZ, QZ) => ZZ(QZ, fZ)))
+     function Fh(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+         {
+           inclusiveStart: Bh,
+           inclusiveEnd: xh
+         } = hh;
+       return null == Bh && (Bh = hh.inclusive), null == xh && (xh = hh.inclusive), {
+         start: null !== Bh && void 0 !== Bh ? Bh : bh,
+         end: null !== xh && void 0 !== xh ? xh : bh
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4368-L4369` → after: `L6459-L6470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6459-L6470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L6459-L6470) · [Before (L4368-L4369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4368-L4369)

```diff
-       function qs(ZZ) {
-         rs.forEach(((fZ, QZ) => ZZ(QZ)))
+     function sh(hh, bh, Bh) {
+       let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+         Vh = Bh.length - 1;
+       Vh >= 0 && Bh[Vh] + xh >= hh ? Bh[Vh] = Math.max(Bh[Vh], bh) : Bh.push(hh, bh)
+     }
+     gh.prototype.point = !0;
+     class qh extends xh.v {
+       constructor(hh, bh) {
+         super(), this.tagName = hh, this.attributes = bh
+       }
+       eq(hh) {
+         return hh == this || hh instanceof qh && this.tagName == hh.tagName && Lh(this.attributes, hh.attributes)
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4372-L4373` → after: `L6481-L6598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6481-L6598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L6481-L6598) · [Before (L4372-L4373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4372-L4373)

```diff
-       function zs(ZZ) {
-         void 0 !== ZZ ? gs.delete(ZZ) : gs.clear(), null == ja || ja.clearMeasures(ZZ)
+     function zh(hh) {
+       let bh;
+       return bh = 11 == hh.nodeType ? hh.getSelection ? hh : hh.ownerDocument : hh, bh.getSelection()
+     }
+ 
+     function ch(hh, bh) {
+       return !!bh && (hh == bh || hh.contains(1 != bh.nodeType ? bh.parentNode : bh))
+     }
+ 
+     function Dh(hh, bh) {
+       if (!bh.anchorNode) return !1;
+       try {
+         return ch(hh, bh.anchorNode)
+       } catch (Bh) {
+         return !1
+       }
+ ... (102 more added lines; see GitHub link above)
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4376-L4377` → after: `L6606-L6670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6606-L6670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L6606-L6670) · [Before (L4376-L4377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4376-L4377)

```diff
-       function hs(ZZ) {
-         void 0 !== ZZ ? (Ns.delete(ZZ), rs.delete(ZZ)) : (Ns.clear(), rs.clear()), null == ja || ja.clearMarks(ZZ)
+     function Bb(hh) {
+       if (hh.setActive) return hh.setActive();
+       if (bb) return hh.focus(bb);
+       let bh = [];
+       for (let Bh = hh; Bh && (bh.push(Bh, Bh.scrollTop, Bh.scrollLeft), Bh != Bh.ownerDocument); Bh = Bh.parentNode);
+       if (hh.focus(null == bb ? {
+           get preventScroll() {
+             return bb = {
+               preventScroll: !0
+             }, !0
+           }
+         } : void 0), !bb) {
+         bb = !1;
+         for (let hh = 0; hh < bh.length;) {
+           let Bh = bh[hh++],
+             xh = bh[hh++],
+ ... (49 more added lines; see GitHub link above)
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4380` → after: `L6674-L6749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6674-L6749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L6674-L6749) · [Before (L4380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4380)

```diff
-       function os() {
+     function vb(hh, bh) {
+       for (let Bh = hh, xh = bh;;) {
+         if (3 == Bh.nodeType && xh < Bh.nodeValue.length) return {
+           node: Bh,
+           offset: xh
+         };
+         if (1 == Bh.nodeType && xh < Bh.childNodes.length) {
+           if ("false" == Bh.contentEditable) return null;
+           Bh = Bh.childNodes[xh], xh = 0
+         } else {
+           if (!Bh.parentNode || yh(Bh)) return null;
+           xh = Gh(Bh) + 1, Bh = Bh.parentNode
+         }
+       }
+     }
+     ih.safari && ih.safari_version >= 26 && (bb = !1);
+ ... (60 more added lines; see GitHub link above)
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4384-L4387` → after: `L6754-L6759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6754-L6759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L6754-L6759) · [Before (L4384-L4387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4384-L4387)

```diff
-       function ns() {
-         let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lp;
-         var fZ;
-         return ps || (ps = !0, wa || (wa = xa()), (null == wa ? void 0 : wa.performance) && (ys = wa.performance.timeOrigin, (wa.shouldWriteNativeEvents || (null == (fZ = null == ZZ ? void 0 : ZZ.cpuProfilingEnabled) ? void 0 : fZ.call(ZZ)) || (null == ZZ ? void 0 : ZZ.debugMode) … [truncated]
+     function wb(hh, bh) {
+       if (hh.length != bh.length) return !1;
+       for (let Bh = 0; Bh < hh.length; Bh++) {
+         let xh = hh[Bh],
+           Vh = bh[Bh];
+         if (xh.from != Vh.from || xh.to != Vh.to || xh.direction != Vh.direction || !wb(xh.inner, Vh.inner)) return !1
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4390-L4404` → after: `L6765-L6773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6765-L6773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L6765-L6773) · [Before (L4390-L4404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4390-L4404)

```diff
-       function cs() {
-         ps && (rs.clear(), Ns.clear(), gs.clear(), ja = void 0, ps = !1)
-       }(ZZ => {
-         let fZ, aZ, sZ = 0,
-           GZ = 0;
-         const pZ = [];
-         let yZ;
-         const rZ = [];
-         let NZ;
-         var gZ;
-         ZZ.startTracing = function(NZ, gZ, IZ) {
-           if (oa.assert(!as, "Tracing already started"), void 0 === fZ) try {
-             fZ = QZ(55216)
-           } catch (qZ) {
-             throw new Error(`tracing requires having fs\n(original error: ${qZ.message||qZ})`)
+     function Cb(hh, bh, Bh, xh, Vh, kh, Oh) {
+       let vh = xh % 2 ? 2 : 1;
+       if (xh % 2 == Vh % 2)
+         for (let Zh = bh, Rh = 0; Zh < Bh;) {
+           let bh = !0,
+             nh = !1;
+           if (Rh == kh.length || Zh < kh[Rh].from) {
+             let hh = lb[Zh];
+             hh != vh && (bh = !1, nh = 16 == hh)
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4406-L4492` → after: `L6775-L6789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6775-L6789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L6775-L6789) · [Before (L4406-L4492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4406-L4492)

```diff
-           aZ = NZ, pZ.length = 0, void 0 === yZ && (yZ = ay(gZ, "legend.json")), fZ.existsSync(gZ) || fZ.mkdirSync(gZ, {
-             recursive: !0
-           });
-           const CZ = "build" === aZ ? `.${process.pid}-${++sZ}` : "server" === aZ ? `.${process.pid}` : "",
-             KZ = ay(gZ, `trace${CZ}.json`),
-             vZ = ay(gZ, `types${CZ}.json`);
-           rZ.push({
-             configFilePath: IZ,
-             tracePath: KZ,
-             typesPath: vZ
-           }), GZ = fZ.openSync(KZ, "w"), as = ZZ;
-           const uZ = {
-             cat: "__metadata",
-             ph: "M",
-             ts: 1e3 * Ba(),
-             pid: 1,
- ... (71 more removed lines; see GitHub link above)
+           let oh = bh || 1 != vh ? null : [],
+             Wh = bh ? xh : xh + 1,
+             Th = Zh;
+           hh: for (;;)
+             if (Rh < kh.length && Th == kh[Rh].from) {
+               if (nh) break hh;
+               let Hh = kh[Rh];
+               if (!bh)
+                 for (let hh = Hh.to, bh = Rh + 1;;) {
+                   if (hh == Bh) break hh;
+                   if (!(bh < kh.length && kh[bh].from == hh)) {
+                     if (lb[hh] == vh) break hh;
+                     break
+                   }
+                   hh = kh[bh++].to
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4495-L4501` → after: `L6795-L6826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6795-L6826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L6795-L6826) · [Before (L4495-L4501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4495-L4501)

```diff
-               let iZ = {};
-               if (1024 & LZ) {
-                 const ZZ = bZ;
-                 iZ = {
-                   reverseMappedSourceType: null == (vZ = ZZ.source) ? void 0 : vZ.id,
-                   reverseMappedMappedType: null == (qZ = ZZ.mappedType) ? void 0 : qZ.id,
-                   reverseMappedConstraintType: null == (zZ = ZZ.constraintType) ? void 0 : zZ.id
+               Th = Hh.to
+             } else {
+               if (Th == Bh || (bh ? lb[Th] != vh : lb[Th] == vh)) break;
+               Th++
+             } oh ? Cb(hh, Zh, Th, xh + 1, Vh, oh, Oh) : Zh < Th && Oh.push(new mb(Zh, Th, Wh)), Zh = Th
+         } else
+           for (let Zh = Bh, Rh = kh.length; Zh > bh;) {
+             let Bh = !0,
+               nh = !1;
+             if (!Rh || Zh > kh[Rh - 1].to) {
+               let hh = lb[Zh - 1];
+               hh != vh && (Bh = !1, nh = 16 == hh)
+             }
+             let oh = Bh || 1 != vh ? null : [],
+               Wh = Bh ? xh : xh + 1,
+               Th = Zh;
+ ... (16 more added lines; see GitHub link above)
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4504-L4510` → after: `L6880-L6889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6880-L6889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L6880-L6889) · [Before (L4504-L4510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4504-L4510)

```diff
-               let HZ, PZ = {};
-               if (256 & LZ) {
-                 const ZZ = bZ;
-                 PZ = {
-                   evolvingArrayElementType: ZZ.elementType.id,
-                   evolvingArrayFinalType: null == (hZ = ZZ.finalArrayType) ? void 0 : hZ.id
-                 }
+           else if (2 == (xh = lb[Oh]) || 1 == xh) {
+             let hh = xh == Vh;
+             Zh = hh ? 0 : 1;
+             for (let bh = vh - 3; bh >= 0; bh -= 3) {
+               let Bh = fb[bh + 2];
+               if (2 & Bh) break;
+               if (hh) fb[bh + 2] |= 2;
+               else {
+                 if (4 & Bh) break;
+                 fb[bh + 2] |= 4
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4597-L4795` → after: `L6894-L7013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6894-L7013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L6894-L7013) · [Before (L4597-L4795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4597-L4795)

```diff
-         ZZ.dumpLegend = function() {
-           yZ && fZ.writeFileSync(yZ, JSON.stringify(rZ))
-         }
-       })(ss || (ss = {}));
-       var bs = ss.startTracing,
-         As = ss.dumpLegend,
-         Ws = (ZZ => (ZZ[ZZ.Unknown = 0] = "Unknown", ZZ[ZZ.EndOfFileToken = 1] = "EndOfFileToken", ZZ[ZZ.SingleLineCommentTrivia = 2] = "SingleLineCommentTrivia", ZZ[ZZ.MultiLineCommentTrivia = 3] = "MultiLineCommentTrivia", ZZ[ZZ.NewLineTrivia = 4] = "NewLineTrivia", ZZ[ZZ.White … [truncated]
-         Ss = (ZZ => (ZZ[ZZ.None = 0] = "None", ZZ[ZZ.Let = 1] = "Let", ZZ[ZZ.Const = 2] = "Const", ZZ[ZZ.Using = 4] = "Using", ZZ[ZZ.AwaitUsing = 6] = "AwaitUsing", ZZ[ZZ.NestedNamespace = 8] = "NestedNamespace", ZZ[ZZ.Synthesized = 16] = "Synthesized", ZZ[ZZ.Namespace = 32] = "N … [truncated]
-         Ls = (ZZ => (ZZ[ZZ.None = 0] = "None", ZZ[ZZ.Public = 1] = "Public", ZZ[ZZ.Private = 2] = "Private", ZZ[ZZ.Protected = 4] = "Protected", ZZ[ZZ.Readonly = 8] = "Readonly", ZZ[ZZ.Override = 16] = "Override", ZZ[ZZ.Export = 32] = "Export", ZZ[ZZ.Abstract = 64] = "Abstract",  … [truncated]
-         es = (ZZ => (ZZ[ZZ.None = 0] = "None", ZZ[ZZ.IntrinsicNamedElement = 1] = "IntrinsicNamedElement", ZZ[ZZ.IntrinsicIndexedElement = 2] = "IntrinsicIndexedElement", ZZ[ZZ.IntrinsicElement = 3] = "IntrinsicElement", ZZ))(es || {}),
-         Ms = (ZZ => (ZZ[ZZ.None = 0] = "None", ZZ[ZZ.Succeeded = 1] = "Succeeded", ZZ[ZZ.Failed = 2] = "Failed", ZZ[ZZ.ReportsUnmeasurable = 8] = "ReportsUnmeasurable", ZZ[ZZ.ReportsUnreliable = 16] = "ReportsUnreliable", ZZ[ZZ.ReportsMask = 24] = "ReportsMask", ZZ[ZZ.ComplexityO … [truncated]
-         Xs = (ZZ => (ZZ[ZZ.None = 0] = "None", ZZ[ZZ.Always = 1] = "Always", ZZ[ZZ.Never = 2] = "Never", ZZ[ZZ.Sometimes = 3] = "Sometimes", ZZ))(Xs || {}),
-         ds = (ZZ => (ZZ[ZZ.None = 0] = "None", ZZ[ZZ.Auto = 1] = "Auto", ZZ[ZZ.Loop = 2] = "Loop", ZZ[ZZ.Unique = 3] = "Unique", ZZ[ZZ.Node = 4] = "Node", ZZ[ZZ.KindMask = 7] = "KindMask", ZZ[ZZ.ReservedInNestedScopes = 8] = "ReservedInNestedScopes", ZZ[ZZ.Optimistic = 16] = "Opt … [truncated]
-         Es = (ZZ => (ZZ[ZZ.None = 0] = "None", ZZ[ZZ.HasIndices = 1] = "HasIndices", ZZ[ZZ.Global = 2] = "Global", ZZ[ZZ.IgnoreCase = 4] = "IgnoreCase", ZZ[ZZ.Multiline = 8] = "Multiline", ZZ[ZZ.DotAll = 16] = "DotAll", ZZ[ZZ.Unicode = 32] = "Unicode", ZZ[ZZ.UnicodeSets = 64] = " … [truncated]
-         ts = (ZZ => (ZZ[ZZ.None = 0] = "None", ZZ[ZZ.PrecedingLineBreak = 1] = "PrecedingLineBreak", ZZ[ZZ.PrecedingJSDocComment = 2] = "PrecedingJSDocComment", ZZ[ZZ.Unterminated = 4] = "Unterminated", ZZ[ZZ.ExtendedUnicodeEscape = 8] = "ExtendedUnicodeEscape", ZZ[ZZ.Scientific  … [truncated]
-         Hs = (ZZ => (ZZ[ZZ.Unreachable = 1] = "Unreachable", ZZ[ZZ.Start = 2] = "Start", ZZ[ZZ.BranchLabel = 4] = "BranchLabel", ZZ[ZZ.LoopLabel = 8] = "LoopLabel", ZZ[ZZ.Assignment = 16] = "Assignment", ZZ[ZZ.TrueCondition = 32] = "TrueCondition", ZZ[ZZ.FalseCondition = 64] = "F … [truncated]
- ... (183 more removed lines; see GitHub link above)
+       }(hh, Vh, kh, xh, vh),
+       function(hh, bh, Bh, xh) {
+         for (let Vh = 0, kh = xh; Vh <= Bh.length; Vh++) {
+           let Oh = Vh ? Bh[Vh - 1].to : hh,
+             vh = Vh < Bh.length ? Bh[Vh].from : bh;
+           for (let Zh = Oh; Zh < vh;) {
+             let Oh = lb[Zh];
+             if (256 == Oh) {
+               let Oh = Zh + 1;
+               for (;;)
+                 if (Oh == vh) {
+                   if (Vh == Bh.length) break;
+                   Oh = Bh[Vh++].to, vh = Vh < Bh.length ? Bh[Vh].from : bh
+                 } else {
+                   if (256 != lb[Oh]) break;
+                   Oh++
+ ... (104 more added lines; see GitHub link above)
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4797-L4799` → after: `L7015-L7019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7015-L7019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L7015-L7019) · [Before (L4797-L4799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4797-L4799)

```diff
- 
-       function fp() {
-         Error.stackTraceLimit < 100 && (Error.stackTraceLimit = 100)
+       of(hh) {
+         return this.baseExtensions.concat(Ub.of({
+           plugin: this,
+           arg: hh
+         }))
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4801-L4806` → after: `L7021-L7034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7021-L7034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L7021-L7034) · [Before (L4801-L4806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4801-L4806)

```diff
-       var Qp = (ZZ => (ZZ[ZZ.Created = 0] = "Created", ZZ[ZZ.Changed = 1] = "Changed", ZZ[ZZ.Deleted = 2] = "Deleted", ZZ))(Qp || {}),
-         ap = (ZZ => (ZZ[ZZ.High = 2e3] = "High", ZZ[ZZ.Medium = 500] = "Medium", ZZ[ZZ.Low = 250] = "Low", ZZ))(ap || {}),
-         sp = new Date(0);
- 
-       function Gp(ZZ, fZ) {
-         return ZZ.getModifiedTime(fZ) || sp
+       static define(hh, bh) {
+         const {
+           eventHandlers: Bh,
+           eventObservers: xh,
+           provide: Vh,
+           Cb: kh
+         } = bh || {};
+         return new Ab(rb++, hh, Bh, xh, (hh => {
+           let bh = [];
+           return kh && bh.push(hB.of((bh => {
+             let Bh = bh.plugin(hh);
+             return Bh ? kh(Bh) : Sh.none
+           }))), Vh && bh.push(Vh(hh)), bh
+         }))
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4808-L4814` → after: `L7036-L7037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7036-L7037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L7036-L7037) · [Before (L4808-L4814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4808-L4814)

```diff
- 
-       function pp(ZZ) {
-         return {
-           250: ZZ.Low,
-           500: ZZ.Medium,
-           2e3: ZZ.High
-         }
+       static fromClass(hh, bh) {
+         return Ab.define(((bh, Bh) => new hh(bh, Bh)), bh)
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4816-L4831` → after: `L7039-L7058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7039-L7058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L7039-L7058) · [Before (L4816-L4831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4816-L4831)

```diff
-       var yp = {
-           Low: 32,
-           Medium: 64,
-           High: 256
-         },
-         rp = pp(yp),
-         Np = pp(yp);
- 
-       function gp(ZZ, fZ, QZ, aZ, sZ) {
-         let GZ = QZ;
-         for (let yZ = fZ.length; aZ && yZ; pZ(), yZ--) {
-           const pZ = fZ[QZ];
-           if (!pZ) continue;
-           if (pZ.isClosed) {
-             fZ[QZ] = void 0;
-             continue
+     }
+     class Mb {
+       constructor(hh) {
+         this.spec = hh, this.mustUpdate = null, this.value = null
+       }
+       get plugin() {
+         return this.spec && this.spec.plugin
+       }
+       update(hh) {
+         if (this.value) {
+           if (this.mustUpdate) {
+             let hh = this.mustUpdate;
+             if (this.mustUpdate = null, this.value.update) try {
+               this.value.update(hh)
+             } catch (bh) {
+               if (yb(hh.state, bh, "CodeMirror plugin crashed"), this.value.destroy) try {
+ ... (4 more added lines; see GitHub link above)
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4833-L4835` → after: `L7060-L7063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7060-L7063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L7060-L7063) · [Before (L4833-L4835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4833-L4835)

```diff
-           aZ--;
-           const yZ = vp(pZ, Gp(ZZ, pZ.fileName));
-           pZ.isClosed ? fZ[QZ] = void 0 : (null == sZ || sZ(pZ, QZ, yZ), fZ[QZ] && (GZ < QZ && (fZ[GZ] = pZ, fZ[QZ] = void 0), GZ++))
+         } else if (this.spec) try {
+           this.value = this.spec.plugin.create(hh, this.spec.arg)
+         } catch (bh) {
+           yb(hh.state, bh, "CodeMirror plugin crashed"), this.deactivate()
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4837-L4840` → after: `L7065-L7072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7065-L7072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L7065-L7072) · [Before (L4837-L4840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4837-L4840)

```diff
-         return QZ;
- 
-         function pZ() {
-           ++QZ === fZ.length && (GZ < QZ && (fZ.length = GZ), QZ = 0, GZ = 0)
+         return this
+       }
+       destroy(hh) {
+         var bh;
+         if (null === (bh = this.value) || void 0 === bh ? void 0 : bh.destroy) try {
+           this.value.destroy()
+         } catch (Bh) {
+           yb(hh.state, Bh, "CodeMirror plugin crashed")
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4844-L4859` → after: `L7087-L7108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7087-L7108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L7087-L7108) · [Before (L4844-L4859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4844-L4859)

```diff
-       function Ip(ZZ) {
-         const fZ = [],
-           QZ = [],
-           aZ = pZ(250),
-           sZ = pZ(500),
-           GZ = pZ(2e3);
-         return function(QZ, aZ, sZ) {
-           const GZ = {
-             fileName: QZ,
-             callback: aZ,
-             unchangedPolls: 0,
-             mtime: Gp(ZZ, QZ)
-           };
-           return fZ.push(GZ), IZ(GZ, sZ), {
-             close: () => {
-               GZ.isClosed = !0, BQ(fZ, GZ)
+     function kB(hh, bh) {
+       let Bh = hh.state.facet(VB);
+       if (!Bh.length) return Bh;
+       let Vh = Bh.map((bh => bh instanceof Function ? bh(hh) : bh)),
+         kh = [];
+       return xh.t.spans(Vh, bh.from, bh.to, {
+         point() {},
+         span(hh, Bh, xh, Vh) {
+           let Oh = hh - bh.from,
+             vh = Bh - bh.from,
+             Zh = kh;
+           for (let kh = xh.length - 1; kh >= 0; kh--, Vh--) {
+             let hh, Bh = xh[kh].spec.bidiIsolate;
+             if (null == Bh && (Bh = db(bh.text, Oh, vh)), Vh > 0 && Zh.length && (hh = Zh[Zh.length - 1]).to == Oh && hh.direction == Bh) hh.to = vh, Zh = hh.inner;
+             else {
+               let hh = {
+ ... (6 more added lines; see GitHub link above)
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4877-L4891` → after: `L7116-L7147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7116-L7147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L7116-L7147) · [Before (L4877-L4891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4877-L4891)

```diff
-         function NZ(fZ, aZ, sZ, GZ) {
-           return gp(ZZ, fZ, sZ, GZ, (function(ZZ, sZ, GZ) {
-             GZ ? (ZZ.unchangedPolls = 0, fZ !== QZ && (fZ[sZ] = void 0, pZ = ZZ, QZ.push(pZ), CZ(250))) : ZZ.unchangedPolls !== Np[aZ] ? ZZ.unchangedPolls++ : fZ === QZ ? (ZZ.unchangedPolls = 1, fZ[sZ] = void 0, IZ(ZZ, 250)) : 2e3 !== aZ && (ZZ.unchangedPolls++, fZ[sZ] = void 0,  … [truncated]
-             var pZ
-           }))
-         }
- 
-         function gZ(ZZ) {
-           switch (ZZ) {
-             case 250:
-               return aZ;
-             case 500:
-               return sZ;
-             case 2e3:
-               return GZ
+     function vB(hh) {
+       let bh = 0,
+         Bh = 0,
+         xh = 0,
+         Vh = 0;
+       for (let kh of hh.state.facet(OB)) {
+         let Oh = kh(hh);
+         Oh && (null != Oh.left && (bh = Math.max(bh, Oh.left)), null != Oh.right && (Bh = Math.max(Bh, Oh.right)), null != Oh.top && (xh = Math.max(xh, Oh.top)), null != Oh.bottom && (Vh = Math.max(Vh, Oh.bottom)))
+       }
+       return {
+         left: bh,
+         right: Bh,
+         top: xh,
+         bottom: Vh
+       }
+     }
+ ... (16 more added lines; see GitHub link above)
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4894-L4904` → after: `L7150-L7175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR7150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L7150-L7175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/363.js#L7150-L7175) · [Before (L4894-L4904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/363.js#L4894-L4904)

```diff
- 
-         function IZ(ZZ, fZ) {
-           gZ(fZ).push(ZZ), CZ(fZ)
-         }
- 
-         function CZ(ZZ) {
-           gZ(ZZ).pollScheduled || KZ(ZZ)
-         }
- 
-         function KZ(fZ) {
-           gZ(fZ).pollScheduled = ZZ.setTimeout(250 === fZ ? rZ : yZ, fZ, 250 === fZ ? "pollLowPollingIntervalQueue" : "pollPollingIntervalQueue", gZ(fZ))
+         return hh.splice(bh, 0, Bh), hh
+       }
+       static extendWithRanges(hh, bh) {
+         if (0 == bh.length) return hh;
+         let Bh = [];
+         for (let xh = 0, Vh = 0, kh = 0;;) {
+           let Oh = xh < hh.length ? hh[xh].fromB : 1e9,
+             vh = Vh < bh.length ? bh[Vh] : 1e9,
+             Zh = Math.min(Oh, vh);
+           if (1e9 == Zh) break;
+           let Rh = Zh + kh,
+             nh = Zh,
+             oh = Rh;
+           for (;;)
+             if (Vh < bh.length && bh[Vh] <= nh) {
+               let Bh = bh[Vh + 1];
+ ... (10 more added lines; see GitHub link above)
```
