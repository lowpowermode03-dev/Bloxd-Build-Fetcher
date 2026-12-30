# Changed — Bundle Modifications Report (Part 093 / 140)

- **Updated at**: `2026-12-30T13:02 JST`
- **Part**: `93 / 140` (**395** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 092](part-092.md) · [Part 094 →](part-094.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a · continued)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (417 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06)

#### 288. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6316` → after: `L6316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6316) · [Before (L6316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6316)

```diff
-       } = (0, ah.D)(), kh = bh.selected, Oh = bh.deals[kh], [vh, , Zh, Rh] = Oh, nh = ck(bh, kh), oh = Zh > Bh;
+       } = (0, MK.C)(), AK = wK.selected, XK = wK.deals[AK], [VK, , rK, QK] = XK, WK = zA(wK, AK), UK = rK > iK;
```

#### 289. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6336-L6337` → after: `L6336-L6337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6336-L6337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6336-L6337) · [Before (L6336-L6337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6336-L6337)

```diff
-                 fullAmount: "forSale" === nh ? Rh : Zh,
-                 held: "forSale" === nh ? Bh : void 0
+                 fullAmount: "forSale" === WK ? QK : rK,
+                 held: "forSale" === WK ? iK : void 0
```

#### 290. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6346` → after: `L6346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6346) · [Before (L6346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6346)

```diff
-           }), (0, lh.jsx)(ib.l, {
+           }), (0, qK.jsx)(Lw.k, {
```

#### 291. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6366-L6367` → after: `L6366-L6367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6366-L6367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6366-L6367) · [Before (L6366-L6367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6366-L6367)

```diff
-         } = (0, ah.D)(),
-         Oh = (0, sk.e)(qk, xh.rotatesAtMs, xh.open);
+         } = (0, MK.C)(),
+         XK = (0, ZA.d)(xA, pK.rotatesAtMs, pK.open);
```

#### 292. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6381` → after: `L6381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6381) · [Before (L6381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6381)

```diff
-           line: kh(null !== (bh = xh.statusKey) && void 0 !== bh ? bh : "greenvilleGame:smugglerIntro")
+           line: AK(null !== (wK = pK.statusKey) && void 0 !== wK ? wK : "greenvilleGame:smugglerIntro")
```

#### 293. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6407` → after: `L6407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6407) · [Before (L6407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6407)

```diff
-                 held: "forSale" === vh ? Vh : void 0,
+                 held: "forSale" === VK ? aK : void 0,
```

#### 294. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6419` → after: `L6419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6419) · [Before (L6419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6419)

```diff
-     var Pk = Bh(7145);
+     var kA = iK(7335);
```

#### 295. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6436` → after: `L6436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6436) · [Before (L6436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6436)

```diff
-       return hh ? `${hh.number}|${hh.street.name}` : ""
+       return KK ? `${KK.number}|${KK.street.name}` : ""
```

#### 296. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6481` → after: `L6481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6481) · [Before (L6481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6481)

```diff
-         if (Rh.current = kh, (0, nh.d)()) return;
+         if (QK.current = AK, (0, WK.b)()) return;
```

#### 297. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6501-L6502` → after: `L6501-L6502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6501-L6502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6501-L6502) · [Before (L6501-L6502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6501-L6502)

```diff
-         }, Vh.large === Bh || 0 === Vh.height || 0 === bh.offsetHeight || (0, nh.d)() || (null === (hh = Th.current) || void 0 === hh || hh.cancel(), Th.current = bh.animate([{
-           transform: `translateY(${Vh.top-bh.offsetTop}px) scale(${Vh.height/bh.offsetHeight})`
+         }, aK.large === iK || 0 === aK.height || 0 === wK.offsetHeight || (0, WK.b)() || (null === (KK = sK.current) || void 0 === KK || KK.cancel(), sK.current = wK.animate([{
+           transform: `translateY(${aK.top-wK.offsetTop}px) scale(${aK.height/wK.offsetHeight})`
```

#### 298. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6531` → after: `L6531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6531) · [Before (L6531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6531)

```diff
-         children: [(0, lh.jsxs)(xb.c, {
+         children: [(0, qK.jsxs)(pw.d, {
```

#### 299. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6541` → after: `L6541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6541) · [Before (L6541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6541)

```diff
-         }), fh && (0, lh.jsx)(xb.c, {
+         }), RK && (0, qK.jsx)(pw.d, {
```

#### 300. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6573` → after: `L6573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6573) · [Before (L6573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6573)

```diff
-       hO = `translateY(${uk}) scale(1.4)`,
+       pX = `translateY(${iX}) scale(1.4)`,
```

#### 301. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6605` → after: `L6605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6605) · [Before (L6605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6605)

```diff
-       } = (0, ah.D)(), Oh = (0, Xh.c)(), vh = (0, Vh.useRef)(null), Zh = (0, Vh.useRef)(null), Rh = (0, Vh.useRef)(null), oh = (0, Vh.useRef)(null), Wh = (0, Vh.useRef)(null), Th = (0, Vh.useRef)(null), Hh = (0, BB.m)("hiddenPlayerNames"), [fh, mh] = (0, Vh.useState)(null), {
+       } = (0, MK.C)(), XK = (0, cK.c)(), VK = (0, aK.useRef)(null), rK = (0, aK.useRef)(null), QK = (0, aK.useRef)(null), UK = (0, aK.useRef)(null), vK = (0, aK.useRef)(null), sK = (0, aK.useRef)(null), jK = (0, ai.k)("hiddenPlayerNames"), [RK, uK] = (0, aK.useState)(null), {
```

#### 302. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6609` → after: `L6609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6609) · [Before (L6609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6609)

```diff
-       } = (0, Pk.Y)(fh, fh, !1, !0), Yh = Bh.getPlace(), Qh = xh.getAddress(), Lh = xh.isInSewers(), ph = Yh && function(hh, bh, Bh, xh, Vh) {
+       } = (0, kA.ab)(RK, RK, !1, !0), LK = iK.getPlace(), HK = pK.getAddress(), hK = pK.isInSewers(), NK = LK && function(KK, wK, iK, pK, aK) {
```

#### 303. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6619` → after: `L6619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6619) · [Before (L6619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6619)

```diff
-               name: hh(`greenvilleGame:${bh.place}`),
+               name: KK(`greenvilleGame:${wK.place}`),
```

#### 304. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6622` → after: `L6622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6622) · [Before (L6622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6622)

```diff
-               key: `place|${dx[Bh.district]}`,
+               key: `place|${Mp[iK.district]}`,
```

#### 305. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6633` → after: `L6633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6633) · [Before (L6633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6633)

```diff
-               key: `place|${Bh}`,
+               key: `place|${iK}`,
```

#### 306. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6640` → after: `L6640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6640) · [Before (L6640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6640)

```diff
-                 player: (0, Kx.f)(bh.ownerName, Vh)
+                 player: (0, gp.g)(wK.ownerName, aK)
```

#### 307. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6642` → after: `L6642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6642) · [Before (L6642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6642)

```diff
-               xh = `home|${bh.ownerName}|${bh.houseName}`;
+               pK = `home|${wK.ownerName}|${wK.houseName}`;
```

#### 308. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6664-L6665` → after: `L6664-L6665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6664-L6665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6664-L6665) · [Before (L6664-L6665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6664-L6665)

```diff
-         const Vh = (0, nh.d)();
-         null === (hh = oh.current) || void 0 === hh || hh.cancel(), oh.current = Zh.current.animate(Vh ? BO : bO, {
+         const aK = (0, WK.b)();
+         null === (KK = UK.current) || void 0 === KK || KK.cancel(), UK.current = rK.current.animate(aK ? AX : aX, {
```

#### 309. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6668` → after: `L6668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6668) · [Before (L6668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6668)

```diff
-           const bh = `0 calc(${uk} + ${(1.4-1)*hh}px)`;
+           const wK = `0 calc(${iX} + ${(1.4-1)*KK}px)`;
```

#### 310. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6687` → after: `L6687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6687) · [Before (L6687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6687)

```diff
-         null === (hh = oh.current) || void 0 === hh || hh.cancel(), null === (bh = Wh.current) || void 0 === bh || bh.cancel(), th.o.set(null)
+         null === (KK = UK.current) || void 0 === KK || KK.cancel(), null === (wK = vK.current) || void 0 === wK || wK.cancel(), tK.q.set(null)
```

#### 311. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6691` → after: `L6691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6691) · [Before (L6691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6691)

```diff
-           th.o.set(Ih)
+           tK.q.set(CK)
```

#### 312. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6701-L6702` → after: `L6701-L6702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6701-L6702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6701-L6702) · [Before (L6701-L6702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6701-L6702)

```diff
-           "--greenville-top-clearance": null === wh ? void 0 : `${wh}px`,
-           "--greenville-toasts-clearance": null === ih ? void 0 : `${ih}px`
+           "--greenville-top-clearance": null === YK ? void 0 : `${YK}px`,
+           "--greenville-toasts-clearance": null === IK ? void 0 : `${IK}px`
```

#### 313. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6726` → after: `L6726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6726) · [Before (L6726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6726)

```diff
-       return (0, lh.jsxs)(xb.c, {
+       return (0, qK.jsxs)(pw.d, {
```

#### 314. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6754` → after: `L6754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6754) · [Before (L6754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6754)

```diff
-       } = (0, ah.D)(), {
+       } = (0, MK.C)(), {
```

#### 315. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6782` → after: `L6782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6782) · [Before (L6782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6782)

```diff
-               transform: `scaleX(${Oh?1:Math.min(1,Vh/kh)})`
+               transform: `scaleX(${XK?1:Math.min(1,aK/AK)})`
```

#### 316. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6787` → after: `L6787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6787) · [Before (L6787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6787)

```diff
-           children: [(0, bb.h)(Vh), "/", (0, bb.h)(kh)]
+           children: [(0, ww.e)(aK), "/", (0, ww.e)(AK)]
```

#### 317. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6803` → after: `L6803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6803) · [Before (L6803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6803)

```diff
-       } = (0, ah.D)();
+       } = (0, MK.C)();
```

#### 318. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6812` → after: `L6812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6812) · [Before (L6812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6812)

```diff
-             }), Bh(`greenvilleGame:${bh.tierKey}`)]
+             }), iK(`greenvilleGame:${wK.tierKey}`)]
```

#### 319. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6818-L6819` → after: `L6818-L6819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6818-L6819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6818-L6819) · [Before (L6818-L6819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6818-L6819)

```diff
-               material: Bh(`greenvilleGame:${bh.materialKey}`),
-               object: Bh(`greenvilleGame:${bh.objectKey}`)
+               material: iK(`greenvilleGame:${wK.materialKey}`),
+               object: iK(`greenvilleGame:${wK.objectKey}`)
```

#### 320. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6825` → after: `L6825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6825) · [Before (L6825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6825)

```diff
-                   transform: `scaleX(${bh.percent/100})`
+                   transform: `scaleX(${wK.percent/100})`
```

#### 321. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6851` → after: `L6851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6851) · [Before (L6851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6851)

```diff
-       } = (0, ah.D)();
+       } = (0, MK.C)();
```

#### 322. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6871` → after: `L6871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6871) · [Before (L6871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6871)

```diff
-       oO = Hb.d + 1e4,
+       jX = jw.c + 1e4,
```

#### 323. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6879` → after: `L6879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6879) · [Before (L6879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6879)

```diff
-       return null === hh ? "" : "jobs" === hh.kind ? hh.kind : `${hh.owner}|${hh.lineKey}|${hh.action}`
+       return null === KK ? "" : "jobs" === KK.kind ? KK.kind : `${KK.owner}|${KK.lineKey}|${KK.action}`
```

#### 324. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6883` → after: `L6883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6883) · [Before (L6883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6883)

```diff
-         this.markers = hh, this.OW = bh, this.send = Bh, this.celebrate = xh, this.nav = Vh, this.view = WO, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
+         this.markers = KK, this.OU = wK, this.send = iK, this.celebrate = pK, this.nav = aK, this.view = tX, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
```

#### 325. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6898` → after: `L6898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6898) · [Before (L6898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6898)

```diff
-         }, this.AH = hh => {
+         }, this.Lj = KK => {
```

#### 326. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7048` → after: `L7048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7048) · [Before (L7048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7048)

```diff
-         this.view = hh, this.OW(hh)
+         this.view = KK, this.OU(KK)
```

#### 327. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7065` → after: `L7065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7065) · [Before (L7065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7065)

```diff
-         return null !== (hh = this.tries.getPending().at(-1)) && void 0 !== hh ? hh : this.confirmedHouse
+         return null !== (KK = this.tries.getPending().at(-1)) && void 0 !== KK ? KK : this.confirmedHouse
```

#### 328. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7078` → after: `L7078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7078) · [Before (L7078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7078)

```diff
-       return (0, lh.jsx)(pb.c, {
+       return (0, qK.jsx)(bw.b, {
```

#### 329. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7104-L7105` → after: `L7104-L7105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7104-L7105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7104-L7105) · [Before (L7104-L7105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7104-L7105)

```diff
-       } = (0, ah.D)();
-       return (0, lh.jsxs)(xb.c, {
+       } = (0, MK.C)();
+       return (0, qK.jsxs)(pw.d, {
```

#### 330. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7135` → after: `L7135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7135) · [Before (L7135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7135)

```diff
-                 Bh.AH(Vh)
+                 iK.Lj(aK)
```

#### 331. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7138` → after: `L7138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7138) · [Before (L7138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7138)

```diff
-                 src: `/textures/games/greenville/${kh}`,
+                 src: `/textures/games/greenville/${AK}`,
```

#### 332. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7143` → after: `L7143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7143) · [Before (L7143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7143)

```diff
-                 children: xh(`greenvilleGame:${Oh}`)
+                 children: pK(`greenvilleGame:${XK}`)
```

#### 333. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7147` → after: `L7147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7147) · [Before (L7147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7147)

```diff
-         }), (0, lh.jsx)(ib.l, {
+         }), (0, qK.jsx)(Lw.k, {
```

#### 334. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7155-L7158` → after: `L7155-L7158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7155-L7158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7155-L7158) · [Before (L7155-L7158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7155-L7158)

```diff
-     var mO = Bh(66172),
-       wO = Bh(2129),
-       lO = Bh(3087),
-       CO = Bh(7105);
+     var gX = iK(66206),
+       IX = iK(2190),
+       LX = iK(3212),
+       HX = iK(7279);
```

#### 335. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7164` → after: `L7164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7164) · [Before (L7164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7164)

```diff
-         } = (0, Jh.m)(["isTouchScreen"]),
+         } = (0, DK.t)(["isTouchScreen"]),
```

#### 336. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7167` → after: `L7167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7167) · [Before (L7167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7167)

```diff
-         nh = bh => () => performance.now() >= Rh.current && !(0, wO.t)() && null === hh.getView().picker && (bh(), !0),
+         WK = wK => () => performance.now() >= QK.current && !(0, IX.s)() && null === KK.getView().picker && (wK(), !0),
```

#### 337. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7169` → after: `L7169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7169) · [Before (L7169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7169)

```diff
-         Wh = (0, CO.f)("hudCard", oh ? {
+         vK = (0, HX.e)("hudCard", UK ? {
```

#### 338. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7174` → after: `L7174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7174) · [Before (L7174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7174)

```diff
-         Rh.current = Wh ? performance.now() + lO.x : 1 / 0
+         QK.current = vK ? performance.now() + LX.r : 1 / 0
```

#### 339. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7182` → after: `L7182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7182) · [Before (L7182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7182)

