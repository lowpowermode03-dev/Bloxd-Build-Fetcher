# Changed — Bundle Modifications Report (Part 072 / 097)

- **Updated at**: `2026-12-30T02:01 JST`
- **Part**: `72 / 97` (**398** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 071](part-071.md) · [Part 073 →](part-073.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/packTerrain.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/chunks/js/packTerrain.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-523d9e4309995effb4745ee9ee7fbfbeb242907969903e72a0c1712c19771b6d)

#### 11. `bundles/bloxd.io/chunks/js/packTerrain.js` (Changed code · before: `L71-L72` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-523d9e4309995effb4745ee9ee7fbfbeb242907969903e72a0c1712c19771b6dR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-523d9e4309995effb4745ee9ee7fbfbeb242907969903e72a0c1712c19771b6d) · [After (L71-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/packTerrain.js#L71-L72) · [Before (L71-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/packTerrain.js#L71-L72)

```diff
-             const GZ = null !== (aZ = pZ.b[ZZ]) && void 0 !== aZ ? aZ : null;
-             return null === GZ ? null : null !== (sZ = uZ(fZ.texture(ZZ), QZ)) && void 0 !== sZ ? sZ : GZ
+             const kh = null !== (xh = Oh.b[hh]) && void 0 !== xh ? xh : null;
+             return null === kh ? null : null !== (Vh = th(bh.texture(hh), Bh)) && void 0 !== Vh ? Vh : kh
```

#### 12. `bundles/bloxd.io/chunks/js/packTerrain.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-523d9e4309995effb4745ee9ee7fbfbeb242907969903e72a0c1712c19771b6dR76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-523d9e4309995effb4745ee9ee7fbfbeb242907969903e72a0c1712c19771b6d) · [After (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/packTerrain.js#L76) · [Before (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/packTerrain.js#L76)

```diff
-           const QZ = (0, rZ.k)(fZ);
+           const Bh = (0, Zh.l)(bh);
```

#### 13. `bundles/bloxd.io/chunks/js/packTerrain.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-523d9e4309995effb4745ee9ee7fbfbeb242907969903e72a0c1712c19771b6dR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-523d9e4309995effb4745ee9ee7fbfbeb242907969903e72a0c1712c19771b6d) · [After (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/packTerrain.js#L89) · [Before (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/packTerrain.js#L89)

```diff
-             if (void 0 === sZ) throw new Error(`the pack has no atlas sheet ${fZ}`);
+             if (void 0 === Vh) throw new Error(`the pack has no atlas sheet ${bh}`);
```

#### 14. `bundles/bloxd.io/chunks/js/packTerrain.js` (Changed code · before: `L91-L92` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-523d9e4309995effb4745ee9ee7fbfbeb242907969903e72a0c1712c19771b6dR91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-523d9e4309995effb4745ee9ee7fbfbeb242907969903e72a0c1712c19771b6d) · [After (L91-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/packTerrain.js#L91-L92) · [Before (L91-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/packTerrain.js#L91-L92)

```diff
-             if (null === GZ) throw new Error(`the pack's atlas sheet ${fZ} isn't a pack file`);
-             return (0, rZ.m)(GZ)
+             if (null === kh) throw new Error(`the pack's atlas sheet ${bh} isn't a pack file`);
+             return (0, Zh.r)(kh)
```

#### 15. `bundles/bloxd.io/chunks/js/packTerrain.js` (Changed code · before: `L126` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-523d9e4309995effb4745ee9ee7fbfbeb242907969903e72a0c1712c19771b6dR126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-523d9e4309995effb4745ee9ee7fbfbeb242907969903e72a0c1712c19771b6d) · [After (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/packTerrain.js#L126) · [Before (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/packTerrain.js#L126)

```diff
-           const [pZ, yZ] = await Promise.all([QZ.e(9).then((() => QZ(40079))), null !== (ZZ = null === (fZ = (aZ = this.host).maxTextureSize) || void 0 === fZ ? void 0 : fZ.call(aZ)) && void 0 !== ZZ ? ZZ : null]);
+           const [Oh, vh] = await Promise.all([Bh.e(9).then((() => Bh(40021))), null !== (hh = null === (bh = (xh = this.host).maxTextureSize) || void 0 === bh ? void 0 : bh.call(xh)) && void 0 !== hh ? hh : null]);
```

#### 16. `bundles/bloxd.io/chunks/js/packTerrain.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-523d9e4309995effb4745ee9ee7fbfbeb242907969903e72a0c1712c19771b6dR158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-523d9e4309995effb4745ee9ee7fbfbeb242907969903e72a0c1712c19771b6d) · [After (L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/packTerrain.js#L158) · [Before (L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/packTerrain.js#L158)

```diff
-         const GZ = (0, yZ.h)(QZ);
+         const kh = (0, vh.i)(Bh);
```

#### 17. `bundles/bloxd.io/chunks/js/packTerrain.js` (Changed code · before: `L166-L167` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-523d9e4309995effb4745ee9ee7fbfbeb242907969903e72a0c1712c19771b6dR166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-523d9e4309995effb4745ee9ee7fbfbeb242907969903e72a0c1712c19771b6d) · [After (L166-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/packTerrain.js#L166-L167) · [Before (L166-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/packTerrain.js#L166-L167)

```diff
-             sZ.warn(`texture pack texture ${null!==(fZ=ZZ.name)&&void 0!==fZ?fZ:"(all)"} failed`, ZZ.error), null !== ZZ.name && null === (0, rZ.k)(ZZ.name) || (NZ = ZZ.error)
-           }), (async () => sZ.sourcesOf ? sZ.sourcesOf(fZ) : null === fZ ? (0, rZ.l)() : qZ(fZ, await this.maxLayerWidth(), GZ)), {
+             Vh.warn(`texture pack texture ${null!==(bh=hh.name)&&void 0!==bh?bh:"(all)"} failed`, hh.error), null !== hh.name && null === (0, Zh.l)(hh.name) || (Rh = hh.error)
+           }), (async () => Vh.sourcesOf ? Vh.sourcesOf(bh) : null === bh ? (0, Zh.n)() : fh(bh, await this.maxLayerWidth(), kh)), {
```

#### 18. `bundles/bloxd.io/chunks/js/packTerrain.js` (Changed code · before: `L194` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-523d9e4309995effb4745ee9ee7fbfbeb242907969903e72a0c1712c19771b6dR194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-523d9e4309995effb4745ee9ee7fbfbeb242907969903e72a0c1712c19771b6d) · [After (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/packTerrain.js#L194) · [Before (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/packTerrain.js#L194)

```diff
-         return (null !== (fZ = this.host.assetsOf) && void 0 !== fZ ? fZ : NZ.g)(ZZ, await this.maxLayerWidth())
+         return (null !== (bh = this.host.assetsOf) && void 0 !== bh ? bh : Rh.e)(hh, await this.maxLayerWidth())
```

#### 19. `bundles/bloxd.io/chunks/js/packTerrain.js` (Changed code · before: `L205` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-523d9e4309995effb4745ee9ee7fbfbeb242907969903e72a0c1712c19771b6dR205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-523d9e4309995effb4745ee9ee7fbfbeb242907969903e72a0c1712c19771b6d) · [After (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/packTerrain.js#L205) · [Before (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/packTerrain.js#L205)

```diff
-   55974: (ZZ, fZ, QZ) => {
+   56093: (hh, bh, Bh) => {
```

#### 20. `bundles/bloxd.io/chunks/js/packTerrain.js` (Changed code · before: `L209-L210` → after: `L209-L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-523d9e4309995effb4745ee9ee7fbfbeb242907969903e72a0c1712c19771b6dR209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-523d9e4309995effb4745ee9ee7fbfbeb242907969903e72a0c1712c19771b6d) · [After (L209-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/packTerrain.js#L209-L210) · [Before (L209-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/packTerrain.js#L209-L210)

```diff
-     var aZ = QZ(55953),
-       sZ = QZ(55969);
+     var xh = Bh(56078),
+       Vh = Bh(56090);
```

#### 21. `bundles/bloxd.io/chunks/js/packTerrain.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-523d9e4309995effb4745ee9ee7fbfbeb242907969903e72a0c1712c19771b6dR213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-523d9e4309995effb4745ee9ee7fbfbeb242907969903e72a0c1712c19771b6d) · [After (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/packTerrain.js#L213) · [Before (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/packTerrain.js#L213)

```diff
-       let yZ, rZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ZZ => (0, sZ.g)(ZZ, (0, aZ.deviceMaxLayerWidth)(QZ)),
+       let vh, Zh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : hh => (0, Vh.e)(hh, (0, xh.deviceMaxLayerWidth)(Bh)),
```

#### 22. `bundles/bloxd.io/chunks/js/packTerrain.js` (Changed code · before: `L218` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-523d9e4309995effb4745ee9ee7fbfbeb242907969903e72a0c1712c19771b6dR218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-523d9e4309995effb4745ee9ee7fbfbeb242907969903e72a0c1712c19771b6d) · [After (L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/packTerrain.js#L218) · [Before (L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/packTerrain.js#L218)

```diff
-           const QZ = null === gZ.gameSource ? gZ : ZZ.playerState();
+           const Bh = null === nh.gameSource ? nh : hh.playerState();
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/playGameSources.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/playGameSources.js` (368 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c)

#### 1. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1-L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1-L2) · [Before (L1-L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1-L2)

```diff
- export const id = 64;
- export const ids = [64];
+ export const id = 65;
+ export const ids = [65];
```

#### 2. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L4)

