# Changed — Bundle Modifications Report (Part 095 / 097)

- **Updated at**: `2026-12-30T02:01 JST`
- **Part**: `95 / 97` (**411** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 094](part-094.md) · [Part 096 →](part-096.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/main.js` (2305 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 1465. `bundles/bloxd.io/main.js` (Changed code · before: `L24931-L24933` → after: `L25230-L25232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25230-L25232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25230-L25232) · [Before (L24931-L24933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L24931-L24933)

```diff
-             if ("crazygames" !== GZ.siteUsed || "true" !== pZ.currentUrl.getSearchParam("isFirstSession") || !yZ.j || (0, aZ.j)()) return !1;
-             if ((0, GZ.is99NightsCrazyGamesBundle)()) return "cg_first_screen_v1" === ZZ && "in" !== rZ.j.getItem(NZ.classic_home_v1);
-             const QZ = null !== (fZ = IZ) && void 0 !== fZ ? fZ : rZ.j.getItem(gZ);
+             if ("crazygames" !== kh.siteUsed || "true" !== Oh.currentUrl.getSearchParam("isFirstSession") || !vh.g || (0, xh.k)()) return !1;
+             if ((0, kh.is99NightsCrazyGamesBundle)()) return "cg_first_screen_v1" === hh && "in" !== Zh.e.getItem(Rh.classic_home_v1);
+             const Bh = null !== (bh = oh) && void 0 !== bh ? bh : Zh.e.getItem(nh);
```

#### 1466. `bundles/bloxd.io/main.js` (Changed code · before: `L24938` → after: `L25237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25237) · [Before (L24938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L24938)

```diff
-               const fZ = rZ.j.getItem(NZ[ZZ]);
+               const bh = Zh.e.getItem(Rh[hh]);
```

#### 1467. `bundles/bloxd.io/main.js` (Changed code · before: `L24940` → after: `L25239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25239) · [Before (L24940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L24940)

```diff
-             }(KZ) && (!(0, sZ.g)(KZ) || (IZ = Math.random() < .5 ? ZZ : KZ, rZ.j.setItem(gZ, IZ), IZ === ZZ))
+             }(Th) && (!(0, Vh.g)(Th) || (oh = Math.random() < .5 ? hh : Th, Zh.e.setItem(nh, oh), oh === hh))
```

#### 1468. `bundles/bloxd.io/main.js` (Changed code · before: `L24942` → after: `L25241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25241) · [Before (L24942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L24942)

```diff
-         }, , , , (ZZ, fZ, QZ) => {
+         }, , , , , , , , (hh, bh, Bh) => {
```

#### 1469. `bundles/bloxd.io/main.js` (Changed code · before: `L24944-L24946` → after: `L25243-L25245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25243-L25245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25243-L25245) · [Before (L24944-L24946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L24944-L24946)

```diff
-             b: () => CZ,
-             f: () => IZ,
-             j: () => yZ,
+             e: () => Wh,
+             h: () => oh,
+             k: () => vh,
```

#### 1470. `bundles/bloxd.io/main.js` (Changed code · before: `L24950-L24952` → after: `L25249-L25251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25249-L25251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25249-L25251) · [Before (L24950-L24952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L24950-L24952)

```diff
-             sZ = QZ(826),
-             GZ = QZ(128),
-             pZ = QZ(1267);
+             Vh = Bh(810),
+             kh = Bh(93),
+             Oh = Bh(1238);
```

#### 1471. `bundles/bloxd.io/main.js` (Changed code · before: `L24955` → after: `L25254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25254) · [Before (L24955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L24955)

```diff
-             return (0, pZ.n)() || GZ.currentUrl.hasSearchParam("g") || (0, sZ.is99NightsCrazyGamesBundle)()
+             return (0, Oh.l)() || kh.currentUrl.hasSearchParam("g") || (0, Vh.is99NightsCrazyGamesBundle)()
```

#### 1472. `bundles/bloxd.io/main.js` (Changed code · before: `L24965` → after: `L25264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25264) · [Before (L24965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L24965)

```diff
-             let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pZ.n;
+             let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Oh.l;
```

#### 1473. `bundles/bloxd.io/main.js` (Changed code · before: `L24970` → after: `L25269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25269) · [Before (L24970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L24970)

```diff
-             let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pZ.n;
+             let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Oh.l;
```

#### 1474. `bundles/bloxd.io/main.js` (Changed code · before: `L24974` → after: `L25273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25273) · [Before (L24974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L24974)

```diff
-                 aZ.l.unsubscribe(gZ), NZ.delete(yZ), fZ()
+                 xh.i.unsubscribe(nh), Rh.delete(vh), bh()
```

#### 1475. `bundles/bloxd.io/main.js` (Changed code · before: `L24979` → after: `L25278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25278) · [Before (L24979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L24979)

```diff
-               gZ = aZ.l.subscribe("appManagerUpdated|gameState", (ZZ => {
+               nh = xh.i.subscribe("appManagerUpdated|gameState", (hh => {
```

#### 1476. `bundles/bloxd.io/main.js` (Changed code · before: `L24984` → after: `L25283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25283) · [Before (L24984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L24984)

```diff
-         }, , (ZZ, fZ, QZ) => {
+         }, , , , , , , , (hh, bh, Bh) => {
```

#### 1477. `bundles/bloxd.io/main.js` (Changed code · before: `L24990-L24991` → after: `L25289-L25291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25289-L25291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25289-L25291) · [Before (L24990-L24991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L24990-L24991)

```diff
-             c: () => sZ,
-             e: () => aZ,
+             b: () => Vh,
+             d: () => xh,
+             f: () => kh,
```

#### 1478. `bundles/bloxd.io/main.js` (Changed code · before: `L24993-L24996` → after: `L25293-L25295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25293-L25295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25293-L25295) · [Before (L24993-L24996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L24993-L24996)

```diff
-             j: () => NZ,
-             m: () => rZ,
-             n: () => yZ,
-             p: () => pZ
+             h: () => Zh,
+             l: () => vh,
+             n: () => Oh
```

#### 1479. `bundles/bloxd.io/main.js` (Changed code · before: `L25013` → after: `L25312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25312) · [Before (L25013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25013)

```diff
-         }, , , , , , , , , (ZZ, fZ, QZ) => {
+         }, , , (hh, bh, Bh) => {
```

#### 1480. `bundles/bloxd.io/main.js` (Changed code · before: `L25018` → after: `L25317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25317) · [Before (L25018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25018)

```diff
-             g: () => CZ
+             i: () => Wh
```

#### 1481. `bundles/bloxd.io/main.js` (Changed code · before: `L25020-L25023` → after: `L25319-L25322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25319-L25322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25319-L25322) · [Before (L25020-L25023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25020-L25023)

```diff
-           var aZ = QZ(806),
-             sZ = QZ(1261),
-             GZ = QZ(826),
-             pZ = QZ(1278),
+           var xh = Bh(790),
+             Vh = Bh(1222),
+             kh = Bh(810),
+             Oh = Bh(1249),
```

#### 1482. `bundles/bloxd.io/main.js` (Changed code · before: `L25026-L25027` → after: `L25325-L25326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25325-L25326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25325-L25326) · [Before (L25026-L25027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25026-L25027)

```diff
-           const NZ = (0, sZ.e)("classic_home_v1", (function() {
-               return "crazygames" === GZ.siteUsed ? (0, sZ.h)("classic_home_v1") : pZ.d
+           const Rh = (0, Vh.c)("classic_home_v1", (function() {
+               return "crazygames" === kh.siteUsed ? (0, Vh.d)("classic_home_v1") : Oh.h
```

#### 1483. `bundles/bloxd.io/main.js` (Changed code · before: `L25030-L25032` → after: `L25329-L25331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25329-L25331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25329-L25331) · [Before (L25030-L25032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25030-L25032)

```diff
-             IZ = NZ.inCohort ? aZ.c.classic_home_v1 : null,
-             CZ = "classic" === IZ && !0 !== yZ.j.getItem(rZ) && !(0, GZ.is99NightsCrazyGamesBundle)()
-         }, , (ZZ, fZ, QZ) => {
+             oh = Rh.inCohort ? xh.d.classic_home_v1 : null,
+             Wh = "classic" === oh && !0 !== vh.e.getItem(Zh) && !(0, kh.is99NightsCrazyGamesBundle)()
+         }, , , , , , , , (hh, bh, Bh) => {
```

#### 1484. `bundles/bloxd.io/main.js` (Changed code · before: `L25034-L25035` → after: `L25333-L25334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25333-L25334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25333-L25334) · [Before (L25034-L25035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25034-L25035)

```diff
-             b: () => KZ,
-             d: () => CZ
+             e: () => Th,
+             h: () => Wh
```

#### 1485. `bundles/bloxd.io/main.js` (Changed code · before: `L25037-L25040` → after: `L25336-L25339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25336-L25339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25336-L25339) · [Before (L25037-L25040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25037-L25040)

```diff
-           var aZ = QZ(1282),
-             sZ = QZ(1265),
-             GZ = QZ(116),
-             pZ = QZ(1267),
+           var xh = Bh(1251),
+             Vh = Bh(1230),
+             kh = Bh(87),
+             Oh = Bh(1238),
```

#### 1486. `bundles/bloxd.io/main.js` (Changed code · before: `L25042` → after: `L25341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25341) · [Before (L25042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25042)

```diff
-             rZ = QZ(1138);
+             Zh = Bh(1086);
```

#### 1487. `bundles/bloxd.io/main.js` (Changed code · before: `L25046` → after: `L25345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25345) · [Before (L25046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25046)

```diff
-             return GZ.featureFlags.tellsNewPlayers && pZ.j && !(0, sZ.j)() && !aZ.b
+             return kh.featureFlags.tellsNewPlayers && Oh.g && !(0, Vh.k)() && !xh.d
```

#### 1488. `bundles/bloxd.io/main.js` (Changed code · before: `L25050` → after: `L25349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25349) · [Before (L25050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25050)

```diff
-             const ZZ = yZ.j.getItem(NZ);
+             const hh = vh.e.getItem(Rh);
```

#### 1489. `bundles/bloxd.io/main.js` (Changed code · before: `L25053` → after: `L25352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25352) · [Before (L25053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25053)

```diff
-           const CZ = "undefined" !== typeof window && rZ.z && gZ() && !IZ(),
+           const Wh = "undefined" !== typeof window && Zh.x && nh() && !oh(),
```

#### 1490. `bundles/bloxd.io/main.js` (Changed code · before: `L25056-L25057` → after: `L25355-L25356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25355-L25356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25355-L25356) · [Before (L25056-L25057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25056-L25057)

```diff
-               const ZZ = gZ() && await rZ.i;
-               return yZ.j.setItem(NZ, ZZ ? "in" : "out"), ZZ
+               const hh = nh() && await Zh.l;
+               return vh.e.setItem(Rh, hh ? "in" : "out"), hh
```

#### 1491. `bundles/bloxd.io/main.js` (Changed code · before: `L25059` → after: `L25358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25358) · [Before (L25059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25059)

```diff
-         }, , , , (ZZ, fZ, QZ) => {
+         }, , (hh, bh, Bh) => {
```

#### 1492. `bundles/bloxd.io/main.js` (Changed code · before: `L25061-L25062` → after: `L25360-L25361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25360-L25361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25360-L25361) · [Before (L25061-L25062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25061-L25062)

```diff
-             b: () => aZ,
-             d: () => sZ
+             d: () => xh,
+             h: () => Vh
```

#### 1493. `bundles/bloxd.io/main.js` (Changed code · before: `L25068` → after: `L25367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25367) · [Before (L25068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25068)

```diff
-             const fZ = null !== (ZZ = window.bloxdRecoveryLink) && void 0 !== ZZ ? ZZ : null;
+             const bh = null !== (hh = window.bloxdRecoveryLink) && void 0 !== hh ? hh : null;
```

#### 1494. `bundles/bloxd.io/main.js` (Changed code · before: `L25071` → after: `L25370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25370) · [Before (L25071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25071)

```diff
-         }, , , , (ZZ, fZ, QZ) => {
+         }, , , , , , (hh, bh, Bh) => {
```

#### 1495. `bundles/bloxd.io/main.js` (Changed code · before: `L25073` → after: `L25372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25372) · [Before (L25073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25073)

```diff
-             d: () => aZ
+             c: () => xh
```

#### 1496. `bundles/bloxd.io/main.js` (Changed code · before: `L25092` → after: `L25391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25391) · [Before (L25092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25092)

```diff
-         }, , , , , (ZZ, fZ, QZ) => {
+         }, , , , , , , , (hh, bh, Bh) => {
```

#### 1497. `bundles/bloxd.io/main.js` (Changed code · before: `L25094` → after: `L25393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25393) · [Before (L25094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25094)

```diff
-             e: () => aZ
+             c: () => xh
```

#### 1498. `bundles/bloxd.io/main.js` (Changed code · before: `L25125` → after: `L25424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25424) · [Before (L25125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25125)

```diff
-         }, , , , , , , , (ZZ, fZ, QZ) => {
+         }, , , , , , , (hh, bh, Bh) => {
```

#### 1499. `bundles/bloxd.io/main.js` (Changed code · before: `L25127` → after: `L25426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25426) · [Before (L25127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25127)

```diff
-             b: () => aZ
+             d: () => xh
```

#### 1500. `bundles/bloxd.io/main.js` (Changed code · before: `L25134` → after: `L25433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25433) · [Before (L25134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25134)

```diff
-                   [...QZ(1306).e]
+                   [...Bh(1275).b]
```

#### 1501. `bundles/bloxd.io/main.js` (Changed code · before: `L25140` → after: `L25439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25439) · [Before (L25140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25140)

```diff
-         }, , , , , , , (ZZ, fZ, QZ) => {
+         }, , , (hh, bh, Bh) => {
```

#### 1502. `bundles/bloxd.io/main.js` (Changed code · before: `L25142-L25143` → after: `L25441-L25442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25441-L25442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25441-L25442) · [Before (L25142-L25143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25142-L25143)

```diff
-             e: () => aZ,
-             i: () => GZ
+             b: () => xh,
+             c: () => kh
```

#### 1503. `bundles/bloxd.io/main.js` (Changed code · before: `L25149` → after: `L25448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25448) · [Before (L25149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25149)

```diff
-         }, , , , , , (ZZ, fZ, QZ) => {
+         }, , , , , , , , , (hh, bh, Bh) => {
```

#### 1504. `bundles/bloxd.io/main.js` (Changed code · before: `L25151` → after: `L25450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25450) · [Before (L25151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25151)

```diff
-             c: () => aZ
+             d: () => xh
```

#### 1505. `bundles/bloxd.io/main.js` (Changed code · before: `L25168` → after: `L25467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25467) · [Before (L25168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25168)

```diff
-         }, , , , , (ZZ, fZ, QZ) => {
+         }, , , , , , , , , (hh, bh, Bh) => {
```

#### 1506. `bundles/bloxd.io/main.js` (Changed code · before: `L25170` → after: `L25469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25469) · [Before (L25170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25170)

```diff
-             d: () => aZ
+             c: () => xh
```

#### 1507. `bundles/bloxd.io/main.js` (Changed code · before: `L25188` → after: `L25487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25487) · [Before (L25188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25188)

```diff
-         }, , , , , , (ZZ, fZ, QZ) => {
+         }, , , (hh, bh, Bh) => {
```

#### 1508. `bundles/bloxd.io/main.js` (Changed code · before: `L25190-L25192` → after: `L25489-L25491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25489-L25491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25489-L25491) · [Before (L25190-L25192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25190-L25192)

```diff
-             c: () => gZ,
-             g: () => IZ,
-             j: () => CZ
+             e: () => nh,
+             i: () => oh,
+             m: () => Wh
```

#### 1509. `bundles/bloxd.io/main.js` (Changed code · before: `L25194-L25200` → after: `L25493-L25499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25493-L25499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25493-L25499) · [Before (L25194-L25200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25194-L25200)

```diff
-           var aZ = QZ(164),
-             sZ = QZ(1306),
-             GZ = QZ(1331),
-             pZ = QZ(1336),
-             yZ = QZ(493),
-             rZ = QZ(143);
-           const NZ = new Set([...pZ.e, yZ.n]);
+           var xh = Bh(128),
+             Vh = Bh(1275),
+             kh = Bh(1305),
+             Oh = Bh(1307),
+             vh = Bh(437),
+             Zh = Bh(104);
+           const Rh = new Set([...Oh.f, vh.k]);
```

#### 1510. `bundles/bloxd.io/main.js` (Changed code · before: `L25206-L25207` → after: `L25505-L25506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25505-L25506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25505-L25506) · [Before (L25206-L25207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25206-L25207)

```diff
-               if (!NZ.has(QZ) || (0, aZ.l)(pZ) || sZ.i.has(pZ)) continue;
-               const yZ = (0, GZ.g)(pZ, !0);
+               if (!Rh.has(Bh) || (0, xh.i)(Oh) || Vh.c.has(Oh)) continue;
+               const vh = (0, kh.i)(Oh, !0);
```

#### 1511. `bundles/bloxd.io/main.js` (Changed code · before: `L25220` → after: `L25519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25519) · [Before (L25220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25220)

```diff
-             return null !== (fZ = gZ.find((fZ => fZ === ZZ))) && void 0 !== fZ ? fZ : null
+             return null !== (bh = nh.find((bh => bh === hh))) && void 0 !== bh ? bh : null
```

#### 1512. `bundles/bloxd.io/main.js` (Changed code · before: `L25231` → after: `L25530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25530) · [Before (L25231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25231)

```diff
-         }, , , , , , , , (ZZ, fZ, QZ) => {
+         }, , , , , , , , , (hh, bh, Bh) => {
```

#### 1513. `bundles/bloxd.io/main.js` (Changed code · before: `L25233-L25235` → after: `L25532-L25534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25532-L25534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25532-L25534) · [Before (L25233-L25235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25233-L25235)

```diff
-             c: () => rZ,
-             g: () => yZ,
-             h: () => NZ
+             e: () => Zh,
+             i: () => vh,
+             k: () => Rh
```

#### 1514. `bundles/bloxd.io/main.js` (Changed code · before: `L25237-L25239` → after: `L25536-L25538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25536-L25538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25536-L25538) · [Before (L25237-L25239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25237-L25239)

```diff
-           var aZ = QZ(164),
-             sZ = QZ(167),
-             GZ = QZ(493);
+           var xh = Bh(128),
+             Vh = Bh(133),
+             kh = Bh(437);
```

#### 1515. `bundles/bloxd.io/main.js` (Changed code · before: `L25243` → after: `L25542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25542) · [Before (L25243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25243)

```diff
-             return (0, aZ.l)(ZZ) ? rZ((0, aZ.v)(ZZ)) : ZZ !== GZ.l || fZ ? pZ.includes(ZZ) ? "classic_survivalFactory" : "classic" === (0, sZ.Lb)(ZZ) ? ZZ : (0, sZ.Lb)(ZZ) : "classic_worlds"
+             return (0, xh.i)(hh) ? Zh((0, xh.s)(hh)) : hh !== kh.g || bh ? Oh.includes(hh) ? "classic_survivalFactory" : "classic" === (0, Vh.wb)(hh) ? hh : (0, Vh.wb)(hh) : "classic_worlds"
```

#### 1516. `bundles/bloxd.io/main.js` (Changed code · before: `L25247` → after: `L25546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25546) · [Before (L25247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25247)

```diff
-             return (0, aZ.A)(ZZ)
+             return (0, xh.x)(hh)
```

#### 1517. `bundles/bloxd.io/main.js` (Changed code · before: `L25251-L25252` → after: `L25550-L25551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25550-L25551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25550-L25551) · [Before (L25251-L25252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25251-L25252)

```diff
-             const fZ = (0, aZ.v)(ZZ);
-             return fZ && (0, sZ.yc)(fZ) ? fZ : null
+             const bh = (0, xh.s)(hh);
+             return bh && (0, Vh.ec)(bh) ? bh : null
```

#### 1518. `bundles/bloxd.io/main.js` (Changed code · before: `L25254` → after: `L25553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25553) · [Before (L25254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25254)

```diff
-         }, , , , , (ZZ, fZ, QZ) => {
+         }, , (hh, bh, Bh) => {
```

#### 1519. `bundles/bloxd.io/main.js` (Changed code · before: `L25256-L25257` → after: `L25555-L25556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25555-L25556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25555-L25556) · [Before (L25256-L25257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25256-L25257)

```diff
-             c: () => sZ,
-             e: () => aZ
+             d: () => Vh,
+             f: () => xh
```

#### 1520. `bundles/bloxd.io/main.js` (Changed code · before: `L25261` → after: `L25560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25560) · [Before (L25261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25261)

```diff
-         }, , , , , , , (ZZ, fZ, QZ) => {
+         }, , , , , , (hh, bh, Bh) => {
```

#### 1521. `bundles/bloxd.io/main.js` (Changed code · before: `L25275` → after: `L25574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25574) · [Before (L25275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25275)

```diff
-             return [...aZ(ZZ), ...null !== (fZ = ZZ.openGamesOffHomePage) && void 0 !== fZ ? fZ : []]
+             return [...xh(hh), ...null !== (bh = hh.openGamesOffHomePage) && void 0 !== bh ? bh : []]
```

#### 1522. `bundles/bloxd.io/main.js` (Changed code · before: `L25278-L25279` → after: `L25577-L25578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25577-L25578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25577-L25578) · [Before (L25278-L25279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25278-L25279)

```diff
-             b: () => aZ,
-             d: () => sZ
+             e: () => xh,
+             h: () => Vh
```

#### 1523. `bundles/bloxd.io/main.js` (Changed code · before: `L25281` → after: `L25580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25580) · [Before (L25281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25281)

```diff
-         }, , , , , (ZZ, fZ, QZ) => {
+         }, , , , (hh, bh, Bh) => {
```

#### 1524. `bundles/bloxd.io/main.js` (Changed code · before: `L25283-L25284` → after: `L25582-L25584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25582-L25584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25582-L25584) · [Before (L25283-L25284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25283-L25284)

```diff
-             e: () => rZ,
-             h: () => sZ,
+             c: () => Zh,
+             d: () => Vh,
+             g: () => oh,
```

#### 1525. `bundles/bloxd.io/main.js` (Changed code · before: `L25287-L25289` → after: `L25588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25588) · [Before (L25287-L25289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25287-L25289)

```diff
-             q: () => KZ,
-             s: () => gZ,
-             t: () => GZ
+             o: () => kh
```

#### 1526. `bundles/bloxd.io/main.js` (Changed code · before: `L25291` → after: `L25590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25590) · [Before (L25291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25291)

```diff
-           var aZ = QZ(1357);
+           var xh = Bh(1320);
```

#### 1527. `bundles/bloxd.io/main.js` (Changed code · before: `L25369` → after: `L25668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25668) · [Before (L25369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25369)

```diff
-             return void 0 !== QZ && (0, aZ.h)(aZ.e[QZ], fZ) ? QZ : null
+             return void 0 !== Bh && (0, xh.h)(xh.g[Bh], bh) ? Bh : null
```

#### 1528. `bundles/bloxd.io/main.js` (Changed code · before: `L25375-L25376` → after: `L25674-L25675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25674-L25675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25674-L25675) · [Before (L25375-L25376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25375-L25376)

```diff
-               sZ = void 0 === QZ ? 0 : aZ.e[QZ].startsAt.getTime() - fZ;
-             return sZ > 0 ? sZ : null
+               Vh = void 0 === Bh ? 0 : xh.g[Bh].startsAt.getTime() - bh;
+             return Vh > 0 ? Vh : null
```

#### 1529. `bundles/bloxd.io/main.js` (Changed code · before: `L25386` → after: `L25685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25685) · [Before (L25386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25386)

```diff
-         }, , , , , , , , , (ZZ, fZ, QZ) => {
+         }, , , (hh, bh, Bh) => {
```

#### 1530. `bundles/bloxd.io/main.js` (Changed code · before: `L25388-L25389` → after: `L25687-L25688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25687-L25688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25687-L25688) · [Before (L25388-L25389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25388-L25389)

```diff
-             b: () => yZ,
-             e: () => GZ,
+             c: () => vh,
+             g: () => kh,
```

#### 1531. `bundles/bloxd.io/main.js` (Changed code · before: `L25477` → after: `L25776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25776) · [Before (L25477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25477)

```diff
-         }, , , (ZZ, fZ) => {
+         }, , , , , , (hh, bh) => {
```

#### 1532. `bundles/bloxd.io/main.js` (Changed code · before: `L25505` → after: `L25804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25804) · [Before (L25505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25505)

```diff
-         }, , , , (ZZ, fZ, QZ) => {
+         }, , , , , , , , (hh, bh, Bh) => {
```

#### 1533. `bundles/bloxd.io/main.js` (Changed code · before: `L25509` → after: `L25808-L25809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25808-L25809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25808-L25809) · [Before (L25509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25509)

```diff
-             j: () => vZ,
+             i: () => Hh,
+             k: () => Th,
```

#### 1534. `bundles/bloxd.io/main.js` (Changed code · before: `L25511-L25513` → after: `L25811-L25812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25811-L25812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25811-L25812) · [Before (L25511-L25513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25511-L25513)

```diff
-             p: () => CZ,
-             r: () => qZ,
-             u: () => uZ
+             o: () => fh,
+             s: () => th
```

#### 1535. `bundles/bloxd.io/main.js` (Changed code · before: `L25515-L25518` → after: `L25814-L25817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25814-L25817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25814-L25817) · [Before (L25515-L25518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25515-L25518)

```diff
-           var aZ = QZ(481),
-             sZ = QZ(74),
-             GZ = QZ(20),
-             pZ = QZ(1372),
+           var xh = Bh(429),
+             Vh = Bh(52),
+             kh = Bh(19),
+             Oh = Bh(1339),
```

#### 1536. `bundles/bloxd.io/main.js` (Changed code · before: `L25520-L25521` → after: `L25819-L25820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25819-L25820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25819-L25820) · [Before (L25520-L25521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25520-L25521)

```diff
-             rZ = QZ(1381),
-             NZ = QZ(1383);
+             Zh = Bh(1342),
+             Rh = Bh(1349);
```

#### 1537. `bundles/bloxd.io/main.js` (Changed code · before: `L25530` → after: `L25829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25829) · [Before (L25530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25530)

```diff
-               return (0, rZ.L)(this.stack())
+               return (0, Zh.I)(this.stack())
```

#### 1538. `bundles/bloxd.io/main.js` (Changed code · before: `L25539` → after: `L25838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25838) · [Before (L25539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25539)

```diff
-               })) || this.write(NZ.m(this.stack(), ZZ), fZ)
+               })) || this.write(Rh.t(this.stack(), hh), bh)
```

#### 1539. `bundles/bloxd.io/main.js` (Changed code · before: `L25545` → after: `L25844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25844) · [Before (L25545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25545)

```diff
-               })) || this.write(NZ.k(this.stack(), ZZ), fZ)
+               })) || this.write(Rh.q(this.stack(), hh), bh)
```

#### 1540. `bundles/bloxd.io/main.js` (Changed code · before: `L25548` → after: `L25847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25847) · [Before (L25548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25548)

```diff
-               this.openPageOver(aZ.s.SETTINGS, {
+               this.openPageOver(xh.o.SETTINGS, {
```

#### 1541. `bundles/bloxd.io/main.js` (Changed code · before: `L25553` → after: `L25852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25852) · [Before (L25553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25553)

```diff
-               this.write(NZ.i(this.stack()))
+               this.write(Rh.m(this.stack()))
```

#### 1542. `bundles/bloxd.io/main.js` (Changed code · before: `L25557` → after: `L25856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25856) · [Before (L25557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25557)

```diff
-               this.write(NZ.h(this.stack(), ZZ, fZ))
+               this.write(Rh.j(this.stack(), hh, bh))
```

#### 1543. `bundles/bloxd.io/main.js` (Changed code · before: `L25561-L25562` → after: `L25860-L25861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25860-L25861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25860-L25861) · [Before (L25561-L25562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25561-L25562)

```diff
-               const QZ = NZ.t(this.stack(), ZZ, fZ);
-               null === this.dialogGate || (0, rZ.x)(QZ) === ZZ && !this.dialogGate(ZZ) || this.write(QZ)
+               const Bh = Rh.y(this.stack(), hh, bh);
+               null === this.dialogGate || (0, Zh.w)(Bh) === hh && !this.dialogGate(hh) || this.write(Bh)
```

#### 1544. `bundles/bloxd.io/main.js` (Changed code · before: `L25571` → after: `L25870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25870) · [Before (L25571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25571)

```diff
-               return (0, rZ.I)(this.stack())
+               return (0, Zh.G)(this.stack())
```

#### 1545. `bundles/bloxd.io/main.js` (Changed code · before: `L25581` → after: `L25880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25880) · [Before (L25581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25581)

```diff
-                 (0, rZ.m)(this.stack(), ZZ) && (0, rZ.y)(this.stack()) !== ZZ;) {
+                 (0, Zh.l)(this.stack(), hh) && (0, Zh.y)(this.stack()) !== hh;) {
```

#### 1546. `bundles/bloxd.io/main.js` (Changed code · before: `L25592` → after: `L25891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25891) · [Before (L25592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25592)

```diff
-               this.write(NZ.v(this.stack(), ZZ))
+               this.write(Rh.B(this.stack(), hh))
```

#### 1547. `bundles/bloxd.io/main.js` (Changed code · before: `L25595` → after: `L25894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25894) · [Before (L25595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25595)

```diff
-               this.inGame() || this.write(NZ.o(this.stack()))
+               this.inGame() || this.write(Rh.u(this.stack()))
```

#### 1548. `bundles/bloxd.io/main.js` (Changed code · before: `L25632` → after: `L25931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25931) · [Before (L25632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25632)

```diff
-               this.write(NZ.r(this.stack()))
+               this.write(Rh.x(this.stack()))
```

#### 1549. `bundles/bloxd.io/main.js` (Changed code · before: `L25636` → after: `L25935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25935) · [Before (L25636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25636)

```diff
-               return (0, rZ.m)(QZ, ZZ) && (0, rZ.y)(NZ.d(QZ)) !== ZZ && this.askHolds(fZ)
+               return (0, Zh.l)(Bh, hh) && (0, Zh.y)(Rh.d(Bh)) !== hh && this.askHolds(bh)
```

#### 1550. `bundles/bloxd.io/main.js` (Changed code · before: `L25658` → after: `L25957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25957) · [Before (L25658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25658)

```diff
-           }(GZ.e);
+           }(kh.d);
```

#### 1551. `bundles/bloxd.io/main.js` (Changed code · before: `L25661` → after: `L25960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25960) · [Before (L25661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25661)

```diff
-             (0, pZ.d)(ZZ) && gZ.close()
+             (0, Oh.e)(hh) && nh.close()
```

#### 1552. `bundles/bloxd.io/main.js` (Changed code · before: `L25665` → after: `L25964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25964) · [Before (L25665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25665)

```diff
-             return (0, GZ.p)(["menuStack"]).menuStack
+             return (0, kh.m)(["menuStack"]).menuStack
```

#### 1553. `bundles/bloxd.io/main.js` (Changed code · before: `L25675` → after: `L25974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25974) · [Before (L25675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25675)

```diff
-                 sZ = yZ.l.subscribe("appManagerUpdated|menuStack", fZ);
+                 Vh = vh.i.subscribe("appManagerUpdated|menuStack", bh);
```

#### 1554. `bundles/bloxd.io/main.js` (Changed code · before: `L25677` → after: `L25976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25976) · [Before (L25677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25677)

```diff
-                 yZ.l.unsubscribe(sZ)
+                 vh.i.unsubscribe(Vh)
```

#### 1555. `bundles/bloxd.io/main.js` (Changed code · before: `L25683` → after: `L25982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25982) · [Before (L25683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25683)

```diff
-             return (0, rZ.h)(CZ())
+             return (0, Zh.i)(Wh())
```

#### 1556. `bundles/bloxd.io/main.js` (Changed code · before: `L25687` → after: `L25986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25986) · [Before (L25687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25687)

```diff
-             return (0, rZ.I)(CZ())
+             return (0, Zh.G)(Wh())
```

#### 1557. `bundles/bloxd.io/main.js` (Changed code · before: `L25691` → after: `L25990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25990) · [Before (L25691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25691)

```diff
-             return (0, rZ.x)(CZ())
+             return (0, Zh.w)(Wh())
```

#### 1558. `bundles/bloxd.io/main.js` (Changed code · before: `L25693` → after: `L25992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25992) · [Before (L25693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25693)

```diff
-           yZ.l.subscribe("appManagerUpdated|gameState", (() => {
+           vh.i.subscribe("appManagerUpdated|gameState", (() => {
```

#### 1559. `bundles/bloxd.io/main.js` (Changed code · before: `L25696` → after: `L25995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L25995) · [Before (L25696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25696)

```diff
-         }, , , , , , , , (ZZ, fZ, QZ) => {
+         }, , , , , (hh, bh, Bh) => {
```

#### 1560. `bundles/bloxd.io/main.js` (Changed code · before: `L25701` → after: `L26000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26000) · [Before (L25701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25701)

```diff
-             d: () => aZ
+             e: () => xh
```

#### 1561. `bundles/bloxd.io/main.js` (Changed code · before: `L25703` → after: `L26002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26002) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26002) · [Before (L25703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25703)

```diff
-         }, , , , , , , , , (ZZ, fZ, QZ) => {
+         }, , , (hh, bh, Bh) => {
```

#### 1562. `bundles/bloxd.io/main.js` (Changed code · before: `L25705` → after: `L26004-L26006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26004-L26006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26004-L26006) · [Before (L25705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25705)

```diff
-             C: () => GZ,
+             B: () => kh,
+             D: () => Rh,
+             F: () => Vh,
```

#### 1563. `bundles/bloxd.io/main.js` (Changed code · before: `L25709-L25712` → after: `L26009-L26012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26009-L26012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26009-L26012) · [Before (L25709-L25712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25709-L25712)

```diff
-             L: () => yZ,
-             c: () => pZ,
-             e: () => IZ,
-             h: () => uZ,
+             d: () => Oh,
+             g: () => oh,
+             i: () => th,
+             j: () => Wh,
```

#### 1564. `bundles/bloxd.io/main.js` (Changed code · before: `L25714` → after: `L26014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26014) · [Before (L25714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25714)

```diff
-             m: () => gZ,
+             n: () => Hh,
```

#### 1565. `bundles/bloxd.io/main.js` (Changed code · before: `L25716` → after: `L26016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26016) · [Before (L25716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25716)

```diff
-             p: () => KZ,
+             q: () => Kh,
```

#### 1566. `bundles/bloxd.io/main.js` (Changed code · before: `L25722` → after: `L26021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26021) · [Before (L25722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25722)

```diff
-           var aZ = QZ(481);
+           var xh = Bh(429);
```

#### 1567. `bundles/bloxd.io/main.js` (Changed code · before: `L25744` → after: `L26043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26043) · [Before (L25744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25744)

```diff
-             return null !== (fZ = ZZ.at(-1)) && void 0 !== fZ ? fZ : null
+             return null !== (bh = hh.at(-1)) && void 0 !== bh ? bh : null
```

#### 1568. `bundles/bloxd.io/main.js` (Changed code · before: `L25785` → after: `L26084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26084) · [Before (L25785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25785)

```diff
-             return "dialog" === (null === fZ || void 0 === fZ ? void 0 : fZ.kind) ? fZ : null
+             return "dialog" === (null === bh || void 0 === bh ? void 0 : bh.kind) ? bh : null
```

#### 1569. `bundles/bloxd.io/main.js` (Changed code · before: `L25794` → after: `L26093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26093) · [Before (L25794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25794)

```diff
-                 return "number" === typeof ZZ.page ? null !== (fZ = aZ.s[ZZ.page]) && void 0 !== fZ ? fZ : String(ZZ.page) : ZZ.page;
+                 return "number" === typeof hh.page ? null !== (bh = xh.o[hh.page]) && void 0 !== bh ? bh : String(hh.page) : hh.page;
```

#### 1570. `bundles/bloxd.io/main.js` (Changed code · before: `L25806` → after: `L26105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26105) · [Before (L25806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25806)

```diff
-             return null !== (fZ = null === (QZ = qZ(ZZ)) || void 0 === QZ ? void 0 : QZ.menu) && void 0 !== fZ ? fZ : null
+             return null !== (bh = null === (Bh = fh(hh)) || void 0 === Bh ? void 0 : Bh.menu) && void 0 !== bh ? bh : null
```

#### 1571. `bundles/bloxd.io/main.js` (Changed code · before: `L25808` → after: `L26107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26107) · [Before (L25808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25808)

```diff
-         }, , (ZZ, fZ, QZ) => {
+         }, , , , , , , (hh, bh, Bh) => {
```

#### 1572. `bundles/bloxd.io/main.js` (Changed code · before: `L25812-L25814` → after: `L26112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26112) · [Before (L25812-L25814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25812-L25814)

```diff
-             h: () => gZ,
-             i: () => NZ,
-             k: () => yZ,
+             j: () => nh,
```

#### 1573. `bundles/bloxd.io/main.js` (Changed code · before: `L25820` → after: `L26116-L26119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26116-L26119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26116-L26119) · [Before (L25820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25820)

```diff
-             v: () => zZ
+             u: () => Hh,
+             v: () => fh,
+             x: () => th,
+             y: () => oh
```

#### 1574. `bundles/bloxd.io/main.js` (Changed code · before: `L25822-L25823` → after: `L26121-L26122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26121-L26122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26121-L26122) · [Before (L25822-L25823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25822-L25823)

```diff
-           var aZ = QZ(481),
-             sZ = QZ(1381);
+           var xh = Bh(429),
+             Vh = Bh(1342);
```

#### 1575. `bundles/bloxd.io/main.js` (Changed code · before: `L25837` → after: `L26136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26136) · [Before (L25837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25837)

```diff
-             return "page" !== (null === (aZ = (0, sZ.L)(pZ)) || void 0 === aZ ? void 0 : aZ.kind) ? [...pZ, (0, sZ.C)(fZ)] : (0, sZ.y)(pZ) === fZ ? pZ.length === ZZ.length ? ZZ : pZ : QZ ? [...CZ(pZ, fZ), (0, sZ.C)(fZ)] : null !== (GZ = function(ZZ, fZ, QZ) {
+             return "page" !== (null === (xh = (0, Vh.I)(Oh)) || void 0 === xh ? void 0 : xh.kind) ? [...Oh, (0, Vh.B)(bh)] : (0, Vh.y)(Oh) === bh ? Oh.length === hh.length ? hh : Oh : Bh ? [...Wh(Oh, bh), (0, Vh.B)(bh)] : null !== (kh = function(hh, bh, Bh) {
```

#### 1576. `bundles/bloxd.io/main.js` (Changed code · before: `L25841-L25842` → after: `L26140-L26141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26140-L26141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26140-L26141) · [Before (L25841-L25842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25841-L25842)

```diff
-               return sZ.length === ZZ.length ? ZZ : sZ
-             }(ZZ, pZ, fZ)) && void 0 !== GZ ? GZ : [...pZ.slice(0, -1), (0, sZ.C)(fZ)]
+               return Vh.length === hh.length ? hh : Vh
+             }(hh, Oh, bh)) && void 0 !== kh ? kh : [...Oh.slice(0, -1), (0, Vh.B)(bh)]
```

#### 1577. `bundles/bloxd.io/main.js` (Changed code · before: `L25846` → after: `L26145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26145) · [Before (L25846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25846)

```diff
-             return ZZ.length > 0 ? ZZ : [sZ.H]
+             return hh.length > 0 ? hh : [Vh.F]
```

#### 1578. `bundles/bloxd.io/main.js` (Changed code · before: `L25850-L25851` → after: `L26149-L26150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26149-L26150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26149-L26150) · [Before (L25850-L25851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25850-L25851)

```diff
-             const aZ = (0, sZ.I)(ZZ);
-             return null !== aZ && aZ.menu === fZ && aZ.opt === QZ ? ZZ : GZ.has(fZ) ? [...KZ(ZZ), (0, sZ.c)(fZ, QZ)] : [(0, sZ.c)(fZ, QZ)]
+             const xh = (0, Vh.G)(hh);
+             return null !== xh && xh.menu === bh && xh.opt === Bh ? hh : kh.has(bh) ? [...Th(hh), (0, Vh.d)(bh, Bh)] : [(0, Vh.d)(bh, Bh)]
```

#### 1579. `bundles/bloxd.io/main.js` (Changed code · before: `L25855` → after: `L26154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26154) · [Before (L25855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25855)

```diff
-             return (0, sZ.x)(ZZ) === fZ ? uZ(ZZ) : gZ(ZZ, fZ, QZ)
+             return (0, Vh.w)(hh) === bh ? th(hh) : nh(hh, bh, Bh)
```

#### 1580. `bundles/bloxd.io/main.js` (Changed code · before: `L25860` → after: `L26159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26159) · [Before (L25860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25860)

```diff
-             return -1 === QZ ? ZZ : [...ZZ.slice(0, QZ), ...ZZ.slice(QZ + 1)]
+             return -1 === Bh ? hh : [...hh.slice(0, Bh), ...hh.slice(Bh + 1)]
```

#### 1581. `bundles/bloxd.io/main.js` (Changed code · before: `L25864` → after: `L26163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26163) · [Before (L25864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25864)

```diff
-             return null === (0, sZ.I)(ZZ) ? ZZ : uZ(ZZ)
+             return null === (0, Vh.G)(hh) ? hh : th(hh)
```

#### 1582. `bundles/bloxd.io/main.js` (Changed code · before: `L25868-L25869` → after: `L26167-L26168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26167-L26168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26167-L26168) · [Before (L25868-L25869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25868-L25869)

```diff
-             const fZ = ZZ.filter((ZZ => "page" === ZZ.kind && ZZ.page !== aZ.s.WORLD_CODE));
-             return fZ.length === ZZ.length ? ZZ : fZ
+             const bh = hh.filter((hh => "page" === hh.kind && hh.page !== xh.o.WORLD_CODE));
+             return bh.length === hh.length ? hh : bh
```

#### 1583. `bundles/bloxd.io/main.js` (Changed code · before: `L25873` → after: `L26172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26172) · [Before (L25873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25873)

```diff
-             return 0 === ZZ.length ? ZZ : ZZ.slice(0, -1)
+             return 0 === hh.length ? hh : hh.slice(0, -1)
```

#### 1584. `bundles/bloxd.io/main.js` (Changed code · before: `L25877` → after: `L26176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26176) · [Before (L25877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25877)

```diff
-             return 0 === ZZ.length || (0, sZ.p)(ZZ)
+             return 0 === hh.length || (0, Vh.o)(hh)
```

#### 1585. `bundles/bloxd.io/main.js` (Changed code · before: `L25883` → after: `L26182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26182) · [Before (L25883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25883)

```diff
-         }, , , , (ZZ, fZ, QZ) => {
+         }, , , , , , , , , (hh, bh, Bh) => {
```

#### 1586. `bundles/bloxd.io/main.js` (Changed code · before: `L25887` → after: `L26186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26186) · [Before (L25887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25887)

```diff
-           var aZ = QZ(1360),
+           var xh = Bh(1326),
```

#### 1587. `bundles/bloxd.io/main.js` (Changed code · before: `L25889` → after: `L26188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26188) · [Before (L25889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25889)

```diff
-             GZ = QZ(1395);
+             kh = Bh(1364);
```

#### 1588. `bundles/bloxd.io/main.js` (Changed code · before: `L25900-L25904` → after: `L26199-L26203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26199-L26203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26199-L26203) · [Before (L25900-L25904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25900-L25904)

```diff
-         }, , , , , , , , (ZZ, fZ, QZ) => {
-           ZZ.exports = QZ(1400)
-         }, , , , , (ZZ, fZ, QZ) => {
-           QZ(83);
-           var aZ = QZ(74),
+         }, , , , , , (hh, bh, Bh) => {
+           hh.exports = Bh(1367)
+         }, , , (hh, bh, Bh) => {
+           Bh(59);
+           var xh = Bh(52),
```

#### 1589. `bundles/bloxd.io/main.js` (Changed code · before: `L25936` → after: `L26235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26235) · [Before (L25936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25936)

```diff
-         }, , , , , , , , , (ZZ, fZ, QZ) => {
+         }, , , , , , , , (hh, bh, Bh) => {
```

#### 1590. `bundles/bloxd.io/main.js` (Changed code · before: `L25938` → after: `L26237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26237) · [Before (L25938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25938)

```diff
-             d: () => sZ
+             b: () => Vh
```

#### 1591. `bundles/bloxd.io/main.js` (Changed code · before: `L25940` → after: `L26239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26239) · [Before (L25940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25940)

```diff
-           var aZ = QZ(116);
+           var xh = Bh(87);
```

#### 1592. `bundles/bloxd.io/main.js` (Changed code · before: `L25949` → after: `L26248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26248) · [Before (L25949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25949)

```diff
-         }, , , , , , (ZZ, fZ, QZ) => {
+         }, , , , , , , , , (hh, bh, Bh) => {
```

#### 1593. `bundles/bloxd.io/main.js` (Changed code · before: `L25951` → after: `L26250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26250) · [Before (L25951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25951)

```diff
-             d: () => gZ,
+             e: () => Wh,
```

#### 1594. `bundles/bloxd.io/main.js` (Changed code · before: `L25954-L25955` → after: `L26253-L26254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26253-L26254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26253-L26254) · [Before (L25954-L25955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25954-L25955)

```diff
-             k: () => IZ,
-             o: () => NZ,
+             j: () => Th,
+             n: () => oh,
```

#### 1595. `bundles/bloxd.io/main.js` (Changed code · before: `L25957-L25958` → after: `L26256-L26258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26256-L26258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26256-L26258) · [Before (L25957-L25958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25957-L25958)

```diff
-             r: () => pZ,
-             s: () => KZ
+             s: () => Oh,
+             u: () => Zh,
+             v: () => th
```

#### 1596. `bundles/bloxd.io/main.js` (Changed code · before: `L25960` → after: `L26260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26260) · [Before (L25960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25960)

```diff
-           var aZ = QZ(1167);
+           var xh = Bh(1114);
```

#### 1597. `bundles/bloxd.io/main.js` (Changed code · before: `L25970` → after: `L26270-L26275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26270-L26275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26270-L26275) · [Before (L25970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25970)

```diff
-           const yZ = `(orientation: portrait) and (max-width: ${GZ}px)`,
+           const vh = 820;
+ 
+           function Zh(hh, bh) {
+             return Oh(hh, bh) && bh <= vh
+           }
+           const Rh = `(orientation: portrait) and (max-width: ${kh}px)`,
```

#### 1598. `bundles/bloxd.io/main.js` (Changed code · before: `L25976` → after: `L26281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26281) · [Before (L25976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25976)

```diff
-           const gZ = `(orientation: landscape) and (max-height: ${rZ}px)`;
+           const Wh = `(orientation: landscape) and (max-height: ${nh}px)`;
```

#### 1599. `bundles/bloxd.io/main.js` (Changed code · before: `L25987` → after: `L26292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26292) · [Before (L25987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25987)

```diff
-             return (0, aZ.o)(aZ.i)
+             return (0, xh.k)(xh.g)
```

#### 1600. `bundles/bloxd.io/main.js` (Changed code · before: `L25989` → after: `L26294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26294) · [Before (L25989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25989)

```diff
-         }, , , , , , , (ZZ, fZ, QZ) => {
+         }, , , , (hh, bh, Bh) => {
```

#### 1601. `bundles/bloxd.io/main.js` (Changed code · before: `L25991` → after: `L26296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26296) · [Before (L25991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25991)

```diff
-             d: () => KZ
+             e: () => Th
```

#### 1602. `bundles/bloxd.io/main.js` (Changed code · before: `L25993-L25994` → after: `L26298-L26299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26298-L26299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26298-L26299) · [Before (L25993-L25994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25993-L25994)

```diff
-           var aZ = QZ(74),
-             sZ = QZ(92),
+           var xh = Bh(52),
+             Vh = Bh(66),
```

#### 1603. `bundles/bloxd.io/main.js` (Changed code · before: `L25996` → after: `L26301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26301) · [Before (L25996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L25996)

```diff
-             pZ = QZ(1428);
+             Oh = Bh(1391);
```

#### 1604. `bundles/bloxd.io/main.js` (Changed code · before: `L26014` → after: `L26319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26319) · [Before (L26014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26014)

```diff
-             return (0, aZ.useEffect)((() => (NZ || (NZ = !0, GZ.l.subscribe("userContextUpdated", (ZZ => {
+             return (0, xh.useEffect)((() => (Rh || (Rh = !0, kh.i.subscribe("userContextUpdated", (hh => {
```

#### 1605. `bundles/bloxd.io/main.js` (Changed code · before: `L26019` → after: `L26324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26324) · [Before (L26019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26019)

```diff
-             })), GZ.l.subscribe("userContextIsUpdating", (() => {
+             })), kh.i.subscribe("userContextIsUpdating", (() => {
```

#### 1606. `bundles/bloxd.io/main.js` (Changed code · before: `L26040` → after: `L26345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26345) · [Before (L26040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26040)

```diff
-         }, , , , , , (ZZ, fZ, QZ) => {
+         }, , , (hh, bh, Bh) => {
```

#### 1607. `bundles/bloxd.io/main.js` (Changed code · before: `L26065-L26066` → after: `L26370-L26371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26370-L26371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26370-L26371) · [Before (L26065-L26066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26065-L26066)

```diff
-           var aZ = QZ(1155),
-             sZ = QZ(1436),
+           var xh = Bh(1100),
+             Vh = Bh(1394),
```

#### 1608. `bundles/bloxd.io/main.js` (Changed code · before: `L26068-L26074` → after: `L26373-L26379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26373-L26379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26373-L26379) · [Before (L26068-L26074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26068-L26074)

```diff
-             pZ = QZ(459),
-             yZ = QZ(475),
-             rZ = QZ(1203),
-             NZ = QZ(2559),
-             gZ = QZ(450),
-             IZ = QZ(739),
-             CZ = QZ(493);
+             Oh = Bh(395),
+             vh = Bh(423),
+             Zh = Bh(1167),
+             Rh = Bh(2576),
+             nh = Bh(391),
+             oh = Bh(721),
+             Wh = Bh(437);
```

#### 1609. `bundles/bloxd.io/main.js` (Changed code · before: `L26079-L26081` → after: `L26384-L26386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26384-L26386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26384-L26386) · [Before (L26079-L26081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26079-L26081)

```diff
-           var vZ = QZ(143),
-             uZ = QZ(164),
-             qZ = QZ(746);
+           var Hh = Bh(104),
+             th = Bh(128),
+             fh = Bh(734);
```

#### 1610. `bundles/bloxd.io/main.js` (Changed code · before: `L26088` → after: `L26393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26393) · [Before (L26088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26088)

```diff
-                 if ((0, uZ.l)(ZZ)) return {
+                 if ((0, th.i)(hh)) return {
```

#### 1611. `bundles/bloxd.io/main.js` (Changed code · before: `L26091` → after: `L26396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26396) · [Before (L26091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26091)

```diff
-                   schematicId: (0, uZ.v)(ZZ),
+                   schematicId: (0, th.s)(hh),
```

#### 1612. `bundles/bloxd.io/main.js` (Changed code · before: `L26094` → after: `L26399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26399) · [Before (L26094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26094)

```diff
-                 if ("classic" === ZZ && fZ && !(0, qZ.F)(fZ)) return {
+                 if ("classic" === hh && bh && !(0, fh.t)(bh)) return {
```

#### 1613. `bundles/bloxd.io/main.js` (Changed code · before: `L26102` → after: `L26407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26407) · [Before (L26102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26102)

```diff
-                   gameNameWithVariation: null !== aZ && void 0 !== aZ ? aZ : ZZ,
+                   gameNameWithVariation: null !== xh && void 0 !== xh ? xh : hh,
```

#### 1614. `bundles/bloxd.io/main.js` (Changed code · before: `L26129` → after: `L26434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26434) · [Before (L26129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26129)

```diff
-             }(ZZ, GZ, !!QZ && (0, qZ.r)(QZ) === CZ.d.STANDARD && !sZ ? QZ : void 0)
+             }(hh, kh, !!Bh && (0, fh.k)(Bh) === Wh.c.STANDARD && !Vh ? Bh : void 0)
```

#### 1615. `bundles/bloxd.io/main.js` (Changed code · before: `L26132` → after: `L26437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26437) · [Before (L26132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26132)

```diff
-             oZ = QZ(1442);
+             mh = Bh(1400);
```

#### 1616. `bundles/bloxd.io/main.js` (Changed code · before: `L26146` → after: `L26451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26451) · [Before (L26146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26146)

```diff
-               return fZ instanceof Error ? fZ : cZ(fZ)
+               return bh instanceof Error ? bh : Ch(bh)
```

#### 1617. `bundles/bloxd.io/main.js` (Changed code · before: `L26207-L26208` → after: `L26512-L26513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26512-L26513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26512-L26513) · [Before (L26207-L26208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26207-L26208)

```diff
-                 }).intervalCap && ZZ.intervalCap >= 1)) throw new TypeError(`Expected \`intervalCap\` to be a number from 1 and up, got \`${ZZ.intervalCap?.toString()??""}\` (${typeof ZZ.intervalCap})`);
-               if (void 0 === ZZ.interval || !(Number.isFinite(ZZ.interval) && ZZ.interval >= 0)) throw new TypeError(`Expected \`interval\` to be a finite number >= 0, got \`${ZZ.interval?.toString()??""}\` (${typeof ZZ.interval})`);
+                 }).intervalCap && hh.intervalCap >= 1)) throw new TypeError(`Expected \`intervalCap\` to be a number from 1 and up, got \`${hh.intervalCap?.toString()??""}\` (${typeof hh.intervalCap})`);
+               if (void 0 === hh.interval || !(Number.isFinite(hh.interval) && hh.interval >= 0)) throw new TypeError(`Expected \`interval\` to be a finite number >= 0, got \`${hh.interval?.toString()??""}\` (${typeof hh.interval})`);
```

#### 1618. `bundles/bloxd.io/main.js` (Changed code · before: `L26230` → after: `L26535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26535) · [Before (L26230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26230)

```diff
-                 this.#aZ = this.#fZ ? this.#gZ : 0
+                 this.#xh = this.#bh ? this.#nh : 0
```

#### 1619. `bundles/bloxd.io/main.js` (Changed code · before: `L26251` → after: `L26556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26556) · [Before (L26251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26251)

```diff
-               0 === this.#aZ && 0 === this.#gZ && this.#yZ && (clearInterval(this.#yZ), this.#yZ = void 0), this.#aZ = this.#fZ ? this.#gZ : 0, this.#cZ()
+               0 === this.#xh && 0 === this.#nh && this.#vh && (clearInterval(this.#vh), this.#vh = void 0), this.#xh = this.#bh ? this.#nh : 0, this.#Ch()
```

#### 1620. `bundles/bloxd.io/main.js` (Changed code · before: `L26260` → after: `L26565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26565) · [Before (L26260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26260)

```diff
-               if (!("number" === typeof ZZ && ZZ >= 1)) throw new TypeError(`Expected \`concurrency\` to be a number from 1 and up, got \`${ZZ}\` (${typeof ZZ})`);
+               if (!("number" === typeof hh && hh >= 1)) throw new TypeError(`Expected \`concurrency\` to be a number from 1 and up, got \`${hh}\` (${typeof hh})`);
```

#### 1621. `bundles/bloxd.io/main.js` (Changed code · before: `L26298` → after: `L26603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26603) · [Before (L26298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26298)

```diff
-                         if ("number" !== typeof QZ || 1 !== Math.sign(QZ)) throw new TypeError(`Expected \`milliseconds\` to be a positive number, got \`${QZ}\``);
+                         if ("number" !== typeof Bh || 1 !== Math.sign(Bh)) throw new TypeError(`Expected \`milliseconds\` to be a positive number, got \`${Bh}\``);
```

#### 1622. `bundles/bloxd.io/main.js` (Changed code · before: `L26314` → after: `L26619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26619) · [Before (L26314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26314)

```diff
-                           } else "function" === typeof ZZ.cancel && ZZ.cancel(), !1 === sZ ? yZ() : sZ instanceof Error ? rZ(sZ) : (NZ.message = sZ ?? `Promise timed out after ${QZ} milliseconds`, rZ(NZ))
+                           } else "function" === typeof hh.cancel && hh.cancel(), !1 === Vh ? vh() : Vh instanceof Error ? Zh(Vh) : (Rh.message = Vh ?? `Promise timed out after ${Bh} milliseconds`, Zh(Rh))
```

#### 1623. `bundles/bloxd.io/main.js` (Changed code · before: `L26384` → after: `L26689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26689) · [Before (L26384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26384)

```diff
-           var SZ = QZ(1449),
+           var Lh = Bh(1403),
```

#### 1624. `bundles/bloxd.io/main.js` (Changed code · before: `L26387-L26396` → after: `L26692-L26703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26692-L26703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26692-L26703) · [Before (L26387-L26396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26387-L26396)

```diff
-             MZ = (QZ(1466), QZ(1474)),
-             XZ = QZ(1493),
-             dZ = QZ(1488),
-             EZ = QZ(1502),
-             tZ = QZ(1506),
-             iZ = QZ(1693),
-             HZ = QZ(1708),
-             PZ = QZ(1743);
-           var UZ = QZ(2586),
-             kZ = QZ(1782),
+             Ih = (Bh(1428), Bh(1430)),
+             Jh = Bh(1445),
+             Sh = Bh(1438),
+             ah = Bh(1452),
+             Nh = Bh(1461),
+             gh = Bh(1701),
+             Fh = Bh(1718),
+             sh = Bh(1738);
+           var qh = Bh(2598),
+             zh = Bh(1804),
+             ch = Bh(1473),
+             Dh = Bh(419),
```

#### 1625. `bundles/bloxd.io/main.js` (Changed code · before: `L26398-L26406` → after: `L26705-L26711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26705-L26711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26705-L26711) · [Before (L26398-L26406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26398-L26406)

```diff
-             DZ = QZ(472),
-             YZ = QZ(1559),
-             OZ = QZ(2325),
-             FZ = QZ(1509),
-             TZ = QZ(826),
-             RZ = QZ(2354),
-             mZ = QZ(116),
-             lZ = QZ(1138),
-             xZ = QZ(2357);
+             eh = Bh(2372),
+             Gh = Bh(1467),
+             yh = Bh(810),
+             Ph = Bh(2392),
+             rh = Bh(87),
+             Uh = Bh(1086),
+             Ah = Bh(2397);
```

#### 1626. `bundles/bloxd.io/main.js` (Changed code · before: `L26421` → after: `L26726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26726) · [Before (L26421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26421)

```diff
-               return aZ = !0 === QZ.deleted ? this.deletedReplacement(ZZ) : null, null === aZ ? QZ : await fZ(aZ, (() => {}))
+               return xh = !0 === Bh.deleted ? this.deletedReplacement(hh) : null, null === xh ? Bh : await bh(xh, (() => {}))
```

#### 1627. `bundles/bloxd.io/main.js` (Changed code · before: `L26424-L26425` → after: `L26729-L26730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26729-L26730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26729-L26730) · [Before (L26424-L26425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26424-L26425)

```diff
-               if (!(ZZ instanceof pZ.e && 401 === ZZ.httpCode)) return null;
-               const QZ = (0, lZ.c)();
+               if (!(hh instanceof Oh.d && 401 === hh.httpCode)) return null;
+               const Bh = (0, Uh.g)();
```

#### 1628. `bundles/bloxd.io/main.js` (Changed code · before: `L26429` → after: `L26734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26734) · [Before (L26429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26429)

```diff
-               return null !== sZ && (console.error(`guest_token_fallback: the index refused recovered guest ${aZ}'s token, so the page plays as a fresh guest`), (0, xZ.g)((0, lZ.g)(sZ))), sZ
+               return null !== Vh && (console.error(`guest_token_fallback: the index refused recovered guest ${xh}'s token, so the page plays as a fresh guest`), (0, Ah.f)((0, Uh.i)(Vh))), Vh
```

#### 1629. `bundles/bloxd.io/main.js` (Changed code · before: `L26432` → after: `L26737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26737) · [Before (L26432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26432)

```diff
-               const fZ = (0, lZ.c)();
+               const bh = (0, Uh.g)();
```

#### 1630. `bundles/bloxd.io/main.js` (Changed code · before: `L26434-L26435` → after: `L26739-L26740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26739-L26740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26739-L26740) · [Before (L26434-L26435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26434-L26435)

```diff
-               const QZ = "none" === lZ.b.state() ? null : this.freshGuest("deleted");
-               return null !== QZ && console.warn(`guest_token_fallback: the page's guest ${(0,lZ.g)(ZZ)} was deleted, which the app's backup keeps, so the page plays as a fresh guest`), QZ
+               const Bh = "none" === Uh.e.state() ? null : this.freshGuest("deleted");
+               return null !== Bh && console.warn(`guest_token_fallback: the page's guest ${(0,Uh.i)(hh)} was deleted, which the app's backup keeps, so the page plays as a fresh guest`), Bh
```

#### 1631. `bundles/bloxd.io/main.js` (Changed code · before: `L26438` → after: `L26743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26743) · [Before (L26438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26438)

```diff
-               return this.fellBack.has(ZZ) ? null : (this.fellBack.add(ZZ), (0, lZ.E)())
+               return this.fellBack.has(hh) ? null : (this.fellBack.add(hh), (0, Uh.D)())
```

#### 1632. `bundles/bloxd.io/main.js` (Changed code · before: `L26441-L26442` → after: `L26746-L26747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26746-L26747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26746-L26747) · [Before (L26441-L26442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26441-L26442)

```diff
-           var jZ = QZ(2365),
-             BZ = QZ(1685);
+           var Eh = Bh(2405),
+             uh = Bh(1689);
```

#### 1633. `bundles/bloxd.io/main.js` (Changed code · before: `L26444-L26447` → after: `L26749-L26752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26749-L26752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26749-L26752) · [Before (L26444-L26447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26444-L26447)

```diff
-           var ff = QZ(1573),
-             Qf = QZ(2223),
-             af = QZ(2374),
-             sf = QZ(2195);
+           var bb = Bh(1535),
+             Bb = Bh(2216),
+             xb = Bh(2410),
+             Vb = Bh(2198);
```

#### 1634. `bundles/bloxd.io/main.js` (Changed code · before: `L26451` → after: `L26756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26756) · [Before (L26451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26451)

```diff
-             return ZZ instanceof pZ.e && 435 === ZZ.httpCode ? ZZ.responseBody : null
+             return hh instanceof Oh.d && 435 === hh.httpCode ? hh.responseBody : null
```

#### 1635. `bundles/bloxd.io/main.js` (Changed code · before: `L26482` → after: `L26787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26787) · [Before (L26482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26482)

```diff
-             const fZ = (0, ff.e)(ZZ.name, !mZ.featureFlags.canSeeRealPlayerNames),
+             const bh = (0, bb.c)(hh.name, !rh.featureFlags.canSeeRealPlayerNames),
```

#### 1636. `bundles/bloxd.io/main.js` (Changed code · before: `L26516` → after: `L26821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26821) · [Before (L26516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26516)

```diff
-                   typedConfirm: (0, FZ.C)(YZ.f.get().getCurrentLanguageCode(), "accountDeletion:deleteNowTypedConfirm", {
+                   typedConfirm: (0, Gh.w)(jh.f.get().getCurrentLanguageCode(), "accountDeletion:deleteNowTypedConfirm", {
```

#### 1637. `bundles/bloxd.io/main.js` (Changed code · before: `L26528` → after: `L26833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26833) · [Before (L26528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26528)

```diff
-                 const QZ = await (0, Qf.g)(`${VZ.clientSideServerUrls.indexUrl}${ZZ}`, {
+                 const Bh = await (0, Bb.f)(`${ch.clientSideServerUrls.indexUrl}${hh}`, {
```

#### 1638. `bundles/bloxd.io/main.js` (Changed code · before: `L26531` → after: `L26836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26836) · [Before (L26531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26531)

```diff
-                 if (QZ.status >= 500) throw new pZ.e(QZ.status, `${QZ.status} ${ZZ}`, null, null, null, (0, sf.g)(QZ));
+                 if (Bh.status >= 500) throw new Oh.d(Bh.status, `${Bh.status} ${hh}`, null, null, null, (0, Vb.f)(Bh));
```

#### 1639. `bundles/bloxd.io/main.js` (Changed code · before: `L26537` → after: `L26842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26842) · [Before (L26537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26537)

```diff
-               console.error(`Failed to post ${ZZ}:`, aZ), QZ = "accountDeletion:failed"
+               console.error(`Failed to post ${hh}:`, xh), Bh = "accountDeletion:failed"
```

#### 1640. `bundles/bloxd.io/main.js` (Changed code · before: `L26544-L26555` → after: `L26849-L26860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26849-L26860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26849-L26860) · [Before (L26544-L26555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26544-L26555)

```diff
-           var If = QZ(2282),
-             Cf = QZ(20),
-             Kf = QZ(869),
-             vf = QZ(2288),
-             uf = QZ(2310),
-             qf = QZ(2379),
-             zf = QZ(2418),
-             hf = QZ(2456),
-             of = QZ(2464),
-             nf = QZ(1532),
-             Jf = QZ(1698);
-           const bf = vf.e.requests["appCheck.getToken"].timeoutMs;
+           var ob = Bh(2280),
+             Wb = Bh(19),
+             Tb = Bh(858),
+             Hb = Bh(2289),
+             tb = Bh(2319),
+             fb = Bh(2419),
+             Xb = Bh(2458),
+             Kb = Bh(2503),
+             mb = Bh(2510),
+             wb = Bh(1493),
+             lb = Bh(1710);
+           const Cb = Hb.b.requests["appCheck.getToken"].timeoutMs;
```

#### 1641. `bundles/bloxd.io/main.js` (Changed code · before: `L26560` → after: `L26865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26865) · [Before (L26560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26560)

```diff
-               if (ZZ instanceof pZ.e) return String(ZZ.httpCode);
+               if (hh instanceof Oh.d) return String(hh.httpCode);
```

#### 1642. `bundles/bloxd.io/main.js` (Changed code · before: `L26564` → after: `L26869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26869) · [Before (L26564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26564)

```diff
-             (0, qf.reportClientError)("app_check", fZ, void 0 === QZ ? ZZ : `${ZZ}_${QZ}`)
+             (0, fb.reportClientError)("app_check", bh, void 0 === Bh ? hh : `${hh}_${Bh}`)
```

#### 1643. `bundles/bloxd.io/main.js` (Changed code · before: `L26605` → after: `L26910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26910) · [Before (L26605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26605)

```diff
-             return ZZ >= 0 && ZZ < 18e4 ? Sf : null
+             return hh >= 0 && hh < 18e4 ? Qb : null
```

#### 1644. `bundles/bloxd.io/main.js` (Changed code · before: `L26609` → after: `L26914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26914) · [Before (L26609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26609)

```diff
-             const aZ = () => (null === QZ && ((0, BZ.h)("appCheck_b"), QZ = async function() {
+             const xh = () => (null === Bh && ((0, uh.g)("appCheck_b"), Bh = async function() {
```

#### 1645. `bundles/bloxd.io/main.js` (Changed code · before: `L26613` → after: `L26918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26918) · [Before (L26613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26613)

```diff
-                   token: await MZ.b.getRecaptchaToken()
+                   token: await Ih.e.getRecaptchaToken()
```

#### 1646. `bundles/bloxd.io/main.js` (Changed code · before: `L26623` → after: `L26928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26928) · [Before (L26623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26623)

```diff
-                 const ZZ = await (0, Jf.n)("app_check_ask_reuse_v1", {
+                 const hh = await (0, lb.k)("app_check_ask_reuse_v1", {
```

#### 1647. `bundles/bloxd.io/main.js` (Changed code · before: `L26634` → after: `L26939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26939) · [Before (L26634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26634)

```diff
-               if (null === fZ.ask) fZ.ask = null !== (yZ = sZ ? Mf() : null) && void 0 !== yZ ? yZ : function() {
+               if (null === bh.ask) bh.ask = null !== (vh = Vh ? db() : null) && void 0 !== vh ? vh : function() {
```

#### 1648. `bundles/bloxd.io/main.js` (Changed code · before: `L26641` → after: `L26946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26946) · [Before (L26641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26641)

```diff
-             const NZ = pZ.posted ? null : await Promise.race([pZ.token, (0, DZ.N)(2500).then((() => "tooSlow"))]),
+             const Rh = Oh.posted ? null : await Promise.race([Oh.token, (0, Dh.P)(2500).then((() => "tooSlow"))]),
```

#### 1649. `bundles/bloxd.io/main.js` (Changed code · before: `L26656` → after: `L26961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26961) · [Before (L26656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26656)

```diff
-                   } = await ha(`${VZ.clientSideServerUrls.indexUrl}/index/app-traffic-code`, {
+                   } = await fx(`${ch.clientSideServerUrls.indexUrl}/index/app-traffic-code`, {
```

#### 1650. `bundles/bloxd.io/main.js` (Changed code · before: `L26666` → after: `L26971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26971) · [Before (L26666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26666)

```diff
-               if (null !== QZ) return (0, zf.o)("appCheck"), QZ;
+               if (null !== Bh) return (0, Xb.p)("appCheck"), Bh;
```

#### 1651. `bundles/bloxd.io/main.js` (Changed code · before: `L26669` → after: `L26974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26974) · [Before (L26669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26669)

```diff
-             const KZ = "b" === (null === gZ || void 0 === gZ ? void 0 : gZ.method) ? gZ : await aZ();
+             const Th = "b" === (null === nh || void 0 === nh ? void 0 : nh.method) ? nh : await xh();
```

#### 1652. `bundles/bloxd.io/main.js` (Changed code · before: `L26674` → after: `L26979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26979) · [Before (L26674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26674)

```diff
-             return (0, zf.o)(`appCheck_b_${(GZ?fZ.refused:rZ)?"refused":null!==CZ&&void 0!==CZ?CZ:"late"}`), vZ
+             return (0, Xb.p)(`appCheck_b_${(kh?bh.refused:Zh)?"refused":null!==Wh&&void 0!==Wh?Wh:"late"}`), Hh
```

#### 1653. `bundles/bloxd.io/main.js` (Changed code · before: `L26679` → after: `L26984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26984) · [Before (L26679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26679)

```diff
-             } = await ha(`${VZ.clientSideServerUrls.indexUrl}/index/traffic-code`, {
+             } = await fx(`${ch.clientSideServerUrls.indexUrl}/index/traffic-code`, {
```

#### 1654. `bundles/bloxd.io/main.js` (Changed code · before: `L26684` → after: `L26989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26989) · [Before (L26684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26684)

```diff
-               [pZ.eb]: of.q.client
+               [Oh.xb]: mb.m.client
```

#### 1655. `bundles/bloxd.io/main.js` (Changed code · before: `L26688-L26699` → after: `L26993-L27004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26993-L27004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L26993-L27004) · [Before (L26688-L26699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26688-L26699)

```diff
-           var Ef = QZ(2478),
-             tf = QZ(1149),
-             Hf = QZ(2486),
-             Pf = QZ(2150),
-             Uf = QZ(167),
-             kf = QZ(2495),
-             Vf = QZ(1621),
-             Df = QZ(904),
-             Yf = QZ(1940),
-             Of = QZ(1951),
-             Ff = QZ(1946),
-             Tf = QZ(1725);
+           var Sb = Bh(2521),
+             ab = Bh(1093),
+             Nb = Bh(2527),
+             gb = Bh(2141),
+             Fb = Bh(133),
+             sb = Bh(2533),
+             qb = Bh(1600),
+             zb = Bh(886),
+             cb = Bh(1952),
+             Db = Bh(1960),
+             jb = Bh(1958),
+             eb = Bh(1729);
```

#### 1656. `bundles/bloxd.io/main.js` (Changed code · before: `L26707` → after: `L27012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27012) · [Before (L26707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26707)

```diff
-               durationMs: (0, Ff.d)(fZ, Df.zb),
+               durationMs: (0, jb.c)(bh, zb.Gb),
```

#### 1657. `bundles/bloxd.io/main.js` (Changed code · before: `L26709` → after: `L27014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27014) · [Before (L26709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26709)

```diff
-               ...(0, Yf.b)()
+               ...(0, cb.c)()
```

#### 1658. `bundles/bloxd.io/main.js` (Changed code · before: `L26711` → after: `L27016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27016) · [Before (L26711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26711)

```diff
-           }(0, BZ.A)((ZZ => {
+           }(0, uh.x)((hh => {
```

#### 1659. `bundles/bloxd.io/main.js` (Changed code · before: `L26722` → after: `L27027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27027) · [Before (L26722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26722)

```diff
-             lf(`${Df.nc}:${fZ}:${QZ}:${pZ}`, sZ), null !== GZ && (lf(`widget_blocked:${pZ}`, GZ.blockedMs), lf(`widget_longest:${pZ}`, GZ.longestMs), null !== GZ.crossOriginTaskMs && lf(`widget_xorigin:${pZ}`, GZ.crossOriginTaskMs))
+             Pb(`${zb.vc}:${bh}:${Bh}:${Oh}`, Vh), null !== kh && (Pb(`widget_blocked:${Oh}`, kh.blockedMs), Pb(`widget_longest:${Oh}`, kh.longestMs), null !== kh.crossOriginTaskMs && Pb(`widget_xorigin:${Oh}`, kh.crossOriginTaskMs))
```

#### 1660. `bundles/bloxd.io/main.js` (Changed code · before: `L26724-L26732` → after: `L27029-L27032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27029-L27032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27029-L27032) · [Before (L26724-L26732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26724-L26732)

```diff
-           var xf = QZ(2497),
-             wf = QZ(1779),
-             jf = QZ(2509),
-             Bf = QZ(2517),
-             ZQ = QZ(2530),
-             fQ = QZ(1775),
-             QQ = QZ(1078),
-             aQ = QZ(2285),
-             sQ = QZ(2541),
+           var rb = Bh(2324),
+             Ub = Bh(1799),
+             Ab = Bh(2536),
+             Mb = Bh(2539),
```

#### 1661. `bundles/bloxd.io/main.js` (Changed code · before: `L26734-L26737` → after: `L27034-L27042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27034-L27042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27034-L27042) · [Before (L26734-L26737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26734-L26737)

```diff
-             pQ = QZ(2557),
-             yQ = QZ(2561),
-             rQ = QZ(2574),
-             NQ = QZ(2568);
+             ub = Bh(1794),
+             hB = Bh(1043),
+             bB = Bh(2283),
+             BB = Bh(2554),
+             xB = Bh(2556),
+             VB = Bh(2572),
+             kB = Bh(2580),
+             OB = Bh(2586),
+             vB = Bh(2582);
```

#### 1662. `bundles/bloxd.io/main.js` (Changed code · before: `L26741` → after: `L27046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27046) · [Before (L26741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26741)

```diff
-                 (0, NQ.m)("gameCenter", fZ), this.logInOnHomepage(new GQ.d(ZZ, fZ))
+                 (0, vB.o)("gameCenter", bh), this.logInOnHomepage(new xB.c(hh, bh))
```

#### 1663. `bundles/bloxd.io/main.js` (Changed code · before: `L26745` → after: `L27050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27050) · [Before (L26745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26745)

```diff
-               if (await this.appVersionPolicySettled, (0, pQ.h)()) return void await this.logIn(ZZ);
+               if (await this.appVersionPolicySettled, (0, VB.c)()) return void await this.logIn(hh);
```

#### 1664. `bundles/bloxd.io/main.js` (Changed code · before: `L26750` → after: `L27055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27055) · [Before (L26750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26750)

```diff
-               this.held = fZ, (0, pQ.j)((() => {
+               this.held = bh, (0, VB.e)((() => {
```

#### 1665. `bundles/bloxd.io/main.js` (Changed code · before: `L26763` → after: `L27068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27068) · [Before (L26763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26763)

```diff
-               } else console.log(`Dropping a late Game Center sign-in: ${fZ}`)
+               } else console.log(`Dropping a late Game Center sign-in: ${bh}`)
```

#### 1666. `bundles/bloxd.io/main.js` (Changed code · before: `L26766` → after: `L27071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27071) · [Before (L26766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26766)

```diff
-               return (0, sQ.k)(this.bridge, rZ.e.GAME_CENTER) ? null !== Cf.e.get("appUpdateStoreUrl") ? "the app must update first" : (0, rQ.e)(ZZ) ? "the player kept playing as a guest" : null !== Cf.e.get("gameAccountSwitchPrompt") ? "the player is already asked to switch acco … [truncated]
+               return (0, BB.o)(this.bridge, Zh.c.GAME_CENTER) ? null !== Wb.d.get("appUpdateStoreUrl") ? "the app must update first" : (0, OB.e)(hh) ? "the player kept playing as a guest" : null !== Wb.d.get("gameAccountSwitchPrompt") ? "the player is already asked to switch acco … [truncated]
```

#### 1667. `bundles/bloxd.io/main.js` (Changed code · before: `L26775` → after: `L27080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27080) · [Before (L26775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26775)

```diff
-             return ZZ.currentType() === rZ.e.ANONYMOUS && (0, pQ.h)()
+             return hh.currentType() === Zh.c.ANONYMOUS && (0, VB.c)()
```

#### 1668. `bundles/bloxd.io/main.js` (Changed code · before: `L26780` → after: `L27085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27085) · [Before (L26780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26780)

```diff
-               this.runLoginJob = ZZ, this.bridge = fZ, this.appVersionPolicySettled = QZ, this.appIosMajor = aZ, this.refresh = void 0, this.silentLink = void 0, this.refresh = new pQ.e(fZ, {
+               this.runLoginJob = hh, this.bridge = bh, this.appVersionPolicySettled = Bh, this.appIosMajor = xh, this.refresh = void 0, this.silentLink = void 0, this.refresh = new VB.b(bh, {
```

#### 1669. `bundles/bloxd.io/main.js` (Changed code · before: `L26792` → after: `L27097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27097) · [Before (L26792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26792)

```diff
-               }), this.silentLink = new yQ.d(fZ, {
+               }), this.silentLink = new kB.c(bh, {
```

#### 1670. `bundles/bloxd.io/main.js` (Changed code · before: `L26795` → after: `L27100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27100) · [Before (L26795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26795)

```diff
-               }), new gQ(fZ, QZ, (ZZ => this.logInLate(rZ.e.GAME_CENTER, ZZ)))
+               }), new ZB(bh, Bh, (hh => this.logInLate(Zh.c.GAME_CENTER, hh)))
```

#### 1671. `bundles/bloxd.io/main.js` (Changed code · before: `L26801-L26802` → after: `L27106-L27107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27106-L27107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27106-L27107) · [Before (L26801-L26802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26801-L26802)

```diff
-                 const QZ = (0, sQ.d)(this.bridge);
-                 if (null === QZ || (0, sQ.g)()) return !1;
+                 const Bh = (0, BB.g)(this.bridge);
+                 if (null === Bh || (0, BB.j)()) return !1;
```

#### 1672. `bundles/bloxd.io/main.js` (Changed code · before: `L26806` → after: `L27111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27111) · [Before (L26806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26806)

```diff
-                 const aZ = this.signInSilently(QZ, (() => !fZ || (0, pQ.h)())).then((ZZ => {
+                 const xh = this.signInSilently(Bh, (() => !bh || (0, VB.c)())).then((hh => {
```

#### 1673. `bundles/bloxd.io/main.js` (Changed code · before: `L26810` → after: `L27115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27115) · [Before (L26810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26810)

```diff
-                     return null !== fZ && (0, rQ.e)(fZ.accountId) ? (console.log(`Not logging in with ${QZ}: the player kept playing as a guest`), null) : fZ
+                     return null !== bh && (0, OB.e)(bh.accountId) ? (console.log(`Not logging in with ${Bh}: the player kept playing as a guest`), null) : bh
```

#### 1674. `bundles/bloxd.io/main.js` (Changed code · before: `L26817` → after: `L27122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27122) · [Before (L26817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26817)

```diff
-                 return "timedOut" === sZ ? (console.warn(`No ${QZ} sign-in within 6000ms, so starting as a guest`), aZ.then((ZZ => null !== ZZ && this.logInLate(QZ, ZZ))), !1) : null !== sZ && await this.logInSilently(QZ, sZ, {
+                 return "timedOut" === Vh ? (console.warn(`No ${Bh} sign-in within 6000ms, so starting as a guest`), xh.then((hh => null !== hh && this.logInLate(Bh, hh))), !1) : null !== Vh && await this.logInSilently(Bh, Vh, {
```

#### 1675. `bundles/bloxd.io/main.js` (Changed code · before: `L26827-L26828` → after: `L27132-L27133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27132-L27133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27132-L27133) · [Before (L26827-L26828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26827-L26828)

```diff
-               const QZ = sQ.c[ZZ];
-               if (await this.appVersionPolicySettled, !(0, sQ.k)(this.bridge, ZZ)) throw new wf.g("unavailable");
+               const Bh = BB.e[hh];
+               if (await this.appVersionPolicySettled, !(0, BB.o)(this.bridge, hh)) throw new Ub.i("unavailable");
```

#### 1676. `bundles/bloxd.io/main.js` (Changed code · before: `L26830-L26832` → after: `L27135-L27137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27135-L27137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27135-L27137) · [Before (L26830-L26832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26830-L26832)

```diff
-                 const sZ = await this.bridge.request(`${QZ}.signIn`, {});
-                 if ((0, NQ.m)(QZ, sZ), "reason" in sZ) throw new wf.g(sZ.reason);
-                 const GZ = (0, GQ.g)(this.bridge, sZ);
+                 const Vh = await this.bridge.request(`${Bh}.signIn`, {});
+                 if ((0, vB.o)(Bh, Vh), "reason" in Vh) throw new Ub.i(Vh.reason);
+                 const kh = (0, xB.e)(this.bridge, Vh);
```

#### 1677. `bundles/bloxd.io/main.js` (Changed code · before: `L26836` → after: `L27141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27141) · [Before (L26836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26836)

```diff
-                   throw "linkedElsewhere" === (0, fQ.A)(yZ) && (0, rQ.g)(GZ.accountId, !1), yZ
+                   throw "linkedElsewhere" === (0, ub.B)(vh) && (0, OB.g)(kh.accountId, !1), vh
```

#### 1678. `bundles/bloxd.io/main.js` (Changed code · before: `L26847-L26848` → after: `L27152-L27153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27152-L27153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27152-L27153) · [Before (L26847-L26848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26847-L26848)

```diff
-               (0, sQ.d)(this.bridge) === ZZ && ((0, sQ.i)(), this.bridge.request(`${sQ.c[ZZ]}.signOut`, {}).catch((fZ => {
-                 console.warn(`Failed to sign the app's ${ZZ} sign-in out:`, fZ)
+               (0, BB.g)(this.bridge) === hh && ((0, BB.l)(), this.bridge.request(`${BB.e[hh]}.signOut`, {}).catch((bh => {
+                 console.warn(`Failed to sign the app's ${hh} sign-in out:`, bh)
```

#### 1679. `bundles/bloxd.io/main.js` (Changed code · before: `L26852` → after: `L27157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27157) · [Before (L26852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26852)

```diff
-               const QZ = sQ.c[ZZ];
+               const Bh = BB.e[hh];
```

#### 1680. `bundles/bloxd.io/main.js` (Changed code · before: `L26854-L26859` → after: `L27159-L27164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27159-L27164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27159-L27164) · [Before (L26854-L26859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26854-L26859)

```diff
-                 if (await this.appVersionPolicySettled, !(0, sQ.k)(this.bridge, ZZ)) return console.log(`Not signing in with ${ZZ}: the app version policy switches ${QZ} off`), IQ;
-                 if (ZZ === rZ.e.GAME_CENTER && (aZ = this.bridge.appHello, sZ = this.appIosMajor, "ios" === (null === aZ || void 0 === aZ ? void 0 : aZ.platform) && (0, aQ.f)(aZ.appVersion, "1.6.0") >= 0 && (null === sZ || sZ < 26) && !(0, NQ.c)())) return console.log(`Not signin … [truncated]
-                 if (null !== Cf.e.get("appUpdateStoreUrl")) return console.log(`Not signing in with ${ZZ}: the app must update first`), IQ;
-                 if (!fZ()) return console.log(`Not signing in with ${ZZ}: the player left the homepage or signed out while the app version policy loaded`), IQ;
-                 const GZ = await this.bridge.request(`${QZ}.signInSilently`, {});
-                 return (0, NQ.m)(QZ, GZ), "reason" in GZ ? (console.log(`No silent ${ZZ} sign-in: ${GZ.reason}`), "dismissed" === GZ.reason && (0, sQ.i)(), {
+                 if (await this.appVersionPolicySettled, !(0, BB.o)(this.bridge, hh)) return console.log(`Not signing in with ${hh}: the app version policy switches ${Bh} off`), RB;
+                 if (hh === Zh.c.GAME_CENTER && (xh = this.bridge.appHello, Vh = this.appIosMajor, "ios" === (null === xh || void 0 === xh ? void 0 : xh.platform) && (0, bB.f)(xh.appVersion, "1.6.0") >= 0 && (null === Vh || Vh < 26) && !(0, vB.e)())) return console.log(`Not signin … [truncated]
+                 if (null !== Wb.d.get("appUpdateStoreUrl")) return console.log(`Not signing in with ${hh}: the app must update first`), RB;
+                 if (!bh()) return console.log(`Not signing in with ${hh}: the player left the homepage or signed out while the app version policy loaded`), RB;
+                 const kh = await this.bridge.request(`${Bh}.signInSilently`, {});
+                 return (0, vB.o)(Bh, kh), "reason" in kh ? (console.log(`No silent ${hh} sign-in: ${kh.reason}`), "dismissed" === kh.reason && (0, BB.l)(), {
```

#### 1681. `bundles/bloxd.io/main.js` (Changed code · before: `L26861` → after: `L27166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27166) · [Before (L26861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26861)

```diff
-                   asked: (0, NQ.j)(GZ)
+                   asked: (0, vB.l)(kh)
```

#### 1682. `bundles/bloxd.io/main.js` (Changed code · before: `L26863` → after: `L27168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27168) · [Before (L26863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26863)

```diff
-                   credential: (0, GQ.g)(this.bridge, GZ),
+                   credential: (0, xB.e)(this.bridge, kh),
```

#### 1683. `bundles/bloxd.io/main.js` (Changed code · before: `L26867` → after: `L27172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27172) · [Before (L26867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26867)

```diff
-                 return console.warn(`The app's silent ${ZZ} sign-in failed:`, GZ), IQ
+                 return console.warn(`The app's silent ${hh} sign-in failed:`, kh), RB
```

#### 1684. `bundles/bloxd.io/main.js` (Changed code · before: `L26892` → after: `L27197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27197) · [Before (L26892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26892)

```diff
-                 if (void 0 !== sZ && rZ.whamm !== sZ) throw new wf.d(`The ${rZ.type} login now goes to another account`);
+                 if (void 0 !== Vh && Zh.whamm !== Vh) throw new Ub.e(`The ${Zh.type} login now goes to another account`);
```

#### 1685. `bundles/bloxd.io/main.js` (Changed code · before: `L26898` → after: `L27203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27203) · [Before (L26898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26898)

```diff
-                 return (0, rQ.d)(ZZ.accountId) ? {
+                 return (0, OB.c)(hh.accountId) ? {
```

#### 1686. `bundles/bloxd.io/main.js` (Changed code · before: `L26905-L26906` → after: `L27210-L27211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27210-L27211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27210-L27211) · [Before (L26905-L26906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26905-L26906)

```diff
-                 const QZ = (0, wf.m)(sZ);
-                 return "switchNeedsConfirm" === (null === QZ || void 0 === QZ ? void 0 : QZ.errorCode) ? this.offerSwitch(ZZ, fZ, QZ.name) : null !== QZ ? console.log(`The index server refused the silent ${ZZ} login: ${QZ.errorCode}`) : console.warn(`Failed to log in with ${ZZ} a … [truncated]
+                 const Bh = (0, Ub.q)(Vh);
+                 return "switchNeedsConfirm" === (null === Bh || void 0 === Bh ? void 0 : Bh.errorCode) ? this.offerSwitch(hh, bh, Bh.name) : null !== Bh ? console.log(`The index server refused the silent ${hh} login: ${Bh.errorCode}`) : console.warn(`Failed to log in with ${hh} a … [truncated]
```

#### 1687. `bundles/bloxd.io/main.js` (Changed code · before: `L26913-L26914` → after: `L27218-L27219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27218-L27219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27218-L27219) · [Before (L26913-L26914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26913-L26914)

```diff
-                   const QZ = !(0, sQ.g)() && CQ(fZ);
-                   return QZ || console.log(`Dropping a late ${ZZ} sign-in`), QZ
+                   const Bh = !(0, BB.j)() && nB(bh);
+                   return Bh || console.log(`Dropping a late ${hh} sign-in`), Bh
```

#### 1688. `bundles/bloxd.io/main.js` (Changed code · before: `L26919` → after: `L27224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27224) · [Before (L26919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26919)

```diff
-               Cf.e.set({
+               Wb.d.set({
```

#### 1689. `bundles/bloxd.io/main.js` (Changed code · before: `L26924` → after: `L27229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27229) · [Before (L26924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26924)

```diff
-                     Cf.e.set({
+                     Wb.d.set({
```

#### 1690. `bundles/bloxd.io/main.js` (Changed code · before: `L26932` → after: `L27237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27237) · [Before (L26932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26932)

```diff
-                     }) || console.log(`Didn't switch to the ${ZZ} account: the player is no longer a guest on the homepage`)
+                     }) || console.log(`Didn't switch to the ${hh} account: the player is no longer a guest on the homepage`)
```

#### 1691. `bundles/bloxd.io/main.js` (Changed code · before: `L26935` → after: `L27240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27240) · [Before (L26935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26935)

```diff
-                     Cf.e.set({
+                     Wb.d.set({
```

#### 1692. `bundles/bloxd.io/main.js` (Changed code · before: `L26943-L26947` → after: `L27248-L27252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27248-L27252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27248-L27252) · [Before (L26943-L26947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26943-L26947)

```diff
-           var vQ = QZ(2583),
-             uQ = QZ(2550),
-             qQ = QZ(1937);
-           const zQ = `${rZ.e.CRAZY_GAMES}:login:cg_page`,
-             hQ = `${rZ.e.CRAZY_GAMES}:new_account`;
+           var WB = Bh(2595),
+             TB = Bh(2565),
+             HB = Bh(1950);
+           const tB = `${Zh.c.CRAZY_GAMES}:login:cg_page`,
+             fB = `${Zh.c.CRAZY_GAMES}:new_account`;
```

#### 1693. `bundles/bloxd.io/main.js` (Changed code · before: `L26966-L26967` → after: `L27271-L27272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27271-L27272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27271-L27272) · [Before (L26966-L26967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26966-L26967)

```diff
-               isOnHomepage: pQ.h,
-               whenOnHomepage: pQ.j,
+               isOnHomepage: VB.c,
+               whenOnHomepage: VB.e,
```

#### 1694. `bundles/bloxd.io/main.js` (Changed code · before: `L26983` → after: `L27288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27288) · [Before (L26983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26983)

```diff
-             await Promise.race([fZ, (0, Jf.d)("recaptcha_at_join_v1", {
+             await Promise.race([bh, (0, lb.c)("recaptcha_at_join_v1", {
```

#### 1695. `bundles/bloxd.io/main.js` (Changed code · before: `L26985` → after: `L27290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27290) · [Before (L26985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26985)

```diff
-             }).then((ZZ => ZZ ? null !== QZ && void 0 !== QZ ? QZ : void 0 : fZ))])
+             }).then((hh => hh ? null !== Bh && void 0 !== Bh ? Bh : void 0 : bh))])
```

#### 1696. `bundles/bloxd.io/main.js` (Changed code · before: `L26988` → after: `L27293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27293) · [Before (L26988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26988)

```diff
-             return MZ.b.getRecaptchaToken().catch((ZZ => (console.error("Failed to get token via method B:", ZZ), null)))
+             return Ih.e.getRecaptchaToken().catch((hh => (console.error("Failed to get token via method B:", hh), null)))
```

#### 1697. `bundles/bloxd.io/main.js` (Changed code · before: `L26992` → after: `L27297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27297) · [Before (L26992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26992)

```diff
-             if ((0, BZ.h)("pending"), await If.appBridge.ready, YQ && ZZ.usesAppCheck() && await (JQ ??= new Promise((ZZ => {
+             if ((0, uh.g)("pending"), await ob.appBridge.ready, cB && hh.usesAppCheck() && await (mB ??= new Promise((hh => {
```

#### 1698. `bundles/bloxd.io/main.js` (Changed code · before: `L26997` → after: `L27302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27302) · [Before (L26997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L26997)

```diff
-               })), JQ), ZZ.usesAppCheck()) return (0, BZ.h)("appCheck"), Xf(aZ, QZ);
+               })), mB), hh.usesAppCheck()) return (0, uh.g)("appCheck"), Ib(xh, Bh);
```

#### 1699. `bundles/bloxd.io/main.js` (Changed code · before: `L27005-L27006` → after: `L27310-L27311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27310-L27311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27310-L27311) · [Before (L27005-L27006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27005-L27006)

```diff
-               GZ = (0, EZ.m)();
-             GZ && (0, XZ.d)() || MZ.b.preload();
+               kh = (0, ah.k)();
+             kh && (0, Jh.b)() || Ih.e.preload();
```

#### 1700. `bundles/bloxd.io/main.js` (Changed code · before: `L27009` → after: `L27314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27314) · [Before (L27009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27009)

```diff
-               (0, BZ.h)("a");
+               (0, uh.g)("a");
```

#### 1701. `bundles/bloxd.io/main.js` (Changed code · before: `L27021-L27027` → after: `L27326-L27332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27326-L27332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27326-L27332) · [Before (L27021-L27027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27021-L27027)

```diff
-                 aZ = (0, EZ.v)(),
-                 GZ = () => tZ.i.whenTurnstileLoaded().then((() => aZ ? tZ.i.getTurnstileToken(ZZ.whamm, fZ, void 0, iZ.d) : tZ.i.getTurnstileToken(ZZ.whamm, fZ)));
-               sZ.x.a = await (null !== QZ && void 0 !== QZ ? QZ : GZ()).catch((QZ => {
-                 if (MZ.b.preload(), !(0, iZ.i)(QZ)) throw QZ;
-                 if ((0, EZ.o)(), aZ) throw QZ;
-                 return console.error("Turnstile errored, checking with a new widget:", QZ), yZ = !0, tZ.i.getTurnstileToken(ZZ.whamm, fZ, void 0, iZ.d)
-               })).catch((ZZ => (console.error("Failed to get token via method A:", ZZ), (0, tZ.c)(ZZ) || (0, EZ.p)(), null)))
+                 xh = (0, ah.r)(),
+                 kh = () => Nh.m.whenTurnstileLoaded().then((() => xh ? Nh.m.getTurnstileToken(hh.whamm, bh, void 0, gh.d) : Nh.m.getTurnstileToken(hh.whamm, bh)));
+               Vh.x.a = await (null !== Bh && void 0 !== Bh ? Bh : kh()).catch((Bh => {
+                 if (Ih.e.preload(), !(0, gh.g)(Bh)) throw Bh;
+                 if ((0, ah.l)(), xh) throw Bh;
+                 return console.error("Turnstile errored, checking with a new widget:", Bh), vh = !0, Nh.m.getTurnstileToken(hh.whamm, bh, void 0, gh.d)
+               })).catch((hh => (console.error("Failed to get token via method A:", hh), (0, Nh.g)(hh) || (0, ah.m)(), null)))
```

#### 1702. `bundles/bloxd.io/main.js` (Changed code · before: `L27030` → after: `L27335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27335) · [Before (L27030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27030)

```diff
-             null !== sZ.x.a ? sZ.x.w = null !== (rZ = null === (NZ = (0, HZ.c)()) || void 0 === NZ ? void 0 : NZ.id) && void 0 !== rZ ? rZ : null : ((0, BZ.h)(GZ ? "a_b" : "b"), await cQ(ZZ), sZ.x.b = await bQ());
+             null !== Vh.x.a ? Vh.x.w = null !== (Zh = null === (Rh = (0, Fh.c)()) || void 0 === Rh ? void 0 : Rh.id) && void 0 !== Zh ? Zh : null : ((0, uh.g)(kh ? "a_b" : "b"), await wB(hh), Vh.x.b = await lB());
```

#### 1703. `bundles/bloxd.io/main.js` (Changed code · before: `L27032-L27033` → after: `L27337-L27338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27337-L27338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27337-L27338) · [Before (L27032-L27033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27032-L27033)

```diff
-               IZ = null !== sZ.x.a ? yZ ? "a_retry_a" : "a" : GZ ? gZ : "b";
-             for (const pZ in sZ.x)(0, DZ.I)(sZ.x[pZ]) && delete sZ.x[pZ];
+               oh = null !== Vh.x.a ? vh ? "a_retry_a" : "a" : kh ? nh : "b";
+             for (const Oh in Vh.x)(0, Dh.K)(Vh.x[Oh]) && delete Vh.x[Oh];
```

#### 1704. `bundles/bloxd.io/main.js` (Changed code · before: `L27039-L27040` → after: `L27344-L27345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27344-L27345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27344-L27345) · [Before (L27039-L27040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27039-L27040)

```diff
-               if ((0, DZ.I)(sZ.x.w) || !(KZ instanceof pZ.e) || 400 !== KZ.httpCode) throw KZ;
-               console.error("The index refused a code for the page's extra Turnstile widget's token:", KZ), (0, BZ.h)("a_b"), await cQ(ZZ);
+               if ((0, Dh.K)(Vh.x.w) || !(Th instanceof Oh.d) || 400 !== Th.httpCode) throw Th;
+               console.error("The index refused a code for the page's extra Turnstile widget's token:", Th), (0, uh.g)("a_b"), await wB(hh);
```

#### 1705. `bundles/bloxd.io/main.js` (Changed code · before: `L27045` → after: `L27350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27350) · [Before (L27045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27045)

```diff
-               }, aZ), (0, zf.o)(gZ), CZ
+               }, xh), (0, Xb.p)(nh), Wh
```

#### 1706. `bundles/bloxd.io/main.js` (Changed code · before: `L27047` → after: `L27352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27352) · [Before (L27047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27047)

```diff
-             return (0, zf.o)(IZ), CZ
+             return (0, Xb.p)(oh), Wh
```

#### 1707. `bundles/bloxd.io/main.js` (Changed code · before: `L27076` → after: `L27381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27381) · [Before (L27076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27076)

```diff
-               return this.prom.then((ZZ => (this.isStored && (0, zf.o)("cached"), ZZ.trafficCode)))
+               return this.prom.then((hh => (this.isStored && (0, Xb.p)("cached"), hh.trafficCode)))
```

#### 1708. `bundles/bloxd.io/main.js` (Changed code · before: `L27086` → after: `L27391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27391) · [Before (L27086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27086)

```diff
-               return !!(0, EZ.k)(fZ, Date.now()) && (ZZ(), this.hasDoneOneTimeCleanup = !0, !0)
+               return !!(0, ah.i)(bh, Date.now()) && (hh(), this.hasDoneOneTimeCleanup = !0, !0)
```

#### 1709. `bundles/bloxd.io/main.js` (Changed code · before: `L27095` → after: `L27400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27400) · [Before (L27095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27095)

```diff
-                 const QZ = JSON.parse(null !== (fZ = eZ.j.getItem(this.storageKey)) && void 0 !== fZ ? fZ : "{}");
+                 const Bh = JSON.parse(null !== (bh = dh.e.getItem(this.storageKey)) && void 0 !== bh ? bh : "{}");
```

#### 1710. `bundles/bloxd.io/main.js` (Changed code · before: `L27106` → after: `L27411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27411) · [Before (L27106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27106)

```diff
-               this.hadFreshCodeAtBoot = !(0, EZ.g)(ZZ, Date.now()), this.hadAccountCodeAtBoot = (0, EZ.d)(ZZ), Kf.b || (0, EZ.m)() && (this.hadFreshCodeAtBoot || (0, dZ.e)()) || MZ.b.preload()
+               this.hadFreshCodeAtBoot = !(0, ah.e)(hh, Date.now()), this.hadAccountCodeAtBoot = (0, ah.d)(hh), Tb.e || (0, ah.k)() && (this.hadFreshCodeAtBoot || (0, Sh.c)()) || Ih.e.preload()
```

#### 1711. `bundles/bloxd.io/main.js` (Changed code · before: `L27111` → after: `L27416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27416) · [Before (L27111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27111)

```diff
-               let sZ = null !== (QZ = this.cache[aZ]) && void 0 !== QZ ? QZ : null;
+               let Vh = null !== (Bh = this.cache[xh]) && void 0 !== Bh ? Bh : null;
```

#### 1712. `bundles/bloxd.io/main.js` (Changed code · before: `L27150` → after: `L27455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27455) · [Before (L27150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27150)

```diff
-               return null === ZZ.whamm ? null : (0, EZ.r)(ZZ.whamm, ZZ.type)
+               return null === hh.whamm ? null : (0, ah.q)(hh.whamm, hh.type)
```

#### 1713. `bundles/bloxd.io/main.js` (Changed code · before: `L27158` → after: `L27463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27463) · [Before (L27158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27158)

```diff
-               eZ.j.setItem(this.storageKey, JSON.stringify(ZZ))
+               dh.e.setItem(this.storageKey, JSON.stringify(hh))
```

#### 1714. `bundles/bloxd.io/main.js` (Changed code · before: `L27163` → after: `L27468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27468) · [Before (L27163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27163)

```diff
-               null !== (null !== (fZ = this.cache[QZ]) && void 0 !== fZ ? fZ : null) && (delete this.cache[QZ], this.onCacheUpdated())
+               null !== (null !== (bh = this.cache[Bh]) && void 0 !== bh ? bh : null) && (delete this.cache[Bh], this.onCacheUpdated())
```

#### 1715. `bundles/bloxd.io/main.js` (Changed code · before: `L27170` → after: `L27475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27475) · [Before (L27170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27170)

```diff
-             return null !== (ZZ = null === (fZ = LQ) || void 0 === fZ ? void 0 : fZ[1]) && void 0 !== ZZ ? ZZ : null
+             return null !== (hh = null === (bh = QB) || void 0 === bh ? void 0 : bh[1]) && void 0 !== hh ? hh : null
```

#### 1716. `bundles/bloxd.io/main.js` (Changed code · before: `L27175` → after: `L27480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27480) · [Before (L27175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27175)

```diff
-             const fZ = eZ.j.getItem("pendingRecentlyPlayedJoin");
+             const bh = dh.e.getItem("pendingRecentlyPlayedJoin");
```

#### 1717. `bundles/bloxd.io/main.js` (Changed code · before: `L27178-L27179` → after: `L27483-L27484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27483-L27484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27483-L27484) · [Before (L27178-L27179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27178-L27179)

```diff
-               aZ = [fZ[0], fZ[1], fZ[2], ZZ ? QZ : null, QZ];
-             eZ.j.setItem("pendingRecentlyPlayedJoin", aZ)
+               xh = [bh[0], bh[1], bh[2], hh ? Bh : null, Bh];
+             dh.e.setItem("pendingRecentlyPlayedJoin", xh)
```

#### 1718. `bundles/bloxd.io/main.js` (Changed code · before: `L27183` → after: `L27488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27488) · [Before (L27183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27183)

```diff
-           }), 6e4), hZ.l.subscribe("leaveGame", (() => {
+           }), 6e4), Kh.i.subscribe("leaveGame", (() => {
```

#### 1719. `bundles/bloxd.io/main.js` (Changed code · before: `L27189-L27191` → after: `L27494-L27497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27494-L27497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27494-L27497) · [Before (L27189-L27191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27189-L27191)

```diff
-                 cZ = arguments.length > 21 && void 0 !== arguments[21] && arguments[21],
-                 bZ = arguments.length > 22 && void 0 !== arguments[22] && arguments[22];
-               if (this.type = ZZ, this.loggedInInfo = fZ, this.playerName = QZ, this.cosmetics = sZ, this.ranks = GZ, this.requiresTrafficCode = NZ, this.totalPlayMinutes = uZ, this.countryCode = qZ, this.appTrafficCodeOn = zZ, this.ranksMayChange = hZ, this.deleted = nZ, this.tr … [truncated]
+                 Ch = arguments.length > 21 && void 0 !== arguments[21] ? arguments[21] : null,
+                 ih = arguments.length > 22 && void 0 !== arguments[22] && arguments[22],
+                 Yh = arguments.length > 23 && void 0 !== arguments[23] && arguments[23];
+               if (this.type = hh, this.loggedInInfo = bh, this.playerName = Bh, this.cosmetics = Vh, this.ranks = kh, this.requiresTrafficCode = Rh, this.totalPlayMinutes = th, this.countryCode = fh, this.appTrafficCodeOn = Xh, this.ranksMayChange = Kh, this.deleted = wh, this.tr … [truncated]
```

#### 1720. `bundles/bloxd.io/main.js` (Changed code · before: `L27193` → after: `L27499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27499) · [Before (L27193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27193)

```diff
-                 }, this._newPlayerDeal = oZ, this._gifting = JZ, this.whamm = null !== yZ && void 0 !== yZ ? yZ : function(ZZ) {
+                 }, this._newPlayerDeal = mh, this._gifting = lh, this._nps = Ch, this.whamm = null !== vh && void 0 !== vh ? vh : function(hh) {
```

#### 1721. `bundles/bloxd.io/main.js` (Changed code · before: `L27195` → after: `L27501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27501) · [Before (L27195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27195)

```diff
-                   return ZZ["3PSIDMC"] ? null === (fZ = (0, aZ.b)(ZZ["3PSIDMC"])) || void 0 === fZ ? void 0 : fZ.x : null
+                   return hh["3PSIDMC"] ? null === (bh = (0, xh.c)(hh["3PSIDMC"])) || void 0 === bh ? void 0 : bh.x : null
```

#### 1722. `bundles/bloxd.io/main.js` (Changed code · before: `L27225` → after: `L27531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27531) · [Before (L27225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27225)

```diff
-               this.recentlyPlayedGames = ZZ, eZ.j.setItem("recentlyPlayedGames", ZZ), this.publishUpdateIfCurrent()
+               this.recentlyPlayedGames = hh, dh.e.setItem("recentlyPlayedGames", hh), this.publishUpdateIfCurrent()
```

#### 1723. `bundles/bloxd.io/main.js` (Changed code · before: `L27228` → after: `L27534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27534) · [Before (L27228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27228)

```diff
-               LQ = [this.playerName, ZZ, fZ, null, Date.now()], eZ.j.setItem("pendingRecentlyPlayedJoin", LQ), this.setRecentlyPlayedGames(zZ(this.recentlyPlayedGames, ZZ, fZ))
+               QB = [this.playerName, hh, bh, null, Date.now()], dh.e.setItem("pendingRecentlyPlayedJoin", QB), this.setRecentlyPlayedGames(Xh(this.recentlyPlayedGames, hh, bh))
```

#### 1724. `bundles/bloxd.io/main.js` (Changed code · before: `L27231` → after: `L27537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27537) · [Before (L27231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27231)

```diff
-               const ZZ = eZ.j.getItem("pendingRecentlyPlayedJoin");
+               const hh = dh.e.getItem("pendingRecentlyPlayedJoin");
```

#### 1725. `bundles/bloxd.io/main.js` (Changed code · before: `L27234` → after: `L27540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27540) · [Before (L27234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27234)

```diff
-               Date.now() - (null !== aZ && void 0 !== aZ ? aZ : sZ) >= 3e5 || GZ()(pZ, this.recentlyPlayedGames) ? eZ.j.removeItem("pendingRecentlyPlayedJoin") : this.recentlyPlayedGames = pZ
+               Date.now() - (null !== xh && void 0 !== xh ? xh : Vh) >= 3e5 || kh()(Oh, this.recentlyPlayedGames) ? dh.e.removeItem("pendingRecentlyPlayedJoin") : this.recentlyPlayedGames = Oh
```

#### 1726. `bundles/bloxd.io/main.js` (Changed code · before: `L27238` → after: `L27544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27544) · [Before (L27238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27238)

```diff
-                 ZZ === this && hZ.l.jI("userContextUpdated", ZZ)
+                 hh === this && Kh.i.OW("userContextUpdated", hh)
```

#### 1727. `bundles/bloxd.io/main.js` (Changed code · before: `L27247` → after: `L27553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27553) · [Before (L27247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27247)

```diff
-               return this.isLoggedIn() && (0, Pf.b)(ZZ), ZZ
+               return this.isLoggedIn() && (0, gb.c)(hh), hh
```

#### 1728. `bundles/bloxd.io/main.js` (Changed code · before: `L27250` → after: `L27556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27556) · [Before (L27250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27250)

```diff
-               return Kf.b && this.appTrafficCodeOn && If.appBridge.supports("appCheck")
+               return Tb.e && this.appTrafficCodeOn && ob.appBridge.supports("appCheck")
```

#### 1729. `bundles/bloxd.io/main.js` (Changed code · before: `L27272` → after: `L27578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27578) · [Before (L27272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27272)

```diff
-               return this.availableUserContextTypes.some((fZ => fZ !== rZ.e.ANONYMOUS && fZ !== ZZ))
+               return this.availableUserContextTypes.some((bh => bh !== Zh.c.ANONYMOUS && bh !== hh))
```

#### 1730. `bundles/bloxd.io/main.js` (Changed code · before: `L27275` → after: `L27581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27581) · [Before (L27275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27275)

```diff
-               return null === this.type || this.type === rZ.e.ANONYMOUS ? null : this.whamm
+               return null === this.type || this.type === Zh.c.ANONYMOUS ? null : this.whamm
```

#### 1731. `bundles/bloxd.io/main.js` (Changed code · before: `L27324` → after: `L27633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27633) · [Before (L27324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27324)

```diff
-               return (0, qZ.u)(this.ranks, this.getPlayerName(), gZ.e)
+               return (0, fh.m)(this.ranks, this.getPlayerName(), nh.b)
```

#### 1732. `bundles/bloxd.io/main.js` (Changed code · before: `L27336` → after: `L27645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27645) · [Before (L27336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27336)

```diff
-               return tZ.i.showWidgetPopupWhile(ZZ), (0, zf.l)(ZZ),
+               return Nh.m.showWidgetPopupWhile(hh), (0, Xb.o)(hh),
```

#### 1733. `bundles/bloxd.io/main.js` (Changed code · before: `L27342` → after: `L27651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27651) · [Before (L27342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27342)

```diff
-                     lf(`${Df.gc}:${(0,BZ.G)()}`, performance.now() - fZ)
+                     Pb(`${zb.rc}:${(0,uh.D)()}`, performance.now() - bh)
```

#### 1734. `bundles/bloxd.io/main.js` (Changed code · before: `L27349` → after: `L27658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27658) · [Before (L27349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27349)

```diff
-                 (0, af.d)(ZZ) && SQ.getTrafficCode(this, "refetch").catch((() => {}))
+                 (0, xb.i)(hh) && YB.getTrafficCode(this, "refetch").catch((() => {}))
```

#### 1735. `bundles/bloxd.io/main.js` (Changed code · before: `L27373` → after: `L27682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27682) · [Before (L27373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27373)

```diff
-           }, null, [], !1, null, [], null, null, [], 0, IZ.e, !1, !1, null, !1);
+           }, null, [], !1, null, [], null, null, [], 0, oh.h, !1, !1, null, !1);
```

#### 1736. `bundles/bloxd.io/main.js` (Changed code · before: `L27386` → after: `L27695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27695) · [Before (L27386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27386)

```diff
-               console.error("Failed to sign out of Firebase:", ZZ), (0, Vf.fW)(new Error("Failed to sign out of Firebase"), {
+               console.error("Failed to sign out of Firebase:", hh), (0, qb.hC)(new Error("Failed to sign out of Firebase"), {
```

#### 1737. `bundles/bloxd.io/main.js` (Changed code · before: `L27392-L27393` → after: `L27701-L27702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27701-L27702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27701-L27702) · [Before (L27392-L27393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27392-L27393)

```diff
-               [rZ.e.GOOGLE]: () => {
-                 HQ(rZ.e.GOOGLE)
+               [Zh.c.GOOGLE]: () => {
+                 NB(Zh.c.GOOGLE)
```

#### 1738. `bundles/bloxd.io/main.js` (Changed code · before: `L27395` → after: `L27704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27704) · [Before (L27395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27395)

```diff
-               [rZ.e.DISCORD]: () => {
+               [Zh.c.DISCORD]: () => {
```

#### 1739. `bundles/bloxd.io/main.js` (Changed code · before: `L27400-L27402` → after: `L27709-L27711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27709-L27711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27709-L27711) · [Before (L27400-L27402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27400-L27402)

```diff
-               [rZ.e.CRAZY_GAMES]: () => {},
-               [rZ.e.APPLE]: () => {
-                 HQ(rZ.e.APPLE)
+               [Zh.c.CRAZY_GAMES]: () => {},
+               [Zh.c.APPLE]: () => {
+                 NB(Zh.c.APPLE)
```

#### 1740. `bundles/bloxd.io/main.js` (Changed code · before: `L27404-L27405` → after: `L27713-L27714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27713-L27714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27713-L27714) · [Before (L27404-L27405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27404-L27405)

```diff
-               [rZ.e.MICROSOFT]: () => {
-                 HQ(rZ.e.MICROSOFT)
+               [Zh.c.MICROSOFT]: () => {
+                 NB(Zh.c.MICROSOFT)
```

#### 1741. `bundles/bloxd.io/main.js` (Changed code · before: `L27407-L27409` → after: `L27716-L27718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27716-L27718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27716-L27718) · [Before (L27407-L27409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27407-L27409)

```diff
-               [rZ.e.MSN]: () => {},
-               [rZ.e.PLAY_GAMES]: () => {
-                 DQ().signOut(rZ.e.PLAY_GAMES)
+               [Zh.c.MSN]: () => {},
+               [Zh.c.PLAY_GAMES]: () => {
+                 zB().signOut(Zh.c.PLAY_GAMES)
```

#### 1742. `bundles/bloxd.io/main.js` (Changed code · before: `L27411-L27412` → after: `L27720-L27721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27720-L27721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27720-L27721) · [Before (L27411-L27412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27411-L27412)

```diff
-               [rZ.e.GAME_CENTER]: () => {
-                 DQ().signOut(rZ.e.GAME_CENTER)
+               [Zh.c.GAME_CENTER]: () => {
+                 zB().signOut(Zh.c.GAME_CENTER)
```

#### 1743. `bundles/bloxd.io/main.js` (Changed code · before: `L27416-L27420` → after: `L27725-L27729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27725-L27729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27725-L27729) · [Before (L27416-L27420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27416-L27420)

```diff
-               [rZ.e.GOOGLE]: "/index/google/login",
-               [rZ.e.APPLE]: "/index/apple/login",
-               [rZ.e.MICROSOFT]: "/index/microsoft/login",
-               [rZ.e.GAME_CENTER]: "/index/game-center/login",
-               [rZ.e.PLAY_GAMES]: "/index/play-games/login"
+               [Zh.c.GOOGLE]: "/index/google/login",
+               [Zh.c.APPLE]: "/index/apple/login",
+               [Zh.c.MICROSOFT]: "/index/microsoft/login",
+               [Zh.c.GAME_CENTER]: "/index/game-center/login",
+               [Zh.c.PLAY_GAMES]: "/index/play-games/login"
```

#### 1744. `bundles/bloxd.io/main.js` (Changed code · before: `L27435-L27436` → after: `L27744-L27745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27744-L27745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27744-L27745) · [Before (L27435-L27436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27435-L27436)

```diff
-                   const QZ = null !== (ZZ = this.userContexts.get(this.currentUserContextType)) && void 0 !== ZZ ? ZZ : dQ;
-                   SQ.markPagePlayer(QZ), QZ.prefetchDeferredTrafficCode(), (0, Of.setClientAnalyticsUserContext)(null !== (fZ = this.userContexts.get(this.currentUserContextType)) && void 0 !== fZ ? fZ : null), hZ.l.jI("userContextUpdated", QZ), this.isCurrentUserContextUpdating  … [truncated]
+                   const Bh = null !== (hh = this.userContexts.get(this.currentUserContextType)) && void 0 !== hh ? hh : IB;
+                   YB.markPagePlayer(Bh), Bh.prefetchDeferredTrafficCode(), (0, Db.setClientAnalyticsUserContext)(null !== (bh = this.userContexts.get(this.currentUserContextType)) && void 0 !== bh ? bh : null), Kh.i.OW("userContextUpdated", Bh), this.isCurrentUserContextUpdating  … [truncated]
```

#### 1745. `bundles/bloxd.io/main.js` (Changed code · before: `L27446` → after: `L27755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27755) · [Before (L27446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27446)

```diff
-                   return null !== (ZZ = this.userContexts.get(this.currentUserContextType)) && void 0 !== ZZ ? ZZ : null
+                   return null !== (hh = this.userContexts.get(this.currentUserContextType)) && void 0 !== hh ? hh : null
```

#### 1746. `bundles/bloxd.io/main.js` (Changed code · before: `L27448` → after: `L27757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27757) · [Before (L27448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27448)

```diff
-                 loadGuest: () => this.getOrCreateUserContext(rZ.e.ANONYMOUS, nQ.LOGIN),
+                 loadGuest: () => this.getOrCreateUserContext(Zh.c.ANONYMOUS, KB.LOGIN),
```

#### 1747. `bundles/bloxd.io/main.js` (Changed code · before: `L27453` → after: `L27762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27762) · [Before (L27453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27453)

```diff
-                   const aZ = await this.getOrCreateUserContext(rZ.e.ANONYMOUS, nQ.LOGIN);
+                   const xh = await this.getOrCreateUserContext(Zh.c.ANONYMOUS, KB.LOGIN);
```

#### 1748. `bundles/bloxd.io/main.js` (Changed code · before: `L27467` → after: `L27776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27776) · [Before (L27467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27467)

```diff
-                   this.userContexts.set(ZZ.type, ZZ), this.onFirstUserContext(ZZ), eZ.j.setItem("recentlyPlayedGames", ZZ.getRecentlyPlayedGames()), this.updateCurrentUserContext(ZZ.type)
+                   this.userContexts.set(hh.type, hh), this.onFirstUserContext(hh), dh.e.setItem("recentlyPlayedGames", hh.getRecentlyPlayedGames()), this.updateCurrentUserContext(hh.type)
```

#### 1749. `bundles/bloxd.io/main.js` (Changed code · before: `L27481` → after: `L27790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27790) · [Before (L27481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27481)

```diff
-               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, hZ.l.jI("userContextIsUpdating"))
+               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, Kh.i.OW("userContextIsUpdating"))
```

#### 1750. `bundles/bloxd.io/main.js` (Changed code · before: `L27497` → after: `L27806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27806) · [Before (L27497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27497)

```diff
-               return await this.synchronize((async () => this.currentUserContextType !== rZ.e.ANONYMOUS ? (console.log("CrazyGames login on CrazyGames ignored: the player is", this.currentUserContextType), "ignored") : this.hadCrazyGamesToken ? (console.log("CrazyGames login on C … [truncated]
+               return await this.synchronize((async () => this.currentUserContextType !== Zh.c.ANONYMOUS ? (console.log("CrazyGames login on CrazyGames ignored: the player is", this.currentUserContextType), "ignored") : this.hadCrazyGamesToken ? (console.log("CrazyGames login on C … [truncated]
```

#### 1751. `bundles/bloxd.io/main.js` (Changed code · before: `L27503` → after: `L27812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27812) · [Before (L27503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27503)

```diff
-                 throw console.error(`Failed to set current user context to ${ZZ}:`, fZ.message), QZ !== nQ.LINK && OZ.e.reloadIfScheduled(), this.currentUserContextType === ZZ ? this.updateCurrentUserContext(null) : this.updateCurrentUserContext(this.currentUserContextType), fZ
+                 throw console.error(`Failed to set current user context to ${hh}:`, bh.message), Bh !== KB.LINK && eh.e.reloadIfScheduled(), this.currentUserContextType === hh ? this.updateCurrentUserContext(null) : this.updateCurrentUserContext(this.currentUserContextType), bh
```

#### 1752. `bundles/bloxd.io/main.js` (Changed code · before: `L27513` → after: `L27822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27822) · [Before (L27513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27513)

```diff
-                 null === this.tryGetUserContext(rZ.e.ANONYMOUS) && await this.createUserContext(rZ.e.ANONYMOUS, nQ.LOGIN, !1, !1, !0)
+                 null === this.tryGetUserContext(Zh.c.ANONYMOUS) && await this.createUserContext(Zh.c.ANONYMOUS, KB.LOGIN, !1, !1, !0)
```

#### 1753. `bundles/bloxd.io/main.js` (Changed code · before: `L27522-L27523` → after: `L27831-L27832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27831-L27832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27831-L27832) · [Before (L27522-L27523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27522-L27523)

```diff
-                 if (aZ && this.onCurrentUserContextIsUpdating(), fZ || (0, RZ.d)() !== ZZ || await (0, lZ.s)(), !aZ) return console.log("Sign Out pressed on an account the page has since left: keeping the page where it is"), void((null === (sZ = this.userContexts.get(rZ.e.ANONYMO … [truncated]
-                 await this.setCurrentUserContextNow(rZ.e.ANONYMOUS, !0, nQ.LOGIN, !1), this.userContexts.get(rZ.e.ANONYMOUS).hasLogin() && (await (0, lZ.s)(), await this.setCurrentUserContextNow(rZ.e.ANONYMOUS, !0, nQ.LOGIN, !1))
+                 if (xh && this.onCurrentUserContextIsUpdating(), bh || (0, Ph.e)() !== hh || await (0, Uh.s)(), !xh) return console.log("Sign Out pressed on an account the page has since left: keeping the page where it is"), void((null === (Vh = this.userContexts.get(Zh.c.ANONYMO … [truncated]
+                 await this.setCurrentUserContextNow(Zh.c.ANONYMOUS, !0, KB.LOGIN, !1), this.userContexts.get(Zh.c.ANONYMOUS).hasLogin() && (await (0, Uh.s)(), await this.setCurrentUserContextNow(Zh.c.ANONYMOUS, !0, KB.LOGIN, !1))
```

#### 1754. `bundles/bloxd.io/main.js` (Changed code · before: `L27527-L27528` → after: `L27836-L27837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27836-L27837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27836-L27837) · [Before (L27527-L27528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27527-L27528)

```diff
-               const ZZ = this.userContexts.get(rZ.e.ANONYMOUS);
-               return (null === ZZ || void 0 === ZZ ? void 0 : ZZ.whamm) === (0, RZ.d)() && ZZ.whamm !== this.currentAccountId() && !ZZ.hasLogin()
+               const hh = this.userContexts.get(Zh.c.ANONYMOUS);
+               return (null === hh || void 0 === hh ? void 0 : hh.whamm) === (0, Ph.e)() && hh.whamm !== this.currentAccountId() && !hh.hasLogin()
```

#### 1755. `bundles/bloxd.io/main.js` (Changed code · before: `L27532` → after: `L27841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27841) · [Before (L27532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27532)

```diff
-               return null !== (ZZ = null === (fZ = this.userContexts.get(this.currentUserContextType)) || void 0 === fZ ? void 0 : fZ.whamm) && void 0 !== ZZ ? ZZ : null
+               return null !== (hh = null === (bh = this.userContexts.get(this.currentUserContextType)) || void 0 === bh ? void 0 : bh.whamm) && void 0 !== hh ? hh : null
```

#### 1756. `bundles/bloxd.io/main.js` (Changed code · before: `L27538` → after: `L27847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27847) · [Before (L27538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27538)

```diff
-               null !== fZ && (0, NZ.e)(fZ) && await DQ().refresh.refreshIfDue(fZ, this.userContexts.get(fZ));
+               null !== bh && (0, Rh.c)(bh) && await zB().refresh.refreshIfDue(bh, this.userContexts.get(bh));
```

#### 1757. `bundles/bloxd.io/main.js` (Changed code · before: `L27541` → after: `L27850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27850) · [Before (L27541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27541)

```diff
-                 if ((0, NZ.e)(this.currentUserContextType)) return this.userContexts.get(this.currentUserContextType);
+                 if ((0, Rh.c)(this.currentUserContextType)) return this.userContexts.get(this.currentUserContextType);
```

#### 1758. `bundles/bloxd.io/main.js` (Changed code · before: `L27575` → after: `L27884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27884) · [Before (L27575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27575)

```diff
-               return null !== (ZZ = this.peekCurrentUserContext()) && void 0 !== ZZ ? ZZ : QZ
+               return null !== (hh = this.peekCurrentUserContext()) && void 0 !== hh ? hh : Bh
```

#### 1759. `bundles/bloxd.io/main.js` (Changed code · before: `L27582` → after: `L27891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27891) · [Before (L27582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27582)

```diff
-               return this.isCurrentUserContextUpdating || null === this.currentUserContextType ? null : null !== (ZZ = this.userContexts.get(this.currentUserContextType)) && void 0 !== ZZ ? ZZ : null
+               return this.isCurrentUserContextUpdating || null === this.currentUserContextType ? null : null !== (hh = this.userContexts.get(this.currentUserContextType)) && void 0 !== hh ? hh : null
```

#### 1760. `bundles/bloxd.io/main.js` (Changed code · before: `L27597` → after: `L27906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27906) · [Before (L27597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27597)

```diff
-               return null !== (QZ = this.tryGetUserContext(ZZ)) && void 0 !== QZ ? QZ : await this.createUserContext(ZZ, fZ, aZ)
+               return null !== (Bh = this.tryGetUserContext(hh)) && void 0 !== Bh ? Bh : await this.createUserContext(hh, bh, xh)
```

#### 1761. `bundles/bloxd.io/main.js` (Changed code · before: `L27601` → after: `L27910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27910) · [Before (L27601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27601)

```diff
-               return fZ && !((0, NZ.e)(ZZ) ? fZ.isPastHardExpiry() : fZ.hasExpired()) ? fZ : null
+               return bh && !((0, Rh.c)(hh) ? bh.isPastHardExpiry() : bh.hasExpired()) ? bh : null
```

#### 1762. `bundles/bloxd.io/main.js` (Changed code · before: `L27607-L27608` → after: `L27916-L27917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27916-L27917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27916-L27917) · [Before (L27607-L27608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27607-L27608)

```diff
-               if (fZ === nQ.LINK && ZZ === this.currentUserContextType) throw new Error(`Cannot link to the same user context type: ${ZZ}`);
-               if ((0, NZ.e)(ZZ)) throw new Error(`${ZZ} logs in only through GameAccountLogin`);
+               if (bh === KB.LINK && hh === this.currentUserContextType) throw new Error(`Cannot link to the same user context type: ${hh}`);
+               if ((0, Rh.c)(hh)) throw new Error(`${hh} logs in only through GameAccountLogin`);
```

#### 1763. `bundles/bloxd.io/main.js` (Changed code · before: `L27612` → after: `L27921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27921) · [Before (L27612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27612)

```diff
-                     return this.getOrCreateUserContext(rZ.e.ANONYMOUS, fZ);
+                     return this.getOrCreateUserContext(Zh.c.ANONYMOUS, bh);
```

#### 1764. `bundles/bloxd.io/main.js` (Changed code · before: `L27619` → after: `L27928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27928) · [Before (L27619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27619)

```diff
-                   case rZ.e.ANONYMOUS:
+                   case Zh.c.ANONYMOUS:
```

#### 1765. `bundles/bloxd.io/main.js` (Changed code · before: `L27624-L27626` → after: `L27933-L27935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27933-L27935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27933-L27935) · [Before (L27624-L27626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27624-L27626)

```diff
-                   case rZ.e.GOOGLE:
-                   case rZ.e.APPLE:
-                   case rZ.e.MICROSOFT: {
+                   case Zh.c.GOOGLE:
+                   case Zh.c.APPLE:
+                   case Zh.c.MICROSOFT: {
```

#### 1766. `bundles/bloxd.io/main.js` (Changed code · before: `L27647` → after: `L27956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27956) · [Before (L27647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27647)

```diff
-                           return aZ ? "auth/popup-closed-by-user" === QZ.code || "auth/cancelled-popup-request" === QZ.code ? (pZ = !1, sZ = QZ.code, yZ = "sign_in_closed") : (sZ = (0, Uf.k)(QZ.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === QZ.code ? yZ … [truncated]
+                           return xh ? "auth/popup-closed-by-user" === Bh.code || "auth/cancelled-popup-request" === Bh.code ? (Oh = !1, Vh = Bh.code, vh = "sign_in_closed") : (Vh = (0, Fb.l)(Bh.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === Bh.code ? vh … [truncated]
```

#### 1767. `bundles/bloxd.io/main.js` (Changed code · before: `L27662` → after: `L27971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27971) · [Before (L27662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27662)

```diff
-                     return await Ga(ZZ, new uQ.d(yZ), pZ, fZ)
+                     return await xx(hh, new TB.c(vh), Oh, bh)
```

#### 1768. `bundles/bloxd.io/main.js` (Changed code · before: `L27664` → after: `L27973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27973) · [Before (L27664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27664)

```diff
-                   case rZ.e.DISCORD: {
+                   case Zh.c.DISCORD: {
```

#### 1769. `bundles/bloxd.io/main.js` (Changed code · before: `L27667` → after: `L27976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27976) · [Before (L27667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27667)

```diff
-                       const aZ = (0, Bf.d)(ZZ, QZ).then((async QZ => {
+                       const xh = (0, Mb.g)(hh, Bh).then((async Bh => {
```

#### 1770. `bundles/bloxd.io/main.js` (Changed code · before: `L27674` → after: `L27983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27983) · [Before (L27674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27674)

```diff
-                       return (0, ZQ.i)(aZ), await aZ
+                       return (0, Eb.g)(xh), await xh
```

#### 1771. `bundles/bloxd.io/main.js` (Changed code · before: `L27683` → after: `L27992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L27992) · [Before (L27683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27683)

```diff
-                           if ((0, jf.e)(ZZ)) throw new Za(rZ.e.DISCORD, rZ.i, {
+                           if ((0, Ab.e)(hh)) throw new EB(Zh.c.DISCORD, Zh.d, {
```

#### 1772. `bundles/bloxd.io/main.js` (Changed code · before: `L27701` → after: `L28010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28010) · [Before (L27701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27701)

```diff
-                         throw new Za(rZ.e.DISCORD, fZ ? rZ.i : null !== (GZ = null === pZ || void 0 === pZ ? void 0 : pZ.error) && void 0 !== GZ ? GZ : null === pZ || void 0 === pZ ? void 0 : pZ.message, {
+                         throw new EB(Zh.c.DISCORD, bh ? Zh.d : null !== (kh = null === Oh || void 0 === Oh ? void 0 : Oh.error) && void 0 !== kh ? kh : null === Oh || void 0 === Oh ? void 0 : Oh.message, {
```

#### 1773. `bundles/bloxd.io/main.js` (Changed code · before: `L27714` → after: `L28023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28023) · [Before (L27714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27714)

```diff
-                   case rZ.e.CRAZY_GAMES: {
+                   case Zh.c.CRAZY_GAMES: {
```

#### 1774. `bundles/bloxd.io/main.js` (Changed code · before: `L27718` → after: `L28027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28027) · [Before (L27718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27718)

```diff
-                     if (null === QZ) throw (0, fQ.t)(null !== (pZ = PZ.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== pZ ? pZ : "unknown", !ZZ);
+                     if (null === Bh) throw (0, ub.n)(null !== (Oh = sh.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== Oh ? Oh : "unknown", !hh);
```

#### 1775. `bundles/bloxd.io/main.js` (Changed code · before: `L27722-L27723` → after: `L28031-L28032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28031-L28032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28031-L28032) · [Before (L27722-L27723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27722-L27723)

```diff
-                       if (!ZZ) throw new Za(rZ.e.CRAZY_GAMES, "No CrazyGames token");
-                       return await Ia(rZ.e.CRAZY_GAMES, "/index/crazy-games/context", {
+                       if (!hh) throw new EB(Zh.c.CRAZY_GAMES, "No CrazyGames token");
+                       return await Rx(Zh.c.CRAZY_GAMES, "/index/crazy-games/context", {
```

#### 1776. `bundles/bloxd.io/main.js` (Changed code · before: `L27726` → after: `L28035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28035) · [Before (L27726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27726)

```diff
-                     }(sZ, yZ), gZ = NZ.includes(rZ.e.ANONYMOUS), IZ = yZ.availableUserContextTypes.includes(rZ.e.CRAZY_GAMES), CZ = !gZ && IZ, KZ = aZ ? null === (0, lZ.c)() : await lZ.i;
+                     }(Vh, vh), nh = Rh.includes(Zh.c.ANONYMOUS), oh = vh.availableUserContextTypes.includes(Zh.c.CRAZY_GAMES), Wh = !nh && oh, Th = xh ? null === (0, Uh.g)() : await Uh.l;
```

#### 1777. `bundles/bloxd.io/main.js` (Changed code · before: `L27728` → after: `L28037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28037) · [Before (L27728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27728)

```diff
-                     if (KZ ? (console.log("CrazyGames user type: first time"), vZ = !0) : gZ || IZ ? (console.log("CrazyGames user type: automatic tie required"), vZ = !0) : (console.log("CrazyGames user type: account not yet tied and requires prompt"), vZ = await QZ.doesUserWant … [truncated]
+                     if (Th ? (console.log("CrazyGames user type: first time"), Hh = !0) : nh || oh ? (console.log("CrazyGames user type: automatic tie required"), Hh = !0) : (console.log("CrazyGames user type: account not yet tied and requires prompt"), Hh = await Bh.doesUserWant … [truncated]
```

#### 1778. `bundles/bloxd.io/main.js` (Changed code · before: `L27733-L27734` → after: `L28042-L28043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28042-L28043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28042-L28043) · [Before (L27733-L27734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27733-L27734)

```diff
-                         if (!ZZ) throw new Za(rZ.e.CRAZY_GAMES, "No CrazyGames token");
-                         return await Ca(rZ.e.CRAZY_GAMES, "/index/crazy-games/login", {
+                         if (!hh) throw new EB(Zh.c.CRAZY_GAMES, "No CrazyGames token");
+                         return await nx(Zh.c.CRAZY_GAMES, "/index/crazy-games/login", {
```

#### 1779. `bundles/bloxd.io/main.js` (Changed code · before: `L27747` → after: `L28056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28056) · [Before (L27747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27747)

```diff
-                     })), qZ
+                     })), fh
```

#### 1780. `bundles/bloxd.io/main.js` (Changed code · before: `L27749` → after: `L28058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28058) · [Before (L27749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27749)

```diff
-                   case rZ.e.MSN: {
+                   case Zh.c.MSN: {
```

#### 1781. `bundles/bloxd.io/main.js` (Changed code · before: `L27753-L27754` → after: `L28062-L28063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28062-L28063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28062-L28063) · [Before (L27753-L27754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27753-L27754)

```diff
-                     }, pZ = (await Ia(rZ.e.MSN, "/index/msn/context", sZ, aZ)).includes(rZ.e.ANONYMOUS);
-                     return await Ca(rZ.e.MSN, "/index/msn/login", {
+                     }, Oh = (await Rx(Zh.c.MSN, "/index/msn/context", Vh, xh)).includes(Zh.c.ANONYMOUS);
+                     return await nx(Zh.c.MSN, "/index/msn/login", {
```

#### 1782. `bundles/bloxd.io/main.js` (Changed code · before: `L27756` → after: `L28065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28065) · [Before (L27756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27756)

```diff
-                       preferMsnName: await lZ.i && !pZ,
+                       preferMsnName: await Uh.l && !Oh,
```

#### 1783. `bundles/bloxd.io/main.js` (Changed code · before: `L27761` → after: `L28070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28070) · [Before (L27761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27761)

```diff
-                     throw new Error(`Unknown user context type: ${ZZ}`)
+                     throw new Error(`Unknown user context type: ${hh}`)
```

#### 1784. `bundles/bloxd.io/main.js` (Changed code · before: `L27763-L27764` → after: `L28072-L28073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28072-L28073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28072-L28073) · [Before (L27763-L27764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27763-L27764)

```diff
-               })().then((fZ => (this.userContexts.set(ZZ, fZ), eZ.j.setItem("recentlyPlayedGames", fZ.getRecentlyPlayedGames()), this.onFirstUserContext(fZ), fZ))).catch((fZ => {
-                 throw this.userContexts.delete(ZZ), new Error(`Failed to create ${ZZ} user context: ${fZ.message}`, {
+               })().then((bh => (this.userContexts.set(hh, bh), dh.e.setItem("recentlyPlayedGames", bh.getRecentlyPlayedGames()), this.onFirstUserContext(bh), bh))).catch((bh => {
+                 throw this.userContexts.delete(hh), new Error(`Failed to create ${hh} user context: ${bh.message}`, {
```

#### 1785. `bundles/bloxd.io/main.js` (Changed code · before: `L27772` → after: `L28081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28081) · [Before (L27772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27772)

```diff
-             return kQ ??= new KQ((ZZ => VQ.runLoginJob(ZZ)), If.appBridge, xf.b, (0, QQ.d)(QQ.l)), kQ
+             return sB ??= new oB((hh => qB.runLoginJob(hh)), ob.appBridge, rb.b, (0, hB.d)(hB.p)), sB
```

#### 1786. `bundles/bloxd.io/main.js` (Changed code · before: `L27777-L27778` → after: `L28086-L28087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28086-L28087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28086-L28087) · [Before (L27777-L27778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27777-L27778)

```diff
-             const ZZ = hZ.l.subscribe("userContextUpdated", (fZ => {
-               null !== fZ.type && (hZ.l.unsubscribe(ZZ), console.log(`Boot login: ${fZ.type}, set ${Math.round(performance.now())} ms after page start`))
+             const hh = Kh.i.subscribe("userContextUpdated", (bh => {
+               null !== bh.type && (Kh.i.unsubscribe(hh), console.log(`Boot login: ${bh.type}, set ${Math.round(performance.now())} ms after page start`))
```

#### 1787. `bundles/bloxd.io/main.js` (Changed code · before: `L27782` → after: `L28091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28091) · [Before (L27782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27782)

```diff
-             if (window.location.pathname.startsWith(Ef.b)) return;
+             if (window.location.pathname.startsWith(Sb.d)) return;
```

#### 1788. `bundles/bloxd.io/main.js` (Changed code · before: `L27784-L27785` → after: `L28093-L28094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28093-L28094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28093-L28094) · [Before (L27784-L27785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27784-L27785)

```diff
-               if (null !== Zf || ZZ || (0, mZ.isMobileApp)() || (0, TZ.isDiscordClient)() || !(0, EZ.m)()) return;
-               const fZ = (0, lZ.g)((0, lZ.m)());
+               if (null !== hb || hh || (0, rh.isMobileApp)() || (0, yh.isDiscordClient)() || !(0, ah.k)()) return;
+               const bh = (0, Uh.i)((0, Uh.n)());
```

#### 1789. `bundles/bloxd.io/main.js` (Changed code · before: `L27791` → after: `L28100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28100) · [Before (L27791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27791)

```diff
-                   token: tZ.i.whenTurnstileLoaded().then((() => (0, EZ.v)() ? tZ.i.getTurnstileToken(fZ, "boot", QZ.signal, iZ.d) : tZ.i.getTurnstileToken(fZ, "boot", QZ.signal))).then((ZZ => (aZ.issuedAt = Date.now(), ZZ))),
+                   token: Nh.m.whenTurnstileLoaded().then((() => (0, ah.r)() ? Nh.m.getTurnstileToken(bh, "boot", Bh.signal, gh.d) : Nh.m.getTurnstileToken(bh, "boot", Bh.signal))).then((hh => (xh.issuedAt = Date.now(), hh))),
```

#### 1790. `bundles/bloxd.io/main.js` (Changed code · before: `L27796-L27797` → after: `L28105-L28106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28105-L28106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28105-L28106) · [Before (L27796-L27797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27796-L27797)

```diff
-                 aZ.timedOut = (0, tZ.c)(ZZ)
-               })), (0, BZ.h)("a"), Zf = aZ
+                 xh.timedOut = (0, Nh.g)(hh)
+               })), (0, uh.g)("a"), hb = xh
```

#### 1791. `bundles/bloxd.io/main.js` (Changed code · before: `L27806-L27808` → after: `L28115-L28117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28115-L28117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28115-L28117) · [Before (L27806-L27808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27806-L27808)

```diff
-             null !== (null !== (ZZ = await (null === yZ || void 0 === yZ ? void 0 : yZ.getCurrentUser(rZ.e.GOOGLE))) && void 0 !== ZZ ? ZZ : null) && GZ.push(rZ.e.GOOGLE);
-             null !== (null !== (fZ = await (null === yZ || void 0 === yZ ? void 0 : yZ.getCurrentUser(rZ.e.APPLE))) && void 0 !== fZ ? fZ : null) && GZ.push(rZ.e.APPLE);
-             null !== (null !== (QZ = await (null === yZ || void 0 === yZ ? void 0 : yZ.getCurrentUser(rZ.e.MICROSOFT))) && void 0 !== QZ ? QZ : null) && GZ.push(rZ.e.MICROSOFT);
+             null !== (null !== (hh = await (null === vh || void 0 === vh ? void 0 : vh.getCurrentUser(Zh.c.GOOGLE))) && void 0 !== hh ? hh : null) && kh.push(Zh.c.GOOGLE);
+             null !== (null !== (bh = await (null === vh || void 0 === vh ? void 0 : vh.getCurrentUser(Zh.c.APPLE))) && void 0 !== bh ? bh : null) && kh.push(Zh.c.APPLE);
+             null !== (null !== (Bh = await (null === vh || void 0 === vh ? void 0 : vh.getCurrentUser(Zh.c.MICROSOFT))) && void 0 !== Bh ? Bh : null) && kh.push(Zh.c.MICROSOFT);
```

#### 1792. `bundles/bloxd.io/main.js` (Changed code · before: `L27813` → after: `L28122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28122) · [Before (L27813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27813)

```diff
-               pZ = (0, fQ.t)(null !== (gZ = PZ.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== gZ ? gZ : "unknown", !1)
+               Oh = (0, ub.n)(null !== (nh = sh.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== nh ? nh : "unknown", !1)
```

#### 1793. `bundles/bloxd.io/main.js` (Changed code · before: `L27815` → after: `L28124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28124) · [Before (L27815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27815)

```diff
-             null !== (null !== (aZ = await (null === NZ || void 0 === NZ ? void 0 : NZ.getCurrentUser().catch((ZZ => (console.error("Failed to get the current CrazyGames user:", ZZ), pZ = (0, fQ.m)("user", ZZ), null))))) && void 0 !== aZ ? aZ : null) && GZ.push(rZ.e.CRAZY_GAMES);
+             null !== (null !== (xh = await (null === Rh || void 0 === Rh ? void 0 : Rh.getCurrentUser().catch((hh => (console.error("Failed to get the current CrazyGames user:", hh), Oh = (0, ub.l)("user", hh), null))))) && void 0 !== xh ? xh : null) && kh.push(Zh.c.CRAZY_GAMES);
```

#### 1794. `bundles/bloxd.io/main.js` (Changed code · before: `L27817` → after: `L28126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28126) · [Before (L27817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27817)

```diff
-             if (null !== IZ)(0, ZQ.l)(IZ), GZ.push(rZ.e.DISCORD), (0, Bf.j)(IZ);
+             if (null !== oh)(0, Eb.k)(oh), kh.push(Zh.c.DISCORD), (0, Mb.l)(oh);
```

#### 1795. `bundles/bloxd.io/main.js` (Changed code · before: `L27819` → after: `L28128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28128) · [Before (L27819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27819)

```diff
-               (await PZ.bloxdSdkManager.discord()).hasCurrentUser() && GZ.push(rZ.e.DISCORD)
+               (await sh.bloxdSdkManager.discord()).hasCurrentUser() && kh.push(Zh.c.DISCORD)
```

#### 1796. `bundles/bloxd.io/main.js` (Changed code · before: `L27822-L27823` → after: `L28131-L28132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28131-L28132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28131-L28132) · [Before (L27822-L27823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27822-L27823)

```diff
-             null !== (null !== (sZ = await (null === CZ || void 0 === CZ ? void 0 : CZ.getSignedInUser())) && void 0 !== sZ ? sZ : null) && GZ.push(rZ.e.MSN);
-             YQ && (0 === GZ.length && await If.appBridge.ready, kf.b.markHomepageLoadEnd());
+             null !== (null !== (Vh = await (null === Wh || void 0 === Wh ? void 0 : Wh.getSignedInUser())) && void 0 !== Vh ? Vh : null) && kh.push(Zh.c.MSN);
+             cB && (0 === kh.length && await ob.appBridge.ready, sb.c.markHomepageLoadEnd());
```

#### 1797. `bundles/bloxd.io/main.js` (Changed code · before: `L27829` → after: `L28138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28138) · [Before (L27829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27829)

```diff
-               console.error(`Failed to set initial user context to ${vZ}:`, KZ), vZ === rZ.e.CRAZY_GAMES && (pZ = KZ)
+               console.error(`Failed to set initial user context to ${Hh}:`, Th), Hh === Zh.c.CRAZY_GAMES && (Oh = Th)
```

#### 1798. `bundles/bloxd.io/main.js` (Changed code · before: `L27832` → after: `L28141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28141) · [Before (L27832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27832)

```diff
-             null !== pZ && (KZ = pZ, "sign_in_closed" !== (0, fQ.A)(KZ) && (0, qQ.reportAnalyticsClick)({
+             null !== Oh && (Th = Oh, "sign_in_closed" !== (0, ub.B)(Th) && (0, HB.reportAnalyticsClick)({
```

#### 1799. `bundles/bloxd.io/main.js` (Changed code · before: `L27834` → after: `L28143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28143) · [Before (L27834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27834)

```diff
-               value: (0, fQ.z)(`${rZ.e.CRAZY_GAMES}:launch`, KZ)
+               value: (0, ub.x)(`${Zh.c.CRAZY_GAMES}:launch`, Th)
```

#### 1800. `bundles/bloxd.io/main.js` (Changed code · before: `L27840` → after: `L28149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28149) · [Before (L27840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27840)

```diff
-           const FQ = hZ.l.wq("bloxdRequiresUpdate", (() => {
+           const jB = Kh.i.WK("bloxdRequiresUpdate", (() => {
```

#### 1801. `bundles/bloxd.io/main.js` (Changed code · before: `L27848` → after: `L28157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28157) · [Before (L27848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27848)

```diff
-               hZ.l.wq("updateBloxd", (() => {
+               Kh.i.WK("updateBloxd", (() => {
```

#### 1802. `bundles/bloxd.io/main.js` (Changed code · before: `L27856` → after: `L28165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28165) · [Before (L27856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27856)

```diff
-               [pZ.bb]: TZ.subsiteUsed
+               [Oh.tb]: yh.subsiteUsed
```

#### 1803. `bundles/bloxd.io/main.js` (Changed code · before: `L27865` → after: `L28174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28174) · [Before (L27865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27865)

```diff
-             const GZ = await (0, lZ.w)(),
+             const kh = await (0, Uh.v)(),
```

#### 1804. `bundles/bloxd.io/main.js` (Changed code · before: `L27868-L27869` → after: `L28177-L28178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28177-L28178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28177-L28178) · [Before (L27868-L27869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27868-L27869)

```diff
-                 const fZ = eZ.c.getItem(ZZ);
-                 return (0, eZ.w)(fZ) ? fZ : pZ[ZZ.replaceAll("_", "").replace("Secure-", "")]
+                 const bh = dh.b.getItem(hh);
+                 return (0, dh.n)(bh) ? bh : Oh[hh.replaceAll("_", "").replace("Secure-", "")]
```

#### 1805. `bundles/bloxd.io/main.js` (Changed code · before: `L27880` → after: `L28189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28189) · [Before (L27880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27880)

```diff
-             gZ["3PSIDMCSP"] === pZ["3PSIDMCSP"] && (gZ["3PSIDMCSP"] = (0, aZ.d)((0, UZ.g)(yZ.d))), (0, lZ.C)(gZ["3PSIDMC"], {
+             nh["3PSIDMCSP"] === Oh["3PSIDMCSP"] && (nh["3PSIDMCSP"] = (0, xh.e)((0, qh.c)(vh.c))), (0, Uh.B)(nh["3PSIDMC"], {
```

#### 1806. `bundles/bloxd.io/main.js` (Changed code · before: `L27882-L27883` → after: `L28191-L28192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28191-L28192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28191-L28192) · [Before (L27882-L27883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27882-L27883)

```diff
-             }), fZ || kf.b.markHomepageLoadEnd(), OQ && (await RQ, OQ = !1), hZ.l.unsubscribe(FQ);
-             const CZ = await yf((() => wZ.post(gZ["3PSIDMC"], ((ZZ, QZ) => (gZ["3PSIDMC"] = ZZ, ha(`${VZ.clientSideServerUrls.indexUrl}/index/metrics/cookies`, null === mQ ? {} : {
+             }), bh || sb.c.markHomepageLoadEnd(), DB && (await GB, DB = !1), Kh.i.unsubscribe(jB);
+             const Wh = await vb((() => Mh.post(nh["3PSIDMC"], ((hh, Bh) => (nh["3PSIDMC"] = hh, fx(`${ch.clientSideServerUrls.indexUrl}/index/metrics/cookies`, null === yB ? {} : {
```

#### 1807. `bundles/bloxd.io/main.js` (Changed code · before: `L27889` → after: `L28198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28198) · [Before (L27889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27889)

```diff
-                 gZ["3PSIDMC"] = (0, lZ.E)()
+                 nh["3PSIDMC"] = (0, Uh.D)()
```

#### 1808. `bundles/bloxd.io/main.js` (Changed code · before: `L27913` → after: `L28223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28223) · [Before (L27913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27913)

```diff
-             return gZ["3PSIDMCPP"] = zZ, (0, jZ.e)(!0 === dZ), new XQ(rZ.e.ANONYMOUS, null, KZ, vZ, uZ, gZ, null, qZ, ZZ, oZ, null !== JZ && void 0 !== JZ ? JZ : [], null !== cZ && void 0 !== cZ ? cZ : null, null !== WZ && void 0 !== WZ ? WZ : null, null !== SZ && void 0 !== SZ ? … [truncated]
+             return nh["3PSIDMCPP"] = Xh, (0, Eh.e)(!0 === ah), new dB(Zh.c.ANONYMOUS, null, Th, Hh, th, nh, null, fh, hh, mh, null !== lh && void 0 !== lh ? lh : [], null !== Ch && void 0 !== Ch ? Ch : null, null !== Lh && void 0 !== Lh ? Lh : null, null !== ph && void 0 !== ph ? … [truncated]
```

#### 1809. `bundles/bloxd.io/main.js` (Changed code · before: `L27924` → after: `L28234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28234) · [Before (L27924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27924)

```diff
-           class Za extends fQ.d {
+           class EB extends ub.h {
```

#### 1810. `bundles/bloxd.io/main.js` (Changed code · before: `L27930` → after: `L28240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28240) · [Before (L27930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27930)

```diff
-               super(`Failed to log in with ${ZZ}: ${fZ}`, null !== (QZ = aZ.failure) && void 0 !== QZ ? QZ : "failed", fZ, aZ.providerCode), this.told = sZ
+               super(`Failed to log in with ${hh}: ${bh}`, null !== (Bh = xh.failure) && void 0 !== Bh ? Bh : "failed", bh, xh.providerCode), this.told = Vh
```

#### 1811. `bundles/bloxd.io/main.js` (Changed code · before: `L27936-L27937` → after: `L28246-L28247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28246-L28247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28246-L28247) · [Before (L27936-L27937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27936-L27937)

```diff
-             if (aZ === nQ.LINK && QZ.type === rZ.e.ANONYMOUS && "linkedElsewhere" === (null === (sZ = (0, wf.m)(fZ)) || void 0 === sZ ? void 0 : sZ.errorCode)) throw new Za(ZZ, "its login is on another account", {
-               forceSignOut: !(0, NZ.e)(ZZ),
+             if (xh === KB.LINK && Bh.type === Zh.c.ANONYMOUS && "linkedElsewhere" === (null === (Vh = (0, Ub.q)(bh)) || void 0 === Vh ? void 0 : Vh.errorCode)) throw new EB(hh, "its login is on another account", {
+               forceSignOut: !(0, Rh.c)(hh),
```

#### 1812. `bundles/bloxd.io/main.js` (Changed code · before: `L27948` → after: `L28258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28258) · [Before (L27948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27948)

```diff
-             const aZ = rZ.l[ZZ];
+             const xh = Zh.f[hh];
```

#### 1813. `bundles/bloxd.io/main.js` (Changed code · before: `L27965` → after: `L28275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28275) · [Before (L27965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27965)

```diff
-             const GZ = (0, NZ.e)(ZZ);
+             const kh = (0, Rh.c)(hh);
```

#### 1814. `bundles/bloxd.io/main.js` (Changed code · before: `L27967` → after: `L28277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28277) · [Before (L27967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27967)

```diff
-             const yZ = await yf((() => ha(`${VZ.clientSideServerUrls.indexUrl}${UQ[ZZ]}`, (async () => ({
+             const vh = await vb((() => fx(`${ch.clientSideServerUrls.indexUrl}${FB[hh]}`, (async () => ({
```

#### 1815. `bundles/bloxd.io/main.js` (Changed code · before: `L27969` → after: `L28279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28279) · [Before (L27969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27969)

```diff
-                 throw pZ = new(LZ().AbortError)(ZZ instanceof Error ? ZZ : String(ZZ)), pZ
+                 throw Oh = new(ph().AbortError)(hh instanceof Error ? hh : String(hh)), Oh
```

#### 1816. `bundles/bloxd.io/main.js` (Changed code · before: `L27976` → after: `L28286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28286) · [Before (L27976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27976)

```diff
-                 if (ZZ === rZ.e.GAME_CENTER && (0, wf.k)(fZ)) throw fZ
+                 if (hh === Zh.c.GAME_CENTER && (0, Ub.k)(bh)) throw bh
```

#### 1817. `bundles/bloxd.io/main.js` (Changed code · before: `L27979` → after: `L28289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28289) · [Before (L27979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27979)

```diff
-               if (ZZ !== rZ.e.GAME_CENTER) throw PQ[ZZ](), new fQ.c(ZZ)
+               if (hh !== Zh.c.GAME_CENTER) throw gB[hh](), new ub.d(hh)
```

#### 1818. `bundles/bloxd.io/main.js` (Changed code · before: `L27982-L27984` → after: `L28292-L28294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28292-L28294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28292-L28294) · [Before (L27982-L27984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27982-L27984)

```diff
-               if (fa(ZZ, fZ, QZ, aZ), GZ || fZ === (null === (sZ = pZ) || void 0 === sZ ? void 0 : sZ.originalError) || fZ instanceof fQ.d) throw fZ;
-               return console.error(`Bad response from the server when trying to login with ${ZZ} Firebase:`, fZ), {
-                 error: (0, wf.l)(fZ, (0, fQ.N)(`on ${ZZ} login`))
+               if (uB(hh, bh, Bh, xh), kh || bh === (null === (Vh = Oh) || void 0 === Vh ? void 0 : Vh.originalError) || bh instanceof ub.h) throw bh;
+               return console.error(`Bad response from the server when trying to login with ${hh} Firebase:`, bh), {
+                 error: (0, Ub.o)(bh, (0, ub.K)(`on ${hh} login`))
```

#### 1819. `bundles/bloxd.io/main.js` (Changed code · before: `L27987` → after: `L28297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28297) · [Before (L27987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L27987)

```diff
-             if (yZ.error && GZ) throw new wf.e(`The index server refused the ${ZZ} credential: ${yZ.error}`);
+             if (vh.error && kh) throw new Ub.h(`The index server refused the ${hh} credential: ${vh.error}`);
```

#### 1820. `bundles/bloxd.io/main.js` (Changed code · before: `L28017` → after: `L28328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28328) · [Before (L28017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28017)

```diff
-             console.log(`Successfully logged in with ${ZZ}:`, fZ.accountId);
+             console.log(`Successfully logged in with ${hh}:`, bh.accountId);
```

#### 1821. `bundles/bloxd.io/main.js` (Changed code · before: `L28019-L28021` → after: `L28330-L28332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28330-L28332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28330-L28332) · [Before (L28019-L28021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28019-L28021)

```diff
-             return WZ["3PSIDMCPP"] = NZ, (0, vQ.d)(gZ, !0 === hZ), new XQ(ZZ, {
-               authProvider: rZ.l[ZZ]
-             }, GZ, pZ, CZ, WZ, gZ, yZ, !0, KZ, null !== uZ && void 0 !== uZ ? uZ : [], null !== qZ && void 0 !== qZ ? qZ : null, null !== nZ && void 0 !== nZ ? nZ : null, null !== JZ && void 0 !== JZ ? JZ : [], null !== cZ && void 0 !== cZ ? cZ : 0, null !== bZ && void 0 !== bZ ? … [truncated]
+             return Lh["3PSIDMCPP"] = Rh, (0, WB.c)(nh, !0 === Kh), new dB(hh, {
+               authProvider: Zh.f[hh]
+             }, kh, Oh, Wh, Lh, nh, vh, !0, Th, null !== th && void 0 !== th ? th : [], null !== fh && void 0 !== fh ? fh : null, null !== lh && void 0 !== lh ? lh : null, null !== Ch && void 0 !== Ch ? Ch : [], null !== ih && void 0 !== ih ? ih : 0, null !== Yh && void 0 !== Yh ? … [truncated]
```

#### 1822. `bundles/bloxd.io/main.js` (Changed code · before: `L28024` → after: `L28335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28335) · [Before (L28024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28024)

```diff
-             if (!ZZ) throw new Za(rZ.e.DISCORD, "No Discord token");
+             if (!hh) throw new EB(Zh.c.DISCORD, "No Discord token");
```

#### 1823. `bundles/bloxd.io/main.js` (Changed code · before: `L28049` → after: `L28361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28361) · [Before (L28049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28049)

```diff
-             } = await yf((() => ha(`${VZ.clientSideServerUrls.indexUrl}/index/discord/login`, {
+             } = await vb((() => fx(`${ch.clientSideServerUrls.indexUrl}/index/discord/login`, {
```

#### 1824. `bundles/bloxd.io/main.js` (Changed code · before: `L28058-L28059` → after: `L28370-L28371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28370-L28371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28370-L28371) · [Before (L28058-L28059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28058-L28059)

```diff
-               fa(rZ.e.DISCORD, ZZ, fZ, aZ), console.error("Bad response from the server when trying to login with Discord:", ZZ), yZ = ZZ instanceof pZ.e && 401 === ZZ.httpCode;
-               const sZ = null === (QZ = (0, wf.m)(ZZ)) || void 0 === QZ ? void 0 : QZ.errorCode;
+               uB(Zh.c.DISCORD, hh, bh, xh), console.error("Bad response from the server when trying to login with Discord:", hh), vh = hh instanceof Oh.d && 401 === hh.httpCode;
+               const Vh = null === (Bh = (0, Ub.q)(hh)) || void 0 === Bh ? void 0 : Bh.errorCode;
```

#### 1825. `bundles/bloxd.io/main.js` (Changed code · before: `L28063` → after: `L28375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28375) · [Before (L28063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28063)

```diff
-                 error: (0, wf.l)(ZZ, (0, TZ.isDiscordClient)() ? "auth:discordLoginFailedRetry" : "auth:gameAccountLoginFailed")
+                 error: (0, Ub.o)(hh, (0, yh.isDiscordClient)() ? "auth:discordLoginFailedRetry" : "auth:gameAccountLoginFailed")
```

#### 1826. `bundles/bloxd.io/main.js` (Changed code · before: `L28066` → after: `L28378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28378) · [Before (L28066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28066)

```diff
-             if (hZ) throw new Za(rZ.e.DISCORD, hZ, {
+             if (Kh) throw new EB(Zh.c.DISCORD, Kh, {
```

#### 1827. `bundles/bloxd.io/main.js` (Changed code · before: `L28071-L28073` → after: `L28383-L28385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28383-L28385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28383-L28385) · [Before (L28071-L28073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28071-L28073)

```diff
-             return (0, TZ.isDiscordClient)() && (await (0, Bf.h)(ZZ, uZ), Cf.e.holdWebGpuForAccountLoss(MZ)), console.log("Successfully logged in with Discord!"), GZ["3PSIDMCPP"] = qZ, (0, vQ.d)(zZ, !0 === AZ), new XQ(rZ.e.DISCORD, {
-               authProvider: rZ.l.DISCORD
-             }, gZ, CZ, KZ, GZ, zZ, vZ, !(0, TZ.isDiscordClient)(), oZ, null !== JZ && void 0 !== JZ ? JZ : [], null !== cZ && void 0 !== cZ ? cZ : null, null !== SZ && void 0 !== SZ ? SZ : null, null !== LZ && void 0 !== LZ ? LZ : [], null !== eZ && void 0 !== eZ ? eZ : 0, null ! … [truncated]
+             return (0, yh.isDiscordClient)() && (await (0, Mb.k)(hh, th), Wb.d.holdWebGpuForAccountLoss(Jh)), console.log("Successfully logged in with Discord!"), kh["3PSIDMCPP"] = fh, (0, WB.c)(Xh, !0 === Yh), new dB(Zh.c.DISCORD, {
+               authProvider: Zh.f.DISCORD
+             }, nh, Wh, Th, kh, Xh, Hh, !(0, yh.isDiscordClient)(), mh, null !== lh && void 0 !== lh ? lh : [], null !== Ch && void 0 !== Ch ? Ch : null, null !== ph && void 0 !== ph ? ph : null, null !== dh && void 0 !== dh ? dh : [], null !== Ih && void 0 !== Ih ? Ih : 0, null ! … [truncated]
```

#### 1828. `bundles/bloxd.io/main.js` (Changed code · before: `L28079` → after: `L28391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28391) · [Before (L28079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28079)

```diff
-                 throw (0, fQ.m)("user", ZZ)
+                 throw (0, ub.l)("user", hh)
```

#### 1829. `bundles/bloxd.io/main.js` (Changed code · before: `L28085-L28087` → after: `L28397-L28399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28397-L28399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28397-L28399) · [Before (L28085-L28087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28085-L28087)

```diff
-                   if ((0, fQ.x)(fZ)) return console.log("CrazyGames says the player is logged in already: asking for their token"), "already";
-                   const ZZ = (0, fQ.K)(fZ);
-                   throw new Za(rZ.e.CRAZY_GAMES, null !== ZZ ? fZ.message : "Unknown error. Please report on Discord what steps you took to get this error message.", {
+                   if ((0, ub.t)(bh)) return console.log("CrazyGames says the player is logged in already: asking for their token"), "already";
+                   const hh = (0, ub.J)(bh);
+                   throw new EB(Zh.c.CRAZY_GAMES, null !== hh ? bh.message : "Unknown error. Please report on Discord what steps you took to get this error message.", {
```

#### 1830. `bundles/bloxd.io/main.js` (Changed code · before: `L28090-L28091` → after: `L28402-L28403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28402-L28403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28402-L28403) · [Before (L28090-L28091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28090-L28091)

```diff
-                     failure: null !== ZZ && void 0 !== ZZ ? ZZ : "failed",
-                     providerCode: (0, fQ.q)("prompt", fZ)
+                     failure: null !== hh && void 0 !== hh ? hh : "failed",
+                     providerCode: (0, ub.m)("prompt", bh)
```

#### 1831. `bundles/bloxd.io/main.js` (Changed code · before: `L28097` → after: `L28409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28409) · [Before (L28097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28097)

```diff
-                 return QZ || (console.warn("Asking for the CrazyGames token once more"), await (0, DZ.N)(ya), await (0, tf.i)(ZZ.getCurrentUserToken(), ra, "No answer to the second request for the CrazyGames token").catch((ZZ => (console.warn("CrazyGames gave no token again:", ZZ … [truncated]
+                 return Bh || (console.warn("Asking for the CrazyGames token once more"), await (0, Dh.P)(kx), await (0, ab.k)(hh.getCurrentUserToken(), Ox, "No answer to the second request for the CrazyGames token").catch((hh => (console.warn("CrazyGames gave no token again:", hh … [truncated]
```

#### 1832. `bundles/bloxd.io/main.js` (Changed code · before: `L28099` → after: `L28411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28411) · [Before (L28099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28099)

```diff
-                 throw (0, fQ.m)(QZ, ZZ)
+                 throw (0, ub.l)(Bh, hh)
```

#### 1833. `bundles/bloxd.io/main.js` (Changed code · before: `L28101-L28103` → after: `L28413-L28415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28413-L28415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28413-L28415) · [Before (L28101-L28103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28101-L28103)

```diff
-             if (!sZ) throw new Za(rZ.e.CRAZY_GAMES, "No CrazyGames token", {
-               providerCode: (0, fQ.q)(QZ, {
-                 code: fQ.h
+             if (!Vh) throw new EB(Zh.c.CRAZY_GAMES, "No CrazyGames token", {
+               providerCode: (0, ub.m)(Bh, {
+                 code: ub.i
```

#### 1834. `bundles/bloxd.io/main.js` (Changed code · before: `L28113` → after: `L28425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28425) · [Before (L28113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28113)

```diff
-             if (!ZZ) throw new Za(rZ.e.MSN, "Not signed in to MSN Play");
+             if (!hh) throw new EB(Zh.c.MSN, "Not signed in to MSN Play");
```

#### 1835. `bundles/bloxd.io/main.js` (Changed code · before: `L28119` → after: `L28431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28431) · [Before (L28119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28119)

```diff
-               throw new Za(rZ.e.MSN, ZZ ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (aZ = null === sZ || void 0 === sZ ? void 0 : sZ.message) && void 0 !== aZ ? aZ : sZ), {
+               throw new EB(Zh.c.MSN, hh ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (xh = null === Vh || void 0 === Vh ? void 0 : Vh.message) && void 0 !== xh ? xh : Vh), {
```

#### 1836. `bundles/bloxd.io/main.js` (Changed code · before: `L28126` → after: `L28438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28438) · [Before (L28126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28126)

```diff
-             const sZ = rZ.l[ZZ],
+             const Vh = Zh.f[hh],
```

#### 1837. `bundles/bloxd.io/main.js` (Changed code · before: `L28131` → after: `L28443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28443) · [Before (L28131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28131)

```diff
-               } = await ha(`${VZ.clientSideServerUrls.indexUrl}${fZ}`, QZ, {
+               } = await fx(`${ch.clientSideServerUrls.indexUrl}${bh}`, Bh, {
```

#### 1838. `bundles/bloxd.io/main.js` (Changed code · before: `L28133-L28134` → after: `L28445-L28446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28445-L28446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28445-L28446) · [Before (L28133-L28134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28133-L28134)

```diff
-               }, GZ).catch((ZZ => (console.error(`Bad response from the server when trying to get ${sZ} context:`, ZZ), {
-                 error: (0, fQ.N)(`when logging in with ${sZ}`)
+               }, kh).catch((hh => (console.error(`Bad response from the server when trying to get ${Vh} context:`, hh), {
+                 error: (0, ub.K)(`when logging in with ${Vh}`)
```

#### 1839. `bundles/bloxd.io/main.js` (Changed code · before: `L28143` → after: `L28455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28455) · [Before (L28143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28143)

```diff
-             const GZ = rZ.l[ZZ],
+             const kh = Zh.f[hh],
```

#### 1840. `bundles/bloxd.io/main.js` (Changed code · before: `L28165` → after: `L28478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28478) · [Before (L28165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28165)

```diff
-               } = await yf((() => ha(`${VZ.clientSideServerUrls.indexUrl}${fZ}`, QZ, {
+               } = await vb((() => fx(`${ch.clientSideServerUrls.indexUrl}${bh}`, Bh, {
```

#### 1841. `bundles/bloxd.io/main.js` (Changed code · before: `L28167-L28168` → after: `L28480-L28481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28480-L28481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28480-L28481) · [Before (L28167-L28168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28167-L28168)

```diff
-               }, pZ, lQ()))).catch((fZ => (fa(ZZ, fZ, aZ, sZ), console.error(`Bad response from the server when trying to login with ${GZ}:`, fZ), {
-                 error: (0, wf.l)(fZ, (0, fQ.N)(`when logging in with ${GZ}`))
+               }, Oh, PB()))).catch((bh => (uB(hh, bh, xh, Vh), console.error(`Bad response from the server when trying to login with ${kh}:`, bh), {
+                 error: (0, Ub.o)(bh, (0, ub.K)(`when logging in with ${kh}`))
```

#### 1842. `bundles/bloxd.io/main.js` (Changed code · before: `L28175` → after: `L28488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28488) · [Before (L28175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28175)

```diff
-             return console.log(`Successfully logged in with ${GZ}!`), void 0 !== SZ && Cf.e.holdWebGpuForAccountLoss(SZ), pZ["3PSIDMCPP"] = KZ, (0, vQ.d)(vZ, !0 === JZ), new XQ(ZZ, {
+             return console.log(`Successfully logged in with ${kh}!`), void 0 !== ph && Wb.d.holdWebGpuForAccountLoss(ph), Oh["3PSIDMCPP"] = Th, (0, WB.c)(Hh, !0 === lh), new dB(hh, {
```

#### 1843. `bundles/bloxd.io/main.js` (Changed code · before: `L28177` → after: `L28490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28490) · [Before (L28177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28177)

```diff
-             }, yZ, NZ, gZ, pZ, vZ, CZ, !0, qZ, null !== hZ && void 0 !== hZ ? hZ : [], null !== oZ && void 0 !== oZ ? oZ : null, null !== bZ && void 0 !== bZ ? bZ : null, null !== AZ && void 0 !== AZ ? AZ : [], null !== WZ && void 0 !== WZ ? WZ : 0, null !== LZ && void 0 !== LZ ? … [truncated]
+             }, vh, Rh, nh, Oh, Hh, Wh, !0, fh, null !== Kh && void 0 !== Kh ? Kh : [], null !== mh && void 0 !== mh ? mh : null, null !== Yh && void 0 !== Yh ? Yh : null, null !== Qh && void 0 !== Qh ? Qh : [], null !== Lh && void 0 !== Lh ? Lh : 0, null !== dh && void 0 !== dh ? … [truncated]
```

#### 1844. `bundles/bloxd.io/main.js` (Changed code · before: `L28181` → after: `L28494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28494) · [Before (L28181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28181)

```diff
-             return VQ.setCurrentUserContext(rZ.e.ANONYMOUS, ZZ, nQ.LOGIN).catch(ua)
+             return qB.setCurrentUserContext(Zh.c.ANONYMOUS, hh, KB.LOGIN).catch(Tx)
```

#### 1845. `bundles/bloxd.io/main.js` (Changed code · before: `L28189` → after: `L28502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28502) · [Before (L28189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28189)

```diff
-               if (!fZ || !(0, NZ.e)(aZ)) try {
+               if (!bh || !(0, Rh.c)(xh)) try {
```

#### 1846. `bundles/bloxd.io/main.js` (Changed code · before: `L28197` → after: `L28510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28510) · [Before (L28197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28197)

```diff
-             console.error("Failed to set current user context to anonymous:", ZZ.message), OZ.e.isReloading || hZ.l.jI("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you too … [truncated]
+             console.error("Failed to set current user context to anonymous:", hh.message), eh.e.isReloading || Kh.i.OW("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you too … [truncated]
```

#### 1847. `bundles/bloxd.io/main.js` (Changed code · before: `L28217` → after: `L28530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28530) · [Before (L28217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28217)

```diff
-                     QZ = (0, Pf.e)(yZ);
+                     Bh = (0, gb.f)(vh);
```

#### 1848. `bundles/bloxd.io/main.js` (Changed code · before: `L28226` → after: `L28539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28539) · [Before (L28226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28226)

```diff
-                 if (sZ === qa.json) KZ = async () => (0, Qf.g)(ZZ, await NZ(), rZ, aZ);
+                 if (Vh === Hx.json) Th = async () => (0, Bb.f)(hh, await Rh(), Zh, xh);
```

#### 1849. `bundles/bloxd.io/main.js` (Changed code · before: `L28230-L28231` → after: `L28543-L28544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28543-L28544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28543-L28544) · [Before (L28230-L28231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28230-L28231)

```diff
-                   } = await QZ.e(213).then((() => QZ(10964))), aZ = fZ(await NZ()).toString("base64");
-                   KZ = () => (0, Qf.c)(ZZ, aZ, rZ)
+                   } = await Bh.e(214).then((() => Bh(10988))), xh = bh(await Rh()).toString("base64");
+                   Th = () => (0, Bb.d)(hh, xh, Zh)
```

#### 1850. `bundles/bloxd.io/main.js` (Changed code · before: `L28242-L28243` → after: `L28555-L28556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28555-L28556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28555-L28556) · [Before (L28242-L28243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28242-L28243)

```diff
-                     const ZZ = (0, FZ.C)(YZ.f.get().getCurrentLanguageCode(), "general:updatedReloading");
-                     return new pZ.e(vZ.status, ZZ, ZZ, null)
+                     const hh = (0, Gh.w)(jh.f.get().getCurrentLanguageCode(), "general:updatedReloading");
+                     return new Oh.d(Hh.status, hh, hh, null)
```

#### 1851. `bundles/bloxd.io/main.js` (Changed code · before: `L28248` → after: `L28561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28561) · [Before (L28248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28248)

```diff
-                     return new pZ.e(vZ.status, vZ.status.toString(), null !== (uZ = ZZ.errorMessageForUser) && void 0 !== uZ ? uZ : null, null !== (qZ = ZZ.errorMessageTranslationParams) && void 0 !== qZ ? qZ : null, ZZ)
+                     return new Oh.d(Hh.status, Hh.status.toString(), null !== (th = hh.errorMessageForUser) && void 0 !== th ? th : null, null !== (fh = hh.errorMessageTranslationParams) && void 0 !== fh ? fh : null, hh)
```

#### 1852. `bundles/bloxd.io/main.js` (Changed code · before: `L28251` → after: `L28564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28564) · [Before (L28251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28251)

```diff
-                 throw new pZ.e(vZ.status, `${vZ.status} ${new URL(ZZ,location.href).pathname}`, null, null, null, (0, sf.g)(vZ))
+                 throw new Oh.d(Hh.status, `${Hh.status} ${new URL(hh,location.href).pathname}`, null, null, null, (0, Vb.f)(Hh))
```

#### 1853. `bundles/bloxd.io/main.js` (Changed code · before: `L28253` → after: `L28566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28566) · [Before (L28253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28253)

```diff
-             if (KZ instanceof pZ.e) throw KZ;
+             if (Th instanceof Oh.d) throw Th;
```

#### 1854. `bundles/bloxd.io/main.js` (Changed code · before: `L28271` → after: `L28584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28584) · [Before (L28271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28271)

```diff
-         }, , , , , , , , ZZ => {
+         }, , , hh => {
```

#### 1855. `bundles/bloxd.io/main.js` (Changed code · before: `L28310` → after: `L28623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28623) · [Before (L28310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28310)

```diff
-               rZ = QZ ? QZ + fZ : fZ;
+               Zh = Bh ? Bh + bh : bh;
```

#### 1856. `bundles/bloxd.io/main.js` (Changed code · before: `L28315` → after: `L28628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28628) · [Before (L28315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28315)

```diff
-             0 === --ZZ._eventsCount ? ZZ._events = new aZ : delete ZZ._events[fZ]
+             0 === --hh._eventsCount ? hh._events = new xh : delete hh._events[bh]
```

#### 1857. `bundles/bloxd.io/main.js` (Changed code · before: `L28327` → after: `L28640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28640) · [Before (L28327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28327)

```diff
-             var fZ = QZ ? QZ + ZZ : ZZ,
+             var bh = Bh ? Bh + hh : hh,
```

#### 1858. `bundles/bloxd.io/main.js` (Changed code · before: `L28334` → after: `L28647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28647) · [Before (L28334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28334)

```diff
-             var fZ = QZ ? QZ + ZZ : ZZ,
+             var bh = Bh ? Bh + hh : hh,
```

#### 1859. `bundles/bloxd.io/main.js` (Changed code · before: `L28338` → after: `L28651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28651) · [Before (L28338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28338)

```diff
-             var yZ = QZ ? QZ + ZZ : ZZ;
+             var vh = Bh ? Bh + hh : hh;
```

#### 1860. `bundles/bloxd.io/main.js` (Changed code · before: `L28386` → after: `L28699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28699) · [Before (L28386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28386)

```diff
-             var GZ = QZ ? QZ + ZZ : ZZ;
+             var kh = Bh ? Bh + hh : hh;
```

#### 1861. `bundles/bloxd.io/main.js` (Changed code · before: `L28393` → after: `L28706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28706) · [Before (L28393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28393)

```diff
-               NZ.length ? this._events[GZ] = 1 === NZ.length ? NZ[0] : NZ : pZ(this, GZ)
+               Rh.length ? this._events[kh] = 1 === Rh.length ? Rh[0] : Rh : Oh(this, kh)
```

#### 1862. `bundles/bloxd.io/main.js` (Changed code · before: `L28396` → after: `L28709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28709) · [Before (L28396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28396)

```diff
-           }, yZ.prototype.UC = function(ZZ) {
+           }, vh.prototype.GW = function(hh) {
```

#### 1863. `bundles/bloxd.io/main.js` (Changed code · before: `L28398` → after: `L28711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28711) · [Before (L28398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28398)

```diff
-             return ZZ ? (fZ = QZ ? QZ + ZZ : ZZ, this._events[fZ] && pZ(this, fZ)) : (this._events = new aZ, this._eventsCount = 0), this
+             return hh ? (bh = Bh ? Bh + hh : hh, this._events[bh] && Oh(this, bh)) : (this._events = new xh, this._eventsCount = 0), this
```

#### 1864. `bundles/bloxd.io/main.js` (Changed code · before: `L28400-L28401` → after: `L28713-L28714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28713-L28714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28713-L28714) · [Before (L28400-L28401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28400-L28401)

```diff
-         }, , , , , , , (ZZ, fZ, QZ) => {
-           const aZ = QZ(1456),
+         }, , , (hh, bh, Bh) => {
+           const xh = Bh(1409),
```

#### 1865. `bundles/bloxd.io/main.js` (Changed code · before: `L28421` → after: `L28734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28734) · [Before (L28421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28421)

```diff
-                 if (!(NZ instanceof Error)) return void pZ(new TypeError(`Non-error was thrown: "${NZ}". You should only throw errors.`));
+                 if (!(Rh instanceof Error)) return void Oh(new TypeError(`Non-error was thrown: "${Rh}". You should only throw errors.`));
```

#### 1866. `bundles/bloxd.io/main.js` (Changed code · before: `L28441-L28444` → after: `L28754-L28757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28754-L28757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28754-L28757) · [Before (L28441-L28444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28441-L28444)

```diff
-         }, , , , , , , (ZZ, fZ, QZ) => {
-           ZZ.exports = QZ(1461)
-         }, , , , , (ZZ, fZ, QZ) => {
-           var aZ = QZ(1464);
+         }, , , , , , (hh, bh, Bh) => {
+           hh.exports = Bh(1418)
+         }, , , , , , , , , (hh, bh, Bh) => {
+           var xh = Bh(1424);
```

#### 1867. `bundles/bloxd.io/main.js` (Changed code · before: `L28489` → after: `L28802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28802) · [Before (L28489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28489)

```diff
-         }, , , ZZ => {
+         }, , , , , , hh => {
```

#### 1868. `bundles/bloxd.io/main.js` (Changed code · before: `L28539` → after: `L28852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28852) · [Before (L28539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28539)

```diff
-         }, , (ZZ, fZ, QZ) => {
+         }, , , , (hh, bh, Bh) => {
```

#### 1869. `bundles/bloxd.io/main.js` (Changed code · before: `L28556` → after: `L28869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28869) · [Before (L28556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28556)

```diff
-                 pZ - yZ >= 1e3 && (yZ = pZ, rZ = 0), (rZ < 2 || 32 * (GZ === QZ.length && (fZ(QZ), GZ = 0), QZ[GZ++] / 2 ** 32) * (rZ / 2) ** 2 < 1) && ((0, aZ.t)() && (sZ = "2 "), rZ += ZZ() - pZ)
+                 Oh - vh >= 1e3 && (vh = Oh, Zh = 0), (Zh < 2 || 32 * (kh === Bh.length && (bh(Bh), kh = 0), Bh[kh++] / 2 ** 32) * (Zh / 2) ** 2 < 1) && ((0, xh.l)() && (Vh = "2 "), Zh += hh() - Oh)
```

#### 1870. `bundles/bloxd.io/main.js` (Changed code · before: `L28561` → after: `L28874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28874) · [Before (L28561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28561)

```diff
-         }, , , , , , , , (ZZ, fZ, QZ) => {
+         }, , (hh, bh, Bh) => {
```

#### 1871. `bundles/bloxd.io/main.js` (Changed code · before: `L28563` → after: `L28876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28876) · [Before (L28563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28563)

```diff
-             b: () => hZ
+             e: () => Kh
```

#### 1872. `bundles/bloxd.io/main.js` (Changed code · before: `L28565-L28568` → after: `L28878-L28881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28878-L28881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28878-L28881) · [Before (L28565-L28568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28565-L28568)

```diff
-           var aZ = QZ(116),
-             sZ = QZ(1482),
-             GZ = QZ(1488),
-             pZ = QZ(1493);
+           var xh = Bh(87),
+             Vh = Bh(1436),
+             kh = Bh(1438),
+             Oh = Bh(1445);
```

#### 1873. `bundles/bloxd.io/main.js` (Changed code · before: `L28590` → after: `L28903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28903) · [Before (L28590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28590)

```diff
-                   of ZZ.reverse()) QZ.insertBefore(fZ, null !== aZ && aZ.parentNode === QZ ? aZ : null);
+                   of hh.reverse()) Bh.insertBefore(bh, null !== xh && xh.parentNode === Bh ? xh : null);
```

#### 1874. `bundles/bloxd.io/main.js` (Changed code · before: `L28601` → after: `L28914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28914) · [Before (L28601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28601)

```diff
-             const QZ = null !== (ZZ = (new Error).stack) && void 0 !== ZZ ? ZZ : "";
+             const Bh = null !== (hh = (new Error).stack) && void 0 !== hh ? hh : "";
```

#### 1875. `bundles/bloxd.io/main.js` (Changed code · before: `L28677` → after: `L28990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.js#L28990) · [Before (L28677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.js#L28677)

```diff
-                   }), 0)))), qZ.call(this, ZZ, null !== (sZ = GZ) && void 0 !== sZ ? sZ : fZ, QZ)
+                   }), 0)))), fh.call(this, hh, null !== (Vh = kh) && void 0 !== Vh ? Vh : bh, Bh)
```