```diff
-       return (0, lh.jsx)(Sh.e, {
+       return (0, qK.jsx)(JK.c, {
```

#### 340. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7195` → after: `L7195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7195) · [Before (L7195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7195)

```diff
-       LO = new Xx.c;
+       CX = new qp.b;
```

#### 341. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7210-L7213` → after: `L7210-L7213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7210-L7213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7210-L7213) · [Before (L7210-L7213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7210-L7213)

```diff
-       const Bh = (0, fx.k)(tx.s),
-         xh = (0, th.p)("topCentre"),
-         kh = (0, Xx.g)(LO),
-         Oh = Bh ? kh : xh,
+       const iK = (0, Yp.l)(Pp.s),
+         pK = (0, tK.r)("topCentre"),
+         AK = (0, qp.e)(CX),
+         XK = iK ? AK : pK,
```

#### 342. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7245` → after: `L7245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7245) · [Before (L7245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7245)

```diff
-       } = (0, ah.D)(), {
+       } = (0, MK.C)(), {
```

#### 343. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7247-L7249` → after: `L7247-L7249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7247-L7249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7247-L7249) · [Before (L7247-L7249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7247-L7249)

```diff
-       } = (0, Jh.m)(["isTouchScreen"]), Oh = Vh(`greenvilleGame:${bh.lineKey}${bh.byDevice&&kh?"Touch":""}`, {
-         count: (0, bb.h)(bh.count),
-         goal: (0, bb.h)(bh.goal),
+       } = (0, DK.t)(["isTouchScreen"]), XK = aK(`greenvilleGame:${wK.lineKey}${wK.byDevice&&AK?"Touch":""}`, {
+         count: (0, ww.e)(wK.count),
+         goal: (0, ww.e)(wK.goal),
```

#### 344. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7253` → after: `L7253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7253) · [Before (L7253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7253)

```diff
-       } : null, Rh = aO(), nh = iO(Bh, TO(bh), "go" === bh.action ? Bh.go : null, Zh, Rh.compact), oh = "go" === bh.action && (0, lh.jsxs)(ib.l, {
+       } : null, QK = fX(), WK = hX(iK, RX(wK), "go" === wK.action ? iK.go : null, rK, QK.compact), UK = "go" === wK.action && (0, qK.jsxs)(Lw.k, {
```

#### 345. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7270` → after: `L7270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7270) · [Before (L7270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7270)

```diff
-             children: [(0, bb.h)(Math.min(bh.count, bh.goal)), "/", (0, bb.h)(bh.goal)]
+             children: [(0, ww.e)(Math.min(wK.count, wK.goal)), "/", (0, ww.e)(wK.goal)]
```

#### 346. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7279` → after: `L7279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7279) · [Before (L7279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7279)

```diff
-               width: `${Math.min(100,100*bh.count/bh.goal)}%`
+               width: `${Math.min(100,100*wK.count/wK.goal)}%`
```

#### 347. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7301` → after: `L7301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7301) · [Before (L7301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7301)

```diff
-       } = (0, ah.D)(), kh = () => {
+       } = (0, MK.C)(), AK = () => {
```

#### 348. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7326` → after: `L7326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7326) · [Before (L7326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7326)

```diff
-             }), (0, lh.jsx)(ib.l, {
+             }), (0, qK.jsx)(Lw.k, {
```

#### 349. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7352-L7353` → after: `L7352-L7353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7352-L7353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7352-L7353) · [Before (L7352-L7353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7352-L7353)

```diff
-       } = (0, ah.D)();
-       return (0, lh.jsxs)(ib.f, {
+       } = (0, MK.C)();
+       return (0, qK.jsxs)(Lw.h, {
```

#### 350. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7364` → after: `L7364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7364) · [Before (L7364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7364)

```diff
-       const hh = (0, mO.g)(),
+       const KK = (0, gX.i)(),
```

#### 351. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7389` → after: `L7389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7389) · [Before (L7389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7389)

```diff
-       return (0, lh.jsxs)(xb.c, {
+       return (0, qK.jsxs)(pw.d, {
```

#### 352. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7405` → after: `L7405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7405) · [Before (L7405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7405)

```diff
-               ...(0, ik.f)((() => {
+               ...(0, hA.g)((() => {
```

#### 353. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7429` → after: `L7429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7429) · [Before (L7429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7429)

```diff
-       } = (0, Jh.m)(["isTouchScreen"]), {
+       } = (0, DK.t)(["isTouchScreen"]), {
```

#### 354. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7431` → after: `L7431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7431) · [Before (L7431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7431)

```diff
-       } = (0, ah.D)(), Vh = bh.getTarget(), kh = bh.getShownHome();
+       } = (0, MK.C)(), aK = wK.getTarget(), AK = wK.getShownHome();
```

#### 355. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7455-L7456` → after: `L7455-L7456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7455-L7456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7455-L7456) · [Before (L7455-L7456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7455-L7456)

```diff
-     var FO = Bh(66506),
-       sO = Bh(66515);
+     var FX = iK(66537),
+       ZX = iK(66543);
```

#### 356. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7494` → after: `L7494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7494) · [Before (L7494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7494)

```diff
-           style: sO.c,
+           style: ZX.b,
```

#### 357. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7498` → after: `L7498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7498) · [Before (L7498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7498)

```diff
-           style: sO.c,
+           style: ZX.b,
```

#### 358. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7503` → after: `L7503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7503) · [Before (L7503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7503)

```diff
-             ...sO.g,
+             ...ZX.c,
```

#### 359. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7550` → after: `L7550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7550) · [Before (L7550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7550)

```diff
-           if (hh && hh !== (null === (kh = this.precipitation) || void 0 === kh ? void 0 : kh.style)) null === (Oh = this.precipitation) || void 0 === Oh || Oh.dispose(), this.precipitation = new FO.c(this.api, hh)
+           if (KK && KK !== (null === (AK = this.precipitation) || void 0 === AK ? void 0 : AK.style)) null === (XK = this.precipitation) || void 0 === XK || XK.dispose(), this.precipitation = new FX.b(this.api, KK)
```

#### 360. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7556-L7557` → after: `L7556-L7557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7556-L7557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7556-L7557) · [Before (L7556-L7557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7556-L7557)

```diff
-         const Rh = (null === Zh || void 0 === Zh ? void 0 : Zh.style) === sO.c ? this.strength * Zh.rate : 0;
-         this.rain.set(.35 * Rh, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * Rh : 0, null)
+         const QK = (null === rK || void 0 === rK ? void 0 : rK.style) === ZX.b ? this.strength * rK.rate : 0;
+         this.rain.set(.35 * QK, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * QK : 0, null)
```

#### 361. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7634` → after: `L7634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7634) · [Before (L7634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7634)

```diff
-       } = (0, ah.D)(), xh = bh ? bh.getWeather() : "clear";
+       } = (0, MK.C)(), pK = wK ? wK.getWeather() : "clear";
```

#### 362. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7650` → after: `L7650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7650) · [Before (L7650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7650)

```diff
-           "aria-label": `${Bh(Oh)}: ${Rh}`,
+           "aria-label": `${iK(XK)}: ${QK}`,
```

#### 363. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7666` → after: `L7666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7666) · [Before (L7666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7666)

```diff
-           kh.i.OW(cx, hh)
+           AK.m.OU(Sp, KK)
```

#### 364. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7669` → after: `L7669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7669) · [Before (L7669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7669)

```diff
-           kh.i.OW(oh, hh)
+           AK.m.OU(UK, KK)
```

#### 365. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7683` → after: `L7683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7683) · [Before (L7683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7683)

```diff
-             (0, Zh.H)()
+             (0, rK.B)()
```

#### 366. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7685-L7686` → after: `L7685-L7686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7685-L7686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7685-L7686) · [Before (L7685-L7686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7685-L7686)

```diff
-           close: Zh.l,
-           dismiss: Zh.p
+           close: rK.k,
+           dismiss: rK.l
```

#### 367. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7689` → after: `L7689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7689) · [Before (L7689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7689)

```diff
-           kh.i.OW(wB, hh)
+           AK.m.OU(gi, KK)
```

#### 368. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7697` → after: `L7697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7697) · [Before (L7697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7697)

```diff
-           kh.i.OW(mb, hh)
+           AK.m.OU(Yw, KK)
```

#### 369. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7705` → after: `L7705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7705) · [Before (L7705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7705)

```diff
-           kh.i.OW(Db, hh)
+           AK.m.OU(yw, KK)
```

#### 370. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7713` → after: `L7713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7713) · [Before (L7713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7713)

```diff
-           kh.i.OW(Ux, hh)
+           AK.m.OU(Bp, KK)
```

#### 371. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7716` → after: `L7716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7716) · [Before (L7716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7716)

```diff
-           kh.i.OW(nx, hh)
+           AK.m.OU(sp, KK)
```

#### 372. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7718` → after: `L7718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7718) · [Before (L7718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7718)

```diff
-           kh.i.OW(ox, hh)
+           AK.m.OU(jp, KK)
```

#### 373. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7721` → after: `L7721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7721) · [Before (L7721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7721)

```diff
-           return "profIsland" === hh ? Lk : Qk
+           return "profIsland" === KK ? CA : bA
```

#### 374. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7723` → after: `L7723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7723) · [Before (L7723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7723)

```diff
-           kh.i.OW(AV, hh)
+           AK.m.OU(KA, KK)
```

#### 375. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7725` → after: `L7725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7725) · [Before (L7725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7725)

```diff
-           kh.i.OW(MV, hh)
+           AK.m.OU(wA, KK)
```

#### 376. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7727` → after: `L7727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7727) · [Before (L7727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7727)

```diff
-           kh.i.OW(EV, hh)
+           AK.m.OU(iA, KK)
```

#### 377. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7730` → after: `L7730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7730) · [Before (L7730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7730)

```diff
-           kh.i.OW(wV, hh)
+           AK.m.OU(La, KK)
```

#### 378. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7737` → after: `L7737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7737) · [Before (L7737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7737)

```diff
-           kh.i.OW(Eb, hh)
+           AK.m.OU(Bw, KK)
```

#### 379. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7739` → after: `L7739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7739) · [Before (L7739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7739)

```diff
-           kh.i.OW(ub, hh)
+           AK.m.OU(Ki, KK)
```

#### 380. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7744` → after: `L7744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7744) · [Before (L7744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7744)

```diff
-           kh.i.OW(zB, hh)
+           AK.m.OU(yi, KK)
```

#### 381. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7746` → after: `L7746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7746) · [Before (L7746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7746)

```diff
-           kh.i.OW(cB, hh)
+           AK.m.OU(zi, KK)
```

#### 382. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7751` → after: `L7751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7751) · [Before (L7751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7751)

```diff
-           kh.i.OW(Nk, hh)
+           AK.m.OU(eA, KK)
```

#### 383. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7759` → after: `L7759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7759) · [Before (L7759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7759)

```diff
-           (0, Oh.e)(nh, Th)
+           (0, XK.d)(WK, sK)
```

#### 384. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7768-L7770` → after: `L7768-L7770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7768-L7770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7768-L7770) · [Before (L7768-L7770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7768-L7770)

```diff
-             kh.i.OW(cO, hh)
-           })), dh = new HO(new Rh.b(KV, "greenvilleGame:marketDistance"), (hh => {
-             kh.i.OW(ZO, hh)
+             AK.m.OU(zX, KK)
+           })), bK = new cX(new QK.c(ga, "greenvilleGame:marketDistance"), (KK => {
+             AK.m.OU(UX, KK)
```

#### 385. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7773` → after: `L7773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7773) · [Before (L7773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7773)

```diff
-           }), Hh.celebrate, Yh), Nh = (0, Zh.U)((0, Vh.createElement)(Vh.Fragment, null, (0, Vh.createElement)(xO, {
+           }), jK.celebrate, LK), OK = (0, rK.R)((0, aK.createElement)(aK.Fragment, null, (0, aK.createElement)(XX, {
```

#### 386. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7830` → after: `L7830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7830) · [Before (L7830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7830)

```diff
-           }), gh = (0, Zh.O)(Qh.open), Fh = (0, vh.o)({
+           }), dK = (0, rK.M)(HK.open), fK = (0, VK.k)({
```

#### 387. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7851` → after: `L7851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7851) · [Before (L7851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7851)

```diff
-           "greenvilleBackpack" === hh ? th.QW(bh) : "greenvilleOreBuyer" === hh ? mh.QW(bh) : "greenvilleLumberMill" === hh ? Jh.QW(bh) : "greenvilleDemolition" === hh ? wh.QW(bh) : "greenvilleGarage" === hh ? lh.QW(bh) : "greenvilleFarmBoard" === hh ? Sh.QW(bh) : "greenvilleSmug … [truncated]
+           "greenvilleBackpack" === KK ? tK.BU(wK) : "greenvilleOreBuyer" === KK ? uK.BU(wK) : "greenvilleLumberMill" === KK ? DK.BU(wK) : "greenvilleDemolition" === KK ? YK.BU(wK) : "greenvilleGarage" === KK ? qK.BU(wK) : "greenvilleFarmBoard" === KK ? JK.BU(wK) : "greenvilleSmug … [truncated]
```

#### 388. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7856` → after: `L7856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7856) · [Before (L7856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7856)

```diff
-   65985: (hh, bh, Bh) => {
+   66010: (KK, wK, iK) => {
```

#### 389. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7859-L7860` → after: `L7859-L7860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7859-L7860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7859-L7860) · [Before (L7859-L7860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7859-L7860)

```diff
-       i: () => vh,
-       k: () => Vh
+       f: () => VK,
+       j: () => aK
```

#### 390. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7905` → after: `L7905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7905) · [Before (L7905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7905)

```diff
-         const kh = null !== (xh = this.particles) && void 0 !== xh ? xh : this.make(hh, bh, Bh);
+         const AK = null !== (pK = this.particles) && void 0 !== pK ? pK : this.make(KK, wK, iK);
```

#### 391. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7913` → after: `L7913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7913) · [Before (L7913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7913)

```diff
-             texture: null !== (Bh = hh.texture) && void 0 !== Bh ? Bh : hh.soft ? kh : "square_particle",
+             texture: null !== (iK = KK.texture) && void 0 !== iK ? iK : KK.soft ? AK : "square_particle",
```

#### 392. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7958` → after: `L7958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7958) · [Before (L7958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7958)

```diff
-   66506: (hh, bh, Bh) => {
+   66537: (KK, wK, iK) => {
```

#### 393. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7960` → after: `L7960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7960) · [Before (L7960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7960)

```diff
-       c: () => Vh
+       b: () => aK
```

#### 394. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7962` → after: `L7962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7962) · [Before (L7962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7962)

```diff
-     var xh = Bh(87);
+     var pK = iK(96);
```

#### 395. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8015` → after: `L8015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8015) · [Before (L8015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8015)

```diff
-   66438: (hh, bh, Bh) => {
+   66478: (KK, wK, iK) => {
```

#### 396. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8017` → after: `L8017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8017) · [Before (L8017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8017)

```diff
-       return document.querySelector(`.HotBar [data-inven-idx="${hh}"]`)
+       return document.querySelector(`.HotBar [data-inven-idx="${KK}"]`)
```

#### 397. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8020` → after: `L8020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8020) · [Before (L8020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8020)

```diff
-       c: () => xh
+       b: () => pK
```

#### 398. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8023` → after: `L8023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8023) · [Before (L8023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8023)

```diff
-   66515: (hh, bh, Bh) => {
+   66543: (KK, wK, iK) => {
```

#### 399. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8025-L8026` → after: `L8025-L8026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8025-L8026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8025-L8026) · [Before (L8025-L8026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8025-L8026)