```diff
-   44904: (ZZ, fZ, QZ) => {
+   44842: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L7-L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L8) · [Before (L7-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L7-L8)

```diff
-       g: () => GZ,
-       k: () => sZ
+       f: () => Vh
```

#### 4. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L17) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L17)

```diff
-       const fZ = (null !== ZZ && void 0 !== ZZ ? ZZ : "").match(/-?\d+(?:\.\d+)?/g);
+       const bh = (null !== hh && void 0 !== hh ? hh : "").match(/-?\d+(?:\.\d+)?/g);
```

#### 5. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L22) · [Before (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L22)

```diff
-       return ZZ === fZ ? String(ZZ) : `${ZZ}-${fZ}`
+       return hh === bh ? String(hh) : `${hh}-${bh}`
```

#### 6. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L36) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L36)

```diff
-             const ZZ = `${rZ} ${NZ} ${sZ}`,
+             const hh = `${Zh} ${Rh} ${Vh}`,
```

#### 7. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L50) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L50)

```diff
-       return sZ.push(...GZ.values()), sZ.sort(((ZZ, fZ) => ZZ.z0 - fZ.z0 || ZZ.x0 - fZ.x0)).map((ZZ => `x${pZ(ZZ.x0,ZZ.x1)} z${pZ(ZZ.z0,ZZ.z1)} ${ZZ.name}`))
+       return Vh.push(...kh.values()), Vh.sort(((hh, bh) => hh.z0 - bh.z0 || hh.x0 - bh.x0)).map((hh => `x${Oh(hh.x0,hh.x1)} z${Oh(hh.z0,hh.z1)} ${hh.name}`))
```

#### 8. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L57-L58` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L57-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L57-L58) · [Before (L57-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L57-L58)

```diff
-         gZ = [`The chunk from ${ZZ.join(" ")} to ${rZ.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
-       null !== sZ && gZ.push(`The player's feet are at ${sZ.map(Math.floor).join(" ")}, ${NZ?"in this chunk":"outside this chunk"}.`);
+         nh = [`The chunk from ${hh.join(" ")} to ${Zh.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
+       null !== Vh && nh.push(`The player's feet are at ${Vh.map(Math.floor).join(" ")}, ${Rh?"in this chunk":"outside this chunk"}.`);
```

#### 9. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L63) · [Before (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L63)

```diff
-         (null === GZ || void 0 === GZ ? void 0 : GZ.boxes) === sZ ? GZ.to = aZ : IZ.push({
+         (null === kh || void 0 === kh ? void 0 : kh.boxes) === Vh ? kh.to = xh : oh.push({
```

#### 10. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L73) · [Before (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L73)

```diff
-         const ZZ = `y${pZ(aZ.from,aZ.to)}: ${aZ.boxes}`;
+         const hh = `y${Oh(xh.from,xh.to)}: ${xh.boxes}`;
```

#### 11. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L75) · [Before (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L75)

```diff
-           gZ.push(`Cut short: the layers from y${aZ.from} up aren't shown, as there are too many blocks.`);
+           nh.push(`Cut short: the layers from y${xh.from} up aren't shown, as there are too many blocks.`);
```

#### 12. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L83) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L83)

```diff
-   13432: (ZZ, fZ, QZ) => {
+   13542: (hh, bh, Bh) => {
```

#### 13. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L85) · [Before (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L85)

```diff
-       e: () => sZ
+       b: () => Vh
```

#### 14. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L87) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L87)

```diff
-     var aZ = QZ(20);
+     var xh = Bh(19);
```

#### 15. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L90` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L90) · [Before (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L90)

```diff
-       return !aZ.e.get("isTouchScreen") && null !== document.pointerLockElement
+       return !xh.d.get("isTouchScreen") && null !== document.pointerLockElement
```

#### 16. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L93) · [Before (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L93)

```diff
-   43195: (ZZ, fZ, QZ) => {
+   43110: (hh, bh, Bh) => {
```

#### 17. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L97` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L96-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L96-L97) · [Before (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L97)

```diff
-       g: () => sZ
+       h: () => kh,
+       i: () => Vh
```

#### 18. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L115) · [Before (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L115)

```diff
-   13345: (ZZ, fZ, QZ) => {
+   13467: (hh, bh, Bh) => {
```

#### 19. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L118` → after: `L118-L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L118-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L118-L119) · [Before (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L118)

```diff
-       i: () => gZ,
+       h: () => nh,
+       k: () => Oh,
```

#### 20. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L120-L122` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L121-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L121-L122) · [Before (L120-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L120-L122)

```diff
-       q: () => rZ,
-       u: () => NZ,
-       x: () => IZ
+       o: () => Rh,
+       s: () => oh
```

#### 21. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L125) · [Before (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L125)

```diff
-       sZ = QZ(2671);
+       Vh = Bh(2678);
```

#### 22. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L129) · [Before (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L129)

```diff
-       return null !== (ZZ = null === (fZ = sZ.c.get("_spectatorHud")) || void 0 === fZ ? void 0 : fZ.watchingId) && void 0 !== ZZ ? ZZ : null
+       return null !== (hh = null === (bh = Vh.c.get("_spectatorHud")) || void 0 === bh ? void 0 : bh.watchingId) && void 0 !== hh ? hh : null
```

#### 23. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L138) · [Before (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L138)

```diff
-       return null !== (null !== (ZZ = sZ.c.get("_spectatorHud")) && void 0 !== ZZ ? ZZ : null)
+       return null !== (null !== (hh = Vh.c.get("_spectatorHud")) && void 0 !== hh ? hh : null)
```

#### 24. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L149` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L149) · [Before (L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L149)

```diff
-         QZ = [(0, aZ.p)("yourAttackHit", fZ), (0, aZ.p)("damagedByOtherPlayer", fZ), (0, aZ.p)("localGunHitmarker", ZZ)];
+         Bh = [(0, xh.m)("yourAttackHit", bh), (0, xh.m)("damagedByOtherPlayer", bh), (0, xh.m)("localGunHitmarker", hh)];
```

#### 25. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L158) · [Before (L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L158)

```diff
-       return null === QZ ? fZ(ZZ) : `${ZZ}` === `${QZ}`
+       return null === Bh ? bh(hh) : `${hh}` === `${Bh}`
```

#### 26. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L169) · [Before (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L169)

```diff
-   42244: (ZZ, fZ, QZ) => {
+   42191: (hh, bh, Bh) => {
```

#### 27. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L171-L172` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L171-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L171-L172) · [Before (L171-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L171-L172)

```diff
-       e: () => yZ,
-       h: () => pZ
+       c: () => vh,
+       f: () => Oh
```

#### 28. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L174` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L174) · [Before (L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L174)

```diff
-     var aZ = QZ(6711);
+     var xh = Bh(6806);
```

#### 29. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L179) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L179)

```diff
-       return GZ ??= QZ.e(305).then((() => QZ(42071))).then((ZZ => {
+       return kh ??= Bh.e(309).then((() => Bh(42019))).then((hh => {
```

#### 30. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L187` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L187) · [Before (L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L187)

```diff
-             GZ = (0, aZ.z)(fZ);
+             kh = (0, xh.y)(bh);
```

#### 31. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L204` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L204) · [Before (L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L204)

```diff
-   8359: (ZZ, fZ, QZ) => {
+   8375: (hh, bh, Bh) => {
```

#### 32. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L206-L207` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L206-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L206-L207) · [Before (L206-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L206-L207)

```diff
-       b: () => nZ,
-       d: () => zZ
+       d: () => wh,
+       e: () => Xh
```

#### 33. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L209` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L209) · [Before (L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L209)

```diff
-     var aZ = QZ(1732),
+     var xh = Bh(1731),
```

#### 34. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L211-L216` → after: `L211-L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L211-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L211-L216) · [Before (L211-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L211-L216)

```diff
-     var GZ = QZ(167);
-     var pZ = QZ(472);
-     var yZ = QZ(4543),
-       rZ = QZ(8367),
-       NZ = QZ(8389),
-       gZ = QZ(8169);
+     var kh = Bh(133);
+     var Oh = Bh(419);
+     var vh = Bh(4835),
+       Zh = Bh(8378),
+       Rh = Bh(8399),
+       nh = Bh(8185);
```

#### 35. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L227` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L227) · [Before (L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L227)

```diff
-         if (!pZ) throw console.error(`No QTE implementation registered for type: ${fZ}`), new Error(`No QTE implementation registered for type: ${fZ}`);
+         if (!Oh) throw console.error(`No QTE implementation registered for type: ${bh}`), new Error(`No QTE implementation registered for type: ${bh}`);
```

#### 36. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L233` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L233) · [Before (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L233)

```diff
-         this.mouseSub = sZ.l.subscribe("QTEMouseState", (ZZ => {
+         this.mouseSub = Vh.i.subscribe("QTEMouseState", (hh => {
```

#### 37. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L238-L240` → after: `L238-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L238-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L238-L240) · [Before (L238-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L238-L240)

```diff
-         })), this.stopInputActions = (0, NZ.h)((ZZ => {
-           this.isCompleted || !CZ.has(ZZ.action) && !(0, NZ.d)(ZZ) || this.implementation.handleMouseInput(ZZ.down)
-         })), this.tickSub = sZ.l.subscribe("noaTick", (ZZ => {
+         })), this.stopInputActions = (0, Rh.i)((hh => {
+           this.isCompleted || !Wh.has(hh.action) && !(0, Rh.f)(hh) || this.implementation.handleMouseInput(hh.down)
+         })), this.tickSub = Vh.i.subscribe("noaTick", (hh => {
```

#### 38. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L244-L245` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L244-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L244-L245) · [Before (L244-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L244-L245)

```diff
-         })), this.stopShellTicks = (0, rZ.x)((() => {
-           this.isCompleted || this.implementation.handleTick(yZ.u / 1e3)
+         })), this.stopShellTicks = (0, Zh.r)((() => {
+           this.isCompleted || this.implementation.handleTick(vh.s / 1e3)
```

#### 39. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L250` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L250) · [Before (L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L250)

```diff
-         this.mouseSub && (sZ.l.unsubscribe(this.mouseSub), this.mouseSub = null), null === (ZZ = this.stopInputActions) || void 0 === ZZ || ZZ.call(this), this.stopInputActions = null, null === (fZ = this.stopShellTicks) || void 0 === fZ || fZ.call(this), this.stopShellTicks = nu … [truncated]
+         this.mouseSub && (Vh.i.unsubscribe(this.mouseSub), this.mouseSub = null), null === (hh = this.stopInputActions) || void 0 === hh || hh.call(this), this.stopInputActions = null, null === (bh = this.stopShellTicks) || void 0 === bh || bh.call(this), this.stopShellTicks = nu … [truncated]
```

#### 40. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L262` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L262) · [Before (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L262)

```diff
-     const vZ = new aZ.d,
+     const Hh = new xh.e,
```

#### 41. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L269` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L269) · [Before (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L269)

```diff
-           this.resolveRequest = fZ, this.tearDownNotification = QZ, this.progress = 0, this.JQ = void 0, this.cQ = void 0, this.bQ = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
+           this.resolveRequest = bh, this.tearDownNotification = Bh, this.progress = 0, this.JV = void 0, this.SV = void 0, this.aV = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
```

#### 42. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L271` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L271) · [Before (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L271)

```diff
-           this.JQ = null !== (aZ = yZ.JQ) && void 0 !== aZ ? aZ : .075, this.cQ = null !== (sZ = yZ.cQ) && void 0 !== sZ ? sZ : 1, this.progress = null !== (GZ = yZ.nQ) && void 0 !== GZ ? GZ : 30, this.bQ = null !== (pZ = yZ.bQ) && void 0 !== pZ && pZ, this.parameters = yZ
+           this.JV = null !== (xh = vh.JV) && void 0 !== xh ? xh : .075, this.SV = null !== (Vh = vh.SV) && void 0 !== Vh ? Vh : 1, this.progress = null !== (kh = vh.IV) && void 0 !== kh ? kh : 30, this.aV = null !== (Oh = vh.aV) && void 0 !== Oh && Oh, this.parameters = vh
```

#### 43. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L274` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L274) · [Before (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L274)

```diff
-           ZZ && !this.isCompleted && (this.clickCount++, this.progress += this.cQ, this.progress >= 100 && this.complete(!0))
+           hh && !this.isCompleted && (this.clickCount++, this.progress += this.SV, this.progress >= 100 && this.complete(!0))
```

#### 44. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L278` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L278) · [Before (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L278)

```diff
-             if (this.progress -= this.JQ, this.bQ && this.progress <= 0) this.complete(!1);
+             if (this.progress -= this.JV, this.aV && this.progress <= 0) this.complete(!1);
```

#### 45. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L303` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L303) · [Before (L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L303)

```diff
-           this.resolveRequest = fZ, this.tearDownNotification = QZ, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = ZZ, this.timeWindowMs = null !== (aZ = this.parameters.SQ) && void … [truncated]
+           this.resolveRequest = bh, this.tearDownNotification = Bh, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = hh, this.timeWindowMs = null !== (xh = this.parameters.FV) && void … [truncated]
```

#### 46. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L324` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L324) · [Before (L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L324)

```diff
-               SQ: this.timeWindowMs
+               FV: this.timeWindowMs
```

#### 47. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L340-L341` → after: `L340-L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L340-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L340-L341) · [Before (L340-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L340-L341)

```diff
-             dQ: GZ.d.clamp(sZ.dQ, .05, 1)
-           }, this.progress = null !== (aZ = sZ.nQ) && void 0 !== aZ ? aZ : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
+             cV: kh.e.clamp(Vh.cV, .05, 1)
+           }, this.progress = null !== (xh = Vh.IV) && void 0 !== xh ? xh : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
```

#### 48. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L352` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L352) · [Before (L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L352)

```diff
-           this.moverPosition += ZZ * this.parameters.EQ * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
+           this.moverPosition += hh * this.parameters.DV * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
```

#### 49. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L358` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L358) · [Before (L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L358)

```diff
-           const ZZ = GZ.d.clamp(1 - .7 * this.parameters.tQ, 0, 1.4);
+           const hh = kh.e.clamp(1 - .7 * this.parameters.jV, 0, 1.4);
```

#### 50. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L362-L363` → after: `L362-L363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L362-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L362-L363) · [Before (L362-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L362-L363)

```diff
-           this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.iQ : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = GZ.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZon … [truncated]
-           const ZZ = this.parameters.dQ / 2,
+           this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.eV : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = kh.e.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZon … [truncated]
+           const hh = this.parameters.cV / 2,
```

#### 51. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L369` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L369) · [Before (L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L369)

```diff
-           const ZZ = this.parameters.dQ / 2;
+           const hh = this.parameters.cV / 2;
```

#### 52. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L373` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L373) · [Before (L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L373)

```diff
-           this.isMoverInCatchZone() ? this.progress += this.parameters.UQ * ZZ : this.progress -= this.parameters.kQ * ZZ, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.bQ && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.pr … [truncated]
+           this.isMoverInCatchZone() ? this.progress += this.parameters.GV * hh : this.progress -= this.parameters.yV * hh, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.aV && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.pr … [truncated]
```

#### 53. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L384` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L384) · [Before (L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L384)

```diff
-               dQ: this.parameters.dQ,
+               cV: this.parameters.cV,
```

#### 54. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L399` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L399) · [Before (L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L399)

```diff
-           this.resolveRequest = fZ, this.tearDownNotification = QZ, this.startTime = void 0, this.speed = void 0, this.DQ = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
+           this.resolveRequest = bh, this.tearDownNotification = Bh, this.startTime = void 0, this.speed = void 0, this.rV = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
```

#### 55. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L403-L405` → after: `L403-L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L403-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L403-L405) · [Before (L403-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L403-L405)

```diff
-             speed: null !== (aZ = NZ.speed) && void 0 !== aZ ? aZ : .5,
-             DQ: GZ.d.clamp(NZ.DQ, .05, 1),
-             label: null !== (sZ = NZ.label) && void 0 !== sZ ? sZ : [{
+             speed: null !== (xh = Rh.speed) && void 0 !== xh ? xh : .5,
+             rV: kh.e.clamp(Rh.rV, .05, 1),
+             label: null !== (Vh = Rh.label) && void 0 !== Vh ? Vh : [{
```

#### 56. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L408-L411` → after: `L408-L411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L408-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L408-L411) · [Before (L408-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L408-L411)

```diff
-             icon: null !== (pZ = NZ.icon) && void 0 !== pZ ? pZ : null,
-             scale: null !== (yZ = NZ.scale) && void 0 !== yZ ? yZ : 1,
-             rotation: null !== (rZ = NZ.rotation) && void 0 !== rZ ? rZ : 0
-           }, this.speed = this.parameters.speed, this.DQ = this.parameters.DQ, this.startTime = Date.now()
+             icon: null !== (Oh = Rh.icon) && void 0 !== Oh ? Oh : null,
+             scale: null !== (vh = Rh.scale) && void 0 !== vh ? vh : 1,
+             rotation: null !== (Zh = Rh.rotation) && void 0 !== Zh ? Zh : 0
+           }, this.speed = this.parameters.speed, this.rV = this.parameters.rV, this.startTime = Date.now()
```

#### 57. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L416` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L416) · [Before (L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L416)

```diff
-             const ZZ = Math.abs(this.markerPosition - .5) <= this.DQ / 2;
+             const hh = Math.abs(this.markerPosition - .5) <= this.rV / 2;
```

#### 58. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L425` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L425) · [Before (L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L425)

```diff
-           this.markerPosition = ZZ <= .5 ? 2 * ZZ : 2 - 2 * ZZ
+           this.markerPosition = hh <= .5 ? 2 * hh : 2 - 2 * hh
```

#### 59. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L451-L452` → after: `L451-L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L451-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L451-L452) · [Before (L451-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L451-L452)

```diff
-           if (fZ <= this.parameters.TQ && fZ >= -this.parameters.TQ) {
-             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.OQ) return void this.complete(!0)
+           if (bh <= this.parameters.uV && bh >= -this.parameters.uV) {
+             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.MV) return void this.complete(!0)
```

#### 60. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L457` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L457) · [Before (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L457)

```diff
-           this.misses++, this.lastClickResult = !1, !(0, pZ.I)(this.parameters.RQ) && this.misses > this.parameters.RQ ? this.complete(!1) : this.shrinkStartTime = Date.now()
+           this.misses++, this.lastClickResult = !1, !(0, Oh.K)(this.parameters.hk) && this.misses > this.parameters.hk ? this.complete(!1) : this.shrinkStartTime = Date.now()
```

#### 61. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L461` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L461) · [Before (L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L461)

```diff
-           this.getOuterCircleProgress() < -this.parameters.TQ && this.handleMiss()
+           this.getOuterCircleProgress() < -this.parameters.uV && this.handleMiss()
```

#### 62. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L464` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L464) · [Before (L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L464)

```diff
-           return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.FQ
+           return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.EV
```

#### 63. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L476` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L476) · [Before (L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L476)

```diff
-               OQ: this.parameters.OQ,
+               MV: this.parameters.MV,
```

#### 64. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L490` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L490) · [Before (L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L490)

```diff
-       (0, gZ.e)(yZ.B.Qte, qZ ? yZ.B.Qte : 0), qZ ? sZ.l.jI("qteStateUpdated", qZ.getState()) : sZ.l.jI("qteStateUpdated", {
+       (0, nh.e)(vh.z.Qte, fh ? vh.z.Qte : 0), fh ? Vh.i.OW("qteStateUpdated", fh.getState()) : Vh.i.OW("qteStateUpdated", {
```

#### 65. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L557` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L557) · [Before (L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L557)

```diff
-   13785: (ZZ, fZ, QZ) => {
+   13929: (hh, bh, Bh) => {
```

#### 66. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L559` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L559) · [Before (L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L559)

```diff
-       e: () => GZ
+       d: () => kh
```

#### 67. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L565` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L565) · [Before (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L565)

```diff
-       return aZ ??= Promise.all([QZ.e(308), QZ.e(1)]).then((() => QZ(45027))).then((ZZ => (sZ = ZZ, ZZ)), (ZZ => {
+       return xh ??= Promise.all([Bh.e(312), Bh.e(1)]).then((() => Bh(44935))).then((hh => (Vh = hh, hh)), (hh => {
```

#### 68. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L570` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L570) · [Before (L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L570)

```diff
-   13329: (ZZ, fZ, QZ) => {
+   13452: (hh, bh, Bh) => {
```

#### 69. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L572` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L572) · [Before (L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L572)

```diff
-       e: () => sZ
+       c: () => Vh
```

#### 70. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L574` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L574) · [Before (L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L574)

```diff
-     var aZ = QZ(1565);
+     var xh = Bh(1519);
```

#### 71. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L589` → after: `L589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L589) · [Before (L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L589)

```diff
-   44851: (ZZ, fZ, QZ) => {
+   44797: (hh, bh, Bh) => {
```

#### 72. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L594-L600` → after: `L594-L600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L594-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L594-L600) · [Before (L594-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L594-L600)

```diff
-     var aZ = QZ(2637),
-       sZ = QZ(43382),
-       GZ = QZ(8367),
-       pZ = QZ(42445),
-       yZ = QZ(44822),
-       rZ = QZ(4588),
-       NZ = QZ(2671);
+     var xh = Bh(2639),
+       Vh = Bh(43273),
+       kh = Bh(8378),
+       Oh = Bh(42390),
+       vh = Bh(44768),
+       Zh = Bh(4882),
+       Rh = Bh(2678);
```

#### 73. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L603) · [Before (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L603)

```diff
-       return (0, rZ.d)(NZ.c.get("_spectatorHud"), ZZ, NZ.c.get(ZZ))
+       return (0, Zh.f)(Rh.c.get("_spectatorHud"), hh, Rh.c.get(hh))
```

#### 74. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L606-L607` → after: `L606-L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L606-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L606-L607) · [Before (L606-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L606-L607)

```diff
-       CZ = QZ(2683);
-     const KZ = (0, CZ.l)((function() {
+       Wh = Bh(2692);
+     const Th = (0, Wh.h)((function() {
```

#### 75. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L610-L613` → after: `L610-L613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L610-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L610-L613) · [Before (L610-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L610-L613)

```diff
-           health: null !== (ZZ = gZ("_health")) && void 0 !== ZZ ? ZZ : null,
-           maxHealth: null !== (fZ = gZ("_totalMaxHealth")) && void 0 !== fZ ? fZ : null,
-           shield: null !== (QZ = gZ("_shield")) && void 0 !== QZ ? QZ : null,
-           maxShield: null !== (aZ = gZ("maxShield")) && void 0 !== aZ ? aZ : null
+           health: null !== (hh = nh("_health")) && void 0 !== hh ? hh : null,
+           maxHealth: null !== (bh = nh("_totalMaxHealth")) && void 0 !== bh ? bh : null,
+           shield: null !== (Bh = nh("_shield")) && void 0 !== Bh ? Bh : null,
+           maxShield: null !== (xh = nh("maxShield")) && void 0 !== xh ? xh : null
```

#### 76. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L615` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L615) · [Before (L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L615)

```diff
-       }), [], (0, CZ.i)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
+       }), [], (0, Wh.f)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
```

#### 77. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L633` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L633) · [Before (L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L633)

```diff
-     const qZ = (0, CZ.l)((function() {
+     const fh = (0, Wh.h)((function() {
```

#### 78. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L635-L637` → after: `L635-L637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L635-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L635-L637) · [Before (L635-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L635-L637)

```diff
-       return null !== (ZZ = gZ("_aura")) && void 0 !== ZZ ? ZZ : null
-     }), [], (0, CZ.i)("_aura", "_spectatorHud"));
-     const zZ = (0, CZ.c)("chatRemoved");
+       return null !== (hh = nh("_aura")) && void 0 !== hh ? hh : null
+     }), [], (0, Wh.f)("_aura", "_spectatorHud"));
+     const Xh = (0, Wh.b)("chatRemoved");
```

#### 79. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L651` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L651) · [Before (L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L651)

```diff
-         translationKey: `touchKeys:${ZZ}`
+         translationKey: `touchKeys:${hh}`
```

#### 80. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L663-L670` → after: `L663-L670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L663-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L663-L670) · [Before (L663-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L663-L670)

```diff
-     var JZ = QZ(8385),
-       cZ = QZ(8383),
-       bZ = QZ(44488),
-       AZ = QZ(44513),
-       WZ = QZ(44857),
-       SZ = QZ(44501);
-     (0, SZ.n)(JZ.Nc.Chat, (ZZ => {
-       if (ZZ.payloadKind !== cZ.Rc.Msgpack) return;
+     var lh = Bh(8393),
+       Ch = Bh(8389),
+       ih = Bh(44417),
+       Yh = Bh(44438),
+       Qh = Bh(44799),
+       Lh = Bh(44431);
+     (0, Lh.f)(lh.Mc.Chat, (hh => {
+       if (hh.payloadKind !== Ch.Bc.Msgpack) return;
```

#### 81. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L682-L683` → after: `L682-L683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L682-L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L682-L683) · [Before (L682-L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L682-L683)

```diff
-           serverChatMsgId: null !== fZ && void 0 !== fZ ? fZ : void 0,
-           worldCodeLineId: null !== QZ && void 0 !== QZ ? QZ : void 0,
+           serverChatMsgId: null !== bh && void 0 !== bh ? bh : void 0,
+           worldCodeLineId: null !== Bh && void 0 !== Bh ? Bh : void 0,
```

#### 82. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L687) · [Before (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L687)

```diff
-           worldCodeOutput: null !== pZ && void 0 !== pZ ? pZ : void 0
+           worldCodeOutput: null !== Oh && void 0 !== Oh ? Oh : void 0
```

#### 83. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L689-L692` → after: `L689-L692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L689-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L689-L692) · [Before (L689-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L689-L692)

```diff
-       }((0, bZ.d)(ZZ.payload));
-       null !== fZ && IZ.l.jI("chat", fZ, !0)
-     })), (0, SZ.n)(JZ.Nc.ChatRemoved, (ZZ => {
-       if (ZZ.payloadKind === cZ.Rc.Msgpack) {
+       }((0, ih.e)(hh.payload));
+       null !== bh && oh.i.OW("chat", bh, !0)
+     })), (0, Lh.f)(lh.Mc.ChatRemoved, (hh => {
+       if (hh.payloadKind === Ch.Bc.Msgpack) {
```

#### 84. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L695-L696` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L695-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L695-L696) · [Before (L695-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L695-L696)

```diff
-         } = (0, bZ.d)(ZZ.payload);
-         IZ.l.jI("chatRemoved", fZ, !0)
+         } = (0, ih.e)(hh.payload);
+         oh.i.OW("chatRemoved", bh, !0)
```

#### 85. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L704` → after: `L704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L704) · [Before (L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L704)

```diff
-           name: null !== (fZ = WZ.f.getName(ZZ)) && void 0 !== fZ ? fZ : null,
+           name: null !== (bh = Qh.f.getName(hh)) && void 0 !== bh ? bh : null,
```

#### 86. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L706` → after: `L706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L706) · [Before (L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L706)

```diff
-           profileEffect: null !== (QZ = null === (aZ = (0, WZ.g)(ZZ)) || void 0 === aZ ? void 0 : aZ.profileEffect) && void 0 !== QZ ? QZ : null
+           profileEffect: null !== (Bh = null === (xh = (0, Qh.h)(hh)) || void 0 === xh ? void 0 : xh.profileEffect) && void 0 !== Bh ? Bh : null
```

#### 87. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L709` → after: `L709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L709) · [Before (L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L709)

```diff
-         watch: ZZ => (0, IZ.p)("chat", (fZ => {
+         watch: hh => (0, oh.m)("chat", (bh => {
```

#### 88. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L719-L720` → after: `L719-L720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L719-L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L719-L720) · [Before (L719-L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L719-L720)

```diff
-             serverChatMsgId: null !== QZ && void 0 !== QZ ? QZ : null,
-             worldCodeLineId: null !== aZ && void 0 !== aZ ? aZ : null,
+             serverChatMsgId: null !== Bh && void 0 !== Bh ? Bh : null,
+             worldCodeLineId: null !== xh && void 0 !== xh ? xh : null,
```

#### 89. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L734` → after: `L734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L734) · [Before (L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L734)

```diff
-           hg: aZ,
+           kv: xh,
```

#### 90. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L740-L742` → after: `L740-L742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L740-L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L740-L742) · [Before (L740-L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L740-L742)

```diff
-     var XZ = QZ(913),
-       dZ = QZ(44456),
-       EZ = QZ(2586);
+     var Jh = Bh(889),
+       Sh = Bh(44382),
+       ah = Bh(2598);
```

#### 91. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L750-L751` → after: `L750-L751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L750-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L750-L751) · [Before (L750-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L750-L751)

```diff
-           if (0 !== (dZ.t.playerFlags(aZ.apiView, 0) & dZ.Bd.Crouching)) return !1;
-           const sZ = aZ.queries.directorEntity(aZ.localId) >= dZ.sb.BYTES ? aZ.memoryData(aZ.scratch(), dZ.sb.BYTES, 8, "the local player's DirectorEntity") : null;
+           if (0 !== (Sh.r.playerFlags(xh.apiView, 0) & Sh.Ld.Crouching)) return !1;
+           const Vh = xh.queries.directorEntity(xh.localId) >= Sh.hb.BYTES ? xh.memoryData(xh.scratch(), Sh.hb.BYTES, 8, "the local player's DirectorEntity") : null;
```

#### 92. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L753-L754` → after: `L753-L754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L753-L754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L753-L754) · [Before (L753-L754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L753-L754)

```diff
-           for (let GZ = 0; GZ < 3; GZ++) tZ[GZ] = dZ.sb.feet(sZ, 0, GZ);
-           return tZ[1] += dZ.sb.eyeHeight(sZ, 0),
+           for (let kh = 0; kh < 3; kh++) Nh[kh] = Sh.hb.feet(Vh, 0, kh);
+           return Nh[1] += Sh.hb.eyeHeight(Vh, 0),
```

#### 93. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L756-L757` → after: `L756-L757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L756-L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L756-L757) · [Before (L756-L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L756-L757)

```diff
-               return (0, EZ.n)(ZZ, fZ) < QZ
-             }(tZ, ZZ, null !== (fZ = NZ.c.get("blockReach")) && void 0 !== fZ ? fZ : XZ.h.hv)
+               return (0, ah.i)(hh, bh) < Bh
+             }(Nh, hh, null !== (bh = Rh.c.get("blockReach")) && void 0 !== bh ? bh : Jh.l.eH)
```

#### 94. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L766-L768` → after: `L766-L768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L766-L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L766-L768) · [Before (L766-L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L766-L768)

```diff
-     var PZ = QZ(44468),
-       UZ = QZ(44864),
-       kZ = QZ(164);
+     var sh = Bh(44396),
+       qh = Bh(44801),
+       zh = Bh(128);
```

#### 95. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L770-L773` → after: `L770-L773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L770-L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L770-L773) · [Before (L770-L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L770-L773)

```diff
-     var DZ = QZ(8359),
-       YZ = QZ(44476),
-       OZ = QZ(44466),
-       FZ = QZ(44481);
+     var Dh = Bh(8375),
+       jh = Bh(44411),
+       eh = Bh(44393),
+       Gh = Bh(44414);
```

#### 96. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L780` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L780) · [Before (L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L780)

```diff
-         if ("uf" === ZZ) {
+         if ("bx" === hh) {
```

#### 97. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L785` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L785) · [Before (L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L785)

```diff
-           } = QZ.uf, GZ = Object.keys(ZZ)[0], pZ = ZZ[GZ];
+           } = Bh.bx, kh = Object.keys(hh)[0], Oh = hh[kh];
```

#### 98. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L798` → after: `L798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L798) · [Before (L798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L798)

```diff
-         return null !== (fZ = null === (QZ = (0, pZ.h)()) || void 0 === QZ ? void 0 : QZ.renderFrame.projectWorldPosToScreenPos(ZZ)) && void 0 !== fZ ? fZ : {
+         return null !== (bh = null === (Bh = (0, Oh.h)()) || void 0 === Bh ? void 0 : Bh.renderFrame.projectWorldPosToScreenPos(hh)) && void 0 !== bh ? bh : {
```

#### 99. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L807-L815` → after: `L807-L815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L807-L815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L807-L815) · [Before (L807-L815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L807-L815)

```diff
-       mZ || (mZ = !0, (0, SZ.n)(JZ.Nc.ProgressBarUpdate, (ZZ => {
-         const fZ = (0, FZ.i)(ZZ);
-         (0, FZ.d)(fZ) && IZ.l.jI("progressBarUpdate", fZ, !0)
-       })), (0, SZ.n)(YZ.t, (ZZ => {
-         const fZ = (0, FZ.g)(YZ.t, ZZ);
-         fZ && IZ.l.jI("middleScreenBarInitiate", {
-           duration: fZ.Qa,
-           aa: fZ.aa,
-           horizBarRemOffset: fZ.sa
+       rh || (rh = !0, (0, Lh.f)(lh.Mc.ProgressBarUpdate, (hh => {
+         const bh = (0, Gh.f)(hh);
+         (0, Gh.b)(bh) && oh.i.OW("progressBarUpdate", bh, !0)
+       })), (0, Lh.f)(jh.w, (hh => {
+         const bh = (0, Gh.c)(jh.w, hh);
+         bh && oh.i.OW("middleScreenBarInitiate", {
+           duration: bh.JO,
+           SO: bh.SO,
+           horizBarRemOffset: bh.aO
```

#### 100. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L817-L820` → after: `L817-L820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L817-L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L817-L820) · [Before (L817-L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L817-L820)

```diff
-       })), (0, SZ.n)(JZ.Nc.RemoveMiddleScreenBar, (() => {
-         IZ.l.jI("middleScreenBarRemove")
-       })), (0, SZ.n)(YZ.ab, (ZZ => {
-         const fZ = (0, FZ.g)(YZ.ab, ZZ);
+       })), (0, Lh.f)(lh.Mc.RemoveMiddleScreenBar, (() => {
+         oh.i.OW("middleScreenBarRemove")
+       })), (0, Lh.f)(jh.db, (hh => {
+         const bh = (0, Gh.c)(jh.db, hh);
```

#### 101. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L823-L825` → after: `L823-L825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L823-L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L823-L825) · [Before (L823-L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L823-L825)

```diff
-           const ZZ = fZ.za ? null === (QZ = (0, pZ.h)()) || void 0 === QZ ? void 0 : QZ.renderFrame.projectDirectionToScreenPos(fZ.za) : void 0;
-           IZ.l.jI("sendHitmarker", {
-             qa: fZ.qa,
+           const hh = bh.Dk ? null === (Bh = (0, Oh.h)()) || void 0 === Bh ? void 0 : Bh.renderFrame.projectDirectionToScreenPos(bh.Dk) : void 0;
+           oh.i.OW("sendHitmarker", {
+             ck: bh.ck,
```

#### 102. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L829-L830` → after: `L829-L830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L829-L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L829-L830) · [Before (L829-L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L829-L830)

```diff
-       })), (0, SZ.n)(YZ.fb, (ZZ => {
-         const fZ = (0, FZ.g)(YZ.fb, ZZ);
+       })), (0, Lh.f)(jh.fb, (hh => {
+         const bh = (0, Gh.c)(jh.fb, hh);
```

#### 103. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L836-L837` → after: `L836-L837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L836-L837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L836-L837) · [Before (L836-L837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L836-L837)

```diff
-             vf: sZ,
-             hf: GZ
+             CV: Vh,
+             YV: kh
```

#### 104. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L839` → after: `L839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L839) · [Before (L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L839)

```diff
-           IZ.l.jI("setDirectionArrow", {
+           oh.i.OW("setDirectionArrow", {
```

#### 105. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L844` → after: `L844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L844) · [Before (L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L844)

```diff
-             hf: GZ
+             YV: kh
```

#### 106. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L847-L849` → after: `L847-L849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L847-L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L847-L849) · [Before (L847-L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L847-L849)

```diff
-       })), (0, SZ.n)(YZ.c, (ZZ => {
-         const fZ = (0, FZ.g)(YZ.c, ZZ);
-         fZ && IZ.l.jI("clearDirectionArrow", {
+       })), (0, Lh.f)(jh.f, (hh => {
+         const bh = (0, Gh.c)(jh.f, hh);
+         bh && oh.i.OW("clearDirectionArrow", {
```

#### 107. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L852-L857` → after: `L852-L857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L852-L857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L852-L857) · [Before (L852-L857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L852-L857)

```diff
-       })), (0, SZ.n)(YZ.m, (ZZ => {
-         const fZ = (0, FZ.g)(YZ.m, ZZ);
-         fZ && IZ.l.jI("flyingMiddleMessage", {
-           content: TZ(fZ.mQ),
-           lQ: fZ.lQ,
-           xQ: fZ.xQ
+       })), (0, Lh.f)(jh.l, (hh => {
+         const bh = (0, Gh.c)(jh.l, hh);
+         bh && oh.i.OW("flyingMiddleMessage", {
+           content: yh(bh.hx),
+           Vx: bh.Vx,
+           kx: bh.kx
```

#### 108. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L859-L860` → after: `L859-L860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L859-L860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L859-L860) · [Before (L859-L860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L859-L860)

```diff
-       })), (0, SZ.n)(JZ.Nc.WorldVariation, (ZZ => {
-         const fZ = (0, FZ.i)(ZZ);
+       })), (0, Lh.f)(lh.Mc.WorldVariation, (hh => {
+         const bh = (0, Gh.f)(hh);
```

#### 109. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L863` → after: `L863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L863) · [Before (L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L863)

```diff
-             message: `Currently loaded as variation: ${fZ}`,
+             message: `Currently loaded as variation: ${bh}`,
```

#### 110. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L866` → after: `L866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L866) · [Before (L866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L866)

```diff
-           IZ.l.jI("showPermanentBottomMessage", ZZ, !0)
+           oh.i.OW("showPermanentBottomMessage", hh, !0)
```

#### 111. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L868-L869` → after: `L868-L869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L868-L869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L868-L869) · [Before (L868-L869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L868-L869)

```diff
-       })), (0, SZ.n)(YZ.F, (ZZ => {
-         const fZ = (0, FZ.g)(YZ.F, ZZ);
+       })), (0, Lh.f)(jh.H, (hh => {
+         const bh = (0, Gh.c)(jh.H, hh);
```

#### 112. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L884` → after: `L884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L884) · [Before (L884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L884)

```diff
-           DZ.b.queueQTE(ZZ, QZ, sZ).getResult().then((fZ => {
+           Dh.d.queueQTE(hh, Bh, Vh).getResult().then((bh => {
```

#### 113. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L886` → after: `L886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L886) · [Before (L886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L886)

```diff
-             "boolean" === typeof fZ && (null === (QZ = (0, pZ.h)()) || void 0 === QZ || QZ.send(OZ.b.QteResponse, {
+             "boolean" === typeof bh && (null === (Bh = (0, Oh.h)()) || void 0 === Bh || Bh.send(eh.c.QteResponse, {
```

#### 114. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L891-L901` → after: `L891-L901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L891-L901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L891-L901) · [Before (L891-L901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L891-L901)

```diff
-         }(fZ.id, fZ.qQ)
-       })), (0, SZ.n)(YZ.T, (ZZ => {
-         const fZ = (0, FZ.g)(YZ.T, ZZ);
-         "number" === typeof fZ && DZ.b.cancelQTE(fZ)
-       })), (0, SZ.g)((() => {
-         DZ.b.reset()
-       })), (0, SZ.k)((() => {
-         DZ.b.reset()
-       })), (0, SZ.n)(JZ.Nc.EditItemCraftingRecipes, (ZZ => {
-         const fZ = (0, FZ.i)(ZZ);
-         (0, FZ.d)(fZ) && IZ.l.jI("craftingRecipesEdited", {
+         }(bh.id, bh.QV)
+       })), (0, Lh.f)(jh.X, (hh => {
+         const bh = (0, Gh.c)(jh.X, hh);
+         "number" === typeof bh && Dh.d.cancelQTE(bh)
+       })), (0, Lh.d)((() => {
+         Dh.d.reset()
+       })), (0, Lh.e)((() => {
+         Dh.d.reset()
+       })), (0, Lh.f)(lh.Mc.EditItemCraftingRecipes, (hh => {
+         const bh = (0, Gh.f)(hh);
+         (0, Gh.b)(bh) && oh.i.OW("craftingRecipesEdited", {
```

#### 115. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L905-L908` → after: `L905-L908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L905-L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L905-L908) · [Before (L905-L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L905-L908)

```diff
-       })), (0, SZ.n)(YZ.S, (ZZ => {
-         const fZ = (0, FZ.g)(YZ.S, ZZ);
-         fZ && IZ.l.jI("craftingRecipesEdited", {
-           itemName: fZ.Ep,
+       })), (0, Lh.f)(jh.T, (hh => {
+         const bh = (0, Gh.c)(jh.T, hh);
+         bh && oh.i.OW("craftingRecipesEdited", {
+           itemName: bh.Rh,
```

#### 116. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L913` → after: `L913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L913) · [Before (L913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L913)

```diff
-     var xZ = QZ(20);
+     var Ah = Bh(19);
```

#### 117. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L929` → after: `L929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L929) · [Before (L929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L929)

```diff
-       return dZ.t.playerFlags(ZZ.api.apiView, 0)
+       return Sh.r.playerFlags(hh.api.apiView, 0)
```

#### 118. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L933-L934` → after: `L933-L934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L933-L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L933-L934) · [Before (L933-L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L933-L934)

```diff
-           const fZ = ZZ.isSessionLive && 0 !== (jZ(ZZ) & dZ.Bd.FreeCamMoves),
-             QZ = ZZ.freeCameraAllowed() && null === xZ.e.get("scriptedCameraFacing");
+           const bh = hh.isSessionLive && 0 !== (Eh(hh) & Sh.Ld.FreeCamMoves),
+             Bh = hh.freeCameraAllowed() && null === Ah.d.get("scriptedCameraFacing");
```

#### 119. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L936` → after: `L936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L936) · [Before (L936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L936)

```diff
-         }), wZ[0], (ZZ => (0, GZ.t)(ZZ)))
+         }), Mh[0], (hh => (0, kh.p)(hh)))
```

#### 120. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L947` → after: `L947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L947) · [Before (L947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L947)

```diff
-           return null !== ZZ && void 0 !== ZZ && ZZ.isSessionLive && ZZ.renderFrame.hasView && 0 !== (jZ(ZZ) & dZ.Bd.FreeCam) ? ZZ.renderFrame.cameraPosition : null
+           return null !== hh && void 0 !== hh && hh.isSessionLive && hh.renderFrame.hasView && 0 !== (Eh(hh) & Sh.Ld.FreeCam) ? hh.renderFrame.cameraPosition : null
```

#### 121. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L950` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L950) · [Before (L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L950)

```diff
-     var Qf = QZ(2611);
+     var Bb = Bh(2610);
```

#### 122. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L957` → after: `L957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L957) · [Before (L957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L957)

```diff
-       const fZ = 0 !== (dZ.t.playerFlags(ZZ.api.apiView, 0) & dZ.Bd.FreeCam);
+       const bh = 0 !== (Sh.r.playerFlags(hh.api.apiView, 0) & Sh.Ld.FreeCam);
```

#### 123. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L960-L962` → after: `L960-L962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L960-L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L960-L962) · [Before (L960-L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L960-L962)

```diff
-         const aZ = (0, Qf.l)(null !== (fZ = null === (QZ = Qf.s.toggleFreeCam) || void 0 === QZ ? void 0 : QZ[0]) && void 0 !== fZ ? fZ : null);
-         IZ.l.jI("showBottomMessage", {
-           message: `Free Camera ${ZZ?"Enabled":"Disabled"}${aZ?` - Press ${aZ} to toggle`:""}`,
+         const xh = (0, Bb.n)(null !== (bh = null === (Bh = Bb.A.toggleFreeCam) || void 0 === Bh ? void 0 : Bh[0]) && void 0 !== bh ? bh : null);
+         oh.i.OW("showBottomMessage", {
+           message: `Free Camera ${hh?"Enabled":"Disabled"}${xh?` - Press ${xh} to toggle`:""}`,
```

#### 124. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L968-L971` → after: `L968-L971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L968-L971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L968-L971) · [Before (L968-L971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L968-L971)

```diff
-     var pf = QZ(167),
-       yf = QZ(10260);
-     var rf = QZ(44878),
-       Nf = QZ(44504);
+     var Ob = Bh(133),
+       vb = Bh(10283);
+     var Zb = Bh(44816),
+       Rb = Bh(44435);
```

#### 125. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L982` → after: `L982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L982) · [Before (L982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L982)

```diff
-         label: null !== (fZ = (0, rf.e)(ZZ, "interactionPrompt")) && void 0 !== fZ ? fZ : null
+         label: null !== (bh = (0, Zb.d)(hh, "interactionPrompt")) && void 0 !== bh ? bh : null
```

#### 126. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L986` → after: `L986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L986) · [Before (L986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L986)

```diff
-       [dZ.nc.Open, {
+       [Sh.sc.Open, {
```

#### 127. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L989` → after: `L989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L989) · [Before (L989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L989)

```diff
-       [dZ.nc.Close, {
+       [Sh.sc.Close, {
```

#### 128. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L992` → after: `L992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L992) · [Before (L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L992)

```diff
-       [dZ.nc.Milk, {
+       [Sh.sc.Milk, {
```

#### 129. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L995` → after: `L995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L995) · [Before (L995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L995)

```diff
-       [dZ.nc.Shear, {
+       [Sh.sc.Shear, {
```

#### 130. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L998` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L998) · [Before (L998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L998)

```diff
-       [dZ.nc.Tame, {
+       [Sh.sc.Tame, {
```

#### 131. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1001` → after: `L1001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1001) · [Before (L1001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1001)

```diff
-       [dZ.nc.Feed, {
+       [Sh.sc.Feed, {
```

#### 132. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1004` → after: `L1004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1004) · [Before (L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1004)

```diff
-       [dZ.nc.Ride, {
+       [Sh.sc.Ride, {
```

#### 133. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1010` → after: `L1010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1010) · [Before (L1010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1010)

```diff
-         this.target = gf, this.ZI = dZ.Xc, this.optionName = null, this.pickaxe = new hZ
+         this.target = nb, this.iZ = Sh.ed, this.optionName = null, this.pickaxe = new Kh
```

#### 134. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1014-L1016` → after: `L1014-L1016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1014-L1016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1014-L1016) · [Before (L1014-L1016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1014-L1016)

```diff
-         const QZ = dZ.t.targetBlockId(ZZ.api.apiView, 0);
-         QZ !== this.ZI && (this.ZI = QZ, this.optionName = QZ === dZ.Xc ? null : `${ZZ.tables.getMetaInfo(QZ).rootName}CrosshairText`);
-         const aZ = null === this.optionName ? null : null !== (fZ = ZZ.tables.getClientOption(this.optionName)) && void 0 !== fZ ? fZ : null;
+         const Bh = Sh.r.targetBlockId(hh.api.apiView, 0);
+         Bh !== this.iZ && (this.iZ = Bh, this.optionName = Bh === Sh.ed ? null : `${hh.tables.getMetaInfo(Bh).rootName}CrosshairText`);
+         const xh = null === this.optionName ? null : null !== (bh = hh.tables.getClientOption(this.optionName)) && void 0 !== bh ? bh : null;
```

#### 135. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1019` → after: `L1019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1019) · [Before (L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1019)

```diff
-           if (0 === (dZ.t.playerFlags(ZZ.api.apiView, 0) & dZ.Bd.Breaking) || fZ === dZ.Xc || 0 === fZ) return null;
+           if (0 === (Sh.r.playerFlags(hh.api.apiView, 0) & Sh.Ld.Breaking) || bh === Sh.ed || 0 === bh) return null;
```

#### 136. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1026-L1027` → after: `L1026-L1027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1026-L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1026-L1027) · [Before (L1026-L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1026-L1027)

```diff
-             rZ = null !== (aZ = GZ.getItemStat(pZ, "harvestLevel")) && void 0 !== aZ ? aZ : 0;
-           return (0, pf.uc)({
+             Zh = null !== (xh = kh.getItemStat(Oh, "harvestLevel")) && void 0 !== xh ? xh : 0;
+           return (0, Ob.cc)({
```

#### 137. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1033` → after: `L1033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1033) · [Before (L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1033)

```diff
-           }) && null !== (sZ = yf.h[rZ]) && void 0 !== sZ ? sZ : null
+           }) && null !== (Vh = vb.i[Zh]) && void 0 !== Vh ? Vh : null
```

#### 138. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1038` → after: `L1038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1038) · [Before (L1038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1038)

```diff
-           return QZ === dZ.nc.Entity ? Cf(ZZ.promptEntity) : QZ === dZ.nc.TameWith ? {
+           return Bh === Sh.sc.Entity ? Wb(hh.promptEntity) : Bh === Sh.sc.TameWith ? {
```

#### 139. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1044` → after: `L1044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1044) · [Before (L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1044)

```diff
-           } : null !== (fZ = Kf.get(QZ)) && void 0 !== fZ ? fZ : null;
+           } : null !== (bh = Tb.get(Bh)) && void 0 !== bh ? bh : null;
```

#### 140. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1047` → after: `L1047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1047) · [Before (L1047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1047)

```diff
-         return this.target = (0, CZ.o)(this.target, {
+         return this.target = (0, Wh.k)(this.target, {
```

#### 141. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1058` → after: `L1058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1058) · [Before (L1058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1058)

```diff
-           return null !== (ZZ = null === (fZ = uf) || void 0 === fZ ? void 0 : fZ.target) && void 0 !== ZZ ? ZZ : gf
+           return null !== (hh = null === (bh = tb) || void 0 === bh ? void 0 : bh.target) && void 0 !== hh ? hh : nb
```

#### 142. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1062` → after: `L1062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1062) · [Before (L1062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1062)

```diff
-           const QZ = (0, AZ.g)((QZ => {
+           const Bh = (0, Yh.f)((Bh => {
```

#### 143. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1067` → after: `L1067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1067) · [Before (L1067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1067)

```diff
-             const pZ = (0, GZ.x)((() => {
+             const Oh = (0, kh.r)((() => {
```

#### 144. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1102-L1103` → after: `L1102-L1103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1102-L1103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1102-L1103) · [Before (L1102-L1103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1102-L1103)

```diff
-         hotbar: Nf.c.states.hotbar,
-         heldItemAim: Nf.c.states.heldItemAim,
+         hotbar: Rb.b.states.hotbar,
+         heldItemAim: Rb.b.states.heldItemAim,
```

#### 145. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1105` → after: `L1105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1105) · [Before (L1105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1105)

```diff
-           const fZ = () => 0 !== (dZ.t.playerFlags(ZZ.apiView, 0) & dZ.Bd.Crouching);
+           const bh = () => 0 !== (Sh.r.playerFlags(hh.apiView, 0) & Sh.Ld.Crouching);
```

#### 146. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1110` → after: `L1110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1110) · [Before (L1110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1110)

```diff
-               return (0, GZ.t)((() => {
+               return (0, kh.p)((() => {
```

#### 147. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1116` → after: `L1116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1116) · [Before (L1116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1116)

```diff
-         }(ZZ.api).current), !1, (ZZ => (0, GZ.t)(ZZ))),
+         }(hh.api).current), !1, (hh => (0, kh.p)(hh))),
```

#### 148. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1118-L1121` → after: `L1118-L1121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1118-L1121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1118-L1121) · [Before (L1118-L1121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1118-L1121)

```diff
-           const fZ = dZ.t.playerFlags(ZZ.apiView, 0);
-           return uZ(0 !== (fZ & dZ.Bd.CanFly), 0 !== (fZ & dZ.Bd.Flying))
-         }(ZZ.api)), uZ(!1, !1), (ZZ => (0, GZ.t)(ZZ))),
-         gliderBoostFuel: (0, AZ.d)((ZZ => () => dZ.t.gliderBoostFuel(ZZ.api.apiView, 0)), 0, (ZZ => (0, GZ.t)(ZZ))),
+           const bh = Sh.r.playerFlags(hh.apiView, 0);
+           return th(0 !== (bh & Sh.Ld.CanFly), 0 !== (bh & Sh.Ld.Flying))
+         }(hh.api)), th(!1, !1), (hh => (0, kh.p)(hh))),
+         gliderBoostFuel: (0, Yh.d)((hh => () => Sh.r.gliderBoostFuel(hh.api.apiView, 0)), 0, (hh => (0, kh.p)(hh))),
```

#### 149. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1124-L1129` → after: `L1124-L1129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1124-L1129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1124-L1129) · [Before (L1124-L1129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1124-L1129)

```diff
-       of = {
-         hotbarSlotRequested: Nf.c.events.hotbarSlotRequested,
-         hotbarScrolled: Nf.c.events.hotbarScrolled,
-         numberKeyPressed: Nf.c.events.numberKeyPressed,
-         shotDamageToShow: (nf = ZZ => !0 === (0, rf.e)(ZZ, "showDamageAmounts"), {
-           watch: ZZ => (0, IZ.p)("shotPlayer", (fZ => {
+       mb = {
+         hotbarSlotRequested: Rb.b.events.hotbarSlotRequested,
+         hotbarScrolled: Rb.b.events.hotbarScrolled,
+         numberKeyPressed: Rb.b.events.numberKeyPressed,
+         shotDamageToShow: (wb = hh => !0 === (0, Zb.d)(hh, "showDamageAmounts"), {
+           watch: hh => (0, oh.m)("shotPlayer", (bh => {
```

#### 150. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1146` → after: `L1146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1146) · [Before (L1146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1146)

```diff
-         selectHotbarSlot: Nf.c.commands.selectHotbarSlot,
+         selectHotbarSlot: Rb.b.commands.selectHotbarSlot,
```

#### 151. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1158-L1159` → after: `L1158-L1159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1158-L1159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1158-L1159) · [Before (L1158-L1159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1158-L1159)

```diff
-             yZ = 0 !== (dZ.t.playerFlags(GZ, 0) & dZ.Bd.Breaking);
-           return zf.read(performance.now(), yZ, dZ.t.momentumFrac(GZ, 0))
+             vh = 0 !== (Sh.r.playerFlags(kh, 0) & Sh.Ld.Breaking);
+           return Xb.read(performance.now(), vh, Sh.r.momentumFrac(kh, 0))
```

#### 152. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1162` → after: `L1162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1162) · [Before (L1162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1162)

```diff
-     var Af = QZ(44460);
+     var ib = Bh(44385);
```

#### 153. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1166` → after: `L1166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1166) · [Before (L1166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1166)

```diff
-         null === (fZ = (0, pZ.h)()) || void 0 === fZ || fZ.send(OZ.b.LobbyManage, ZZ)
+         null === (bh = (0, Oh.h)()) || void 0 === bh || bh.send(eh.c.LobbyManage, hh)
```

#### 154. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1169-L1174` → after: `L1169-L1174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1169-L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1169-L1174) · [Before (L1169-L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1169-L1174)

```diff
-     var Sf = QZ(764),
-       Lf = QZ(42760),
-       ef = QZ(13432),
-       Mf = QZ(2126),
-       Xf = QZ(4543),
-       df = QZ(8389);
+     var Qb = Bh(747),
+       Lb = Bh(42727),
+       pb = Bh(13542),
+       db = Bh(2129),
+       Ib = Bh(4835),
+       Jb = Bh(8399);
```

#### 155. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1182` → after: `L1182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1182) · [Before (L1182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1182)

```diff
-       "inGame" !== xZ.e.get("gameState") || (0, Mf.o)() || IZ.l.jI("ctrlCrouchWithoutFullscreen")
+       "inGame" !== Ah.d.get("gameState") || (0, db.t)() || oh.i.OW("ctrlCrouchWithoutFullscreen")
```

#### 156. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1188` → after: `L1188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1188) · [Before (L1188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1188)

```diff
-             Pf && (Pf = !1, IZ.l.jI("requestEmoteWheelHoldOpen"))
+             gb && (gb = !1, oh.i.OW("requestEmoteWheelHoldOpen"))
```

#### 157. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1192` → after: `L1192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1192) · [Before (L1192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1192)

```diff
-           IZ.l.jI("toggleFullCoordinateOverlay")
+           oh.i.OW("toggleFullCoordinateOverlay")
```

#### 158. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1195` → after: `L1195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1195) · [Before (L1195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1195)

```diff
-           (0, Lf.d)() || IZ.l.jI("YKeyPressed")
+           (0, Lb.c)() || oh.i.OW("YKeyPressed")
```

#### 159. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1198` → after: `L1198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1198) · [Before (L1198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1198)

```diff
-           (0, Lf.d)() || IZ.l.jI("XKeyPressed")
+           (0, Lb.c)() || oh.i.OW("XKeyPressed")
```

#### 160. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1202-L1203` → after: `L1202-L1203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1202-L1203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1202-L1203) · [Before (L1202-L1203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1202-L1203)

```diff
-           IZ.l.jI("mouseState", {
-             UI: Sf.e.DownFirePrimary,
+           oh.i.OW("mouseState", {
+             PZ: Qb.e.DownFirePrimary,
```

#### 161. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1208-L1209` → after: `L1208-L1209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1208-L1209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1208-L1209) · [Before (L1208-L1209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1208-L1209)

```diff
-           IZ.l.jI("mouseState", {
-             UI: Sf.e.DownFireSecondary,
+           oh.i.OW("mouseState", {
+             PZ: Qb.e.DownFireSecondary,
```

#### 162. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1214-L1215` → after: `L1214-L1215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1214-L1215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1214-L1215) · [Before (L1214-L1215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1214-L1215)

```diff
-           IZ.l.jI("mouseState", {
-             UI: Sf.e.TouchDownLong,
+           oh.i.OW("mouseState", {
+             PZ: Qb.e.TouchDownLong,
```

#### 163. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1222` → after: `L1222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1222) · [Before (L1222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1222)

```diff
-           tf(!1), Pf ? (Pf = !1, (0, ef.e)() || IZ.l.jI("requestEmoteWheelHoldOpen")) : IZ.l.jI("requestEmoteWheelHoldRelease")
+           ab(!1), gb ? (gb = !1, (0, pb.b)() || oh.i.OW("requestEmoteWheelHoldOpen")) : oh.i.OW("requestEmoteWheelHoldRelease")
```

#### 164. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1226-L1227` → after: `L1226-L1227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1226-L1227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1226-L1227) · [Before (L1226-L1227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1226-L1227)

```diff
-           IZ.l.jI("mouseState", {
-             UI: Sf.e.UpFirePrimary,
+           oh.i.OW("mouseState", {
+             PZ: Qb.e.UpFirePrimary,
```

#### 165. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1232-L1233` → after: `L1232-L1233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1232-L1233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1232-L1233) · [Before (L1232-L1233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1232-L1233)

```diff
-           IZ.l.jI("mouseState", {
-             UI: Sf.e.UpFireSecondary,
+           oh.i.OW("mouseState", {
+             PZ: Qb.e.UpFireSecondary,
```

#### 166. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1238-L1239` → after: `L1238-L1239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1238-L1239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1238-L1239) · [Before (L1238-L1239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1238-L1239)

```diff
-           IZ.l.jI("mouseState", {
-             UI: Sf.e.UpFirePrimary,
+           oh.i.OW("mouseState", {
+             PZ: Qb.e.UpFirePrimary,
```

#### 167. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1247-L1249` → after: `L1247-L1249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1247-L1249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1247-L1249) · [Before (L1247-L1249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1247-L1249)

```diff
-       Vf || (Vf = !0, (0, df.h)((ZZ => {
-         if ((0, sZ.c)()) return;
-         const fZ = (0, df.d)(ZZ) ? "primary-fire" : ZZ.action;
+       qb || (qb = !0, (0, Jb.i)((hh => {
+         if ((0, Vh.e)()) return;
+         const bh = (0, Jb.f)(hh) ? "primary-fire" : hh.action;
```

#### 168. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1252` → after: `L1252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1252) · [Before (L1252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1252)

```diff
-           if (0 === (ZZ.flags & Xf.e.Synthetic)) {
+           if (0 === (hh.flags & Ib.b.Synthetic)) {
```

#### 169. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1259-L1262` → after: `L1259-L1262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1259-L1262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1259-L1262) · [Before (L1259-L1262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1259-L1262)

```diff
-     var Yf = QZ(481),
-       Of = QZ(1364),
-       Ff = QZ(116),
-       Tf = QZ(4618),
+     var cb = Bh(429),
+       Db = Bh(1334),
+       jb = Bh(87),
+       eb = Bh(4909),
```

#### 170. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1264-L1267` → after: `L1264-L1267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1264-L1267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1264-L1267) · [Before (L1264-L1267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1264-L1267)

```diff
-       mf = QZ(44646),
-       lf = QZ(44882),
-       xf = QZ(1756),
-       wf = QZ(4565);
+       yb = Bh(44587),
+       Pb = Bh(44824),
+       rb = Bh(1748),
+       Ub = Bh(4858);
```

#### 171. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1272` → after: `L1272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1272) · [Before (L1272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1272)

```diff
-         null === (fZ = (0, pZ.h)()) || void 0 === fZ || fZ.send(OZ.b.CodeCollab, (0, OZ.n)(ZZ), (0, wf.h)(ZZ))
+         null === (bh = (0, Oh.h)()) || void 0 === bh || bh.send(eh.c.CodeCollab, (0, eh.o)(hh), (0, Ub.m)(hh))
```

#### 172. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1275-L1276` → after: `L1275-L1276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1275-L1276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1275-L1276) · [Before (L1275-L1276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1275-L1276)

```diff
-     var ZQ = QZ(4636),
-       fQ = QZ(13329);
+     var Eb = Bh(4922),
+       ub = Bh(13452);
```

#### 173. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1282` → after: `L1282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1282) · [Before (L1282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1282)

```diff
-       return "inGame" === xZ.e.get("gameState") && !(0, Lf.d)()
+       return "inGame" === Ah.d.get("gameState") && !(0, Lb.c)()
```

#### 174. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1286` → after: `L1286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1286) · [Before (L1286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1286)

```diff
-           (0, Mf.C)(ZZ, "inventory", (0, Af.k)())
+           (0, db.M)(hh, "inventory", (0, ib.l)())
```

#### 175. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1289` → after: `L1289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1289) · [Before (L1289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1289)

```diff
-           QQ && GQ() && (0, Mf.H)(ZZ, Yf.s.SHOP, !QQ.shopIsEmpty(NZ.c.get("shopInfo")))
+           hB && xB() && (0, db.R)(hh, cb.o.SHOP, !hB.shopIsEmpty(Rh.c.get("shopInfo")))
```

#### 176. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1293` → after: `L1293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1293) · [Before (L1293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1293)

```diff
-           GQ() && (0, Mf.K)(ZZ, (0, ZQ.b)({
+           xB() && (0, db.S)(hh, (0, Eb.c)({
```

#### 177. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1296` → after: `L1296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1296) · [Before (L1296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1296)

```diff
-           }), null !== (fZ = null === (QZ = QQ) || void 0 === QZ ? void 0 : QZ.getClientGameLeaderboardKey()) && void 0 !== fZ ? fZ : null)
+           }), null !== (bh = null === (Bh = hB) || void 0 === Bh ? void 0 : Bh.getClientGameLeaderboardKey()) && void 0 !== bh ? bh : null)
```

#### 178. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1301` → after: `L1301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1301) · [Before (L1301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1301)

```diff
-           QZ ? (0, Mf.N)(ZZ, !0, QZ) : (0, Mf.C)(ZZ, "retentionFeatures", !(!NZ.c.get("_tasks") && !NZ.c.get("_availableLeaderboards")))
+           Bh ? (0, db.T)(hh, !0, Bh) : (0, db.M)(hh, "retentionFeatures", !(!Rh.c.get("_tasks") && !Rh.c.get("_availableLeaderboards")))
```

#### 179. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1303` → after: `L1303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1303) · [Before (L1303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1303)

```diff
-         OpenInviteLink: Tf.d,
+         OpenInviteLink: eb.e,
```

#### 180. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1308-L1310` → after: `L1308-L1310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1308-L1310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1308-L1310) · [Before (L1308-L1310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1308-L1310)

```diff
-               aZ = QZ ? QZ.eW(QZ.localId) : null;
-             (0, Mf.Q)(ZZ, null !== aZ && (0, wf.d)((0, xf.e)()), (() => {
-               (0, wf.r)(aZ, "key")
+               xh = Bh ? Bh.mC(Bh.localId) : null;
+             (0, db.W)(hh, null !== xh && (0, Ub.i)((0, rb.c)()), (() => {
+               (0, Ub.t)(xh, "key")
```

#### 181. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1315` → after: `L1315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1315) · [Before (L1315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1315)

```diff
-           IZ.l.jI("showUi", !1)
+           oh.i.OW("showUi", !1)
```

#### 182. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1320` → after: `L1320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1320) · [Before (L1320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1320)

```diff
-           IZ.l.jI("showUi", !0)
+           oh.i.OW("showUi", !0)
```

#### 183. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1325` → after: `L1325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1325) · [Before (L1325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1325)

```diff
-       aQ || (aQ = !0, QZ.e(230).then((() => QZ(65924))).then((ZZ => {
+       bB || (bB = !0, Bh.e(232).then((() => Bh(65944))).then((hh => {
```

#### 184. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1329-L1331` → after: `L1329-L1331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1329-L1331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1329-L1331) · [Before (L1329-L1331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1329-L1331)

```diff
-       })), (0, mf.L)((ZZ => {
-         ZZ || !(0, mf.l)() || (0, Ff.isMobile)() || !Rf.j.getItem("disableFullscreen") || (0, Mf.o)() || (Of.f.openEscMenu(), (0, lf.i)())
-       })), (0, df.h)((ZZ => {
+       })), (0, yb.C)((hh => {
+         hh || !(0, yb.f)() || (0, jb.isMobile)() || !Gb.e.getItem("disableFullscreen") || (0, db.t)() || (Db.f.openEscMenu(), (0, Pb.i)())
+       })), (0, Jb.i)((hh => {
```

#### 185. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1338` → after: `L1338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1338) · [Before (L1338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1338)

```diff
-         (0, sZ.c)() || (QZ ? null === (GZ = pQ[fZ]) || void 0 === GZ || GZ.call(pQ, function(ZZ) {
+         (0, Vh.e)() || (Bh ? null === (kh = VB[bh]) || void 0 === kh || kh.call(VB, function(hh) {
```

#### 186. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1343` → after: `L1343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1343) · [Before (L1343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1343)

```diff
-               event: (0, fQ.e)("inputAction")
+               event: (0, ub.c)("inputAction")
```

#### 187. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1370` → after: `L1370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1370) · [Before (L1370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1370)

```diff
-     IZ.l.subscribe("clientTaskProgress", (ZZ => {
+     oh.i.subscribe("clientTaskProgress", (hh => {
```

#### 188. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1373-L1379` → after: `L1373-L1379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1373-L1379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1373-L1379) · [Before (L1373-L1379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1373-L1379)

```diff
-     var gQ = QZ(746),
-       IQ = QZ(137),
-       CQ = QZ(1743),
-       KQ = QZ(1970),
-       vQ = QZ(42741);
-     var uQ = QZ(1782),
-       qQ = QZ(1571);
+     var ZB = Bh(734),
+       RB = Bh(101),
+       nB = Bh(1738),
+       oB = Bh(1974),
+       WB = Bh(42704);
+     var TB = Bh(1804),
+       HB = Bh(1526);
```

#### 189. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1383` → after: `L1383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1383) · [Before (L1383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1383)

```diff
-       IZ.l.jI("clearUiRequests");
+       oh.i.OW("clearUiRequests");
```

#### 190. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1390` → after: `L1390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1390) · [Before (L1390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1390)

```diff
-         null === (fZ = (0, pZ.h)()) || void 0 === fZ || fZ.send(OZ.b.CompleteTask, (0, OZ.r)(ZZ))
+         null === (bh = (0, Oh.h)()) || void 0 === bh || bh.send(eh.c.CompleteTask, (0, eh.q)(hh))
```

#### 191. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1398-L1400` → after: `L1398-L1400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1398-L1400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1398-L1400) · [Before (L1398-L1400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1398-L1400)

```diff
-         null === (fZ = (0, pZ.h)()) || void 0 === fZ || fZ.send(OZ.b.GeneralCookieSet, (0, OZ.C)({
-           YI: QZ,
-           OI: aZ
+         null === (bh = (0, Oh.h)()) || void 0 === bh || bh.send(eh.c.GeneralCookieSet, (0, eh.z)({
+           JZ: Bh,
+           SZ: xh
```

#### 192. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1405` → after: `L1405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1405) · [Before (L1405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1405)

```diff
-         null === (fZ = (0, pZ.h)()) || void 0 === fZ || fZ.send(OZ.b.AchievementRequest, (0, OZ.c)(JSON.stringify(ZZ)))
+         null === (bh = (0, Oh.h)()) || void 0 === bh || bh.send(eh.c.AchievementRequest, (0, eh.d)(JSON.stringify(hh)))
```

#### 193. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1413-L1416` → after: `L1413-L1416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1413-L1416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1413-L1416) · [Before (L1413-L1416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1413-L1416)

```diff
-         null === (fZ = (0, pZ.h)()) || void 0 === fZ || fZ.send(OZ.b.UiRequestResp, (0, OZ.X)({
-           fI: QZ,
-           QI: aZ,
-           aI: 5
+         null === (bh = (0, Oh.h)()) || void 0 === bh || bh.send(eh.c.UiRequestResp, (0, eh._)({
+           Tv: Bh,
+           Hv: xh,
+           tv: 5
```

#### 194. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1425` → after: `L1425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1425) · [Before (L1425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1425)

```diff
-         null === (fZ = (0, pZ.h)()) || void 0 === fZ || fZ.send(OZ.b.UiRequestResponded, (0, OZ.V)({
+         null === (bh = (0, Oh.h)()) || void 0 === bh || bh.send(eh.c.UiRequestResponded, (0, eh.W)({
```

#### 195. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1432` → after: `L1432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1432) · [Before (L1432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1432)

```diff
-         null === (fZ = (0, pZ.h)()) || void 0 === fZ || fZ.send(OZ.b.CreatorPurchaseAnswer, (0, OZ.t)(ZZ))
+         null === (bh = (0, Oh.h)()) || void 0 === bh || bh.send(eh.c.CreatorPurchaseAnswer, (0, eh.s)(hh))
```

#### 196. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1441` → after: `L1441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1441) · [Before (L1441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1441)

```diff
-         null === (fZ = (0, pZ.h)()) || void 0 === fZ || fZ.send(OZ.b.LeaderboardRequest, {
+         null === (bh = (0, Oh.h)()) || void 0 === bh || bh.send(eh.c.LeaderboardRequest, {
```

#### 197. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1451-L1453` → after: `L1451-L1453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1451-L1453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1451-L1453) · [Before (L1451-L1453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1451-L1453)

```diff
-       nQ || (nQ = !0, (0, SZ.n)(YZ.g, (ZZ => {
-         const fZ = (0, FZ.g)(YZ.g, ZZ);
-         "string" === typeof fZ && Promise.resolve().then((() => QZ(5071))).then((ZZ => {
+       KB || (KB = !0, (0, Lh.f)(jh.j, (hh => {
+         const bh = (0, Gh.c)(jh.j, hh);
+         "string" === typeof bh && Promise.resolve().then((() => Bh(5171))).then((hh => {
```

#### 198. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1459-L1464` → after: `L1459-L1464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1459-L1464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1459-L1464) · [Before (L1459-L1464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1459-L1464)

```diff
-       })), (0, SZ.n)(YZ.eb, (ZZ => {
-         const fZ = (0, FZ.g)(YZ.eb, ZZ);
-         "number" === typeof fZ && IZ.l.jI("serverUpdating", Date.now() + fZ, !0)
-       })), (0, SZ.n)(YZ.D, (ZZ => {
-         const fZ = (0, FZ.g)(YZ.D, ZZ);
-         if ((0, FZ.d)(fZ)) {
+       })), (0, Lh.f)(jh.eb, (hh => {
+         const bh = (0, Gh.c)(jh.eb, hh);
+         "number" === typeof bh && oh.i.OW("serverUpdating", Date.now() + bh, !0)
+       })), (0, Lh.f)(jh.D, (hh => {
+         const bh = (0, Gh.c)(jh.D, hh);
+         if ((0, Gh.b)(bh)) {
```

#### 199. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1466-L1467` → after: `L1466-L1467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1466-L1467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1466-L1467) · [Before (L1466-L1467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1466-L1467)

```diff
-             HG: ZZ,
-             PG: QZ
+             XV: hh,
+             KV: Bh
```

#### 200. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1471-L1472` → after: `L1471-L1472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1471-L1472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1471-L1472) · [Before (L1471-L1472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1471-L1472)

```diff
-               HG: fZ,
-               PG: QZ
+               XV: bh,
+               KV: Bh
```

#### 201. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1474-L1476` → after: `L1474-L1476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1474-L1476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1474-L1476) · [Before (L1474-L1476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1474-L1476)

```diff
-             const aZ = null !== fZ && void 0 !== fZ ? fZ : (0, xf.e)().gameNameWithVariation;
-             (0, gQ.C)(aZ) && ((0, vQ.m)(), (0, CQ.db)((() => {
-               console.log("Received matchmaking order from game server to game", fZ), (0, xZ.m)("inGameReplay"), (0, KQ.navigatePreserveSearch)((0, IQ.d)(aZ, null !== QZ && void 0 !== QZ ? QZ : void 0))
+             const xh = null !== bh && void 0 !== bh ? bh : (0, rb.c)().gameNameWithVariation;
+             (0, ZB.r)(xh) && ((0, WB.i)(), (0, nB.bb)((() => {
+               console.log("Received matchmaking order from game server to game", bh), (0, Ah.l)("inGameReplay"), (0, oB.navigatePreserveSearch)((0, RB.d)(xh, null !== Bh && void 0 !== Bh ? Bh : void 0))
```

#### 202. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1479-L1480` → after: `L1479-L1480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1479-L1480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1479-L1480) · [Before (L1479-L1480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1479-L1480)

```diff
-             HG: "string" === typeof ZZ ? ZZ : null,
-             PG: "string" === typeof QZ ? QZ : null
+             XV: "string" === typeof hh ? hh : null,
+             KV: "string" === typeof Bh ? Bh : null
```

#### 203. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1483-L1486` → after: `L1483-L1486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1483-L1486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1483-L1486) · [Before (L1483-L1486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1483-L1486)

```diff
-       })), (0, SZ.n)(JZ.Nc.NewUiRequest, (ZZ => {
-         const fZ = (0, FZ.i)(ZZ);
-         (0, FZ.d)(fZ) && "number" === typeof fZ.id && (0, FZ.d)(fZ.clientParameters) && function(ZZ, fZ) {
-           IZ.l.jI("newUiRequest", {
+       })), (0, Lh.f)(lh.Mc.NewUiRequest, (hh => {
+         const bh = (0, Gh.f)(hh);
+         (0, Gh.b)(bh) && "number" === typeof bh.id && (0, Gh.b)(bh.clientParameters) && function(hh, bh) {
+           oh.i.OW("newUiRequest", {
```

#### 204. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1491-L1492` → after: `L1491-L1492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1491-L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1491-L1492) · [Before (L1491-L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1491-L1492)

```diff
-       })), (0, SZ.n)(YZ.X, (ZZ => {
-         const fZ = (0, FZ.g)(YZ.X, ZZ);
+       })), (0, Lh.f)(jh.Z, (hh => {
+         const bh = (0, Gh.c)(jh.Z, hh);
```

#### 205. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1494` → after: `L1494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1494) · [Before (L1494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1494)

```diff
-           IZ.l.jI("removeUiRequest", ZZ, !0);
+           oh.i.OW("removeUiRequest", hh, !0);
```

#### 206. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1498-L1500` → after: `L1498-L1500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1498-L1500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1498-L1500) · [Before (L1498-L1500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1498-L1500)

```diff
-       })), (0, SZ.k)(hQ), (0, SZ.n)(JZ.Nc.UiRequestPopup, (ZZ => {
-         const fZ = (0, FZ.i)(ZZ);
-         if ((0, FZ.d)(fZ) && "number" === typeof fZ.id && ("string" === typeof fZ.text || (0, FZ.d)(fZ.text) && "string" === typeof fZ.text.translationKey)) {
+       })), (0, Lh.e)(fB), (0, Lh.f)(lh.Mc.UiRequestPopup, (hh => {
+         const bh = (0, Gh.f)(hh);
+         if ((0, Gh.b)(bh) && "number" === typeof bh.id && ("string" === typeof bh.text || (0, Gh.b)(bh.text) && "string" === typeof bh.text.translationKey)) {
```

#### 207. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1509` → after: `L1509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1509) · [Before (L1509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1509)

```diff
-                   title: (0, qQ.k)(GZ.params, aZ.gameBridge.latest("hiddenPlayerNames"))
+                   title: (0, HB.i)(kh.params, xh.gameBridge.latest("hiddenPlayerNames"))
```

#### 208. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1526-L1531` → after: `L1526-L1531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1526-L1531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1526-L1531) · [Before (L1526-L1531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1526-L1531)

```diff
-       })), (0, SZ.n)(JZ.Nc.TopRightHelper, (ZZ => {
-         const fZ = (0, FZ.i)(ZZ);
-         void 0 !== fZ && IZ.l.jI("TopRightHelper", fZ, !0)
-       })), (0, SZ.n)(JZ.Nc.TaskProgress, (ZZ => {
-         const fZ = (0, FZ.i)(ZZ);
-         (0, FZ.d)(fZ) && "string" === typeof fZ.taskId && "number" === typeof fZ.progress && NQ({
+       })), (0, Lh.f)(lh.Mc.TopRightHelper, (hh => {
+         const bh = (0, Gh.f)(hh);
+         void 0 !== bh && oh.i.OW("TopRightHelper", bh, !0)
+       })), (0, Lh.f)(lh.Mc.TaskProgress, (hh => {
+         const bh = (0, Gh.f)(hh);
+         (0, Gh.b)(bh) && "string" === typeof bh.taskId && "number" === typeof bh.progress && vB({
```

#### 209. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1537` → after: `L1537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1537) · [Before (L1537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1537)

```diff
-     const cQ = XZ.h.uv / 2,
+     const wB = Jh.l.cH / 2,
```

#### 210. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1564` → after: `L1564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1564) · [Before (L1564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1564)

```diff
-           const CZ = QZ.ZI(GZ, rZ, IZ);
+           const Wh = Bh.iZ(kh, Zh, oh);
```

#### 211. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1571` → after: `L1571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1571) · [Before (L1571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1571)

```diff
-         return null !== ZZ && 0 !== (dZ.t.playerFlags(ZZ.api.apiView, 0) & dZ.Bd.DropAhead)
+         return null !== hh && 0 !== (Sh.r.playerFlags(hh.api.apiView, 0) & Sh.Ld.DropAhead)
```

#### 212. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1574-L1577` → after: `L1574-L1577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1574-L1577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1574-L1577) · [Before (L1574-L1577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1574-L1577)

```diff
-     var LQ = QZ(43195),
-       eQ = QZ(44601),
-       MQ = QZ(10698),
-       XQ = QZ(44516);
+     var QB = Bh(43110),
+       LB = Bh(44536),
+       pB = Bh(10731),
+       dB = Bh(44440);
```

#### 213. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1599` → after: `L1599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1599) · [Before (L1599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1599)

```diff
-       const pZ = () => (QZ = (0, CZ.o)(QZ, ZZ()), QZ);
+       const Oh = () => (Bh = (0, Wh.k)(Bh, hh()), Bh);
```

#### 214. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1603` → after: `L1603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1603) · [Before (L1603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1603)

```diff
-           const fZ = (0, WZ.b)((fZ => {
+           const bh = (0, Qh.d)((bh => {
```

#### 215. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1608` → after: `L1608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1608) · [Before (L1608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1608)

```diff
-           const yZ = (0, GZ.x)((() => {
+           const vh = (0, kh.r)((() => {
```

#### 216. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1625-L1627` → after: `L1625-L1627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1625-L1627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1625-L1627) · [Before (L1625-L1627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1625-L1627)

```diff
-               name: null !== (QZ = WZ.f.getName(GZ)) && void 0 !== QZ ? QZ : null,
-               ranks: null !== (aZ = WZ.f.getSetting(GZ, "ranks")) && void 0 !== aZ ? aZ : iQ,
-               cosmetics: null !== (sZ = (0, WZ.g)(GZ)) && void 0 !== sZ ? sZ : null
+               name: null !== (Bh = Qh.f.getName(kh)) && void 0 !== Bh ? Bh : null,
+               ranks: null !== (xh = Qh.f.getSetting(kh, "ranks")) && void 0 !== xh ? xh : aB,
+               cosmetics: null !== (Vh = (0, Qh.h)(kh)) && void 0 !== Vh ? Vh : null
```

#### 217. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1644-L1646` → after: `L1644-L1646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1644-L1646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1644-L1646) · [Before (L1644-L1646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1644-L1646)

```diff
-               colour: null !== (fZ = WZ.f.getSetting(sZ, "colorInLobbyLeaderboard")) && void 0 !== fZ ? fZ : null,
-               values: null !== (QZ = WZ.f.getSetting(sZ, "lobbyLeaderboardValues")) && void 0 !== QZ ? QZ : null,
-               tags: null !== (aZ = WZ.f.getSetting(sZ, "lobbyLeaderboardTags")) && void 0 !== aZ ? aZ : null
+               colour: null !== (bh = Qh.f.getSetting(Vh, "colorInLobbyLeaderboard")) && void 0 !== bh ? bh : null,
+               values: null !== (Bh = Qh.f.getSetting(Vh, "lobbyLeaderboardValues")) && void 0 !== Bh ? Bh : null,
+               tags: null !== (xh = Qh.f.getSetting(Vh, "lobbyLeaderboardTags")) && void 0 !== xh ? xh : null
```

#### 218. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1664` → after: `L1664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1664) · [Before (L1664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1664)

```diff
-           watch: ZZ => (0, WZ.b)((fZ => {
+           watch: hh => (0, Qh.d)((bh => {
```

#### 219. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1669-L1671` → after: `L1669-L1671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1669-L1671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1669-L1671) · [Before (L1669-L1671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1669-L1671)

```diff
-                 nZ: fZ,
-                 JZ: aZ,
-                 cZ: sZ
+                 ZV: bh,
+                 RV: xh,
+                 nV: Vh
```

#### 220. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1675-L1676` → after: `L1675-L1676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1675-L1676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1675-L1676) · [Before (L1675-L1676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1675-L1676)

```diff
-                 JZ: aZ,
-                 cZ: sZ
+                 RV: xh,
+                 nV: Vh
```

#### 221. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1682-L1685` → after: `L1682-L1685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1682-L1685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1682-L1685) · [Before (L1682-L1685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1682-L1685)

```diff
-     var kQ = QZ(6186),
-       VQ = QZ(2333),
-       DQ = QZ(1230),
-       YQ = QZ(44724);
+     var sB = Bh(6229),
+       qB = Bh(2374),
+       zB = Bh(1189),
+       cB = Bh(44665);
```

#### 222. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1688-L1689` → after: `L1688-L1689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1688-L1689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1688-L1689) · [Before (L1688-L1689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1688-L1689)

```diff
-     var TQ = QZ(39848),
-       RQ = QZ(43037);
+     var eB = Bh(39803),
+       GB = Bh(42960);
```

#### 223. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1693` → after: `L1693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1693) · [Before (L1693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1693)

```diff
-         null === (fZ = (0, pZ.h)()) || void 0 === fZ || fZ.send(OZ.b.ShopMenuChanged, (0, OZ.R)(ZZ))
+         null === (bh = (0, Oh.h)()) || void 0 === bh || bh.send(eh.c.ShopMenuChanged, (0, eh.R)(hh))
```

#### 224. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1702` → after: `L1702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1702) · [Before (L1702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1702)

```diff
-         null === (fZ = (0, pZ.h)()) || void 0 === fZ || fZ.send(OZ.b.ItemBought, {
+         null === (bh = (0, Oh.h)()) || void 0 === bh || bh.send(eh.c.ItemBought, {
```

#### 225. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1714` → after: `L1714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1714) · [Before (L1714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1714)

```diff
-         null === (fZ = (0, pZ.h)()) || void 0 === fZ || fZ.clientApi.sendMessageToServer(TQ.d, {
+         null === (bh = (0, Oh.h)()) || void 0 === bh || bh.clientApi.sendMessageToServer(eB.c, {
```

#### 226. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1720` → after: `L1720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1720) · [Before (L1720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1720)

```diff
-         null === (fZ = (0, pZ.h)()) || void 0 === fZ || fZ.clientApi.sendMessageToServer(RQ.j, {
+         null === (bh = (0, Oh.h)()) || void 0 === bh || bh.clientApi.sendMessageToServer(GB.g, {
```

#### 227. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1726-L1727` → after: `L1726-L1727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1726-L1727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1726-L1727) · [Before (L1726-L1727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1726-L1727)

```diff
-     var xQ = QZ(8169);
-     const wQ = Xf.B.LookFrozen | Xf.B.ClicksSuppressed;
+     var rB = Bh(8185);
+     const UB = Ib.z.LookFrozen | Ib.z.ClicksSuppressed;
```

#### 228. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1731-L1734` → after: `L1731-L1734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1731-L1734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1731-L1734) · [Before (L1731-L1734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1731-L1734)

```diff
-       null !== (QZ = (0, pZ.h)()) && void 0 !== QZ && QZ.send(ZZ, fZ) || console.warn(`[bloxd-wasm-client] message ${ZZ} not sent: no live game or the core's command ring is full`)
-     }(0, SZ.n)(YZ.jb, (ZZ => {
-       const fZ = (0, FZ.g)(YZ.jb, ZZ);
-       void 0 !== fZ && IZ.l.jI("setDiscordReportKey", fZ)
+       null !== (Bh = (0, Oh.h)()) && void 0 !== Bh && Bh.send(hh, bh) || console.warn(`[bloxd-wasm-client] message ${hh} not sent: no live game or the core's command ring is full`)
+     }(0, Lh.f)(jh.ib, (hh => {
+       const bh = (0, Gh.c)(jh.ib, hh);
+       void 0 !== bh && oh.i.OW("setDiscordReportKey", bh)
```

#### 229. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1738-L1739` → after: `L1738-L1739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1738-L1739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1738-L1739) · [Before (L1738-L1739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1738-L1739)

```diff
-         jQ(OZ.b.IgnoreUser, (0, OZ.D)({
-           wI: ZZ
+         AB(eh.c.IgnoreUser, (0, eh.B)({
+           vv: hh
```

#### 230. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1750-L1752` → after: `L1750-L1752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1750-L1752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1750-L1752) · [Before (L1750-L1752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1750-L1752)

```diff
-         jQ(OZ.b.UserReport, (0, OZ.bb)({
-           jp: fZ,
-           Bp: QZ,
+         AB(eh.c.UserReport, (0, eh.nb)({
+           pZ: bh,
+           dZ: Bh,
```

#### 231. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1754-L1755` → after: `L1754-L1755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1754-L1755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1754-L1755) · [Before (L1754-L1755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1754-L1755)

```diff
-           Fp: GZ,
-           Zy: aZ
+           lZ: kh,
+           IZ: xh
```

#### 232. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1764-L1766` → after: `L1764-L1766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1764-L1766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1764-L1766) · [Before (L1764-L1766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1764-L1766)

```diff
-         jQ(OZ.b.UserReport, (0, OZ.bb)({
-           jp: "",
-           Bp: fZ,
+         AB(eh.c.UserReport, (0, eh.nb)({
+           pZ: "",
+           dZ: bh,
```

#### 233. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1768-L1769` → after: `L1768-L1769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1768-L1769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1768-L1769) · [Before (L1768-L1769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1768-L1769)

```diff
-           Fp: aZ,
-           Zy: []
+           lZ: xh,
+           IZ: []
```

#### 234. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1773` → after: `L1773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1773) · [Before (L1773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1773)

```diff
-         jQ(OZ.b.ReqDiscordReportKey, (0, OZ.L)(ZZ))
+         AB(eh.c.ReqDiscordReportKey, (0, eh.N)(hh))
```

#### 235. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1781` → after: `L1781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1781) · [Before (L1781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1781)

```diff
-         "customGame" === fZ ? jQ(OZ.b.CustomGameReport, (0, OZ.w)({
+         "customGame" === bh ? AB(eh.c.CustomGameReport, (0, eh.v)({
```

#### 236. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1783-L1784` → after: `L1783-L1784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1783-L1784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1783-L1784) · [Before (L1783-L1784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1783-L1784)

```diff
-           Fp: aZ
-         })) : jQ(OZ.b.LobbyReport, (0, OZ.H)({
+           lZ: xh
+         })) : AB(eh.c.LobbyReport, (0, eh.E)({
```

#### 237. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1786` → after: `L1786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1786) · [Before (L1786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1786)

```diff
-           Fp: aZ
+           lZ: xh
```

#### 238. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1790` → after: `L1790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1790) · [Before (L1790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1790)

```diff
-         jQ(OZ.b.UpdateMyCosmetic, (0, OZ.$)(ZZ))
+         AB(eh.c.UpdateMyCosmetic, (0, eh.jb)(hh))
```

#### 239. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1793` → after: `L1793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1793) · [Before (L1793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1793)

```diff
-         !ZZ || Ef ? (0, xQ.e)(wQ, ZZ ? wQ : 0) : IZ.l.jI("requestEmoteWheelHoldRelease")
+         !hh || Sb ? (0, rB.e)(UB, hh ? UB : 0) : oh.i.OW("requestEmoteWheelHoldRelease")
```

#### 240. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1796-L1797` → after: `L1796-L1797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1796-L1797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1796-L1797) · [Before (L1796-L1797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1796-L1797)

```diff
-     var Za = QZ(44886),
-       fa = QZ(10264);
+     var EB = Bh(44833),
+       uB = Bh(10287);
```

#### 241. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1841` → after: `L1841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1841) · [Before (L1841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1841)

```diff
-           }((ZZ => dZ.t.viewProj(yZ.apiView, 0, ZZ)), fZ, QZ, Qa), 128, aa, sa) ? {
+           }((hh => Sh.r.viewProj(vh.apiView, 0, hh)), bh, Bh, hx), 128, bx, Bx) ? {
```

#### 242. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1844` → after: `L1844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1844) · [Before (L1844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1844)

```diff
-             name: (0, fa.g)(rZ)
+             name: (0, uB.i)(Zh)
```

#### 243. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1854-L1859` → after: `L1854-L1859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1854-L1859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1854-L1859) · [Before (L1854-L1859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1854-L1859)

```diff
-     var ya = QZ(2648),
-       ra = QZ(44742),
-       Na = QZ(44703),
-       ga = QZ(44893),
-       Ia = QZ(2824),
-       Ca = QZ(944);
+     var kx = Bh(2653),
+       Ox = Bh(44691),
+       vx = Bh(44639),
+       Zx = Bh(44836),
+       Rx = Bh(2807),
+       nx = Bh(913);
```

#### 244. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1882` → after: `L1882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1882) · [Before (L1882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1882)

```diff
-       return ha && (0, ra.h)()
+       return fx && (0, Ox.k)()
```

#### 245. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1890` → after: `L1890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1890) · [Before (L1890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1890)

```diff
-           if (null !== QZ) La(null !== (fZ = QZ.icon) && void 0 !== fZ ? fZ : QZ.name, Ka)
+           if (null !== Bh) Qx(null !== (bh = Bh.icon) && void 0 !== bh ? bh : Bh.name, ox)
```

#### 246. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1892` → after: `L1892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1892) · [Before (L1892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1892)

```diff
-         for (const ZZ of [...dZ.I, ...za]) La(ZZ, va);
+         for (const hh of [...Sh.z, ...tx]) Qx(hh, Wx);
```

#### 247. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1909` → after: `L1909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1909) · [Before (L1909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1909)

```diff
-       !na || oa || null !== Aa || 0 === ca.length || ba >= qa || (Aa = (0, Ca.i)((() => {
+       !Kx || Xx || null !== Cx || 0 === wx.length || lx >= Hx || (Cx = (0, nx.h)((() => {
```

#### 248. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1914-L1915` → after: `L1914-L1915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1914-L1915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1914-L1915) · [Before (L1914-L1915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1914-L1915)

```diff
-           if (await (0, ra.o)(), !na) return void fZ.asked.delete(ZZ);
-           if (!(0, ra.h)()) return void(oa = !0);
+           if (await (0, Ox.w)(), !Kx) return void bh.asked.delete(hh);
+           if (!(0, Ox.k)()) return void(Xx = !0);
```

#### 249. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1917` → after: `L1917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1917) · [Before (L1917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1917)

```diff
-             pZ = null !== (QZ = null === (sZ = document.querySelector(fZ.icon)) || void 0 === sZ ? void 0 : sZ.getBoundingClientRect().width) && void 0 !== QZ ? QZ : 0,
+             Oh = null !== (Bh = null === (Vh = document.querySelector(bh.icon)) || void 0 === Vh ? void 0 : Vh.getBoundingClientRect().width) && void 0 !== Bh ? Bh : 0,
```

#### 250. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1919` → after: `L1919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1919) · [Before (L1919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1919)

```diff
-             rZ = Math.round((pZ > 0 ? pZ : fZ.fallbackRem * yZ) * GZ);
+             Zh = Math.round((Oh > 0 ? Oh : bh.fallbackRem * vh) * kh);
```

#### 251. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1924` → after: `L1924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1924) · [Before (L1924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1924)

```diff
-               lineWidth: (0, Ia.c)(GZ)
+               lineWidth: (0, Rx.b)(kh)
```

#### 252. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1936-L1937` → after: `L1936-L1937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1936-L1937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1936-L1937) · [Before (L1936-L1937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1936-L1937)

```diff
-     var Xa = QZ(10258),
-       da = QZ(8407);
+     var dx = Bh(10281),
+       Ix = Bh(8430);
```

#### 253. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1939` → after: `L1939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1939) · [Before (L1939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1939)

```diff
-       ta = new Set(da.b);
+       Sx = new Set(Ix.e);
```

#### 254. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1944-L1946` → after: `L1944-L1946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1944-L1946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1944-L1946) · [Before (L1944-L1946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1944-L1946)

```diff
-     var Ha = QZ(44896),
-       Pa = QZ(6709),
-       Ua = QZ(6711);
+     var Nx = Bh(44839),
+       gx = Bh(6797),
+       Fx = Bh(6806);
```

#### 255. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1951-L1953` → after: `L1951-L1953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1951-L1953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1951-L1953) · [Before (L1951-L1953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1951-L1953)

```diff
-       const fZ = ZZ.startsWith(Ua.j),
-         QZ = ZZ.startsWith(Ua.l),
-         [aZ, sZ = aZ, GZ = aZ] = (fZ ? ZZ.slice(Ua.j.length) : QZ ? ZZ.slice(Ua.l.length) : ZZ).split(Ua.g);
+       const bh = hh.startsWith(Fx.i),
+         Bh = hh.startsWith(Fx.m),
+         [xh, Vh = xh, kh = xh] = (bh ? hh.slice(Fx.i.length) : Bh ? hh.slice(Fx.m.length) : hh).split(Fx.e);
```

#### 256. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1964` → after: `L1964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1964) · [Before (L1964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1964)

```diff
-       const fZ = null === ka ? void 0 : (0, Pa.d)(ZZ),
+       const bh = null === sx ? void 0 : (0, gx.b)(hh),
```

#### 257. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1968-L1969` → after: `L1968-L1969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1968-L1969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1968-L1969) · [Before (L1968-L1969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1968-L1969)

```diff
-     var Oa = QZ(6704),
-       Fa = QZ(13785);
+     var Dx = Bh(6794),
+       jx = Bh(13929);
```

#### 258. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1975` → after: `L1975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1975) · [Before (L1975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1975)

```diff
-       return null !== (fZ = null === (QZ = Ra) || void 0 === QZ ? void 0 : QZ.drawnBlockModelIconUrl(ZZ)) && void 0 !== fZ ? fZ : null
+       return null !== (bh = null === (Bh = Gx) || void 0 === Bh ? void 0 : Bh.drawnBlockModelIconUrl(hh)) && void 0 !== bh ? bh : null
```

#### 259. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1977-L1978` → after: `L1977-L1978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1977-L1978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1977-L1978) · [Before (L1977-L1978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1977-L1978)

```diff
-     var la = QZ(44638),
-       xa = QZ(44747);
+     var Px = Bh(44582),
+       rx = Bh(44698);
```

#### 260. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1986` → after: `L1986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1986) · [Before (L1986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1986)

```diff
-       return wa ??= QZ.e(9).then((() => QZ(40079))).then((ZZ => (ja && (ja = !1, (0, ya.d)()), {
+       return Ux ??= Bh.e(9).then((() => Bh(40021))).then((hh => (Ax && (Ax = !1, (0, kx.e)()), {
```

#### 261. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1992` → after: `L1992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1992) · [Before (L1992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1992)

```diff
-     async function as() {
+     async function bV() {
```

#### 262. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1996-L1997` → after: `L1996-L1997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1996-L1997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L1996-L1997) · [Before (L1996-L1997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L1996-L1997)

```diff
-             const [ZZ, fZ] = await Promise.all([Qs(), (0, la.b)()]);
-             null !== ZZ && (Ba = new xa.b(fZ, ZZ.layout))
+             const [hh, bh] = await Promise.all([hV(), (0, Px.c)()]);
+             null !== hh && (Mx = new rx.c(bh, hh.layout))
```

#### 263. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2012-L2013` → after: `L2012-L2013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2012-L2013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2012-L2013) · [Before (L2012-L2013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2012-L2013)

```diff
-     var ss = QZ(42208),
-       Gs = QZ(42237);
+     var BV = Bh(42170),
+       xV = Bh(42189);
```

#### 264. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2021-L2023` → after: `L2021-L2023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2021-L2023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2021-L2023) · [Before (L2021-L2023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2021-L2023)

```diff
-       return gs || (gs = !0, (Ta ??= QZ.e(3).then((() => QZ(65953))).then((ZZ => (Ra = ZZ, !0)), (ZZ => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", ZZ), !1))), Ta).then((ZZ => {
-         ZZ && (0, ya.d)()
-       }))), Ns ??= Promise.all([(0, Oa.g)(), (Va ??= QZ.e(0).then((() => QZ(65946))).then((ZZ => {
+       return ZV || (ZV = !0, (ex ??= Bh.e(3).then((() => Bh(65965))).then((hh => (Gx = hh, !0)), (hh => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", hh), !1))), ex).then((hh => {
+         hh && (0, kx.e)()
+       }))), vV ??= Promise.all([(0, Dx.e)(), (qx ??= Bh.e(0).then((() => Bh(65959))).then((hh => {
```

#### 265. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2030` → after: `L2030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2030) · [Before (L2030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2030)

```diff
-           codes: (0, Ua.D)(fZ, aZ + 1),
+           codes: (0, Fx.z)(bh, xh + 1),
```

#### 266. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2035` → after: `L2035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2035) · [Before (L2035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2035)

```diff
-       })), Va), (0, Gs.f)(), QZ.e(289).then((() => QZ(39836)))]).then((ZZ => {
+       })), qx), (0, xV.g)(), Bh.e(291).then((() => Bh(39790)))]).then((hh => {
```

#### 267. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2037` → after: `L2037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2037) · [Before (L2037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2037)

```diff
-         fZ.followBundledTextures(), ys = fZ, rs = QZ, (0, ya.d)()
+         bh.followBundledTextures(), kV = bh, OV = Bh, (0, kx.e)()
```

#### 268. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2045` → after: `L2045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2045) · [Before (L2045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2045)

```diff
-       return null !== (fZ = null === (QZ = (0, ss.i)()) || void 0 === QZ ? void 0 : QZ.textureUrl(ZZ)) && void 0 !== fZ ? fZ : ys.itemSpriteUrl(ZZ)
+       return null !== (bh = null === (Bh = (0, BV.j)()) || void 0 === Bh ? void 0 : Bh.textureUrl(hh)) && void 0 !== bh ? bh : kV.itemSpriteUrl(hh)
```

#### 269. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2050` → after: `L2050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2050) · [Before (L2050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2050)

```diff
-       return null !== (fZ = null === (QZ = (0, ss.i)()) || void 0 === QZ ? void 0 : QZ.textureUrl(ZZ)) && void 0 !== fZ ? fZ : null
+       return null !== (bh = null === (Bh = (0, BV.j)()) || void 0 === Bh ? void 0 : Bh.textureUrl(hh)) && void 0 !== bh ? bh : null
```

#### 270. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2055` → after: `L2055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2055) · [Before (L2055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2055)

```diff
-       return null !== (fZ = Ks(ZZ)) && void 0 !== fZ ? fZ : ys.blockTextureUrl(ZZ)
+       return null !== (bh = oV(hh)) && void 0 !== bh ? bh : kV.blockTextureUrl(hh)
```

#### 271. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2060` → after: `L2060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2060) · [Before (L2060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2060)

```diff
-       return null !== (fZ = (0, Oa.e)(ZZ)) && void 0 !== fZ ? fZ : ZZ
+       return null !== (bh = (0, Dx.b)(hh)) && void 0 !== bh ? bh : hh
```

#### 272. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2064` → after: `L2064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2064) · [Before (L2064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2064)

```diff
-       const fZ = (0, ss.i)();
+       const bh = (0, BV.j)();
```

#### 273. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2067` → after: `L2067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2067) · [Before (L2067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2067)

```diff
-         return null !== (fZ = null === (QZ = Ra) || void 0 === QZ ? void 0 : QZ.blockModelIconModels(ZZ)) && void 0 !== fZ ? fZ : [ZZ]
+         return null !== (bh = null === (Bh = Gx) || void 0 === Bh ? void 0 : Bh.blockModelIconModels(hh)) && void 0 !== bh ? bh : [hh]
```

#### 274. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2072` → after: `L2072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2072) · [Before (L2072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2072)

```diff
-       return void 0 !== (0, Pa.d)(ZZ) ? ZZ : /^[1-9][0-9]*$/.test(ZZ) ? (0, Pa.g)(Number(ZZ)) : void 0
+       return void 0 !== (0, gx.b)(hh) ? hh : /^[1-9][0-9]*$/.test(hh) ? (0, gx.d)(Number(hh)) : void 0
```

#### 275. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2079-L2080` → after: `L2079-L2080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2079-L2080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2079-L2080) · [Before (L2079-L2080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2079-L2080)

```diff
-         const fZ = (0, Oa.e)(ZZ.slice(5));
-         return null !== (QZ = void 0 === fZ ? null : Cs(fZ)) && void 0 !== QZ ? QZ : ys.notFoundUrl()
+         const bh = (0, Dx.b)(hh.slice(5));
+         return null !== (Bh = void 0 === bh ? null : nV(bh)) && void 0 !== Bh ? Bh : kV.notFoundUrl()
```

#### 276. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2082` → after: `L2082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2082) · [Before (L2082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2082)

```diff
-       return null !== (fZ = ys.particleUrl(ZZ)) && void 0 !== fZ ? fZ : ys.notFoundUrl()
+       return null !== (bh = kV.particleUrl(hh)) && void 0 !== bh ? bh : kV.notFoundUrl()
```

#### 277. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2090` → after: `L2090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2090) · [Before (L2090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2090)

```diff
-       return aZ ? "PaneBlock" : "StairsBlock" === ZZ ? ZZ : QZ ? "SlabBlock" : "CubeBlock"
+       return xh ? "PaneBlock" : "StairsBlock" === hh ? hh : Bh ? "SlabBlock" : "CubeBlock"
```

#### 278. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2101` → after: `L2101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2101) · [Before (L2101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2101)

```diff
-           const GZ = null !== (fZ = zs(QZ)) && void 0 !== fZ ? fZ : QZ,
+           const kh = null !== (bh = tV(Bh)) && void 0 !== bh ? bh : Bh,
```

#### 279. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2107` → after: `L2107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2107) · [Before (L2107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2107)

```diff
-             rZ = (0, Pa.d)(GZ),
+             Zh = (0, gx.b)(kh),
```

#### 280. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2110` → after: `L2110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2110) · [Before (L2110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2110)

```diff
-           const gZ = await as(),
+           const nh = await bV(),
```

#### 281. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2120` → after: `L2120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2120) · [Before (L2120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2120)

```diff
-                 return null !== (QZ = null !== (aZ = null !== (sZ = vs(ZZ)) && void 0 !== sZ ? sZ : null === fZ || void 0 === fZ ? void 0 : fZ.rotated[ZZ]) && void 0 !== aZ ? aZ : null === fZ || void 0 === fZ ? void 0 : fZ.animated[ZZ]) && void 0 !== QZ ? QZ : ys.notFoundUrl()
+                 return null !== (Bh = null !== (xh = null !== (Vh = WV(hh)) && void 0 !== Vh ? Vh : null === bh || void 0 === bh ? void 0 : bh.rotated[hh]) && void 0 !== xh ? xh : null === bh || void 0 === bh ? void 0 : bh.animated[hh]) && void 0 !== Bh ? Bh : kV.notFoundUrl()
```

#### 282. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2122` → after: `L2122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2122) · [Before (L2122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2122)

```diff
-               return null !== (fZ = null === gZ || void 0 === gZ ? void 0 : gZ.cell(ZZ, aZ)) && void 0 !== fZ ? fZ : aZ
+               return null !== (bh = null === nh || void 0 === nh ? void 0 : nh.cell(hh, xh)) && void 0 !== bh ? bh : xh
```

#### 283. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2130-L2132` → after: `L2130-L2132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2130-L2132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2130-L2132) · [Before (L2130-L2132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2130-L2132)

```diff
-             uZ = (0, ss.f)(),
-             qZ = 0 === uZ ? GZ : `${GZ}#${uZ}`;
-           return (await (0, Fa.e)()).drawBlockIconUrl(qZ, aZ, sZ, (() => vZ))
+             th = (0, BV.i)(),
+             fh = 0 === th ? kh : `${kh}#${th}`;
+           return (await (0, jx.d)()).drawBlockIconUrl(fh, xh, Vh, (() => Hh))
```

#### 284. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2141` → after: `L2141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2141) · [Before (L2141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2141)

```diff
-             url: null !== (QZ = null !== (sZ = null === (GZ = (0, ss.i)()) || void 0 === GZ ? void 0 : GZ.textureUrl(ZZ)) && void 0 !== sZ ? sZ : ys.ingameIconUrl(ZZ)) && void 0 !== QZ ? QZ : ys.notFoundUrl()
+             url: null !== (Bh = null !== (Vh = null === (kh = (0, BV.j)()) || void 0 === kh ? void 0 : kh.textureUrl(hh)) && void 0 !== Vh ? Vh : kV.ingameIconUrl(hh)) && void 0 !== Bh ? Bh : kV.notFoundUrl()
```

#### 285. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2147-L2149` → after: `L2147-L2149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2147-L2149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2147-L2149) · [Before (L2147-L2149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2147-L2149)

```diff
-           if (0 === (0, Pa.h)()) return (0, Ha.b)(), aZ.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(ZZ);
-           const pZ = null !== (fZ = zs(ZZ)) && void 0 !== fZ ? fZ : ZZ,
-             yZ = (0, Pa.d)(pZ),
+           if (0 === (0, gx.e)()) return (0, Nx.b)(), xh.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(hh);
+           const Oh = null !== (bh = tV(hh)) && void 0 !== bh ? bh : hh,
+             vh = (0, gx.b)(Oh),
```

#### 286. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2156` → after: `L2156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2156) · [Before (L2156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2156)

```diff
-             return null !== (fZ = Cs(us(ZZ))) && void 0 !== fZ ? fZ : ys.notFoundUrl()
+             return null !== (bh = nV(TV(hh))) && void 0 !== bh ? bh : kV.notFoundUrl()
```

#### 287. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2171` → after: `L2171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2171) · [Before (L2171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2171)

```diff
-             const fZ = null !== (gZ = (0, Xa.i)(ZZ)) && void 0 !== gZ ? gZ : (0, Xa.i)(pZ);
+             const bh = null !== (nh = (0, dx.g)(hh)) && void 0 !== nh ? nh : (0, dx.g)(Oh);
```

#### 288. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2195` → after: `L2228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2228) · [Before (L2195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2195)

```diff
-           setChunkAddDistance: Na.m,
+           setChunkAddDistance: vx.j,
```

#### 289. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2202-L2203` → after: `L2235-L2236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2235-L2236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2235-L2236) · [Before (L2202-L2203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2202-L2203)

```diff
-           DW: Na.f,
-           drawCallStats: ga.k,
+           eC: vx.g,
+           drawCallStats: Zx.h,
```

#### 290. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2206` → after: `L2239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2239) · [Before (L2206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2206)

```diff
-       }), (0, ya.d)(), Is(), (0, Ff.isWebKit)() || (0, ra.o)(), ha || (ha = !0, IZ.l.subscribe("gameJoined", (() => {
+       }), (0, kx.e)(), RV(), (0, jb.isWebKit)() || (0, Ox.w)(), fx || (fx = !0, oh.i.subscribe("gameJoined", (() => {
```

#### 291. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2214` → after: `L2247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2247) · [Before (L2214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2214)

```diff
-       })), IZ.l.subscribe("gamePlayable", (() => {
+       })), oh.i.subscribe("gamePlayable", (() => {
```

#### 292. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2218` → after: `L2251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2251) · [Before (L2218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2218)

```diff
-       })))
+       }))), iV()
```

#### 293. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2220-L2221` → after: `L2253-L2254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2253-L2254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2253-L2254) · [Before (L2220-L2221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2220-L2221)

```diff
-     var As = QZ(461),
-       Ws = QZ(44904);
+     var LV = Bh(402),
+       pV = Bh(44842);
```

#### 294. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2228` → after: `L2261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2261) · [Before (L2228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2228)

```diff
-       return null === ZZ.amount || 1 === ZZ.amount ? ZZ.name : `${ZZ.amount} ${ZZ.name}`
+       return null === hh.amount || 1 === hh.amount ? hh.name : `${hh.amount} ${hh.name}`
```

#### 295. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2230` → after: `L2263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2263) · [Before (L2230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2230)

```diff
-     var es = QZ(44519);
+     var JV = Bh(44446);
```

#### 296. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2234` → after: `L2267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2267) · [Before (L2234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2234)

```diff
-       if (!ZZ) return es.g;
+       if (!hh) return JV.i;
```

#### 297. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2243-L2245` → after: `L2276-L2278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2276-L2278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2276-L2278) · [Before (L2243-L2245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2243-L2245)

```diff
-         null !== ZZ.game && fZ.push(`Game: ${ZZ.game}.`);
-         const QZ = null === ZZ.health ? "" : `, health ${Math.round(ZZ.health)}${null===ZZ.maxHealth?"":` of ${Math.round(ZZ.maxHealth)}`}`;
-         fZ.push(`The player (the creator) stands at ${Ss(ZZ.position)}${QZ}, ${ZZ.creative?"in":"not in"} creative mode.`);
+         null !== hh.game && bh.push(`Game: ${hh.game}.`);
+         const Bh = null === hh.health ? "" : `, health ${Math.round(hh.health)}${null===hh.maxHealth?"":` of ${Math.round(hh.maxHealth)}`}`;
+         bh.push(`The player (the creator) stands at ${dV(hh.position)}${Bh}, ${hh.creative?"in":"not in"} creative mode.`);
```

#### 298. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2247-L2249` → after: `L2280-L2282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2280-L2282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2280-L2282) · [Before (L2247-L2249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2247-L2249)

```diff
-         fZ.push(aZ ? `Holding (slot ${ZZ.heldSlot}): ${Ls(aZ)}.` : `Holding nothing (slot ${ZZ.heldSlot} is empty).`);
-         const sZ = ZZ.slots.flatMap(((ZZ, fZ) => ZZ ? [`slot ${fZ}: ${Ls(ZZ)}`] : []));
-         fZ.push(sZ.length > 0 ? `Inventory: ${sZ.join(", ")}.` : "Inventory: empty.");
+         bh.push(xh ? `Holding (slot ${hh.heldSlot}): ${IV(xh)}.` : `Holding nothing (slot ${hh.heldSlot} is empty).`);
+         const Vh = hh.slots.flatMap(((hh, bh) => hh ? [`slot ${bh}: ${IV(hh)}`] : []));
+         bh.push(Vh.length > 0 ? `Inventory: ${Vh.join(", ")}.` : "Inventory: empty.");
```

#### 299. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2256` → after: `L2289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2289) · [Before (L2256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2256)

```diff
-             const QZ = "player" === ZZ.kind ? `player "${ZZ.name||"?"}"` : ZZ.name && ZZ.name !== ZZ.kind ? `${ZZ.kind} "${ZZ.name}"` : ZZ.kind,
+             const Bh = "player" === hh.kind ? `player "${hh.name||"?"}"` : hh.name && hh.name !== hh.kind ? `${hh.kind} "${hh.name}"` : hh.kind,
```

#### 300. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2258` → after: `L2291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2291) · [Before (L2258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2258)

```diff
-             fZ.push(`- ${QZ} at ${Ss(ZZ.position)}, ${aZ} block${1===aZ?"":"s"} away`)
+             bh.push(`- ${Bh} at ${dV(hh.position)}, ${xh} block${1===xh?"":"s"} away`)
```

#### 301. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2260` → after: `L2293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2293) · [Before (L2260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2260)

```diff
-           pZ.length > 20 && fZ.push(`- and ${pZ.length-20} more further away`)
+           Oh.length > 20 && bh.push(`- and ${Oh.length-20} more further away`)
```

#### 302. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2262` → after: `L2295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2295) · [Before (L2262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2262)

```diff
-         return ZZ.droppedItems > 0 && fZ.push(`${ZZ.droppedItems} dropped item${1===ZZ.droppedItems?" is":"s are"} on the ground nearby.`), fZ.join("\n")
+         return hh.droppedItems > 0 && bh.push(`${hh.droppedItems} dropped item${1===hh.droppedItems?" is":"s are"} on the ground nearby.`), bh.join("\n")
```

#### 303. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2264` → after: `L2297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2297) · [Before (L2264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2264)

```diff
-         game: null !== (fZ = (0, xf.e)().gameNameWithVariation) && void 0 !== fZ ? fZ : null,
+         game: null !== (bh = (0, rb.c)().gameNameWithVariation) && void 0 !== bh ? bh : null,
```

#### 304. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2266-L2267` → after: `L2299-L2300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2299-L2300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2299-L2300) · [Before (L2266-L2267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2266-L2267)

```diff
-         health: null !== (QZ = NZ.c.get("_health")) && void 0 !== QZ ? QZ : null,
-         maxHealth: null !== (aZ = NZ.c.get("_totalMaxHealth")) && void 0 !== aZ ? aZ : null,
+         health: null !== (Bh = Rh.c.get("_health")) && void 0 !== Bh ? Bh : null,
+         maxHealth: null !== (xh = Rh.c.get("_totalMaxHealth")) && void 0 !== xh ? xh : null,
```

#### 305. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2286-L2287` → after: `L2319-L2320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2319-L2320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2319-L2320) · [Before (L2286-L2287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2286-L2287)

```diff
-           const ZZ = fZ.eW(fZ.localId);
-           return null !== ZZ && void 0 !== ZZ && ZZ.every(Number.isFinite) ? ZZ : null
+           const hh = bh.mC(bh.localId);
+           return null !== hh && void 0 !== hh && hh.every(Number.isFinite) ? hh : null
```

#### 306. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2289` → after: `L2322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2322) · [Before (L2289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2289)

```diff
-         chunkBlocks: ZZ => QZ.isLoaded(ZZ[0], ZZ[1], ZZ[2]) ? (ZZ, fZ, aZ) => QZ.ZI(ZZ, fZ, aZ) : null,
+         chunkBlocks: hh => Bh.isLoaded(hh[0], hh[1], hh[2]) ? (hh, bh, xh) => Bh.iZ(hh, bh, xh) : null,
```

#### 307. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2305-L2307` → after: `L2338-L2340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2338-L2340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2338-L2340) · [Before (L2305-L2307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2305-L2307)

```diff
-             if (null === GZ || fZ.isLocal(pZ) || yZ >>> dZ.c !== dZ.q.Lifeform) continue;
-             const rZ = fZ.eW(pZ),
-               NZ = As.h[yZ & dZ.e];
+             if (null === kh || bh.isLocal(Oh) || vh >>> Sh.c !== Sh.o.Lifeform) continue;
+             const Zh = bh.mC(Oh),
+               Rh = LV.h[vh & Sh.f];
```

#### 308. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2310` → after: `L2343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2343) · [Before (L2310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2310)

```diff
-               name: null !== (aZ = ZZ.clientApi.getEntityName(GZ)) && void 0 !== aZ ? aZ : null,
+               name: null !== (xh = hh.clientApi.getEntityName(kh)) && void 0 !== xh ? xh : null,
```

#### 309. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2318` → after: `L2351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2351) · [Before (L2318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2318)

```diff
-           for (let QZ = 0; QZ < fZ.idStr.length; QZ++) null !== fZ.idStr[QZ] && fZ.kinds[QZ] >>> dZ.c === dZ.q.Item && ZZ++;
+           for (let Bh = 0; Bh < bh.idStr.length; Bh++) null !== bh.idStr[Bh] && bh.kinds[Bh] >>> Sh.c === Sh.o.Item && hh++;
```

#### 310. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2328-L2329` → after: `L2361-L2362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2361-L2362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2361-L2362) · [Before (L2328-L2329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2328-L2329)

```diff
-           const aZ = XZ.h.IC,
-             sZ = (0, Ws.k)(null !== fZ && void 0 !== fZ ? fZ : QZ, aZ),
+           const xh = Jh.l.KW,
+             Vh = (0, pV.f)(null !== bh && void 0 !== bh ? bh : Bh, xh),
```

#### 311. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2331` → after: `L2364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2364) · [Before (L2331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2331)

```diff
-           return GZ ? (0, Ws.e)(sZ, aZ, ((fZ, QZ, aZ) => {
+           return kh ? (0, pV.b)(Vh, xh, ((bh, Bh, xh) => {
```

#### 312. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2334` → after: `L2367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2367) · [Before (L2334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2334)

```diff
-           }), QZ) : `The chunk from ${sZ.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${QZ.map(Math.floor).join(" ")}.`
+           }), Bh) : `The chunk from ${Vh.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${Bh.map(Math.floor).join(" ")}.`
```

#### 313. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2345` → after: `L2378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2378) · [Before (L2345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2345)

```diff
-             return null !== (fZ = null === (QZ = ZZ.runtime()) || void 0 === QZ ? void 0 : QZ.currentViewer) && void 0 !== fZ ? fZ : null
+             return null !== (bh = null === (Bh = hh.runtime()) || void 0 === Bh ? void 0 : Bh.currentViewer) && void 0 !== bh ? bh : null
```

#### 314. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2367` → after: `L2400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2400) · [Before (L2367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2367)

```diff
-             fZ && QZ && fZ.seek(Math.max(0, Math.min(QZ.totalTicks - 1, QZ.oC + ZZ * cZ.Ud)))
+             bh && Bh && bh.seek(Math.max(0, Math.min(Bh.totalTicks - 1, Bh.pW + hh * Ch.Id)))
```

#### 315. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2373-L2374` → after: `L2406-L2407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2406-L2407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2406-L2407) · [Before (L2373-L2374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2373-L2374)

```diff
-                 QZ = null !== (ZZ = null === fZ || void 0 === fZ ? void 0 : fZ.view) && void 0 !== ZZ ? ZZ : null;
-               return null === fZ || null === QZ || QZ.state === cZ.Hd.None ? (yZ = null, null) : (yZ = (0, CZ.o)(yZ, {
+                 Bh = null !== (hh = null === bh || void 0 === bh ? void 0 : bh.view) && void 0 !== hh ? hh : null;
+               return null === bh || null === Bh || Bh.state === Ch.yd.None ? (vh = null, null) : (vh = (0, Wh.k)(vh, {
```

#### 316. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2376` → after: `L2409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2409) · [Before (L2376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2376)

```diff
-                 oC: QZ.oC,
+                 pW: Bh.pW,
```

#### 317. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2378-L2379` → after: `L2411-L2412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2411-L2412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2411-L2412) · [Before (L2378-L2379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2378-L2379)

```diff
-                 YC: cZ.Ud,
-                 playing: QZ.state === cZ.Hd.Playing,
+                 UW: Ch.Id,
+                 playing: Bh.state === Ch.yd.Playing,
```

#### 318. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2388-L2389` → after: `L2421-L2422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2421-L2422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2421-L2422) · [Before (L2388-L2389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2388-L2389)

```diff
-                 QZ = null !== (ZZ = null === fZ || void 0 === fZ ? void 0 : fZ.view) && void 0 !== ZZ ? ZZ : null;
-               return null === fZ || null === QZ || QZ.state === cZ.Hd.None ? (rZ = null, null) : (rZ = (0, CZ.o)(rZ, {
+                 Bh = null !== (hh = null === bh || void 0 === bh ? void 0 : bh.view) && void 0 !== hh ? hh : null;
+               return null === bh || null === Bh || Bh.state === Ch.yd.None ? (Zh = null, null) : (Zh = (0, Wh.k)(Zh, {
```

#### 319. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2399` → after: `L2432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2432) · [Before (L2399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2399)

```diff
-               return null !== (fZ = null === (QZ = ZZ.runtime()) || void 0 === QZ ? void 0 : QZ.recorder.current) && void 0 !== fZ ? fZ : XQ.c.states.replayRecorder.current()
+               return null !== (bh = null === (Bh = hh.runtime()) || void 0 === Bh ? void 0 : Bh.recorder.current) && void 0 !== bh ? bh : dB.e.states.replayRecorder.current()
```

#### 320. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2403` → after: `L2436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2436) · [Before (L2403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2403)

```diff
-               watch: ZZ => (0, IZ.p)("replayViewer|videoExportChanged", (() => {
+               watch: hh => (0, oh.m)("replayViewer|videoExportChanged", (() => {
```

#### 321. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2417` → after: `L2450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2450) · [Before (L2417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2417)

```diff
-             !0 === (null === (aZ = pZ()) || void 0 === aZ ? void 0 : aZ.isOpen) && Promise.all([QZ.e(138), QZ.e(93)]).then((() => QZ(65932))).then((QZ => {
+             !0 === (null === (xh = Oh()) || void 0 === xh ? void 0 : xh.isOpen) && Promise.all([Bh.e(139), Bh.e(94)]).then((() => Bh(65947))).then((Bh => {
```

#### 322. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2425` → after: `L2458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2458) · [Before (L2425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2425)

```diff
-                   return null !== (fZ = null === (QZ = ZZ.canvas) || void 0 === QZ ? void 0 : QZ.call(ZZ)) && void 0 !== fZ ? fZ : null
+                   return null !== (bh = null === (Bh = hh.canvas) || void 0 === Bh ? void 0 : Bh.call(hh)) && void 0 !== bh ? bh : null
```

#### 323. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2452` → after: `L2485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2485) · [Before (L2452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2452)

```diff
-                   null !== fZ && void 0 !== fZ && fZ.view && fZ.setSpeed((0, LQ.g)(fZ.view.speed, "replaySpeedUp" === ZZ ? "up" : "down"));
+                   null !== bh && void 0 !== bh && bh.view && bh.setSpeed((0, QB.i)(bh.view.speed, "replaySpeedUp" === hh ? "up" : "down"));
```

#### 324. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2465` → after: `L2498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2498) · [Before (L2465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2465)

```diff
-                 oC: QZ,
+                 pW: Bh,
```

#### 325. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2514` → after: `L2547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2547) · [Before (L2514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2514)

```diff
-                 QZ.e(165).then((() => QZ(42725))).then((fZ => {
+                 Bh.e(166).then((() => Bh(42699))).then((bh => {
```

#### 326. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2545` → after: `L2578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2578) · [Before (L2545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2545)

```diff
-               (0, Lf.h)(fZ) && (null === (QZ = ZZ.runtime()) || void 0 === QZ || QZ.recorder.viewerShown(fZ))
+               (0, Lb.e)(bh) && (null === (Bh = hh.runtime()) || void 0 === Bh || Bh.recorder.viewerShown(bh))
```

#### 327. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2551` → after: `L2584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2584) · [Before (L2551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2551)

```diff
-                 lQ: sZ,
+                 Vx: Vh,
```

#### 328. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2553` → after: `L2586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2586) · [Before (L2553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2553)

```diff
-                 xQ: pZ
+                 kx: Oh
```

#### 329. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2581` → after: `L2614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2614) · [Before (L2581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2581)

```diff
-               aZ = null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.view) && void 0 !== fZ ? fZ : null;
+               xh = null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.view) && void 0 !== bh ? bh : null;
```

#### 330. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2584` → after: `L2617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2617) · [Before (L2584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2584)

```diff
-             })(ZZ) : EQ.has(ZZ) ? hZ.replayAction(ZZ) : "replayPlayPause" === ZZ ? QZ && aZ && aZ.state !== cZ.Hd.None && hZ.setReplayPlaying(aZ.state !== cZ.Hd.Playing) : "replayChangeCameraMode" === ZZ ? null === QZ || void 0 === QZ || QZ.cycleCameraMode() : "replayExit" === ZZ … [truncated]
+             })(hh) : JB.has(hh) ? Kh.replayAction(hh) : "replayPlayPause" === hh ? Bh && xh && xh.state !== Ch.yd.None && Kh.setReplayPlaying(xh.state !== Ch.yd.Playing) : "replayChangeCameraMode" === hh ? null === Bh || void 0 === Bh || Bh.cycleCameraMode() : "replayExit" === hh … [truncated]
```

#### 331. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2594` → after: `L2627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2627) · [Before (L2594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2594)

```diff
-               return !0 !== (null === (fZ = pZ()) || void 0 === fZ ? void 0 : fZ.isOpen) ? null : null !== (QZ = null === (aZ = ZZ.cameraView) || void 0 === aZ ? void 0 : aZ.call(ZZ)) && void 0 !== QZ ? QZ : null
+               return !0 !== (null === (bh = Oh()) || void 0 === bh ? void 0 : bh.isOpen) ? null : null !== (Bh = null === (xh = hh.cameraView) || void 0 === xh ? void 0 : xh.call(hh)) && void 0 !== Bh ? Bh : null
```

#### 332. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2605` → after: `L2638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2638) · [Before (L2605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2605)

```diff
-               QZ !== nZ && (nZ = QZ, IZ.l.jI("connectedGameChanged")), fZ.fire()
+               Bh !== wh && (wh = Bh, oh.i.OW("connectedGameChanged")), bh.fire()
```

#### 333. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2614-L2615` → after: `L2647-L2648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2647-L2648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2647-L2648) · [Before (L2614-L2615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2614-L2615)

```diff
-                   return void((0, Lf.d)() || hZ.saveClip())
-               }(0, eQ.d)() || ("replayViewerOpen" !== ZZ ? ZZ.startsWith("replay") && ((0, Lf.d)() || !0 === (null === (fZ = pZ()) || void 0 === fZ ? void 0 : fZ.inPlayback)) && oZ(ZZ) : qZ("toggle"))
+                   return void((0, Lb.c)() || Kh.saveClip())
+               }(0, LB.d)() || ("replayViewerOpen" !== hh ? hh.startsWith("replay") && ((0, Lb.c)() || !0 === (null === (bh = Oh()) || void 0 === bh ? void 0 : bh.inPlayback)) && mh(hh) : fh("toggle"))
```

#### 334. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2620` → after: `L2653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2653) · [Before (L2620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2620)

```diff
-         runtime: sZ.r,
+         runtime: Vh.s,
```

#### 335. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2633` → after: `L2666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2666) · [Before (L2633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2633)

```diff
-           return null !== (ZZ = null === (fZ = (QZ = (0, GZ.N)()).canvas) || void 0 === fZ ? void 0 : fZ.call(QZ)) && void 0 !== ZZ ? ZZ : null
+           return null !== (hh = null === (bh = (Bh = (0, kh.B)()).canvas) || void 0 === bh ? void 0 : bh.call(Bh)) && void 0 !== hh ? hh : null
```

#### 336. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2635` → after: `L2668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2668) · [Before (L2635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2635)

```diff
-         freecam: sZ.n
+         freecam: Vh.p
```

#### 337. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2640` → after: `L2673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2673) · [Before (L2640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2640)

```diff
-           ...Af.i,
+           ...ib.k,
```

#### 338. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2648-L2649` → after: `L2680-L2682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2680-L2682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2680-L2682) · [Before (L2648-L2649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2648-L2649)

```diff
-           ...Af.e,
-           ...UZ.e,
+           ...ph,
+           ...ib.g,
+           ...qh.d,
```

#### 339. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2653` → after: `L2686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2686) · [Before (L2653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2653)

```diff
-           ...PZ.j
+           ...sh.g
```

#### 340. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2659` → after: `L2692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2692) · [Before (L2659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2659)

```diff
-           ...Af.b,
+           ...ib.d,
```

#### 341. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2671` → after: `L2704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2704) · [Before (L2671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2671)

```diff
-           ...Af.g,
+           ...ib.j,
```

#### 342. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2677` → after: `L2710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2710) · [Before (L2677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2677)

```diff
-           ...Za.i,
+           ...EB.j,
```

#### 343. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2687-L2691` → after: `L2720-L2724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2720-L2724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2720-L2724) · [Before (L2687-L2691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2687-L2691)

```diff
-       (0, yZ.f)(SZ.o), (0, sZ.u)(Es.feed), (0, UZ.f)(), JQ(), lQ || (lQ = !0, (0, SZ.n)(YZ.n, (ZZ => {
-         const fZ = (0, FZ.g)(YZ.n, ZZ);
-         (0, FZ.d)(fZ) && IZ.l.jI("showShopFromServer", {
-           toggle: fZ.yf,
-           rf: fZ.rf
+       (0, vh.d)(Lh.j), (0, Vh.v)(gV.feed), (0, qh.h)(), mB(), PB || (PB = !0, (0, Lh.f)(jh.o, (hh => {
+         const bh = (0, Gh.c)(jh.o, hh);
+         (0, Gh.b)(bh) && oh.i.OW("showShopFromServer", {
+           toggle: bh.nh,
+           Wh: bh.Wh
```

#### 344. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2693-L2698` → after: `L2726-L2731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2726-L2731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2726-L2731) · [Before (L2693-L2698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2693-L2698)

```diff
-       })), (0, SZ.n)(JZ.Nc.OverShopInfo, (ZZ => {
-         const fZ = (0, FZ.i)(ZZ);
-         (0, FZ.d)(fZ) && IZ.l.jI("overShopInfo", fZ.info, !0)
-       })), (0, SZ.n)(JZ.Nc.ShowShopTutorial, (() => {
-         IZ.l.jI("showShopTutorial", null, !0)
-       }))), OQ || (OQ = !0, (0, SZ.g)((() => {
+       })), (0, Lh.f)(lh.Mc.OverShopInfo, (hh => {
+         const bh = (0, Gh.f)(hh);
+         (0, Gh.b)(bh) && oh.i.OW("overShopInfo", bh.info, !0)
+       })), (0, Lh.f)(lh.Mc.ShowShopTutorial, (() => {
+         oh.i.OW("showShopTutorial", null, !0)
+       }))), DB || (DB = !0, (0, Lh.d)((() => {
```

#### 345. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2700-L2707` → after: `L2733-L2740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2733-L2740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2733-L2740) · [Before (L2700-L2707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2700-L2707)

```diff
-         (0, kQ.resetLeaveEvents)(), null === (ZZ = FQ) || void 0 === ZZ || ZZ(), FQ = (0, SZ.c)() ? (0, DQ.onVisitSessionGameServerConnected)(SZ.c) : null, (0, SZ.c)() || IZ.l.QJ()
-       })), (0, SZ.n)(JZ.Nc.SetCookie, (ZZ => {
-         const fZ = (0, FZ.i)(ZZ),
-           QZ = (0, xf.e)().gameNameWithVariation;
-         (0, FZ.d)(fZ) && "string" === typeof fZ.key && null !== QZ && (0, VQ.setCookie)(QZ, fZ.key, fZ.value)
-       })), (0, SZ.n)(JZ.Nc.LeaveValues, (ZZ => {
-         const fZ = (0, FZ.i)(ZZ);
-         if ((0, FZ.d)(fZ) && "string" === typeof fZ.leaveEventType) {
+         (0, sB.resetLeaveEvents)(), null === (hh = jB) || void 0 === hh || hh(), jB = (0, Lh.b)() ? (0, zB.u)(Lh.b) : null, (0, Lh.b)() || oh.i.iK()
+       })), (0, Lh.f)(lh.Mc.SetCookie, (hh => {
+         const bh = (0, Gh.f)(hh),
+           Bh = (0, rb.c)().gameNameWithVariation;
+         (0, Gh.b)(bh) && "string" === typeof bh.key && null !== Bh && (0, qB.setCookie)(Bh, bh.key, bh.value)
+       })), (0, Lh.f)(lh.Mc.LeaveValues, (hh => {
+         const bh = (0, Gh.f)(hh);
+         if ((0, Gh.b)(bh) && "string" === typeof bh.leaveEventType) {
```

#### 346. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2721-L2723` → after: `L2754-L2756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2754-L2756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2754-L2756) · [Before (L2721-L2723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2721-L2723)

```diff
-       })), (0, SZ.n)(JZ.Nc.CustomAnalyticsEvent, (ZZ => {
-         const fZ = (0, FZ.i)(ZZ);
-         if ((0, FZ.d)(fZ) && "string" === typeof fZ.cat1) {
+       })), (0, Lh.f)(lh.Mc.CustomAnalyticsEvent, (hh => {
+         const bh = (0, Gh.f)(hh);
+         if ((0, Gh.b)(bh) && "string" === typeof bh.cat1) {
```

#### 347. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2737-L2739` → after: `L2770-L2772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2770-L2772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2770-L2772) · [Before (L2737-L2739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2737-L2739)

```diff
-       })), (0, SZ.n)(JZ.Nc.ProgressionEvent, (ZZ => {
-         const fZ = (0, FZ.i)(ZZ);
-         if ((0, FZ.d)(fZ)) {
+       })), (0, Lh.f)(lh.Mc.ProgressionEvent, (hh => {
+         const bh = (0, Gh.f)(hh);
+         if ((0, Gh.b)(bh)) {
```

#### 348. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2755-L2757` → after: `L2788-L2790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2788-L2790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2788-L2790) · [Before (L2755-L2757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2755-L2757)

```diff
-       })), (0, SZ.n)(JZ.Nc.ResourceEvent, (ZZ => {
-         const fZ = (0, FZ.i)(ZZ);
-         if ((0, FZ.d)(fZ)) {
+       })), (0, Lh.f)(lh.Mc.ResourceEvent, (hh => {
+         const bh = (0, Gh.f)(hh);
+         if ((0, Gh.b)(bh)) {
```

#### 349. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2773-L2775` → after: `L2806-L2808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2806-L2808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2806-L2808) · [Before (L2773-L2775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2773-L2775)

```diff
-       })), (0, SZ.n)(JZ.Nc.LeaderboardResponse, (ZZ => {
-         const fZ = (0, FZ.i)(ZZ);
-         if ((0, FZ.d)(fZ)) {
+       })), (0, Lh.f)(lh.Mc.LeaderboardResponse, (hh => {
+         const bh = (0, Gh.f)(hh);
+         if ((0, Gh.b)(bh)) {
```

#### 350. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2782` → after: `L2815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2815) · [Before (L2782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2782)

```diff
-           IZ.l.jI("leaderboardResponse", {
+           oh.i.OW("leaderboardResponse", {
```

#### 351. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2789-L2798` → after: `L2822-L2831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2822-L2831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2822-L2831) · [Before (L2789-L2798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2789-L2798)

```diff
-       })), (0, SZ.n)(YZ.w, (ZZ => {
-         const fZ = (0, FZ.g)(YZ.w, ZZ);
-         "string" === typeof fZ && (0, YQ.d)(ZZ.conn, fZ)
-       })), (0, SZ.n)(YZ.z, (ZZ => {
-         const fZ = (0, FZ.g)(YZ.z, ZZ);
-         "string" === typeof fZ && console.error(`[logErrorToConsole]: ${fZ}`)
-       }))), lZ(), (0, Za.b)(), jf || (jf = !0, (0, SZ.n)(YZ.d, (ZZ => {
-         const fZ = (0, FZ.g)(YZ.d, ZZ);
-         void 0 !== fZ && (0, wf.v)(fZ)
-       }))), rQ(), Df(), sf || (sf = !0, (0, GZ.t)(Gf)), aZ.gameBridge.attach(ts), bs()
+       })), (0, Lh.f)(jh.x, (hh => {
+         const bh = (0, Gh.c)(jh.x, hh);
+         "string" === typeof bh && (0, cB.b)(hh.conn, bh)
+       })), (0, Lh.f)(jh.y, (hh => {
+         const bh = (0, Gh.c)(jh.y, hh);
+         "string" === typeof bh && console.error(`[logErrorToConsole]: ${bh}`)
+       }))), Uh(), (0, EB.d)(), Ab || (Ab = !0, (0, Lh.f)(jh.i, (hh => {
+         const bh = (0, Gh.c)(jh.i, hh);
+         void 0 !== bh && (0, Ub.w)(bh)
+       }))), OB(), zb(), Vb || (Vb = !0, (0, kh.p)(kb)), xh.gameBridge.attach(FV), QV()
```

#### 352. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2801` → after: `L2834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2834) · [Before (L2801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2801)

```diff
-   42237: (ZZ, fZ, QZ) => {
+   42189: (hh, bh, Bh) => {
```

#### 353. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2804` → after: `L2837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2837) · [Before (L2804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2804)

```diff
-       f: () => yZ
+       g: () => vh
```

#### 354. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2806` → after: `L2839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2839) · [Before (L2806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2806)

```diff
-     var aZ = QZ(42244);
+     var xh = Bh(42191);
```

#### 355. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2811` → after: `L2844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2844) · [Before (L2811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2811)

```diff
-       return sZ ??= QZ.e(86).then((() => QZ(45146))).catch((ZZ => {
+       return Vh ??= Bh.e(87).then((() => Bh(45051))).catch((hh => {
```

#### 356. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2817` → after: `L2850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2850) · [Before (L2817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2817)

```diff
-       return GZ ??= Promise.all([pZ(), (0, aZ.h)()]).then((ZZ => {
+       return kh ??= Promise.all([Oh(), (0, xh.f)()]).then((hh => {
```

#### 357. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2825` → after: `L2858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2858) · [Before (L2825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2825)

```diff
-   10258: (ZZ, fZ, QZ) => {
+   10281: (hh, bh, Bh) => {
```

#### 358. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2838` → after: `L2871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2871) · [Before (L2838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2838)

```diff
-       i: () => aZ
+       g: () => xh
```

#### 359. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2866` → after: `L2899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2899) · [Before (L2866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2866)

```diff
-   43037: (ZZ, fZ, QZ) => {
+   42960: (hh, bh, Bh) => {
```

#### 360. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2871-L2872` → after: `L2905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2905) · [Before (L2871-L2872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2871-L2872)

```diff
-       j: () => yZ,
-       l: () => rZ
+       i: () => Zh
```

#### 361. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2874` → after: `L2907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2907) · [Before (L2874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2874)

```diff
-     var aZ = QZ(764);
+     var xh = Bh(747);
```

#### 362. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2883` → after: `L2916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2916) · [Before (L2883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2883)

```diff
-       return (0, aZ.B)(fZ) ? {
+       return (0, xh.I)(bh) ? {
```

#### 363. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2888` → after: `L2921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2921) · [Before (L2888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2888)

```diff
-   10393: (ZZ, fZ, QZ) => {
+   10438: (hh, bh, Bh) => {
```

#### 364. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2890` → after: `L2923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L2923) · [Before (L2890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L2890)

```diff
-       b: () => aZ
+       c: () => xh
```

#### 365. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3052` → after: `L3085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR3085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L3085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L3085) · [Before (L3052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L3052)

```diff
-   39848: (ZZ, fZ, QZ) => {
+   39803: (hh, bh, Bh) => {
```

#### 366. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3054` → after: `L3087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR3087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L3087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L3087) · [Before (L3054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L3054)

```diff
-       d: () => aZ,
+       c: () => xh,
```

#### 367. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3060` → after: `L3093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR3093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L3093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L3093) · [Before (L3060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L3060)

```diff
-   8407: (ZZ, fZ, QZ) => {
+   8430: (hh, bh, Bh) => {
```

#### 368. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3062` → after: `L3095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR3095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L3095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playGameSources.js#L3095) · [Before (L3062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playGameSources.js#L3062)

```diff
-       b: () => aZ
+       e: () => xh
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/playerCountDebug.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/playerCountDebug.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a)

#### 1. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L1-L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playerCountDebug.js#L1-L2) · [Before (L1-L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playerCountDebug.js#L1-L2)

```diff
- export const id = 65;
- export const ids = [65];
+ export const id = 66;
+ export const ids = [66];
```

#### 2. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playerCountDebug.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playerCountDebug.js#L4)

```diff
-   55937: (ZZ, fZ, QZ) => {
+   56053: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playerCountDebug.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playerCountDebug.js#L8)

```diff
-     var aZ = QZ(44857),
+     var xh = Bh(44799),
```

#### 4. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playerCountDebug.js#L14) · [Before (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playerCountDebug.js#L14)

```diff
-       pZ || (pZ = !0, (0, aZ.b)((ZZ => {
+       Oh || (Oh = !0, (0, xh.d)((hh => {
```

#### 5. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playerCountDebug.js#L21) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playerCountDebug.js#L21)

```diff
-       0 !== ZZ && ZZ !== GZ && (GZ = ZZ, (0, sZ.i)("playercount", `players ${ZZ}`))
+       0 !== hh && hh !== kh && (kh = hh, (0, Vh.h)("playercount", `players ${hh}`))
```

#### 6. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playerCountDebug.js#L24) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playerCountDebug.js#L24)

```diff
-   44857: (ZZ, fZ, QZ) => {
+   44799: (hh, bh, Bh) => {
```

#### 7. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playerCountDebug.js#L26) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playerCountDebug.js#L26)

```diff
-       b: () => CZ,
+       d: () => Wh,
```

#### 8. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playerCountDebug.js#L28) · [Before (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playerCountDebug.js#L28)

```diff
-       g: () => gZ
+       h: () => nh
```

#### 9. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L30-L34` → after: `L30-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L30-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playerCountDebug.js#L30-L34) · [Before (L30-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playerCountDebug.js#L30-L34)

```diff
-     var aZ = QZ(2645),
-       sZ = QZ(1610),
-       GZ = QZ(44476),
-       pZ = QZ(44481),
-       yZ = QZ(44501);
+     var xh = Bh(2647),
+       Vh = Bh(1587),
+       kh = Bh(44411),
+       Oh = Bh(44414),
+       vh = Bh(44431);
```

#### 10. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L45-L46` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playerCountDebug.js#L45-L46) · [Before (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playerCountDebug.js#L45-L46)

```diff
-         for (const aZ of ZZ.Ms) {
-           let ZZ = this.members.get(aZ.Xs);
+         for (const xh of hh.WO) {
+           let hh = this.members.get(xh.HO);
```

#### 11. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L50-L51` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playerCountDebug.js#L50-L51) · [Before (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playerCountDebug.js#L50-L51)

```diff
-             }, this.members.set(aZ.Xs, ZZ), fZ.added.push(aZ.Xs)), null !== aZ.ds && (ZZ.name = aZ.ds), null !== aZ.Es || aZ.Hs.length > 0) {
-             const QZ = null === aZ.Es ? {} : JSON.parse(aZ.Es);
+             }, this.members.set(xh.HO, hh), bh.added.push(xh.HO)), null !== xh.tO && (hh.name = xh.tO), null !== xh.fO || xh.XO.length > 0) {
+             const Bh = null === xh.fO ? {} : JSON.parse(xh.fO);
```

#### 12. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playerCountDebug.js#L53) · [Before (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playerCountDebug.js#L53)

```diff
-             for (const fZ of aZ.Hs) delete ZZ.settings[fZ], QZ[fZ] = void 0;
+             for (const bh of xh.XO) delete hh.settings[bh], Bh[bh] = void 0;
```

#### 13. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L55` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playerCountDebug.js#L55) · [Before (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playerCountDebug.js#L55)

```diff
-               playerId: aZ.Xs,
+               playerId: xh.HO,
```

#### 14. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playerCountDebug.js#L60) · [Before (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playerCountDebug.js#L60)

```diff
-         for (const aZ of ZZ.Ps) {
+         for (const xh of hh.KO) {
```

#### 15. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playerCountDebug.js#L65) · [Before (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playerCountDebug.js#L65)

```diff
-             name: null !== (QZ = ZZ.name) && void 0 !== QZ ? QZ : void 0
+             name: null !== (Bh = hh.name) && void 0 !== Bh ? Bh : void 0
```

#### 16. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playerCountDebug.js#L78) · [Before (L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playerCountDebug.js#L78)

```diff
-         return null !== (fZ = null === (QZ = this.members.get(ZZ)) || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : void 0
+         return null !== (bh = null === (Bh = this.members.get(hh)) || void 0 === Bh ? void 0 : Bh.name) && void 0 !== bh ? bh : void 0
```

#### 17. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L105-L106` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L105-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playerCountDebug.js#L105-L106) · [Before (L105-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playerCountDebug.js#L105-L106)

```diff
-     }(0, yZ.n)(GZ.Z, (ZZ => {
-       const fZ = (0, pZ.g)(GZ.Z, ZZ);
+     }(0, vh.f)(kh.bb, (hh => {
+       const bh = (0, Oh.c)(kh.bb, hh);
```

#### 18. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/playerCountDebug.js#L108) · [Before (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/playerCountDebug.js#L108)

```diff
-       const QZ = fZ.Ms.some((ZZ => {
+       const Bh = bh.WO.some((hh => {
```