```diff
-       c: () => oh,
-       g: () => Zh
+       b: () => UK,
+       c: () => rK
```

#### 400. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8028-L8029` → after: `L8028-L8029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8028-L8029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8028-L8029) · [Before (L8028-L8029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8028-L8029)

```diff
-     var xh = Bh(4609),
-       Vh = Bh(65985);
+     var pK = iK(4738),
+       aK = iK(66010);
```

#### 401. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8077` → after: `L8077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8077) · [Before (L8077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8077)

```diff
-           blendMode: xh.b.Standard
+           blendMode: pK.d.Standard
```

#### 402. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8110` → after: `L8110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8110) · [Before (L8110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8110)

```diff
-           blendMode: xh.b.Standard
+           blendMode: pK.d.Standard
```

#### 403. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8116` → after: `L8116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8116) · [Before (L8116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8116)

```diff
-   66172: (hh, bh, Bh) => {
+   66206: (KK, wK, iK) => {
```

#### 404. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8118-L8120` → after: `L8118-L8120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8118-L8120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8118-L8120) · [Before (L8118-L8120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8118-L8120)

```diff
-       c: () => kh,
-       g: () => vh,
-       h: () => Oh
+       e: () => AK,
+       i: () => VK,
+       m: () => XK
```

#### 405. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8122` → after: `L8122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8122) · [Before (L8122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8122)

```diff
-     var xh = Bh(1132);
+     var pK = iK(1146);
```

#### 406. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8126` → after: `L8126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8126) · [Before (L8126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8126)

```diff
-       return (0, xh.b)(Vh)
+       return (0, pK.d)(aK)
```

#### 407. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8130` → after: `L8130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8130) · [Before (L8130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8130)

```diff
-       return (0, xh.i)(Vh, hh)
+       return (0, pK.g)(aK, KK)
```

#### 408. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8137` → after: `L8137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8137) · [Before (L8137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8137)

```diff
-   66183: (hh, bh, Bh) => {
+   66215: (KK, wK, iK) => {
```

#### 409. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8139-L8140` → after: `L8139-L8140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8139-L8140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8139-L8140) · [Before (L8139-L8140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8139-L8140)

```diff
-       d: () => Oh,
-       e: () => kh
+       c: () => XK,
+       f: () => AK
```

#### 410. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8160` → after: `L8160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8160) · [Before (L8160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8160)

```diff
-       xh.x === bh && xh.y === Bh || (xh.x = bh, xh.y = Bh, hh.style.translate = `${bh}vw ${Bh}vh`)
+       pK.x === wK && pK.y === iK || (pK.x = wK, pK.y = iK, KK.style.translate = `${wK}vw ${iK}vh`)
```

#### 411. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8163` → after: `L8163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8163) · [Before (L8163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8163)

```diff
-   43718: (hh, bh, Bh) => {
+   43733: (KK, wK, iK) => {
```

#### 412. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8165-L8166` → after: `L8165-L8166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8165-L8166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8165-L8166) · [Before (L8165-L8166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8165-L8166)

```diff
-       e: () => vh,
-       g: () => Oh
+       b: () => VK,
+       e: () => XK
```

#### 413. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8168` → after: `L8168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8168) · [Before (L8168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8168)

```diff
-     var xh = Bh(10287);
+     var pK = iK(10591);
```

#### 414. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8183` → after: `L8183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8183) · [Before (L8183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8183)

```diff
-         const nh = null !== (bh = null === (Bh = xh.l[hh]) || void 0 === Bh ? void 0 : Bh.name) && void 0 !== bh ? bh : "",
+         const WK = null !== (wK = null === (iK = pK.k[KK]) || void 0 === iK ? void 0 : iK.name) && void 0 !== wK ? wK : "",
```

#### 415. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8185-L8186` → after: `L8185-L8186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8185-L8186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8185-L8186) · [Before (L8185-L8186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8185-L8186)

```diff
-           Wh = null !== (Oh = this.averages[nh]) && void 0 !== Oh ? Oh : this.averages[oh],
-           Th = null !== (vh = null !== (Zh = null === Wh || void 0 === Wh ? void 0 : Wh[0]) && void 0 !== Zh ? Zh : Vh[oh]) && void 0 !== vh ? vh : 0 === (null === Wh || void 0 === Wh ? void 0 : Wh.length) ? null : kh;
+           vK = null !== (XK = this.averages[WK]) && void 0 !== XK ? XK : this.averages[UK],
+           sK = null !== (VK = null !== (rK = null === vK || void 0 === vK ? void 0 : vK[0]) && void 0 !== rK ? rK : aK[UK]) && void 0 !== VK ? VK : 0 === (null === vK || void 0 === vK ? void 0 : vK.length) ? null : AK;
```

#### 416. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8191` → after: `L8191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8191) · [Before (L8191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8191)

```diff
-         for (let bh = 1; bh < 65536; bh++) void 0 !== xh.l[bh] && null !== this.get(bh) && (hh[bh] = 1);
+         for (let wK = 1; wK < 65536; wK++) void 0 !== pK.k[wK] && null !== this.get(wK) && (KK[wK] = 1);
```

#### 417. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8198` → after: `L8198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8198) · [Before (L8198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8198)

```diff
-           }(xh, Vh === Oh ? xh : Vh, kh === Oh ? xh : kh),
+           }(pK, aK === XK ? pK : aK, AK === XK ? pK : AK),
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-5a8c989df8faabe35131935ee62de7f3855d599a0234a97ed0477f242244fa4f)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-5a8c989df8faabe35131935ee62de7f3855d599a0234a97ed0477f242244fa4fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-5a8c989df8faabe35131935ee62de7f3855d599a0234a97ed0477f242244fa4f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js#L4)

```diff
-   66518: (hh, bh, Bh) => {
+   66547: (KK, wK, iK) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L4)

```diff
-   66521: (hh, bh, Bh) => {
+   66556: (KK, wK, iK) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L18-L20` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L18-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L18-L20) · [Before (L18-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L18-L20)

```diff
-     var Vh = Bh(52),
-       kh = Bh(66061),
-       Oh = Bh(133);
+     var aK = iK(59),
+       AK = iK(66072),
+       XK = iK(146);
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L24) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L24)

```diff
-       return `${"Basic"===bh?"":`${bh} `}${"Simple"===hh?"":`${hh} `}Lucky Block`
+       return `${"Basic"===wK?"":`${wK} `}${"Simple"===KK?"":`${KK} `}Lucky Block`
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L37) · [Before (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L37)

```diff
-       Th = [...["Red", "Blue", "Green", "Yellow"].map((hh => `${(0,Oh.E)(hh)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", oh, ...Wh];
+       sK = [...["Red", "Blue", "Green", "Yellow"].map((KK => `${(0,XK.F)(KK)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", UK, ...vK];
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L42) · [Before (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L42)

```diff
-     var th = Bh(419);
+     var tK = iK(430);
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L58-L60` → after: `L58-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L58-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L58-L60) · [Before (L58-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L58-L60)

```diff
-       length: th.s - th.p
-     }, ((hh, bh) => th.p + bh)), ...Array.from({
-       length: th.p
+       length: tK.l - tK.j
+     }, ((KK, wK) => tK.j + wK)), ...Array.from({
+       length: tK.j
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L70` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R70) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L70) · [Before (L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L70)

```diff
-         (null === xh || void 0 === xh ? void 0 : xh.name) === hh && (null !== (bh = xh.amount) && void 0 !== bh ? bh : 1) <= 1 && mh(hh) && this.pending.set(Bh, hh)
+         (null === pK || void 0 === pK ? void 0 : pK.name) === KK && (null !== (wK = pK.amount) && void 0 !== wK ? wK : 1) <= 1 && uK(KK) && this.pending.set(iK, KK)
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L73) · [Before (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L73)

```diff
-         bh < th.p && null === this.inventory.itemAt(bh) && mh(hh) && this.refill(bh, hh)
+         wK < tK.j && null === this.inventory.itemAt(wK) && uK(KK) && this.refill(wK, KK)
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L86` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L86) · [Before (L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L86)

```diff
-             if (!vh || Oh < th.p && bh !== Bh) continue;
+             if (!VK || XK < tK.j && wK !== iK) continue;
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L99-L101` → after: `L99-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L99-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L99-L101) · [Before (L99-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L99-L101)

```diff
-     var wh = Bh(66067),
-       lh = Bh(66),
-       Ch = Bh(1326),
+     var YK = iK(66079),
+       qK = iK(78),
+       gK = iK(1340),
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L117-L119` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L117-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L117-L118) · [Before (L117-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L117-L119)

```diff
-     var dh = Bh(429),
-       Ih = Bh(4869),
-       Jh = Bh(1334),
+     var bK = iK(438),
+       CK = iK(4996),
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L121-L127` → after: `L120-L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L120-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L120-L127) · [Before (L121-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L121-L127)

```diff
-       ah = Bh(5972),
-       Nh = Bh(2802),
-       gh = Bh(42840),
-       Fh = Bh(1835);
-     var sh = Bh(3689),
-       qh = Bh(1916),
-       zh = Bh(1364);
+       JK = iK(1353),
+       MK = iK(6118),
+       OK = iK(2908),
+       dK = iK(42830),
+       fK = iK(1884);
+     var eK = iK(3815),
+       oK = iK(1969),
+       FK = iK(1368);
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L129-L131` → after: `L129-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L129-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L129-L131) · [Before (L129-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L129-L131)

```diff
-       Basic: Oh.q.whiteUiText,
-       Rare: Oh.q.goldUiText,
-       Super: Oh.q.cyanUiText
+       Basic: XK.r.whiteUiText,
+       Rare: XK.r.goldUiText,
+       Super: XK.r.cyanUiText
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L150` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L150) · [Before (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L150)

```diff
-       const Zh = (0, Jh.n)(),
+       const rK = (0, DK.o)(),
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L159) · [Before (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L159)

```diff
-         Ch = (0, Sh.l)(Zh, dh.o.SHOP);
+         gK = (0, JK.k)(rK, bK.q.SHOP);
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L163` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L163) · [Before (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L163)

```diff
-         const bh = Rh || fh.length > 0 || (0, sh.d)() ? 0 : (Bh = kh - hh, xh = !mh.current, Bh <= 0 || !xh && Bh < 40 ? 0 : Math.min(4, Math.ceil(Bh / 30)));
+         const wK = QK || RK.length > 0 || (0, eK.b)() ? 0 : (iK = AK - KK, pK = !uK.current, iK <= 0 || !pK && iK < 40 ? 0 : Math.min(4, Math.ceil(iK / 30)));
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L183` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L183) · [Before (L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L183)

```diff
-           const Bh = Oh.e.clamp((bh - vh) / 600, 0, 1);
+           const iK = XK.b.clamp((wK - VK) / 600, 0, 1);
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L192` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L192) · [Before (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L192)

```diff
-           const Bh = null !== (bh = vh.find((bh => hh < Lh(bh)))) && void 0 !== bh ? bh : "Super";
+           const iK = null !== (wK = VK.find((wK => KK < hK(wK)))) && void 0 !== wK ? wK : "Super";
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L195` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L195) · [Before (L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L195)

```diff
-             progress: Oh.e.clamp(hh / Lh(Bh), 0, 1)
+             progress: XK.b.clamp(KK / hK(iK), 0, 1)
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L212` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L212) · [Before (L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L212)

```diff
-                 transform: `scaleX(${Qh.progress})`
+                 transform: `scaleX(${HK.progress})`
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L217` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L217) · [Before (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L217)

```diff
-                 animationDelay: `${null!==(bh=null===Wh||void 0===Wh?void 0:Wh.delayMs)&&void 0!==bh?bh:0}ms`
+                 animationDelay: `${null!==(wK=null===vK||void 0===vK?void 0:vK.delayMs)&&void 0!==wK?wK:0}ms`
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L223` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L223) · [Before (L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L223)

```diff
-                 animationDelay: `${null!==(xh=null===Wh||void 0===Wh?void 0:Wh.delayMs)&&void 0!==xh?xh:0}ms`
+                 animationDelay: `${null!==(pK=null===vK||void 0===vK?void 0:vK.delayMs)&&void 0!==pK?pK:0}ms`
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L229` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L229) · [Before (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L229)

```diff
-             }, null !== (Bh = null === Wh || void 0 === Wh ? void 0 : Wh.id) && void 0 !== Bh ? Bh : 0), (0, zh.jsx)("span", {
+             }, null !== (iK = null === vK || void 0 === vK ? void 0 : vK.id) && void 0 !== iK ? iK : 0), (0, FK.jsx)("span", {
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L243` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L243) · [Before (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L243)

```diff
-         }, hh.id))), (0, qh.e)())]
+         }, KK.id))), (0, oK.f)())]
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L262` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L262) · [Before (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L262)

```diff
-           transform: `translate(${Oh}px, ${vh}px) scale(0.3)`,
+           transform: `translate(${XK}px, ${VK}px) scale(0.3)`,
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L265) · [Before (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L265)

```diff
-           transform: `translate(${Zh}px, ${Rh}px) scale(1.3)`,
+           transform: `translate(${rK}px, ${QK}px) scale(1.3)`,
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L269` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L269) · [Before (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L269)

```diff
-           transform: `translate(${oh}px, ${Wh}px) scale(${Vh.width/nh})`,
+           transform: `translate(${UK}px, ${vK}px) scale(${aK.width/WK})`,
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L289) · [Before (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L289)

```diff
-     var yh = Bh(23);
+     var mK = iK(29);
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L301` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L301) · [Before (L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L301)

```diff
-       return null !== (bh = rh[hh.split(" ")[0]]) && void 0 !== bh ? bh : "#e07bff"
+       return null !== (wK = GK[KK.split(" ")[0]]) && void 0 !== wK ? wK : "#e07bff"
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L324` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L324) · [Before (L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L324)

```diff
-         this.OW()
+         this.OU()
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L339` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L339) · [Before (L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L339)

```diff
-         Bh && this.OW()
+         iK && this.OU()
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L345-L349` → after: `L345-L349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L345-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L345-L349) · [Before (L345-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L345-L349)

```diff
-         }, yh.i.OW(Ph, this.view)
-       }
-     }
-     var Mh = Bh(1910),
-       Eh = Bh(66438);
+         }, mK.m.OU(TK, this.view)
+       }
+     }
+     var lK = iK(1966),
+       nK = iK(66478);
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L358` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L358) · [Before (L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L358)

```diff
-         xh(null !== (hh = null === (Bh = (0, Eh.c)(bh.slot)) || void 0 === Bh ? void 0 : Bh.getBoundingClientRect()) && void 0 !== hh ? hh : null)
+         pK(null !== (KK = null === (iK = (0, nK.b)(wK.slot)) || void 0 === iK ? void 0 : iK.getBoundingClientRect()) && void 0 !== KK ? KK : null)
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L384` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L384) · [Before (L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L384)

```diff
-           const Oh = null !== (Vh = null !== (kh = document.querySelector(".BottomMiddleElements")) && void 0 !== kh ? kh : document.querySelector(".InGameUi")) && void 0 !== Vh ? Vh : document.body;
+           const XK = null !== (aK = null !== (AK = document.querySelector(".BottomMiddleElements")) && void 0 !== AK ? AK : document.querySelector(".InGameUi")) && void 0 !== aK ? aK : document.body;
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L388` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L388) · [Before (L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L388)

```diff
-           }), Bh = Oh), xh((0, Eh.c)(bh))
+           }), iK = XK), pK((0, nK.b)(wK))
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L435` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L435) · [Before (L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L435)

```diff
-           placeAgainstBeds: (0, kh.e)()
+           placeAgainstBeds: (0, AK.b)()
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L445-L446` → after: `L445-L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L445-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L445-L446) · [Before (L445-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L445-L446)

```diff
-         pW: () => {
-           nh.pW(), oh.pW()
+         wv: () => {
+           WK.wv(), UK.wv()
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L449` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L449) · [Before (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L449)

```diff
-           "luckyGearUpgrade" !== hh ? Rh.QW(hh, bh) : oh.QW(bh)
+           "luckyGearUpgrade" !== KK ? QK.BU(KK, wK) : UK.BU(wK)
```

#### 39. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L466-L468` → after: `L466-L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L466-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L466-L468) · [Before (L466-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L466-L468)

```diff
-   66438: (hh, bh, Bh) => {
-     function xh(hh) {
-       return document.querySelector(`.HotBar [data-inven-idx="${hh}"]`)
+   66478: (KK, wK, iK) => {
+     function pK(KK) {
+       return document.querySelector(`.HotBar [data-inven-idx="${KK}"]`)
```

#### 40. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L471` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L471) · [Before (L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L471)

```diff
-       c: () => xh
+       b: () => pK
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-murderMystery-murderMysteryClient.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-murderMystery-murderMysteryClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0e318eb54a6a14b05b02da4b91f26ddf562cdb4f5cb43a92813086fe4fe24da3)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-murderMystery-murderMysteryClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0e318eb54a6a14b05b02da4b91f26ddf562cdb4f5cb43a92813086fe4fe24da3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0e318eb54a6a14b05b02da4b91f26ddf562cdb4f5cb43a92813086fe4fe24da3) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-murderMystery-murderMysteryClient.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-murderMystery-murderMysteryClient.js#L4)

```diff
-   66529: (hh, bh, Bh) => {
+   66562: (KK, wK, iK) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8c03526af80e1f08abc0c54d2f713d8f89979689c8cdb1bfde429767bdaa9e33)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8c03526af80e1f08abc0c54d2f713d8f89979689c8cdb1bfde429767bdaa9e33R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8c03526af80e1f08abc0c54d2f713d8f89979689c8cdb1bfde429767bdaa9e33) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js#L4)

```diff
-   66537: (hh, bh, Bh) => {
+   66567: (KK, wK, iK) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8c03526af80e1f08abc0c54d2f713d8f89979689c8cdb1bfde429767bdaa9e33R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8c03526af80e1f08abc0c54d2f713d8f89979689c8cdb1bfde429767bdaa9e33) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js#L8)

```diff
-     var xh = Bh(1334);
+     var pK = iK(1342);
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js` (Changed code · before: `L16` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8c03526af80e1f08abc0c54d2f713d8f89979689c8cdb1bfde429767bdaa9e33R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8c03526af80e1f08abc0c54d2f713d8f89979689c8cdb1bfde429767bdaa9e33) · [After (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js#L16) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js#L16)

```diff
-           bh || "Workbench" !== Vh.getMetaInfo(vh).rootName || xh.f.toggleDialog("inventory", "Workbench")
+           wK || "Workbench" !== aK.getMetaInfo(VK).rootName || pK.h.toggleDialog("inventory", "Workbench")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L4)

```diff
-   66008: (hh, bh, Bh) => {
+   66034: (KK, wK, iK) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L7-L9` → after: `L7-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L7-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L7-L9) · [Before (L7-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L7-L9)

```diff
-       d: () => Oh,
-       f: () => vh,
-       i: () => Rh,
+       c: () => XK,
+       g: () => VK,
+       h: () => QK,
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L11-L12` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L11-L12) · [Before (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L11-L12)

```diff
-       p: () => Wh,
-       t: () => nh
+       m: () => vK,
+       p: () => WK
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L103` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L103) · [Before (L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L103)

```diff
-   66543: (hh, bh, Bh) => {
+   66573: (KK, wK, iK) => {
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L107-L109` → after: `L107-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L107-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L107-L109) · [Before (L107-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L107-L109)

```diff
-     var xh = Bh(52),
-       Vh = Bh(4905),
-       kh = Bh(66548);
+     var pK = iK(59),
+       aK = iK(5036),
+       AK = iK(66577);
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L118` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L118) · [Before (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L118)

```diff
-         this.api = hh, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new kh.o(hh)
+         this.api = KK, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new AK.k(KK)
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L127` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L127) · [Before (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L127)

```diff
-           Bh = new kh.n,
+           iK = new AK.i,
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L133) · [Before (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L133)

```diff
-         const Vh = `${vh.indexOf(bh)}|${xh.join(",")}`;
+         const aK = `${VK.indexOf(wK)}|${pK.join(",")}`;
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L140-L141` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L140-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L140-L141) · [Before (L140-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L140-L141)

```diff
-     var Rh = Bh(23),
-       nh = Bh(66183);
+     var QK = iK(29),
+       WK = iK(66215);
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L153) · [Before (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L153)

```diff
-         null === this.holdTimeout ? (this.card = hh, Rh.i.OW(oh, hh, !0), "task" === hh[0] && hh[4] && (this.holdTimeout = setTimeout((() => {
+         null === this.holdTimeout ? (this.card = KK, QK.m.OU(UK, KK, !0), "task" === KK[0] && KK[4] && (this.holdTimeout = setTimeout((() => {
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L163` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L163) · [Before (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L163)

```diff
-         Rh.i.OW(Wh, hh, !0)
+         QK.m.OU(vK, KK, !0)
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L166) · [Before (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L166)

```diff
-         Rh.i.OW(Th, hh, !0)
+         QK.m.OU(sK, KK, !0)
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L177) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L177)

```diff
-         (0, nh.e)(bh, !Vh), Vh && (0, nh.d)(bh, Math.round(100 * xh.x) / 100, Math.round(100 * xh.y) / 100)
+         (0, WK.f)(wK, !aK), aK && (0, WK.c)(wK, Math.round(100 * pK.x) / 100, Math.round(100 * pK.y) / 100)
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L180-L183` → after: `L180-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L180-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L180-L183) · [Before (L180-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L180-L183)

```diff
-     var th = Bh(2802),
-       fh = Bh(1910),
-       Xh = Bh(1467),
-       Kh = Bh(1364);
+     var tK = iK(2908),
+       RK = iK(1966),
+       cK = iK(1496),
+       PK = iK(1368);
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L188) · [Before (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L188)

```diff
-       return (0, fh.h)(Wh, (() => {
+       return (0, RK.f)(vK, (() => {
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L196` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L196) · [Before (L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L196)

```diff
-       })), (0, fh.h)(Th, (hh => {
+       })), (0, RK.f)(sK, (KK => {
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L207` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L207) · [Before (L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L207)

```diff
-               "--ob-pop-drift": `${hh.driftRem}rem`
+               "--ob-pop-drift": `${KK.driftRem}rem`
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L251` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L251) · [Before (L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L251)

```diff
-       } = (0, Xh.D)(), [kh, Oh, vh, Zh] = bh, Rh = Object.hasOwn(lh, kh) ? Vh(lh[kh]) : kh, nh = (0, xh.useRef)(Bh);
+       } = (0, cK.C)(), [AK, XK, VK, rK] = wK, QK = Object.hasOwn(qK, AK) ? aK(qK[AK]) : AK, WK = (0, pK.useRef)(iK);
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L308` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L308) · [Before (L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L308)

```diff
-     var ih = Bh(1326),
+     var IK = iK(1340),
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L310` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L310) · [Before (L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L310)

```diff
-       Qh = Bh(7145);
+       HK = iK(7335);
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L388` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L388) · [Before (L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L388)

```diff
-       } = (0, Xh.D)(), [oh, Wh] = (0, xh.useState)(null), Th = (0, Qh.V)(oh);
+       } = (0, cK.C)(), [UK, vK] = (0, pK.useState)(null), sK = (0, HK._)(UK);
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L462` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L462) · [Before (L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L462)

```diff
-               transform: `scaleX(${xh>0?kh/xh:0})`
+               transform: `scaleX(${pK>0?AK/pK:0})`
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L517` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L517) · [Before (L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L517)

```diff
-           Oh = hh, nh = new Zh(Oh), oh = (0, Vh.U)((0, xh.createElement)(xh.Fragment, null, (0, xh.createElement)(ph, {
+           XK = KK, WK = new rK(XK), UK = (0, aK.R)((0, pK.createElement)(pK.Fragment, null, (0, pK.createElement)(NK, {
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L530` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L530) · [Before (L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L530)

```diff
-             null === (Bh = nh) || void 0 === Bh || Bh.QW(bh)
+             null === (iK = WK) || void 0 === iK || iK.BU(wK)
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L537` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L537) · [Before (L537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L537)

```diff
-         pW: () => {
+         wv: () => {
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L558` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L558) · [Before (L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L558)

```diff
-   66548: (hh, bh, Bh) => {
+   66577: (KK, wK, iK) => {
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L560-L564` → after: `L560-L564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L560-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L560-L564) · [Before (L560-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L560-L564)

```diff
-       d: () => vh,
-       h: () => Zh,
-       l: () => Oh,
-       n: () => Rh,
-       o: () => nh
+       b: () => VK,
+       c: () => rK,
+       e: () => XK,
+       i: () => QK,
+       k: () => WK
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L566-L567` → after: `L566-L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L566-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L566-L567) · [Before (L566-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L566-L567)

```diff
-     var xh = Bh(66557),
-       Vh = Bh(66008);
+     var pK = iK(66584),
+       aK = iK(66034);
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L585` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L585) · [Before (L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L585)

```diff
-         let Oh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : xh.e;
+         let XK = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : pK.d;
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L634` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L634) · [Before (L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L634)

```diff
-           (0, Vh.i)(hh, bh, xh, Bh.size + .01, .12)
+           (0, aK.h)(KK, wK, pK, iK.size + .01, .12)
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L660` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L660) · [Before (L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L660)

```diff
-         (0, Vh.d)(hh, bh, Zh, Rh, Oh)
+         (0, aK.c)(KK, wK, rK, QK, XK)
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L675` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L675) · [Before (L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L675)

```diff
-   66183: (hh, bh, Bh) => {
+   66215: (KK, wK, iK) => {
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L677-L678` → after: `L677-L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L677-L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L677-L678) · [Before (L677-L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L677-L678)

```diff
-       d: () => Oh,
-       e: () => kh
+       c: () => XK,
+       f: () => AK
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L698` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L698) · [Before (L698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L698)

```diff
-       xh.x === bh && xh.y === Bh || (xh.x = bh, xh.y = Bh, hh.style.translate = `${bh}vw ${Bh}vh`)
+       pK.x === wK && pK.y === iK || (pK.x = wK, pK.y = iK, KK.style.translate = `${wK}vw ${iK}vh`)
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L701` → after: `L701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L701) · [Before (L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L701)

```diff
-   66557: (hh, bh, Bh) => {
+   66584: (KK, wK, iK) => {
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L703-L704` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L703-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L703-L704) · [Before (L703-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L703-L704)

```diff
-       e: () => Oh,
-       g: () => oh
+       d: () => XK,
+       e: () => UK
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L706-L708` → after: `L706-L708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L706-L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L706-L708) · [Before (L706-L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L706-L708)

```diff
-     var xh = Bh(10287),
-       Vh = Bh(10310),
-       kh = Bh(10324);
+     var pK = iK(10591),
+       aK = iK(10626),
+       AK = iK(10646);
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L710) · [Before (L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L710)

```diff
-       vh = (0, Vh.b)([
+       VK = (0, aK.e)([
```

#### 39. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L713` → after: `L713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L713) · [Before (L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L713)

```diff
-       Zh = (0, Vh.b)([
+       rK = (0, aK.e)([
```

#### 40. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L716` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L716) · [Before (L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L716)

```diff
-       Rh = (0, Vh.b)([
+       QK = (0, aK.e)([
```

#### 41. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L719` → after: `L719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L719) · [Before (L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L719)

```diff
-       nh = [0, 1, 2, 3].map((hh => (0, Vh.b)((0, Vh.n)([
+       WK = [0, 1, 2, 3].map((KK => (0, aK.e)((0, aK.l)([
```

#### 42. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L725` → after: `L725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L725) · [Before (L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L725)

```diff
-         QG: bh,
+         Qm: wK,
```

#### 43. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L729-L730` → after: `L729-L730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L729-L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L729-L730) · [Before (L729-L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L729-L730)

```diff
-       } = xh.l[hh];
-       return void 0 !== bh ? bh : "CentreCross" === Bh ? vh : null !== Vh && void 0 !== Vh && Vh.startsWith("torch") ? oh.halfblockPlacement === kh.b.side ? nh[oh.rot - 1] : oh.halfblockPlacement === kh.b.top ? Rh : Zh : Oh
+       } = pK.k[KK];
+       return void 0 !== wK ? wK : "CentreCross" === iK ? VK : null !== aK && void 0 !== aK && aK.startsWith("torch") ? UK.halfblockPlacement === AK.c.side ? WK[UK.rot - 1] : UK.halfblockPlacement === AK.c.top ? QK : rK : XK
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (331 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4)

```diff
-   39538: (hh, bh, Bh) => {
+   39565: (KK, wK, iK) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L6-L7)

```diff
-       b: () => Yh,
-       e: () => Ch,
+       d: () => LK,
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L8-L9) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L9)

```diff
-       k: () => Hh
+       l: () => IK,
+       p: () => jK
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L11) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L11)

```diff
-     var xh = Bh(1326),
+     var pK = iK(1340),
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L13-L21` → after: `L13-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L13-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L13-L21) · [Before (L13-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L13-L21)

```diff
-       kh = Bh(52),
-       Oh = Bh(66),
-       vh = Bh(1824),
-       Zh = Bh(1924),
-       Rh = Bh(1815),
-       nh = Bh(1559),
-       oh = Bh(1467),
-       Wh = Bh(39541),
-       Th = Bh(1364);
+       AK = iK(59),
+       XK = iK(78),
+       VK = iK(1865),
+       rK = iK(1974),
+       QK = iK(1862),
+       WK = iK(1591),
+       UK = iK(1496),
+       vK = iK(39573),
+       sK = iK(1368);
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L24-L26` → after: `L24-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L24-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L24-L26) · [Before (L24-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L24-L26)

```diff
-       const [bh, Bh] = (0, kh.useState)((() => (0, Wh.p)(hh)));
-       return (0, kh.useEffect)((() => (Bh((0, Wh.p)(hh)), (0, Wh.R)((() => {
-         Bh((0, Wh.p)(hh))
+       const [wK, iK] = (0, AK.useState)((() => (0, vK.r)(KK)));
+       return (0, AK.useEffect)((() => (iK((0, vK.r)(KK)), (0, vK.Q)((() => {
+         iK((0, vK.r)(KK))
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L45) · [Before (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L45)

```diff
-       const Bh = (0, Wh.r)(hh),
+       const iK = (0, vK.v)(KK),
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L47) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L47)

```diff
-       return !Bh.slice(xh + 1).some((bh => (0, Wh.A)(hh, bh)))
+       return !iK.slice(pK + 1).some((wK => (0, vK.F)(KK, wK)))
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L57` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L57) · [Before (L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L57)

```diff
-       const Zh = bh && (0, Wh.y)(Vh, kh),
+       const rK = wK && (0, vK.C)(aK, AK),
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L59) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L59)

```diff
-         oh = Oh ? xh : Bh;
+         UK = XK ? pK : iK;
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L62) · [Before (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L62)

```diff
-         null === vh || void 0 === vh || vh(), (0, Wh.v)(Vh, kh)
+         null === VK || void 0 === VK || VK(), (0, vK.y)(aK, AK)
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L64-L65` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L64-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L64-L65) · [Before (L64-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L64-L65)

```diff
-         (0, Wh.m)(Vh)
-       }), (0, nh.t)("popup", null !== oh && void 0 !== oh ? oh : Bh, Th, bh && null !== oh, null, Zh ? void 0 : "controller:menusSkipTutorial")
+         (0, vK.n)(aK)
+       }), (0, WK.m)("popup", null !== UK && void 0 !== UK ? UK : iK, sK, wK && null !== UK, null, rK ? void 0 : "controller:menusSkipTutorial")
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L78) · [Before (L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L78)

```diff
-       } = (0, oh.D)(), vh = Xh(bh, Bh);
+       } = (0, UK.C)(), VK = cK(wK, iK);
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L85) · [Before (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L85)

```diff
-           children: [(0, Wh.y)(bh, Bh) && (0, Th.jsx)(Zh.f, {
+           children: [(0, vK.C)(wK, iK) && (0, sK.jsx)(rK.h, {
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L88) · [Before (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L88)

```diff
-               null === kh || void 0 === kh || kh(), (0, Wh.v)(bh, Bh)
+               null === AK || void 0 === AK || AK(), (0, vK.y)(wK, iK)
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L91) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L91)

```diff
-           }), !Vh && (0, Th.jsx)(Zh.c, {
+           }), !aK && (0, sK.jsx)(rK.f, {
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L98` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L98) · [Before (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L98)

```diff
-           }), !vh && (0, Th.jsx)(Zh.f, {
+           }), !VK && (0, sK.jsx)(rK.h, {
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L101) · [Before (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L101)

```diff
-               (0, Wh.m)(bh)
+               (0, vK.n)(wK)
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L172` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L172) · [Before (L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L172)

```diff
-       } = (0, vh.d)({
+       } = (0, VK.e)({
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L232) · [Before (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L232)

```diff
-       }), (0, Rh.j)())
+       }), (0, QK.i)())
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L273` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L273) · [Before (L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L273)

```diff
-       }), (0, Rh.j)()) : null
+       }), (0, QK.i)()) : null
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L276) · [Before (L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L276)

```diff
-   65999: (hh, bh, Bh) => {
+   66027: (KK, wK, iK) => {
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L278-L281` → after: `L278-L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L278-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L278-L281) · [Before (L278-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L278-L281)

```diff
-       e: () => Rh,
-       f: () => xh,
-       j: () => vh,
-       l: () => Vh,
+       d: () => QK,
+       h: () => pK,
+       k: () => VK,
+       o: () => aK,
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L309` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L309) · [Before (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L309)

```diff
-   66548: (hh, bh, Bh) => {
+   66577: (KK, wK, iK) => {
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L311-L315` → after: `L311-L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L311-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L311-L315) · [Before (L311-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L311-L315)

```diff
-       d: () => vh,
-       h: () => Zh,
-       l: () => Oh,
-       n: () => Rh,
-       o: () => nh
+       b: () => VK,
+       c: () => rK,
+       e: () => XK,
+       i: () => QK,
+       k: () => WK
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L317-L318` → after: `L317-L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L317-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L317-L318) · [Before (L317-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L317-L318)

```diff
-     var xh = Bh(66557),
-       Vh = Bh(66008);
+     var pK = iK(66584),
+       aK = iK(66034);
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L336` → after: `L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L336) · [Before (L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L336)

```diff
-         let Oh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : xh.e;
+         let XK = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : pK.d;
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L385` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L385) · [Before (L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L385)

```diff
-           (0, Vh.i)(hh, bh, xh, Bh.size + .01, .12)
+           (0, aK.h)(KK, wK, pK, iK.size + .01, .12)
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L411` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L411) · [Before (L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L411)

```diff
-         (0, Vh.d)(hh, bh, Zh, Rh, Oh)
+         (0, aK.c)(KK, wK, rK, QK, XK)
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L426` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L426) · [Before (L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L426)

```diff
-   66564: (hh, bh, Bh) => {
+   66590: (KK, wK, iK) => {
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L432-L438` → after: `L432-L438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L432-L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L432-L438) · [Before (L432-L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L432-L438)

```diff
-     var kh = Bh(52),
-       Oh = Bh(4905),
-       vh = Bh(19),
-       Zh = Bh(1910),
-       Rh = Bh(2610),
-       nh = Bh(1467),
-       oh = Bh(1326),
+     var AK = iK(59),
+       XK = iK(5036),
+       VK = iK(26),
+       rK = iK(1966),
+       QK = iK(2722),
+       WK = iK(1496),
+       UK = iK(1340),
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L440-L447` → after: `L440-L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L440-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L440-L447) · [Before (L440-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L440-L447)

```diff
-       Th = Bh(2129),
-       Hh = Bh(43268),
-       th = Bh(42840),
-       fh = Bh(1835),
-       Xh = Bh(2802),
-       Kh = Bh(2607),
-       mh = Bh(6630),
-       wh = Bh(2374);
+       sK = iK(2190),
+       jK = iK(43278),
+       tK = iK(42830),
+       RK = iK(1884),
+       cK = iK(2908),
+       PK = iK(2720),
+       uK = iK(6750),
+       YK = iK(2477);
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L456` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L456) · [Before (L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L456)

```diff
-     var ih = Bh(23);
+     var IK = iK(29);
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L546` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L546) · [Before (L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L546)

```diff
-       return null !== (bh = dh.get(hh)) && void 0 !== bh ? bh : null
+       return null !== (wK = bK.get(KK)) && void 0 !== wK ? wK : null
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L612` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L612) · [Before (L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L612)

```diff
-           this.placement.start(hh), (0, Oh.l)()
+           this.placement.start(KK), (0, XK.k)()
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L624` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L624) · [Before (L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L624)

```diff
-         this.pages = Sh(bh, Bh), ih.i.OW(ah, this.pages, !0)
+         this.pages = JK(wK, iK), IK.m.OU(MK, this.pages, !0)
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L628` → after: `L628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L628) · [Before (L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L628)

```diff
-         this.openRequested = bh, this.pW()
+         this.openRequested = wK, this.wv()
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L632` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L632) · [Before (L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L632)

```diff
-         null === hh || vh.d.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, Th.t)() || (0, wh.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = hh, (0, Oh.H)()))
+         null === KK || VK.e.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, sK.s)() || (0, YK.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = KK, (0, XK.B)()))
```

#### 39. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L641` → after: `L641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L641) · [Before (L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L641)

```diff
-     var gh = Bh(1364);
+     var dK = iK(1368);
```

#### 40. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L651` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L651) · [Before (L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L651)

```diff
-         } = (0, vh.m)(["isTouchScreen"]),
+         } = (0, VK.t)(["isTouchScreen"]),
```

#### 41. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L654` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L654) · [Before (L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L654)

```diff
-         } = (0, nh.D)(),
+         } = (0, WK.C)(),
```

#### 42. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L657-L658` → after: `L657-L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L657-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L657-L658) · [Before (L657-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L657-L658)

```diff
-       return (0, kh.useEffect)((() => oh ? (0, Hh.d)(Fh) : void 0), [oh]), (0, mh.e)((hh => oh && hh.code === Fh && !hh.repeat && !(0, wh.isTypingInInput)()), (hh => {
-         (0, Th.T)(hh, !0, Oh.H)
+       return (0, AK.useEffect)((() => UK ? (0, jK.b)(fK) : void 0), [UK]), (0, uK.e)((KK => UK && KK.code === fK && !KK.repeat && !(0, YK.isTypingInInput)()), (KK => {
+         (0, sK.Y)(KK, !0, XK.B)
```

#### 43. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L669` → after: `L669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L669) · [Before (L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L669)

```diff
-             onClick: Oh.H,
+             onClick: XK.B,
```

#### 44. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L676` → after: `L676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L676) · [Before (L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L676)

```diff
-             }), Vh("plotsGame:journalButton"), !xh && (0, gh.jsx)(Kh.e, {
+             }), aK("plotsGame:journalButton"), !pK && (0, dK.jsx)(PK.c, {
```

#### 45. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L687) · [Before (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L687)

```diff
-     var qh = Bh(10287);
+     var oK = iK(10591);
```

#### 46. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L753` → after: `L753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L753) · [Before (L753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L753)

```diff
-         return `r${hh}|m${Number(bh)}`
+         return `r${KK}|m${Number(wK)}`
```

#### 47. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L787` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L787) · [Before (L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L787)

```diff
-         const [, fh, Xh] = null !== (Vh = jh.exec(Hh)) && void 0 !== Vh ? Vh : [], Kh = !0 === (null === (kh = Zh[Th]) || void 0 === kh ? void 0 : kh.connectedTexture) ? null === (Oh = yh.exec(Hh)) || void 0 === Oh ? void 0 : Oh[1] : void 0, mh = !0 === (null === (vh = Zh[Th]) || … [truncated]
+         const [, RK, cK] = null !== (aK = yK.exec(jK)) && void 0 !== aK ? aK : [], PK = !0 === (null === (AK = rK[sK]) || void 0 === AK ? void 0 : AK.connectedTexture) ? null === (XK = mK.exec(jK)) || void 0 === XK ? void 0 : XK[1] : void 0, uK = !0 === (null === (VK = rK[sK]) || … [truncated]
```

#### 48. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L790-L791` → after: `L790-L791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L790-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L790-L791) · [Before (L790-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L790-L791)

```diff
-           const [, hh, Vh] = mh, kh = `${Th}|${hh}`, Oh = Zh[Th], vh = null !== (wh = Zh[kh]) && void 0 !== wh ? wh : Oh.rootMetaDesc === kh ? Oh : void 0, oh = void 0 === vh ? void 0 : Zh[this.mapBlockId(vh, bh, Bh, xh)], Wh = null === oh || void 0 === oh ? void 0 : oh.name;
-           th = null !== (lh = null === (Ch = Zh[`${void 0===Wh||Wh.includes("|meta|")?Wh:`${Wh}|meta|rot1`}|conn|${Ph(Vh,Rh,xh)}`]) || void 0 === Ch ? void 0 : Ch.id) && void 0 !== lh ? lh : nh
+           const [, KK, aK] = uK, AK = `${sK}|${KK}`, XK = rK[sK], VK = null !== (YK = rK[AK]) && void 0 !== YK ? YK : XK.rootMetaDesc === AK ? XK : void 0, UK = void 0 === VK ? void 0 : rK[this.mapBlockId(VK, wK, iK, pK)], vK = null === UK || void 0 === UK ? void 0 : UK.name;
+           tK = null !== (qK = null === (gK = rK[`${void 0===vK||vK.includes("|meta|")?vK:`${vK}|meta|rot1`}|conn|${TK(aK,QK,pK)}`]) || void 0 === gK ? void 0 : gK.id) && void 0 !== qK ? qK : WK
```

#### 49. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L796-L797` → after: `L796-L797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L796-L797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L796-L797) · [Before (L796-L797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L796-L797)

```diff
-             const Oh = hh => (Number(xh) + Bh) % 2 === 0 ? hh : "x" === hh ? "z" : "x",
-               [, vh, Zh] = null !== (Vh = Eh.exec(bh)) && void 0 !== Vh ? Vh : [];
+             const XK = KK => (Number(pK) + iK) % 2 === 0 ? KK : "x" === KK ? "z" : "x",
+               [, VK, rK] = null !== (aK = nK.exec(wK)) && void 0 !== aK ? aK : [];
```

#### 50. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L800` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L800) · [Before (L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L800)

```diff
-                 Vh = null !== Zh && void 0 !== Zh ? Zh : hb(vh),
+                 aK = null !== rK && void 0 !== rK ? rK : Kw(VK),
```

#### 51. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L802` → after: `L802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L802) · [Before (L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L802)

```diff
-               return `${hh}|meta|arms|${bh}${kh===hb(bh)?"":`|${kh}`}`
+               return `${KK}|meta|arms|${wK}${AK===Kw(wK)?"":`|${AK}`}`
```

#### 52. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L804-L806` → after: `L804-L806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L804-L806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L804-L806) · [Before (L804-L806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L804-L806)

```diff
-             const [, Rh = "z", nh] = null !== (kh = Mh.exec(bh)) && void 0 !== kh ? kh : [], oh = Oh(Rh);
-             if (Ah.test(hh)) return "z" === oh ? hh : `${hh}|meta|x`;
-             const Wh = null !== nh && void 0 !== nh ? nh : uh[Rh],
+             const [, QK = "z", WK] = null !== (AK = lK.exec(wK)) && void 0 !== AK ? AK : [], UK = XK(QK);
+             if (kK.test(KK)) return "z" === UK ? KK : `${KK}|meta|x`;
+             const vK = null !== WK && void 0 !== WK ? WK : BK[QK],
```

#### 53. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L808-L809` → after: `L808-L809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L808-L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L808-L809) · [Before (L808-L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L808-L809)

```diff
-             return "z" === oh && Th === uh.z ? hh : `${hh}|meta|${oh}|${""===Th?"none":Th}`
-           }(Th, Hh, Rh, xh)]) || void 0 === Yh ? void 0 : Yh.id) && void 0 !== ih ? ih : nh
+             return "z" === UK && sK === BK.z ? KK : `${KK}|meta|${UK}|${""===sK?"none":sK}`
+           }(sK, jK, QK, pK)]) || void 0 === LK ? void 0 : LK.id) && void 0 !== IK ? IK : WK
```

#### 54. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L812` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L812) · [Before (L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L812)

```diff
-           th = null !== (Qh = null === (Lh = Zh[`${Th}|meta|conn|${Ph(Kh,Rh,xh)}`]) || void 0 === Lh ? void 0 : Lh.id) && void 0 !== Qh ? Qh : nh
+           tK = null !== (HK = null === (hK = rK[`${sK}|meta|conn|${TK(PK,QK,pK)}`]) || void 0 === hK ? void 0 : hK.id) && void 0 !== HK ? HK : WK
```

#### 55. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L815` → after: `L815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L815) · [Before (L815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L815)

```diff
-           th = null !== (ph = null === (dh = Zh[`${Th}|meta|${[Dh.split("").filter(((hh,bh)=>fh.split("").some((hh=>{const Bh=Dh.indexOf(hh);return((xh?3-Bh:Bh)+Rh)%4===bh})))).join(""),Xh].filter(Boolean).join("|")}`]) || void 0 === dh ? void 0 : dh.id) && void 0 !== ph ? ph : n … [truncated]
+           tK = null !== (NK = null === (bK = rK[`${sK}|meta|${[xK.split("").filter(((KK,wK)=>RK.split("").some((KK=>{const iK=xK.indexOf(KK);return((pK?3-iK:iK)+QK)%4===wK})))).join(""),cK].filter(Boolean).join("|")}`]) || void 0 === bK ? void 0 : bK.id) && void 0 !== NK ? NK : W … [truncated]
```

#### 56. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L820-L821` → after: `L820-L821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L820-L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L820-L821) · [Before (L820-L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L820-L821)

```diff
-           let bh = Hh.replace(`rot${Wh}`, `rot${hh}`);
-           xh && oh.stairsCorner && (bh = bh.replace(/(Left|Right)$/, (hh => "Left" === hh ? "Right" : "Left"))), xh && "Chest" === Th && (bh = bh.replace(/\|(left|right)$/, ((hh, bh) => "left" === bh ? "|right" : "|left"))), xh && "door" === (null === (Ih = Zh[Th]) || void 0 ===  … [truncated]
+           let wK = jK.replace(`rot${vK}`, `rot${KK}`);
+           pK && UK.stairsCorner && (wK = wK.replace(/(Left|Right)$/, (KK => "Left" === KK ? "Right" : "Left"))), pK && "Chest" === sK && (wK = wK.replace(/\|(left|right)$/, ((KK, wK) => "left" === wK ? "|right" : "|left"))), pK && "door" === (null === (CK = rK[sK]) || void 0 ===  … [truncated]
```

#### 57. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L825` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L825) · [Before (L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L825)

```diff
-             bh = `${Vh[1]}|${hh.join("")}`
+             wK = `${aK[1]}|${KK.join("")}`
```

#### 58. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L827-L828` → after: `L827-L828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L827-L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L827-L828) · [Before (L827-L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L827-L828)

```diff
-           const kh = `${Th}|${bh}`;
-           if (th = null !== (Jh = null === (Sh = Zh[kh]) || void 0 === Sh ? void 0 : Sh.id) && void 0 !== Jh ? Jh : null, null === th) {
+           const AK = `${sK}|${wK}`;
+           if (tK = null !== (DK = null === (JK = rK[AK]) || void 0 === JK ? void 0 : JK.id) && void 0 !== DK ? DK : null, null === tK) {
```

#### 59. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L842-L843` → after: `L842-L843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L842-L843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L842-L843) · [Before (L842-L843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L842-L843)

```diff
-       const kh = Vh ? bh : hh;
-       return null === xh ? kh : xh - kh
+       const AK = aK ? wK : KK;
+       return null === pK ? AK : pK - AK
```

#### 60. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L851-L852` → after: `L851-L852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L851-L852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L851-L852) · [Before (L851-L852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L851-L852)

```diff
-       const kh = Vh ? hh : bh;
-       return null === xh ? kh : xh - kh
+       const AK = aK ? KK : wK;
+       return null === pK ? AK : pK - AK
```

#### 61. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L919` → after: `L919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L919) · [Before (L919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L919)

```diff
-       const Bh = `${hh}|${bh}`;
+       const iK = `${KK}|${wK}`;
```

#### 62. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L943` → after: `L943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L943) · [Before (L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L943)

```diff
-               throw new Error(`Invalid rotation: ${hh}`)
+               throw new Error(`Invalid rotation: ${KK}`)
```

#### 63. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L950` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L950) · [Before (L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L950)

```diff
-         }(bh, Zh, Rh), oh = Bb.for(qh.l), Wh = kh.map((hh => (0, qh.i)(oh.turnBlockId((0, qh.o)(hh), bh, !1)))), Th = [];
+         }(wK, rK, QK), UK = iw.for(oK.k), vK = AK.map((KK => (0, oK.h)(UK.turnBlockId((0, oK.n)(KK), wK, !1)))), sK = [];
```

#### 64. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L984` → after: `L984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L984) · [Before (L984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L984)

```diff
-             xh[bh[1]] = (null !== (Bh = xh[bh[1]]) && void 0 !== Bh ? Bh : 0) + 1
+             pK[wK[1]] = (null !== (iK = pK[wK[1]]) && void 0 !== iK ? iK : 0) + 1
```

#### 65. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1005` → after: `L1005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1005) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1005) · [Before (L1005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1005)

```diff
-         this.shown = hh, this.topOpen = 0, null === hh && this.OW(null)
+         this.shown = KK, this.topOpen = 0, null === KK && this.OU(null)
```

#### 66. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1009` → after: `L1009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1009) · [Before (L1009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1009)

```diff
-         null !== xh && (hh >= bh && (this.topOpen = Bh), this.OW(nb(xh.id, bh - xh.y, hh >= bh ? Bh : this.topOpen + Bh)))
+         null !== pK && (KK >= wK && (this.topOpen = iK), this.OU(Ww(pK.id, wK - pK.y, KK >= wK ? iK : this.topOpen + iK)))
```

#### 67. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1013` → after: `L1013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1013) · [Before (L1013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1013)

```diff
-         (null === hh || void 0 === hh ? void 0 : hh.id) === (null === bh || void 0 === bh ? void 0 : bh.id) && (null === hh || void 0 === hh ? void 0 : hh.filled) === (null === bh || void 0 === bh ? void 0 : bh.filled) && (null === hh || void 0 === hh ? void 0 : hh.total) === (nu … [truncated]
+         (null === KK || void 0 === KK ? void 0 : KK.id) === (null === wK || void 0 === wK ? void 0 : wK.id) && (null === KK || void 0 === KK ? void 0 : KK.filled) === (null === wK || void 0 === wK ? void 0 : wK.filled) && (null === KK || void 0 === KK ? void 0 : KK.total) === (nu … [truncated]
```

#### 68. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1027` → after: `L1027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1027) · [Before (L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1027)

```diff
-         this.plot = hh, ih.i.OW(Wb, hh, !0)
+         this.plot = KK, IK.m.OU(vw, KK, !0)
```

#### 69. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1033` → after: `L1033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1033) · [Before (L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1033)

```diff
-         this.guide = hh, ih.i.OW(Tb, hh, !0)
+         this.guide = KK, IK.m.OU(sw, KK, !0)
```

#### 70. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1036` → after: `L1036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1036) · [Before (L1036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1036)

```diff
-         ih.i.OW(Hb, void 0, !0)
+         IK.m.OU(jw, void 0, !0)
```

#### 71. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1039-L1042` → after: `L1039-L1042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1039-L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1039-L1042) · [Before (L1039-L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1039-L1042)

```diff
-     var fb = Bh(1559),
-       Xb = Bh(66485),
-       Kb = Bh(39538),
-       mb = Bh(1943);
+     var Rw = iK(1591),
+       Pw = iK(66519),
+       uw = iK(39565),
+       Yw = iK(1998);
```

#### 72. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1051` → after: `L1051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1051) · [Before (L1051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1051)

```diff
-       } = (0, nh.D)();
+       } = (0, WK.C)();
```

#### 73. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1055` → after: `L1055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1055) · [Before (L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1055)

```diff
-         ...(0, mb.f)(bh, "pointerup"),
+         ...(0, Yw.g)(wK, "pointerup"),
```

#### 74. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1069-L1070` → after: `L1069-L1070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1069-L1070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1069-L1070) · [Before (L1069-L1070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1069-L1070)

```diff
-       } = (0, nh.D)(), vh = (0, kh.useRef)(bh);
-       return vh.current = bh, (0, fb.t)("popup", vh, null === xh ? null : xh.onSkip, null !== xh, null, "controller:menusSkipTutorial"), (0, gh.jsxs)(Kb.e, {
+       } = (0, WK.C)(), VK = (0, AK.useRef)(wK);
+       return VK.current = wK, (0, Rw.m)("popup", VK, null === pK ? null : pK.onSkip, null !== pK, null, "controller:menusSkipTutorial"), (0, dK.jsxs)(uw.h, {
```

#### 75. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1141` → after: `L1141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1141) · [Before (L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1141)

```diff
-               transform: `scaleX(${xh/Bh})`
+               transform: `scaleX(${pK/iK})`
```

#### 76. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1158` → after: `L1158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1158) · [Before (L1158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1158)

```diff
-       } = (0, nh.D)(), {
+       } = (0, WK.C)(), {
```

#### 77. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1160` → after: `L1160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1160) · [Before (L1160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1160)

```diff
-       } = (0, vh.m)(["isTouchScreen"]), kh = bh.filled < 5;
+       } = (0, VK.t)(["isTouchScreen"]), AK = wK.filled < 5;
```

#### 78. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1205-L1210` → after: `L1205-L1210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1205-L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1205-L1210) · [Before (L1205-L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1205-L1210)

```diff
-     var pb = Bh(1334),
-       db = Bh(1342),
-       Ib = Bh(1578),
-       Jb = Bh(5972),
-       Sb = Bh(45790),
-       ab = Bh(10314);
+     var bw = iK(1342),
+       Cw = iK(1353),
+       Dw = iK(1610),
+       Jw = iK(6118),
+       Mw = iK(45804),
+       Ow = iK(10634);
```

#### 79. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1219-L1221` → after: `L1219-L1221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1219-L1221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1219-L1221) · [Before (L1219-L1221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1219-L1221)

```diff
-     var gb = Bh(10330),
-       Fb = Bh(65994),
-       sb = Bh(10324);
+     var fw = iK(10649),
+       ew = iK(66025),
+       ow = iK(10646);
```

#### 80. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1247` → after: `L1247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1247) · [Before (L1247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1247)

```diff
-     var eb = Bh(10360);
+     var Sw = iK(10678);
```

#### 81. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1250` → after: `L1250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1250) · [Before (L1250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1250)

```diff
-       return bh < eb.j || bh >= eb.j + eb.n || Math.floor(hh / eb.q) === Math.floor(xh / eb.q) && Math.floor(Bh / eb.q) === Math.floor(Vh / eb.q)
+       return wK < Sw.i || wK >= Sw.i + Sw.l || Math.floor(KK / Sw.q) === Math.floor(pK / Sw.q) && Math.floor(iK / Sw.q) === Math.floor(aK / Sw.q)
```

#### 82. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1254-L1256` → after: `L1254-L1256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1254-L1256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1254-L1256) · [Before (L1254-L1256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1254-L1256)

```diff
-       rb = new Set(eb.D),
-       Ub = new Set([...eb.D, "Belt Loader", "Fast Loader", Pb]),
-       Ab = new Set(eb.p),
+       Ew = new Set(Sw.x),
+       kw = new Set([...Sw.x, "Belt Loader", "Fast Loader", Gw]),
+       lw = new Set(Sw.m),
```

#### 83. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1268` → after: `L1268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1268) · [Before (L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1268)

```diff
-       return null !== (bh = null === (Bh = qh.l[hh]) || void 0 === Bh ? void 0 : Bh.meta.rootName) && void 0 !== bh ? bh : ""
+       return null !== (wK = null === (iK = oK.k[KK]) || void 0 === iK ? void 0 : iK.meta.rootName) && void 0 !== wK ? wK : ""
```

#### 84. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1272` → after: `L1272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1272) · [Before (L1272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1272)

```diff
-       return Eb(hh) === eb.e && (0, eb.M)(qh.l[hh].name)
+       return Bw(KK) === Sw.e && (0, Sw.H)(oK.k[KK].name)
```

#### 85. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1274-L1275` → after: `L1274-L1275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1274-L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1274-L1275) · [Before (L1274-L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1274-L1275)

```diff
-     var hB = Bh(10316),
-       bB = Bh(10338);
+     var wi = iK(10639),
+       ii = iK(10664);
```

#### 86. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1285-L1288` → after: `L1285-L1288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1285-L1288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1285-L1288) · [Before (L1285-L1288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1285-L1288)

```diff
-       const xh = null === (bh = qh.l[hh]) || void 0 === bh ? void 0 : bh.meta;
-       return (null === xh || void 0 === xh ? void 0 : xh.rootName) !== bB.k ? null : {
-         rot: null !== (Bh = xh.rot) && void 0 !== Bh ? Bh : 1,
-         half: (0, bB.e)(xh.rootName, xh.metaStr)
+       const pK = null === (wK = oK.k[KK]) || void 0 === wK ? void 0 : wK.meta;
+       return (null === pK || void 0 === pK ? void 0 : pK.rootName) !== ii.p ? null : {
+         rot: null !== (iK = pK.rot) && void 0 !== iK ? iK : 1,
+         half: (0, ii.h)(pK.rootName, pK.metaStr)
```

#### 87. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1297` → after: `L1297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1297) · [Before (L1297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1297)

```diff
-       return null !== bh ? (0, bB.b)(bB.k, hh, bh) : 1 === hh ? bB.k : `${bB.k}|meta|rot${hh}`
+       return null !== wK ? (0, ii.d)(ii.p, KK, wK) : 1 === KK ? ii.p : `${ii.p}|meta|rot${KK}`
```

#### 88. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1305-L1306` → after: `L1305-L1306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1305-L1306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1305-L1306) · [Before (L1305-L1306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1305-L1306)

```diff
-       const [vh, Zh] = (0, bB.g)(kh, Oh), Rh = VB(hh, bh + vh, Bh, xh + Zh);
-       return null !== Rh && Rh.rot === kh && Rh.half === bB.n[Oh]
+       const [VK, rK] = (0, ii.l)(AK, XK), QK = Xi(KK, wK + VK, iK, pK + rK);
+       return null !== QK && QK.rot === AK && QK.half === ii.q[XK]
```

#### 89. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1312-L1314` → after: `L1312-L1314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1312-L1314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1312-L1314) · [Before (L1312-L1314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1312-L1314)

```diff
-     var ZB = Bh(10384),
-       RB = Bh(65987),
-       nB = Bh(10393);
+     var Wi = iK(10703),
+       Ui = iK(66017),
+       vi = iK(10708);
```

#### 90. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1319-L1320` → after: `L1319-L1320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1319-L1320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1319-L1320) · [Before (L1319-L1320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1319-L1320)

```diff
-         return bh === nB.j || void 0 === (0, RB.u)(hh) || (0, RB.g)(hh) === (0, nB.N)(bh)
-       }(hh, bh) : !xh || void 0 === (0, RB.u)(hh) || bh === nB.j)
+         return wK === vi.j || void 0 === (0, Ui.v)(KK) || (0, Ui.e)(KK) === (0, vi.B)(wK)
+       }(KK, wK) : !pK || void 0 === (0, Ui.v)(KK) || wK === vi.j)
```

#### 91. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1326` → after: `L1326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1326) · [Before (L1326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1326)

```diff
-         const [Zh, Rh, nh] = ZB.g[vh], oh = hh(bh + Zh, Bh + Rh, xh + nh), Wh = (0, RB.l)(oh);
+         const [rK, QK, WK] = Wi.i[VK], UK = KK(wK + rK, iK + QK, pK + WK), vK = (0, Ui.k)(UK);
```

#### 92. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1329-L1330` → after: `L1329-L1330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1329-L1330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1329-L1330) · [Before (L1329-L1330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1329-L1330)

```diff
-           Hh = Wh === nB.j ? (0, RB.m)(oh) : (0, nB.G)(Wh, 0),
-           th = Wh === nB.j || void 0 === (0, RB.u)(oh) || 0 !== ((0, RB.g)(oh) & Th),
+           jK = vK === vi.j ? (0, Ui.l)(UK) : (0, vi.x)(vK, 0),
+           tK = vK === vi.j || void 0 === (0, Ui.v)(UK) || 0 !== ((0, Ui.e)(UK) & sK),
```

#### 93. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1347-L1348` → after: `L1347-L1348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1347-L1348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1347-L1348) · [Before (L1347-L1348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1347-L1348)

```diff
-       const kh = (0, RB.g)(Vh),
-         Oh = (0, RB.k)(Vh);
+       const AK = (0, Ui.e)(aK),
+         XK = (0, Ui.h)(aK);
```

#### 94. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1351` → after: `L1351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1351) · [Before (L1351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1351)

```diff
-       return ZB.g.forEach(((kh, Zh) => {
+       return Wi.i.forEach(((AK, rK) => {
```

#### 95. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1355` → after: `L1355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1355) · [Before (L1355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1355)

```diff
-         (0, RB.y)(Wh, Vh) || function(hh, bh, Bh) {
+         (0, Ui.A)(vK, aK) || function(KK, wK, iK) {
```

#### 96. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1357` → after: `L1357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1357) · [Before (L1357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1357)

```diff
-           return 0 === (nB.n & 1 << Bh) && void 0 !== xh && (0, RB.n)(bh) === xh && 0 !== ((0, RB.m)(bh) & 1 << (0, ZB.o)(Bh))
+           return 0 === (vi.k & 1 << iK) && void 0 !== pK && (0, Ui.n)(wK) === pK && 0 !== ((0, Ui.l)(wK) & 1 << (0, Wi.o)(iK))
```

#### 97. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1359` → after: `L1359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1359) · [Before (L1359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1359)

```diff
-       })), vh === kh ? Vh : (0, RB.v)(Vh, vh)
+       })), VK === AK ? aK : (0, Ui.y)(aK, VK)
```

#### 98. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1361-L1362` → after: `L1361-L1362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1361-L1362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1361-L1362) · [Before (L1361-L1362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1361-L1362)

```diff
-     var fB = Bh(66213),
-       XB = Bh(6719);
+     var Pi = iK(66235),
+       ui = iK(6848);
```

#### 99. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1365` → after: `L1365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1365) · [Before (L1365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1365)

```diff
-       const bh = qh.l[hh];
+       const wK = oK.k[KK];
```

#### 100. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1373` → after: `L1373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1373) · [Before (L1373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1373)

```diff
-       return "door" !== qh.l[Bh].model || Bh.startsWith("_") || null === xh || null === Vh ? null : {
+       return "door" !== oK.k[iK].model || iK.startsWith("_") || null === pK || null === aK ? null : {
```

#### 101. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1377` → after: `L1377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1377) · [Before (L1377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1377)

```diff
-         hingeRight: (0, XB.h)(kh)
+         hingeRight: (0, ui.i)(AK)
```

#### 102. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1388` → after: `L1388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1388) · [Before (L1388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1388)

```diff
-       return Vh ? (0, qh.o)((0, XB.m)(bh, Bh, xh)) : 1 !== Bh || xh ? (0, qh.o)(`${bh}|meta|rot${Bh}|${xh?"open":"closed"}`) : (0, qh.o)(bh)
+       return aK ? (0, oK.n)((0, ui.m)(wK, iK, pK)) : 1 !== iK || pK ? (0, oK.n)(`${wK}|meta|rot${iK}|${pK?"open":"closed"}`) : (0, oK.n)(wK)
```

#### 103. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1396` → after: `L1396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1396) · [Before (L1396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1396)

```diff
-         return "Stairs" === (null === (bh = qh.l[hh]) || void 0 === bh ? void 0 : bh.model)
+         return "Stairs" === (null === (wK = oK.k[KK]) || void 0 === wK ? void 0 : wK.model)
```

#### 104. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1404-L1405` → after: `L1404-L1405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1404-L1405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1404-L1405) · [Before (L1404-L1405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1404-L1405)

```diff
-           vh = kh.half === sb.b.top ? "top" : "bot";
-         return (0, qh.o)(`${qh.l[Vh].meta.rootName}|meta|rot${kh.rot}|${vh}${null===Oh?"":`|${Oh}`}`)
+           VK = AK.half === ow.c.top ? "top" : "bot";
+         return (0, oK.n)(`${oK.k[aK].meta.rootName}|meta|rot${AK.rot}|${VK}${null===XK?"":`|${XK}`}`)
```

#### 105. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1411` → after: `L1411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1411) · [Before (L1411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1411)

```diff
-         } = qh.l[hh].meta;
+         } = oK.k[KK].meta;
```

#### 106. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1446` → after: `L1446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1446) · [Before (L1446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1446)

```diff
-         this.reshapeOffsets = Nb, this.rootIds = new Set(ab.j.map((hh => (0, qh.o)(hh))))
+         this.reshapeOffsets = dw, this.rootIds = new Set(Ow.g.map((KK => (0, oK.n)(KK))))
```

#### 107. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1450` → after: `L1450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1450) · [Before (L1450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1450)

```diff
-         const Bh = null === (bh = qh.l[hh]) || void 0 === bh ? void 0 : bh.meta;
+         const iK = null === (wK = oK.k[KK]) || void 0 === wK ? void 0 : wK.meta;
```

#### 108. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1457` → after: `L1457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1457) · [Before (L1457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1457)

```diff
-         return qh.l[hh].meta.rootName === ab.o ? null : ab.o
+         return oK.k[KK].meta.rootName === Ow.i ? null : Ow.i
```

#### 109. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1464` → after: `L1464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1464) · [Before (L1464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1464)

```diff
-         } = qh.l[Vh].meta;
+         } = oK.k[aK].meta;
```

#### 110. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1466` → after: `L1466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1466) · [Before (L1466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1466)

```diff
-         return ab.y[vh].forEach(((Vh, Oh) => {
+         return Ow.s[VK].forEach(((aK, XK) => {
```

#### 111. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1469` → after: `L1469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1469) · [Before (L1469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1469)

```diff
-           const Th = null === (Rh = qh.l[hh(bh + nh, Bh + oh, xh + Wh)]) || void 0 === Rh ? void 0 : Rh.meta;
+           const sK = null === (QK = oK.k[KK(wK + WK, iK + UK, pK + vK)]) || void 0 === QK ? void 0 : QK.meta;
```

#### 112. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1471` → after: `L1471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1471) · [Before (L1471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1471)

```diff
-         })), (0, qh.o)((0, ab.f)(Oh, vh, Zh))
+         })), (0, oK.n)((0, Ow.f)(XK, VK, rK))
```

#### 113. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1473` → after: `L1473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1473) · [Before (L1473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1473)

```diff
-     }, ...gb.d.map((hh => new Fb.e(hh))), new class {
+     }, ...fw.d.map((KK => new ew.b(KK))), new class {
```

#### 114. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1489-L1490` → after: `L1489-L1490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1489-L1490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1489-L1490) · [Before (L1489-L1490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1489-L1490)

```diff
-         } = qh.l[Vh].meta;
-         return Oh === eb.e ? kh ? Vh : function(hh, bh, Bh, xh, Vh) {
+         } = oK.k[aK].meta;
+         return XK === Sw.e ? AK ? aK : function(KK, wK, iK, pK, aK) {
```

#### 115. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1492` → after: `L1492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1492) · [Before (L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1492)

```diff
-           for (let vh = 1; vh <= eb.A; vh++) {
+           for (let VK = 1; VK <= Sw.w; VK++) {
```

#### 116. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1494` → after: `L1494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1494) · [Before (L1494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1494)

```diff
-             if (Eb(nh) === eb.e && qh.l[nh].meta.rot === Vh && Gb(bh, Bh, xh, Zh, Rh)) return (0, qh.o)((0, eb.V)(Vh, !ub(nh)))
+             if (Bw(WK) === Sw.e && oK.k[WK].meta.rot === aK && mw(wK, iK, pK, rK, QK)) return (0, oK.n)((0, Sw.Q)(aK, !Ki(WK)))
```

#### 117. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1496-L1497` → after: `L1496-L1497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1496-L1497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1496-L1497) · [Before (L1496-L1497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1496-L1497)

```diff
-           return (0, qh.o)((0, eb.V)(Vh, !1))
-         }(hh, bh, Bh, xh, vh) : (0, qh.o)((0, eb.E)(Oh, vh, function(hh, bh, Bh, xh, Vh) {
+           return (0, oK.n)((0, Sw.Q)(aK, !1))
+         }(KK, wK, iK, pK, VK) : (0, oK.n)((0, Sw.z)(XK, VK, function(KK, wK, iK, pK, aK) {
```

#### 118. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1500` → after: `L1500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1500) · [Before (L1500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1500)

```diff
-             const Vh = null === (xh = qh.l[hh]) || void 0 === xh ? void 0 : xh.meta;
+             const aK = null === (pK = oK.k[KK]) || void 0 === pK ? void 0 : pK.meta;
```

#### 119. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1508-L1509` → after: `L1508-L1509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1508-L1509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1508-L1509) · [Before (L1508-L1509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1508-L1509)

```diff
-             const Rh = qh.l[hh].name;
-             return (kh === yb ? (0, eb.R)(Rh, vh, Zh) : kh === Pb ? [(0, eb.G)(Rh, vh, Zh)] : []).some((hh => {
+             const QK = oK.k[KK].name;
+             return (AK === Tw ? (0, Sw.O)(QK, VK, rK) : AK === Gw ? [(0, Sw.C)(QK, VK, rK)] : []).some((KK => {
```

#### 120. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1513` → after: `L1513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1513) · [Before (L1513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1513)

```diff
-           }(hh(bh + Vh, Bh, xh + kh), Vh, kh), Zh = hh(bh - kh, Bh, xh - Oh), Rh = Eb(Zh) === yb && qh.l[Zh].meta.rot === Vh, nh = 1 === eb.b[Eb(hh(bh, Bh - 1, xh))] || -1 === eb.b[Eb(hh(bh, Bh + 1, xh))];
+           }(KK(wK + aK, iK, pK + AK), aK, AK), rK = KK(wK - AK, iK, pK - XK), QK = Bw(rK) === Tw && oK.k[rK].meta.rot === aK, WK = 1 === Sw.b[Bw(KK(wK, iK - 1, pK))] || -1 === Sw.b[Bw(KK(wK, iK + 1, pK))];
```

#### 121. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1523` → after: `L1523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1523) · [Before (L1523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1523)

```diff
-         this.reshapeOffsets = BB, this.rootId = (0, qh.o)(bB.k)
+         this.reshapeOffsets = ai, this.rootId = (0, oK.n)(ii.p)
```

#### 122. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1527` → after: `L1527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1527) · [Before (L1527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1527)

```diff
-         return (null === (bh = qh.l[hh]) || void 0 === bh ? void 0 : bh.meta.rootId) === this.rootId
+         return (null === (wK = oK.k[KK]) || void 0 === wK ? void 0 : wK.meta.rootId) === this.rootId
```

#### 123. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1534` → after: `L1534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1534) · [Before (L1534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1534)

```diff
-         return kh ? (0, qh.o)(kB(vh.rot, this.reshapedHalf(hh, bh, Bh, xh, vh))) : (0, qh.o)(kB(vh.rot, Oh ? null : this.placedHalf(hh, bh, Bh, xh, vh.rot)))
+         return AK ? (0, oK.n)(Vi(VK.rot, this.reshapedHalf(KK, wK, iK, pK, VK))) : (0, oK.n)(Vi(VK.rot, XK ? null : this.placedHalf(KK, wK, iK, pK, VK.rot)))
```

#### 124. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1537` → after: `L1537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1537) · [Before (L1537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1537)

```diff
-         const [kh, Oh] = hB.b[Vh];
+         const [AK, XK] = wi.d[aK];
```

#### 125. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1552-L1553` → after: `L1552-L1553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1552-L1553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1552-L1553) · [Before (L1552-L1553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1552-L1553)

```diff
-           const [Oh, vh] = (0, bB.g)(Vh.rot, kh), Zh = VB(hh, bh + Oh, Bh, xh + vh);
-           if (null !== Zh && Zh.rot === Vh.rot && Zh.half === bB.n[kh]) return kh
+           const [XK, VK] = (0, ii.l)(aK.rot, AK), rK = Xi(KK, wK + XK, iK, pK + VK);
+           if (null !== rK && rK.rot === aK.rot && rK.half === ii.q[AK]) return AK
```

#### 126. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1559` → after: `L1559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1559) · [Before (L1559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1559)

```diff
-         this.reshapeOffsets = ZB.g
+         this.reshapeOffsets = Wi.i
```

#### 127. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1562` → after: `L1562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1562) · [Before (L1562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1562)

```diff
-         return void 0 !== (0, RB.u)(hh) || 0 !== (0, RB.l)(hh)
+         return void 0 !== (0, Ui.v)(KK) || 0 !== (0, Ui.k)(KK)
```

#### 128. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1568` → after: `L1568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1568) · [Before (L1568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1568)

```diff
-         if (WB(Vh, (0, RB.l)(Vh), kh, Oh)) return kh && void 0 !== vh && ! function(hh, bh, Bh, xh) {
+         if (ji(aK, (0, Ui.k)(aK), AK, XK)) return AK && void 0 !== VK && ! function(KK, wK, iK, pK) {
```

#### 129. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1575` → after: `L1575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1575) · [Before (L1575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1575)

```diff
-         }(vh, bh, Bh, xh) ? Vh : this.standingPane(hh, bh, Bh, xh, Vh, kh, vh);
+         }(VK, wK, iK, pK) ? aK : this.standingPane(KK, wK, iK, pK, aK, AK, VK);
```

#### 130. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1578` → after: `L1578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1578) · [Before (L1578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1578)

```diff
-         return (0, RB.v)(Vh, Oh ? Zh : Zh | (0, RB.k)(Vh))
+         return (0, Ui.y)(aK, XK ? rK : rK | (0, Ui.h)(aK))
```

#### 131. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1583-L1585` → after: `L1583-L1585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1583-L1585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1583-L1585) · [Before (L1583-L1585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1583-L1585)

```diff
-         const Zh = void 0 === (0, RB.u)(Vh),
-           Rh = (0, RB.l)(Vh),
-           nh = 0 === Rh ? 0 : Rh === nB.j ? (0, RB.m)(Vh) : (0, nB.G)(Rh, 0),
+         const rK = void 0 === (0, Ui.v)(aK),
+           QK = (0, Ui.k)(aK),
+           WK = 0 === QK ? 0 : QK === vi.j ? (0, Ui.l)(aK) : (0, vi.x)(QK, 0),
```

#### 132. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1587-L1588` → after: `L1587-L1588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1587-L1588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1587-L1588) · [Before (L1587-L1588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1587-L1588)

```diff
-             const Zh = (0, RB.q)(Vh),
-               Rh = void 0 === Zh ? 0 : (0, nB.G)(Zh, 0);
+             const rK = (0, Ui.o)(aK),
+               QK = void 0 === rK ? 0 : (0, vi.x)(rK, 0);
```

#### 133. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1592` → after: `L1592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1592) · [Before (L1592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1592)

```diff
-               return null !== (Vh = null === (kh = HB(vh, bh, Bh, xh)) || void 0 === kh ? void 0 : kh.fromBlock) && void 0 !== Vh ? Vh : hh(bh, Bh, xh)
+               return null !== (aK = null === (AK = Ri(VK, wK, iK, pK)) || void 0 === AK ? void 0 : AK.fromBlock) && void 0 !== aK ? aK : KK(wK, iK, pK)
```

#### 134. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1594` → after: `L1594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1594) · [Before (L1594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1594)

```diff
-             return (nh & Rh) === Rh ? nh & ~Oh : 0
+             return (WK & QK) === QK ? WK & ~XK : 0
```

#### 135. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1601-L1602` → after: `L1601-L1602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1601-L1602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1601-L1602) · [Before (L1601-L1602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1601-L1602)

```diff
-           } = (0, nB.X)((0, RB.q)(Vh), Wh, function(hh) {
-             return (0, RB.l)(hh) === nB.j ? (0, RB.m)(hh) : 0
+           } = (0, vi.N)((0, Ui.o)(aK), vK, function(KK) {
+             return (0, Ui.k)(KK) === vi.j ? (0, Ui.l)(KK) : 0
```

#### 136. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1607-L1608` → after: `L1607-L1608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1607-L1608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1607-L1608) · [Before (L1607-L1608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1607-L1608)

```diff
-               const [vh, Zh, Rh] = ZB.g[Oh], nh = hh(bh + vh, Bh + Zh, xh + Rh), oh = (0, RB.l)(nh);
-               0 !== oh && (0 === ((oh === nB.j ? (0, RB.m)(nh) : (0, nB.G)(oh, 0)) & 1 << (1 ^ Oh)) && (kh |= 1 << Oh))
+               const [VK, rK, QK] = Wi.i[XK], WK = KK(wK + VK, iK + rK, pK + QK), UK = (0, Ui.k)(WK);
+               0 !== UK && (0 === ((UK === vi.j ? (0, Ui.l)(WK) : (0, vi.x)(UK, 0)) & 1 << (1 ^ XK)) && (AK |= 1 << XK))
```

#### 137. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1612-L1615` → after: `L1612-L1615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1612-L1615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1612-L1615) · [Before (L1612-L1615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1612-L1615)

```diff
-           fh = Zh ? 0 : kh ? (0, RB.g)(Vh) & nB.n : nB.n;
-         if (Th === nB.j) return (0, RB.s)(vh, Th, Hh | fh, th);
-         const Xh = 0 !== oh && Th === (0, RB.q)(Vh) ? Hh & Wh : Hh;
-         return (0, RB.s)(vh, Th, Zh ? 0 : Xh | fh)
+           RK = rK ? 0 : AK ? (0, Ui.e)(aK) & vi.k : vi.k;
+         if (sK === vi.j) return (0, Ui.r)(VK, sK, jK | RK, tK);
+         const cK = 0 !== UK && sK === (0, Ui.o)(aK) ? jK & vK : jK;
+         return (0, Ui.r)(VK, sK, rK ? 0 : cK | RK)
```

#### 138. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1617` → after: `L1617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1617) · [Before (L1617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1617)

```diff
-     }, new fB.c, new class {
+     }, new Pi.b, new class {
```

#### 139. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1630` → after: `L1630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1630) · [Before (L1630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1630)

```diff
-         const [Zh, Rh] = hB.b[vh.rot], nh = KB(hh(bh + Zh, Bh, xh + Rh)), oh = !Oh && null !== nh && nh.root === vh.root && nh.rot === vh.rot && !nh.hingeRight;
+         const [rK, QK] = wi.d[VK.rot], WK = Yi(KK(wK + rK, iK, pK + QK)), UK = !XK && null !== WK && WK.root === VK.root && WK.rot === VK.rot && !WK.hingeRight;
```

#### 140. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1641` → after: `L1641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1641) · [Before (L1641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1641)

```diff
-         if (xh.handles(hh)) return null !== (bh = null === (Bh = xh.placedBy) || void 0 === Bh ? void 0 : Bh.call(xh, hh)) && void 0 !== bh ? bh : null
+         if (pK.handles(KK)) return null !== (wK = null === (iK = pK.placedBy) || void 0 === iK ? void 0 : iK.call(pK, KK)) && void 0 !== wK ? wK : null
```

#### 141. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1669-L1671` → after: `L1669-L1671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1669-L1671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1669-L1671) · [Before (L1669-L1671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1669-L1671)

```diff
-     var QB = Bh(43091),
-       LB = Bh(133),
-       pB = Bh(54787);
+     var bi = iK(43087),
+       Ci = iK(146),
+       Di = iK(54828);
```

#### 142. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1692` → after: `L1692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1692) · [Before (L1692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1692)

```diff
-       IB = [...QB.d.blockRemoveActionRoots, ...CB, ...ab.j, "Board", "Code Block", "Custom Lobby Block"],
+       Mi = [...bi.d.blockRemoveActionRoots, ...Li, ...Ow.g, "Board", "Code Block", "Custom Lobby Block"],
```

#### 143. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1699` → after: `L1699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1699) · [Before (L1699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1699)

```diff
-           bh = Math.max(...hh.map((hh => qh.l[hh].id))) + 1,
+           wK = Math.max(...KK.map((KK => oK.k[KK].id))) + 1,
```

#### 144. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1719` → after: `L1719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1719) · [Before (L1719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1719)

```diff
-           } = qh.l[Wh];
+           } = oK.k[vK];
```

#### 145. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1725` → after: `L1725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1725) · [Before (L1725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1725)

```diff
-             xh[hh] = Rh(`${bh.rootName}|rot${Bh?bh.rot%4+1:bh.rot}|${bh.halfblockPlacement}|${Hh.replace("Right","Left")}`)
+             pK[KK] = QK(`${wK.rootName}|rot${iK?wK.rot%4+1:wK.rot}|${wK.halfblockPlacement}|${jK.replace("Right","Left")}`)
```

#### 146. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1727` → after: `L1727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1727) · [Before (L1727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1727)

```diff
-           Vh[hh] = Th ? 1 : 0, kh[hh] = Zh || null !== bh.open || Wh in pB.d || nh.has(bh.rootName) || void 0 !== YB(bh.rootName) ? 1 : 0;
+           aK[KK] = sK ? 1 : 0, AK[KK] = rK || null !== wK.open || vK in Di.e || WK.has(wK.rootName) || void 0 !== Ni(wK.rootName) ? 1 : 0;
```

#### 147. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1731` → after: `L1731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1731) · [Before (L1731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1731)

```diff
-           Oh[hh] = null !== bh.open || CB.includes(th) || th.includes("Bookshelf") || th.includes("Mailbox") ? 1 : 0, vh[hh] = null !== (oh = lB(hh)) && void 0 !== oh ? oh : th
+           XK[KK] = null !== wK.open || Li.includes(tK) || tK.includes("Bookshelf") || tK.includes("Mailbox") ? 1 : 0, VK[KK] = null !== (UK = Ii(KK)) && void 0 !== UK ? UK : tK
```

#### 148. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1745` → after: `L1745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1745) · [Before (L1745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1745)

```diff
-       return Object.keys(qh.l).filter((hh => qh.l[hh].name === hh))
+       return Object.keys(oK.k).filter((KK => oK.k[KK].name === KK))
```

#### 149. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1750` → after: `L1750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1750) · [Before (L1750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1750)

```diff
-       const Bh = qh.l[hh],
+       const iK = oK.k[KK],
```

#### 150. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1755` → after: `L1755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1755) · [Before (L1755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1755)

```diff
-         kh = (0, RB.u)(Bh.id);
+         AK = (0, Ui.v)(iK.id);
```

#### 151. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1757-L1760` → after: `L1757-L1760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1757-L1760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1757-L1760) · [Before (L1757-L1760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1757-L1760)

```diff
-         if (void 0 !== kh && kh !== Bh.id) return gB(qh.l[kh].name)
-       } else if (void 0 !== kh || 0 !== (0, RB.l)(Bh.id)) return xh;
-       const [, ...Oh] = (null !== (bh = Bh.rootMetaDesc) && void 0 !== bh ? bh : hh).split("|"), vh = Oh.filter((hh => !("meta" === hh || JB.test(hh) || (0, gb.u)(Bh) && /^[nesw]+$/.test(hh) || ab.j.includes(xh) && /^[lrud]+$/.test(hh) || LB.p.includes(xh) && /^(left|right)$/.tes … [truncated]
-       return [xh, ...vh].map((hh => "fenceGate" === Bh.model && hh === `rot${Vh}` ? "rot" + ((Vh - 1) % 2 + 1) : hh)).join("|")
+         if (void 0 !== AK && AK !== iK.id) return oi(oK.k[AK].name)
+       } else if (void 0 !== AK || 0 !== (0, Ui.k)(iK.id)) return pK;
+       const [, ...XK] = (null !== (wK = iK.rootMetaDesc) && void 0 !== wK ? wK : KK).split("|"), VK = XK.filter((KK => !("meta" === KK || Oi.test(KK) || (0, fw.w)(iK) && /^[nesw]+$/.test(KK) || Ow.g.includes(pK) && /^[lrud]+$/.test(KK) || Ci.p.includes(pK) && /^(left|right)$/.tes … [truncated]
+       return [pK, ...VK].map((KK => "fenceGate" === iK.model && KK === `rot${aK}` ? "rot" + ((aK - 1) % 2 + 1) : KK)).join("|")
```

#### 152. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1780` → after: `L1780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1780) · [Before (L1780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1780)

```diff
-       return dB.get(qh.l[hh].meta.rootName)
+       return Ji.get(oK.k[KK].meta.rootName)
```

#### 153. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1782-L1783` → after: `L1782-L1783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1782-L1783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1782-L1783) · [Before (L1782-L1783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1782-L1783)

```diff
-     var cB = Bh(66557),
-       DB = Bh(889);
+     var zi = iK(66584),
+       Si = iK(866);
```

#### 154. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1789` → after: `L1789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1789) · [Before (L1789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1789)

```diff
-         const bh = DB.l.KW;
+         const wK = Si.k.TU;
```

#### 155. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1816` → after: `L1816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1816) · [Before (L1816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1816)

```diff
-     var eB = Bh(66548);
+     var Ti = iK(66577);
```

#### 156. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1841` → after: `L1841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1841) · [Before (L1841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1841)

```diff
-         bh.set(Oh, (null !== (Bh = bh.get(Oh)) && void 0 !== Bh ? Bh : 0) + 1)
+         wK.set(XK, (null !== (iK = wK.get(XK)) && void 0 !== iK ? iK : 0) + 1)
```

#### 157. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1883` → after: `L1883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1883) · [Before (L1883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1883)

```diff
-           const Oh = null !== (bh = null === (Bh = this.placing) || void 0 === Bh ? void 0 : Bh.rotation) && void 0 !== bh ? bh : 0,
+           const XK = null !== (wK = null === (iK = this.placing) || void 0 === iK ? void 0 : iK.rotation) && void 0 !== wK ? wK : 0,
```

#### 158. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1887` → after: `L1887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1887) · [Before (L1887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1887)

```diff
-             Zh = this.api.mC(this.localPlayerId),
+             rK = this.api.yI(this.localPlayerId),
```

#### 159. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1913` → after: `L1913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1913) · [Before (L1913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1913)

```diff
-             }(this.api, vh, Zh, this.camera.forward)) && void 0 !== kh ? kh : this.cornerOnTarget(vh)) && void 0 !== xh ? xh : [Math.floor(Zh[0]) + 2, Math.floor(Zh[2])];
+             }(this.api, VK, rK, this.camera.forward)) && void 0 !== AK ? AK : this.cornerOnTarget(VK)) && void 0 !== pK ? pK : [Math.floor(rK[0]) + 2, Math.floor(rK[2])];
```

#### 160. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1968` → after: `L1968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1968) · [Before (L1968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1968)

```diff
-           hh.waiting || (hh.blocked ? this.OW({
+           KK.waiting || (KK.blocked ? this.OU({
```

#### 161. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L1996` → after: `L1996`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R1996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L1996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1996) · [Before (L1996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L1996)

```diff
-         }, this.chunkWatch = new jB(hh), this.meshes = new eB.o(hh)
+         }, this.chunkWatch = new mi(KK), this.meshes = new Ti.k(KK)
```

#### 162. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2003` → after: `L2003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2003) · [Before (L2003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2003)

```diff
-         null !== hh && (null !== hh.sent && !hh.sent.timedOut && performance.now() - hh.sent.atMs > Sb.d ? (hh.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(hh) || this.chunkWatch.changed() || this.view.settled !== EB(hh, this.view.blocked)) && this.update())
+         null !== KK && (null !== KK.sent && !KK.sent.timedOut && performance.now() - KK.sent.atMs > Mw.c ? (KK.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(KK) || this.chunkWatch.changed() || this.view.settled !== wp(KK, this.view.blocked)) && this.update())
```

#### 163. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2036` → after: `L2036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2036) · [Before (L2036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2036)

```diff
-         const [bh, Bh, xh] = this.api.mC(this.localPlayerId);
+         const [wK, iK, pK] = this.api.yI(this.localPlayerId);
```

#### 164. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2077` → after: `L2077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2077) · [Before (L2077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2077)

```diff
-         this.placing = null, this.meshes.dispose(), this.OW(null)
+         this.placing = null, this.meshes.dispose(), this.OU(null)
```

#### 165. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2085` → after: `L2085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2085) · [Before (L2085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2085)

```diff
-         } = this.placing, Vh = new eB.n, kh = [];
+         } = this.placing, aK = new Ti.i, AK = [];
```

#### 166. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2098` → after: `L2098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2098) · [Before (L2098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2098)

```diff
-           Oh ||= Zh, vh += nh ? 1 : 0, Zh || nh ? Vh.add(hh, bh, xh, eB.h, eB.d) : Vh.add(hh, bh, xh, zB(Wh), AB, (0, cB.g)(Wh))
+           XK ||= rK, VK += WK ? 1 : 0, rK || WK ? aK.add(KK, wK, pK, Ti.c, Ti.b) : aK.add(KK, wK, pK, yi(vK), Bi, (0, zi.e)(vK))
```

#### 167. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2104` → after: `L2104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2104) · [Before (L2104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2104)

```diff
-         (null === Zh || void 0 === Zh ? void 0 : Zh.id) === hh && Zh.blocked === Oh && Zh.toClear === vh && Zh.waiting === Rh && Zh.refusals === xh && Zh.settled === nh || this.OW({
+         (null === rK || void 0 === rK ? void 0 : rK.id) === KK && rK.blocked === XK && rK.toClear === VK && rK.waiting === QK && rK.refusals === pK && rK.settled === WK || this.OU({
```

#### 168. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2114` → after: `L2114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2114) · [Before (L2114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2114)

```diff
-         this.view = hh, ih.i.OW(UB, hh, !0)
+         this.view = KK, IK.m.OU(ni, KK, !0)
```

#### 169. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2132` → after: `L2132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2132) · [Before (L2132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2132)

```diff
-     var hx = Bh(7492);
+     var pp = iK(7692);
```

#### 170. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2238` → after: `L2238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2238) · [Before (L2238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2238)

```diff
-       return (0, Ib.u)().some((hh => hh !== Ib.f && hh !== Bx))
+       return (0, Dw.q)().some((KK => KK !== Dw.e && KK !== Ap))
```

#### 171. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2252` → after: `L2252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2252) · [Before (L2252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2252)

```diff
-       } = (0, nh.D)(), {
+       } = (0, WK.C)(), {
```

#### 172. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2254` → after: `L2254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2254) · [Before (L2254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2254)

```diff
-       } = (0, vh.m)(["isTouchScreen"]), Th = (0, Zh.i)(Tb, bh.getGuide()), Hh = (0, Zh.i)(Wb, bh.getPlot()), th = (0, Zh.i)(Zb, xh.get()), fh = function(hh) {
+       } = (0, VK.t)(["isTouchScreen"]), sK = (0, rK.i)(sw, wK.getGuide()), jK = (0, rK.i)(vw, wK.getPlot()), tK = (0, rK.i)(rw, pK.get()), RK = function(KK) {
```

#### 173. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2257` → after: `L2257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2257) · [Before (L2257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2257)

```diff
-         } = (0, vh.m)(["loadingOverlayVisible"]), Bh = (0, pb.n)(), xh = (0, Jb.c)(), [Vh, Oh] = (0, kh.useState)(Ox);
+         } = (0, VK.t)(["loadingOverlayVisible"]), iK = (0, bw.o)(), pK = (0, Jw.c)(), [aK, XK] = (0, AK.useState)(Qp);
```

#### 174. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2263` → after: `L2263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2263) · [Before (L2263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2263)

```diff
-           const bh = (0, Ib.r)(hh),
+           const wK = (0, Dw.o)(KK),
```

#### 175. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2270` → after: `L2270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2270) · [Before (L2270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2270)

```diff
-           nh = "clientGame" === (0, db.w)(Bh);
+           WK = "clientGame" === (0, Cw.z)(iK);
```

#### 176. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2281` → after: `L2281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2281) · [Before (L2281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2281)

```diff
-         return (0, Zh.h)(Hb, (() => {
+         return (0, rK.f)(jw, (() => {
```

#### 177. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2323` → after: `L2323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R2323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L2323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2323) · [Before (L2323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2323)

```diff
-           target: Wh ? Lh : Yh,
+           target: vK ? hK : LK,
```
