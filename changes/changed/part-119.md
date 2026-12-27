# Changed — Bundle Modifications Report (Part 119 / 123)

- **Updated at**: `2026-12-28T01:01 JST`
- **Part**: `119 / 123` (**436** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 118](part-118.md) · [Part 120 →](part-120.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (bh5xp.f7492d1c → vulf6.a745cd61 · continued)

- **File**: `bundles/bloxd.io/main.js` (2272 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 470. `bundles/bloxd.io/main.js` (Changed code · before: `L12399-L12403` → after: `L12398-L12402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12398-L12402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12398-L12402) · [Before (L12399-L12403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12399-L12403)

```diff
-               "Tier 1": Xr.grayUiText,
-               "Tier 2": Xr.greenUiText,
-               "Tier 3": Xr.cyanUiText,
-               "Tier 4": Xr.pinkUiText,
-               "Tier 5": Xr.goldUiText,
+               "Tier 1": of.grayUiText,
+               "Tier 2": of.greenUiText,
+               "Tier 3": of.cyanUiText,
+               "Tier 4": of.pinkUiText,
+               "Tier 5": of.goldUiText,
```

#### 471. `bundles/bloxd.io/main.js` (Changed code · before: `L12423` → after: `L12422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12422) · [Before (L12423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12423)

```diff
-             return void 0 === rt ? tt : `${tt}_${rt}`
+             return void 0 === fZ ? ZZ : `${ZZ}_${fZ}`
```

#### 472. `bundles/bloxd.io/main.js` (Changed code · before: `L12438` → after: `L12437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12437) · [Before (L12438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12438)

```diff
-             return null !== (Bt = null === tt || void 0 === tt || null === (kt = tt.attributes) || void 0 === kt || null === (St = kt.customAttributes) || void 0 === St || null === (Nt = St.enchantments) || void 0 === Nt ? void 0 : Nt[rt]) && void 0 !== Bt ? Bt : null
+             return null !== (QZ = null === ZZ || void 0 === ZZ || null === (aZ = ZZ.attributes) || void 0 === aZ || null === (sZ = aZ.customAttributes) || void 0 === sZ || null === (GZ = sZ.enchantments) || void 0 === GZ ? void 0 : GZ[fZ]) && void 0 !== QZ ? QZ : null
```

#### 473. `bundles/bloxd.io/main.js` (Changed code · before: `L12445` → after: `L12444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12444) · [Before (L12445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12445)

```diff
-               if (xt.c.includes(tt)) return tt
+               if (IZ.b.includes(ZZ)) return ZZ
```

#### 474. `bundles/bloxd.io/main.js` (Changed code · before: `L12451` → after: `L12450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12450) · [Before (L12451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12451)

```diff
-             return Yt.p - xt.c.length + xt.c.indexOf(tt)
+             return rZ.u - IZ.b.length + IZ.b.indexOf(ZZ)
```

#### 475. `bundles/bloxd.io/main.js` (Changed code · before: `L12480` → after: `L12479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12479) · [Before (L12480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12480)

```diff
-               return Bt <= rt ? tt + Bt : kt
+               return QZ <= fZ ? ZZ + QZ : aZ
```

#### 476. `bundles/bloxd.io/main.js` (Changed code · before: `L12509` → after: `L12508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12508) · [Before (L12509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12509)

```diff
-             }] : (0, nt.Xb)(tt) ? [tt] : [{
+             }] : (0, CZ.Sb)(ZZ) ? [ZZ] : [{
```

#### 477. `bundles/bloxd.io/main.js` (Changed code · before: `L12521` → after: `L12520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12520) · [Before (L12521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12521)

```diff
-             } = null !== rt && void 0 !== rt ? rt : {};
+             } = null !== fZ && void 0 !== fZ ? fZ : {};
```

#### 478. `bundles/bloxd.io/main.js` (Changed code · before: `L12530` → after: `L12529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12529) · [Before (L12530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12530)

```diff
-             } = null !== tt && void 0 !== tt ? tt : {};
+             } = null !== ZZ && void 0 !== ZZ ? ZZ : {};
```

#### 479. `bundles/bloxd.io/main.js` (Changed code · before: `L12556` → after: `L12555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12555) · [Before (L12556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12556)

```diff
-         }, , , , , (tt, rt, Bt) => {
+         }, , (ZZ, fZ, QZ) => {
```

#### 480. `bundles/bloxd.io/main.js` (Changed code · before: `L12558-L12562` → after: `L12557-L12561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12557-L12561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12557-L12561) · [Before (L12558-L12562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12558-L12562)

```diff
-             c: () => Yt,
-             d: () => gt,
-             h: () => Nt,
-             j: () => St,
-             n: () => kt,
+             b: () => rZ,
+             f: () => pZ,
+             g: () => GZ,
+             k: () => sZ,
+             m: () => aZ,
```

#### 481. `bundles/bloxd.io/main.js` (Changed code · before: `L12567` → after: `L12566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12566) · [Before (L12567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12567)

```diff
-             Nt = kt.map((tt => `${tt} Boomerang`)),
+             GZ = aZ.map((ZZ => `${ZZ} Boomerang`)),
```

#### 482. `bundles/bloxd.io/main.js` (Changed code · before: `L12572` → after: `L12571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12571) · [Before (L12572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12572)

```diff
-           var kt = Bt(169);
+           var aZ = QZ(179);
```

#### 483. `bundles/bloxd.io/main.js` (Changed code · before: `L12574` → after: `L12573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12573) · [Before (L12574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12574)

```diff
-             EPSILON: Bt(175),
+             EPSILON: QZ(183),
```

#### 484. `bundles/bloxd.io/main.js` (Changed code · before: `L12577-L12586` → after: `L12576-L12585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12576-L12585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12576-L12585) · [Before (L12577-L12586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12577-L12586)

```diff
-             clone: Bt(183),
-             angle: Bt(191),
-             fromValues: Bt(197),
-             copy: Bt(208),
-             set: Bt(211),
-             equals: Bt(216),
-             exactEquals: Bt(221),
-             add: Bt(225),
-             subtract: Bt(232),
-             sub: Bt(239),
+             clone: QZ(185),
+             angle: QZ(188),
+             fromValues: QZ(192),
+             copy: QZ(213),
+             set: QZ(221),
+             equals: QZ(224),
+             exactEquals: QZ(226),
+             add: QZ(234),
+             subtract: QZ(238),
+             sub: QZ(240),
```

#### 485. `bundles/bloxd.io/main.js` (Changed code · before: `L12588-L12619` → after: `L12587-L12618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12587-L12618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12587-L12618) · [Before (L12588-L12619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12588-L12619)

```diff
-             mul: Bt(246),
-             divide: Bt(252),
-             div: Bt(258),
-             min: Bt(266),
-             max: Bt(271),
-             floor: Bt(280),
-             ceil: Bt(287),
-             round: Bt(296),
-             scale: Bt(304),
-             rK: Bt(313),
-             distance: Bt(322),
-             ud: Bt(330),
-             squaredDistance: Bt(339),
-             sqrDist: Bt(342),
-             length: Bt(350),
-             len: Bt(359),
- ... (16 more removed lines; see GitHub link above)
+             mul: QZ(252),
+             divide: QZ(260),
+             div: QZ(268),
+             min: QZ(276),
+             max: QZ(284),
+             floor: QZ(291),
+             ceil: QZ(300),
+             round: QZ(306),
+             scale: QZ(314),
+             bJ: QZ(318),
+             distance: QZ(323),
+             lg: QZ(328),
+             squaredDistance: QZ(337),
+             sqrDist: QZ(340),
+             length: QZ(343),
+             len: QZ(351),
+ ... (16 more added lines; see GitHub link above)
```

#### 486. `bundles/bloxd.io/main.js` (Changed code · before: `L12621` → after: `L12620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12620) · [Before (L12621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12621)

```diff
-         }, , , , , , , tt => {
+         }, , , , , , , , ZZ => {
```

#### 487. `bundles/bloxd.io/main.js` (Changed code · before: `L12626` → after: `L12625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12625) · [Before (L12626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12626)

```diff
-         }, , , , , , tt => {
+         }, , , , ZZ => {
```

#### 488. `bundles/bloxd.io/main.js` (Changed code · before: `L12628` → after: `L12627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12627) · [Before (L12628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12628)

```diff
-         }, , , , , , , , tt => {
+         }, , ZZ => {
```

#### 489. `bundles/bloxd.io/main.js` (Changed code · before: `L12633` → after: `L12632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12632) · [Before (L12633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12633)

```diff
-         }, , , , , , , , (tt, rt, Bt) => {
+         }, , , (ZZ, fZ, QZ) => {
```

#### 490. `bundles/bloxd.io/main.js` (Changed code · before: `L12641-L12644` → after: `L12640-L12643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12640-L12643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12640-L12643) · [Before (L12641-L12644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12641-L12644)

```diff
-           var kt = Bt(197),
-             St = Bt(201),
-             Nt = Bt(204)
-         }, , , , , , tt => {
+           var aZ = QZ(192),
+             sZ = QZ(199),
+             GZ = QZ(206)
+         }, , , , ZZ => {
```

#### 491. `bundles/bloxd.io/main.js` (Changed code · before: `L12649` → after: `L12648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12648) · [Before (L12649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12649)

```diff
-         }, , , , tt => {
+         }, , , , , , , ZZ => {
```

#### 492. `bundles/bloxd.io/main.js` (Changed code · before: `L12658` → after: `L12657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12657) · [Before (L12658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12658)

```diff
-         }, , , tt => {
+         }, , , , , , , ZZ => {
```

#### 493. `bundles/bloxd.io/main.js` (Changed code · before: `L12662` → after: `L12661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12661) · [Before (L12662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12662)

```diff
-         }, , , , tt => {
+         }, , , , , , , ZZ => {
```

#### 494. `bundles/bloxd.io/main.js` (Changed code · before: `L12666` → after: `L12665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12665) · [Before (L12666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12666)

```diff
-         }, , , tt => {
+         }, , , , , , , , ZZ => {
```

#### 495. `bundles/bloxd.io/main.js` (Changed code · before: `L12670` → after: `L12669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12669) · [Before (L12670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12670)

```diff
-         }, , , , , (tt, rt, Bt) => {
+         }, , , (ZZ, fZ, QZ) => {
```

#### 496. `bundles/bloxd.io/main.js` (Changed code · before: `L12680-L12681` → after: `L12679-L12680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12679-L12680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12679-L12680) · [Before (L12680-L12681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12680-L12681)

```diff
-           var kt = Bt(175)
-         }, , , , , tt => {
+           var aZ = QZ(183)
+         }, , ZZ => {
```

#### 497. `bundles/bloxd.io/main.js` (Changed code · before: `L12685` → after: `L12684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12684) · [Before (L12685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12685)

```diff
-         }, , , , tt => {
+         }, , , , , , , , ZZ => {
```

#### 498. `bundles/bloxd.io/main.js` (Changed code · before: `L12689` → after: `L12688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12688) · [Before (L12689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12689)

```diff
-         }, , , , , , , tt => {
+         }, , , , ZZ => {
```

#### 499. `bundles/bloxd.io/main.js` (Changed code · before: `L12693-L12695` → after: `L12692-L12694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12692-L12694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12692-L12694) · [Before (L12693-L12695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12693-L12695)

```diff
-         }, , , , , , , (tt, rt, Bt) => {
-           tt.exports = Bt(232)
-         }, , , , , tt => {
+         }, , (ZZ, fZ, QZ) => {
+           ZZ.exports = QZ(238)
+         }, , , , ZZ => {
```

#### 500. `bundles/bloxd.io/main.js` (Changed code · before: `L12699` → after: `L12698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12698) · [Before (L12699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12699)

```diff
-         }, , (tt, rt, Bt) => {
+         }, , , , , , , , (ZZ, fZ, QZ) => {
```

#### 501. `bundles/bloxd.io/main.js` (Changed code · before: `L12701` → after: `L12700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12700) · [Before (L12701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12701)

```diff
-         }, , , , , , tt => {
+         }, , , , , , , , ZZ => {
```

#### 502. `bundles/bloxd.io/main.js` (Changed code · before: `L12705-L12706` → after: `L12704-L12705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12704-L12705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12704-L12705) · [Before (L12705-L12706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12705-L12706)

```diff
-         }, , , , , , (tt, rt, Bt) => {
-           tt.exports = Bt(252)
+         }, , , , , , , , (ZZ, fZ, QZ) => {
+           ZZ.exports = QZ(260)
```

#### 503. `bundles/bloxd.io/main.js` (Changed code · before: `L12711` → after: `L12710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12710) · [Before (L12711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12711)

```diff
-         }, , , , , tt => {
+         }, , , , , , , , ZZ => {
```

#### 504. `bundles/bloxd.io/main.js` (Changed code · before: `L12715` → after: `L12714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12714) · [Before (L12715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12715)

```diff
-         }, , , , , , , , , tt => {
+         }, , , , , , , ZZ => {
```

#### 505. `bundles/bloxd.io/main.js` (Changed code · before: `L12719` → after: `L12718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12718) · [Before (L12719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12719)

```diff
-         }, , , , , , , tt => {
+         }, , , , , , , , , ZZ => {
```

#### 506. `bundles/bloxd.io/main.js` (Changed code · before: `L12723` → after: `L12722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12722) · [Before (L12723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12723)

```diff
-         }, , , , , , , , , tt => {
+         }, , , , , , ZZ => {
```

#### 507. `bundles/bloxd.io/main.js` (Changed code · before: `L12731` → after: `L12730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12730) · [Before (L12731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12731)

```diff
-         }, , , , , , , , , tt => {
+         }, , , , ZZ => {
```

#### 508. `bundles/bloxd.io/main.js` (Changed code · before: `L12735` → after: `L12734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12734) · [Before (L12735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12735)

```diff
-         }, , , , , , , , , tt => {
+         }, , , , , ZZ => {
```

#### 509. `bundles/bloxd.io/main.js` (Changed code · before: `L12742-L12743` → after: `L12741-L12742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12741-L12742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12741-L12742) · [Before (L12742-L12743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12742-L12743)

```diff
-         }, , , , , , , , (tt, rt, Bt) => {
-           tt.exports = Bt(322)
+         }, , , , , (ZZ, fZ, QZ) => {
+           ZZ.exports = QZ(323)
```

#### 510. `bundles/bloxd.io/main.js` (Changed code · before: `L12752-L12753` → after: `L12751-L12752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12751-L12752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12751-L12752) · [Before (L12752-L12753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12752-L12753)

```diff
-           tt.exports = Bt(339)
-         }, , , , , , , , tt => {
+           ZZ.exports = QZ(337)
+         }, , , ZZ => {
```

#### 511. `bundles/bloxd.io/main.js` (Changed code · before: `L12760-L12762` → after: `L12759-L12761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12759-L12761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12759-L12761) · [Before (L12760-L12762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12760-L12762)

```diff
-         }, , , , , , , , , (tt, rt, Bt) => {
-           tt.exports = Bt(350)
-         }, , tt => {
+         }, , , , , , , , (ZZ, fZ, QZ) => {
+           ZZ.exports = QZ(343)
+         }, , , , , , , ZZ => {
```

#### 512. `bundles/bloxd.io/main.js` (Changed code · before: `L12769-L12771` → after: `L12768-L12770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12768-L12770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12768-L12770) · [Before (L12769-L12771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12769-L12771)

```diff
-         }, , , , , (tt, rt, Bt) => {
-           tt.exports = Bt(361)
-         }, , , , , , tt => {
+         }, , (ZZ, fZ, QZ) => {
+           ZZ.exports = QZ(358)
+         }, , , , ZZ => {
```

#### 513. `bundles/bloxd.io/main.js` (Changed code · before: `L12775` → after: `L12774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12774) · [Before (L12775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12775)

```diff
-         }, , , , , , tt => {
+         }, , , , , ZZ => {
```

#### 514. `bundles/bloxd.io/main.js` (Changed code · before: `L12779` → after: `L12778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12778) · [Before (L12779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12779)

```diff
-         }, , , , , , tt => {
+         }, , , , , , , , ZZ => {
```

#### 515. `bundles/bloxd.io/main.js` (Changed code · before: `L12796` → after: `L12795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12795) · [Before (L12796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12796)

```diff
-         }, , , , , , , , , tt => {
+         }, , , , , ZZ => {
```

#### 516. `bundles/bloxd.io/main.js` (Changed code · before: `L12804` → after: `L12803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12803) · [Before (L12804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12804)

```diff
-         }, , tt => {
+         }, , , , , , , ZZ => {
```

#### 517. `bundles/bloxd.io/main.js` (Changed code · before: `L12812` → after: `L12811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12811) · [Before (L12812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12812)

```diff
-         }, , , , , , , , tt => {
+         }, , , , ZZ => {
```

#### 518. `bundles/bloxd.io/main.js` (Changed code · before: `L12819` → after: `L12818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12818) · [Before (L12819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12819)

```diff
-         }, , , , , , , , , tt => {
+         }, , , , , ZZ => {
```

#### 519. `bundles/bloxd.io/main.js` (Changed code · before: `L12844` → after: `L12843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12843) · [Before (L12844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12844)

```diff
-         }, , , , , , , tt => {
+         }, , , , , , , , ZZ => {
```

#### 520. `bundles/bloxd.io/main.js` (Changed code · before: `L12854` → after: `L12853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12853) · [Before (L12854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12854)

```diff
-         }, , , , , tt => {
+         }, , ZZ => {
```

#### 521. `bundles/bloxd.io/main.js` (Changed code · before: `L12864` → after: `L12863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12863) · [Before (L12864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12864)

```diff
-         }, , (tt, rt, Bt) => {
+         }, , , , , , , , (ZZ, fZ, QZ) => {
```

#### 522. `bundles/bloxd.io/main.js` (Changed code · before: `L12873-L12874` → after: `L12872-L12873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12872-L12873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12872-L12873) · [Before (L12873-L12874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12873-L12874)

```diff
-           var kt = Bt(169)()
-         }, , , , , , , (tt, rt, Bt) => {
+           var aZ = QZ(179)()
+         }, , , , , , , , (ZZ, fZ, QZ) => {
```

#### 523. `bundles/bloxd.io/main.js` (Changed code · before: `L12879-L12882` → after: `L12877-L12881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12877-L12881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12877-L12881) · [Before (L12879-L12882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12879-L12882)

```diff
-             e: () => Dt,
-             i: () => kt,
-             l: () => gt,
-             p: () => St
+             f: () => yZ,
+             j: () => NZ,
+             m: () => aZ,
+             n: () => pZ,
+             q: () => sZ
```

#### 524. `bundles/bloxd.io/main.js` (Changed code · before: `L12911` → after: `L12910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12910) · [Before (L12911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12911)

```diff
-             return null !== (rt = null === (Bt = gt.find((rt => rt.id === tt))) || void 0 === Bt ? void 0 : Bt.entitlementId) && void 0 !== rt ? rt : null
+             return null !== (fZ = null === (QZ = pZ.find((fZ => fZ.id === ZZ))) || void 0 === QZ ? void 0 : QZ.entitlementId) && void 0 !== fZ ? fZ : null
```

#### 525. `bundles/bloxd.io/main.js` (Changed code · before: `L12917` → after: `L12916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12916) · [Before (L12917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12917)

```diff
-         }, , , , , , (tt, rt, Bt) => {
+         }, , , , , , , (ZZ, fZ, QZ) => {
```

#### 526. `bundles/bloxd.io/main.js` (Changed code · before: `L12927-L12928` → after: `L12926-L12927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12926-L12927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12926-L12927) · [Before (L12927-L12928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12927-L12928)

```diff
-                 if (void 0 !== Bt[tt]) throw new Error(`Duplicate value found in bi-directional table: ${String(tt)}`);
-                 Bt[tt] = "string" === rt ? kt : Number(kt)
+                 if (void 0 !== QZ[ZZ]) throw new Error(`Duplicate value found in bi-directional table: ${String(ZZ)}`);
+                 QZ[ZZ] = "string" === fZ ? aZ : Number(aZ)
```

#### 527. `bundles/bloxd.io/main.js` (Changed code · before: `L12939` → after: `L12938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12938) · [Before (L12939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12939)

```diff
-         }, , , (tt, rt, Bt) => {
+         }, , , , , , (ZZ, fZ, QZ) => {
```

#### 528. `bundles/bloxd.io/main.js` (Changed code · before: `L12946-L12948` → after: `L12946-L12947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12946-L12947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L12946-L12947) · [Before (L12946-L12948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L12946-L12948)

```diff
-             p: () => Nt,
-             t: () => Lt,
-             v: () => Mt,
+             q: () => yZ,
+             s: () => vZ,
```

#### 529. `bundles/bloxd.io/main.js` (Changed code · before: `L13124` → after: `L13123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13123) · [Before (L13124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13124)

```diff
-         }, , , , (tt, rt, Bt) => {
+         }, , , , , , , , , (ZZ, fZ, QZ) => {
```

#### 530. `bundles/bloxd.io/main.js` (Changed code · before: `L13139-L13142` → after: `L13138-L13140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13138-L13140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13138-L13140) · [Before (L13139-L13142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13139-L13142)

```diff
-             H: () => Nt,
-             L: () => nt,
-             O: () => Ut,
-             R: () => Lt,
+             I: () => GZ,
+             M: () => CZ,
+             P: () => KZ,
```

#### 531. `bundles/bloxd.io/main.js` (Changed code · before: `L13144-L13146` → after: `L13142-L13143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13142-L13143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13142-L13143) · [Before (L13144-L13146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13144-L13146)

```diff
-             U: () => it,
-             Y: () => ft,
-             _: () => Kt,
+             V: () => NZ,
+             Z: () => uZ,
```

#### 532. `bundles/bloxd.io/main.js` (Changed code · before: `L13148-L13149` → after: `L13145-L13148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13145-L13148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13145-L13148) · [Before (L13148-L13149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13148-L13149)

```diff
-             c: () => dt,
-             f: () => Zt,
+             db: () => hZ,
+             e: () => gZ,
+             eb: () => nZ,
+             g: () => oZ,
```

#### 533. `bundles/bloxd.io/main.js` (Changed code · before: `L13151` → after: `L13150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13150) · [Before (L13151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13151)

```diff
-             j: () => wt,
+             k: () => cZ,
```

#### 534. `bundles/bloxd.io/main.js` (Changed code · before: `L13153-L13155` → after: `L13152-L13154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13152-L13154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13152-L13154) · [Before (L13153-L13155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13153-L13155)

```diff
-             r: () => Qt,
-             u: () => Wt,
-             x: () => gt,
+             o: () => JZ,
+             s: () => qZ,
+             w: () => pZ,
```

#### 535. `bundles/bloxd.io/main.js` (Changed code · before: `L13213-L13217` → after: `L13212-L13216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13212-L13216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13212-L13216) · [Before (L13213-L13217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13213-L13217)

```diff
-             c: () => Yt,
-             e: () => Lt,
-             g: () => Dt,
-             i: () => Nt,
-             j: () => gt
+             b: () => rZ,
+             d: () => yZ,
+             h: () => NZ,
+             l: () => GZ,
+             m: () => pZ
```

#### 536. `bundles/bloxd.io/main.js` (Changed code · before: `L13219-L13220` → after: `L13218-L13219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13218-L13219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13218-L13219) · [Before (L13219-L13220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13219-L13220)

```diff
-           var kt = Bt(160),
-             St = Bt(463);
+           var aZ = QZ(169),
+             sZ = QZ(467);
```

#### 537. `bundles/bloxd.io/main.js` (Changed code · before: `L13224` → after: `L13223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13223) · [Before (L13224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13224)

```diff
-             Lt = ["Wood", "Iron", "Gold", "Diamond", "Fur", "Military", ...kt.n, ...kt.d, ...kt.p, ...kt.c],
+             yZ = ["Wood", "Iron", "Gold", "Diamond", "Fur", "Military", ...aZ.m, ...aZ.f, ...aZ.p, ...aZ.b],
```

#### 538. `bundles/bloxd.io/main.js` (Changed code · before: `L13226-L13227` → after: `L13225-L13226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13225-L13226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13225-L13226) · [Before (L13226-L13227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13226-L13227)

```diff
-             Dt = ["Player", ...St.g]
-         }, , (tt, rt, Bt) => {
+             NZ = ["Player", ...sZ.i]
+         }, , , , , , (ZZ, fZ, QZ) => {
```

#### 539. `bundles/bloxd.io/main.js` (Changed code · before: `L13230-L13232` → after: `L13229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13229) · [Before (L13230-L13232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13230-L13232)

```diff
-             e: () => Nt,
-             f: () => Mt,
-             g: () => Dt,
+             d: () => GZ,
```

#### 540. `bundles/bloxd.io/main.js` (Changed code · before: `L13234` → after: `L13231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13231) · [Before (L13234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13234)

```diff
-             k: () => Yt,
+             i: () => NZ,
```

#### 541. `bundles/bloxd.io/main.js` (Changed code · before: `L13236` → after: `L13233-L13235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13233-L13235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13233-L13235) · [Before (L13236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13236)

```diff
-             n: () => dt
+             o: () => rZ,
+             r: () => sZ,
+             s: () => gZ
```

#### 542. `bundles/bloxd.io/main.js` (Changed code · before: `L13322` → after: `L13321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13321) · [Before (L13322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13322)

```diff
-             if (0 === rt.size) throw new Error(`No visible variations for mob type: ${tt}.`);
+             if (0 === fZ.size) throw new Error(`No visible variations for mob type: ${ZZ}.`);
```

#### 543. `bundles/bloxd.io/main.js` (Changed code · before: `L13325` → after: `L13324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13324) · [Before (L13325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13325)

```diff
-         }, , , , (tt, rt, Bt) => {
+         }, , , , , (ZZ, fZ, QZ) => {
```

#### 544. `bundles/bloxd.io/main.js` (Changed code · before: `L13330` → after: `L13327-L13329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13327-L13329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13327-L13329) · [Before (L13330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13330)

```diff
-             Q: () => dt,
+             M: () => CZ,
+             N: () => KZ,
+             P: () => gZ,
```

#### 545. `bundles/bloxd.io/main.js` (Changed code · before: `L13332-L13335` → after: `L13331-L13334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13331-L13334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13331-L13334) · [Before (L13332-L13335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13332-L13335)

```diff
-             k: () => Nt,
-             o: () => Lt,
-             p: () => gt,
-             w: () => Dt
+             m: () => GZ,
+             q: () => yZ,
+             u: () => pZ,
+             z: () => NZ
```

#### 546. `bundles/bloxd.io/main.js` (Changed code · before: `L13337` → after: `L13336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13336) · [Before (L13337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13337)

```diff
-           var kt = Bt(469);
+           var aZ = QZ(475);
```

#### 547. `bundles/bloxd.io/main.js` (Changed code · before: `L13362` → after: `L13361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13361) · [Before (L13362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13362)

```diff
-         }, , (tt, rt, Bt) => {
+         }, , , (ZZ, fZ, QZ) => {
```

#### 548. `bundles/bloxd.io/main.js` (Changed code · before: `L13366-L13367` → after: `L13365-L13366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13365-L13366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13365-L13366) · [Before (L13366-L13367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13366-L13367)

```diff
-           const kt = 897
-         }, , (tt, rt, Bt) => {
+           const aZ = 898
+         }, , , , , , (ZZ, fZ, QZ) => {
```

#### 549. `bundles/bloxd.io/main.js` (Changed code · before: `L13375-L13376` → after: `L13376-L13377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13376-L13377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13376-L13377) · [Before (L13375-L13376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13375-L13376)

```diff
-             G: () => Mr,
-             Gb: () => Wr,
+             Hb: () => Gf,
+             Hc: () => af,
```

#### 550. `bundles/bloxd.io/main.js` (Changed code · before: `L13378` → after: `L13379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13379) · [Before (L13378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13378)

```diff
-             Ic: () => Dr,
+             Jb: () => hZ,
```

#### 551. `bundles/bloxd.io/main.js` (Changed code · before: `L13381-L13386` → after: `L13382-L13387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13382-L13387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13382-L13387) · [Before (L13381-L13386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13381-L13386)

```diff
-             Lc: () => ut,
-             M: () => gt,
-             Mb: () => Kt,
-             Nc: () => Qr,
-             P: () => wt,
-             Qb: () => Lt,
+             Kc: () => Zf,
+             N: () => NZ,
+             Ob: () => kZ,
+             Oc: () => sf,
+             Pc: () => ff,
+             Q: () => GZ,
```

#### 552. `bundles/bloxd.io/main.js` (Changed code · before: `L13388-L13392` → after: `L13389-L13392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13389-L13392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13389-L13392) · [Before (L13388-L13392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13388-L13392)

```diff
-             Rc: () => Sr,
-             S: () => Qt,
-             Ub: () => Vt,
-             Vc: () => rr,
-             W: () => ht,
+             Sb: () => iZ,
+             T: () => pZ,
+             Tb: () => rZ,
+             X: () => cZ,
```

#### 553. `bundles/bloxd.io/main.js` (Changed code · before: `L13394-L13395` → after: `L13394-L13395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13394-L13395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13394-L13395) · [Before (L13394-L13395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13394-L13395)

```diff
-             Yc: () => Nr,
-             _: () => kr,
+             Z: () => JZ,
+             Zb: () => Nf,
```

#### 554. `bundles/bloxd.io/main.js` (Changed code · before: `L13397-L13404` → after: `L13397-L13402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13397-L13402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13397-L13402) · [Before (L13397-L13404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13397-L13404)

```diff
-             ac: () => It,
-             ad: () => Br,
-             b: () => Rt,
-             cb: () => bt,
-             d: () => Ht,
-             ec: () => dr,
-             f: () => zt,
-             g: () => lt,
+             ab: () => Qf,
+             cc: () => BZ,
+             e: () => wZ,
+             eb: () => eZ,
+             fb: () => CZ,
+             fc: () => jZ,
```

#### 555. `bundles/bloxd.io/main.js` (Changed code · before: `L13410-L13412` → after: `L13407-L13410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13407-L13410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13407-L13410) · [Before (L13410-L13412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13410-L13412)

```diff
-             kb: () => Ut,
-             lc: () => tr,
-             mb: () => vt,
+             jc: () => uZ,
+             k: () => YZ,
+             lb: () => mZ,
+             m: () => OZ,
```

#### 556. `bundles/bloxd.io/main.js` (Changed code · before: `L13414-L13415` → after: `L13412-L13415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13412-L13415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13412-L13415) · [Before (L13414-L13415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13414-L13415)

```diff
-             n: () => Kr,
-             nc: () => ft,
+             oc: () => sZ,
+             p: () => FZ,
+             pb: () => qf,
+             pc: () => vZ,
```

#### 557. `bundles/bloxd.io/main.js` (Changed code · before: `L13421-L13423` → after: `L13419-L13420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13419-L13420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13419-L13420) · [Before (L13421-L13423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13421-L13423)

```diff
-             sb: () => Gt,
-             sc: () => St,
-             ub: () => xt,
+             tb: () => IZ,
+             tc: () => yf,
```

#### 558. `bundles/bloxd.io/main.js` (Changed code · before: `L13429` → after: `L13425-L13428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13425-L13428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13425-L13428) · [Before (L13429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13429)

```diff
-             yc: () => Lr,
+             xb: () => XZ,
+             xc: () => LZ,
+             y: () => of,
+             z: () => VZ,
```

#### 559. `bundles/bloxd.io/main.js` (Changed code · before: `L13432` → after: `L13431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13431) · [Before (L13432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13432)

```diff
-           var kt = Bt(474);
+           var aZ = QZ(490);
```

#### 560. `bundles/bloxd.io/main.js` (Changed code · before: `L13532` → after: `L13531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13531) · [Before (L13532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13532)

```diff
-             return rt.endsWith("games") ? rt : `${rt} Games`
+             return fZ.endsWith("games") ? fZ : `${fZ} Games`
```

#### 561. `bundles/bloxd.io/main.js` (Changed code · before: `L13574` → after: `L13573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13573) · [Before (L13574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13574)

```diff
-             return null !== (rt = jt[tt]) && void 0 !== rt ? rt : tt
+             return null !== (fZ = WZ[ZZ]) && void 0 !== fZ ? fZ : ZZ
```

#### 562. `bundles/bloxd.io/main.js` (Changed code · before: `L13609` → after: `L13608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13608) · [Before (L13609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13609)

```diff
-             return (0, kt.g)(null !== (rt = null === tt || void 0 === tt ? void 0 : tt.color) && void 0 !== rt ? rt : null === tt || void 0 === tt ? void 0 : tt.colour)
+             return (0, aZ.f)(null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.color) && void 0 !== fZ ? fZ : null === ZZ || void 0 === ZZ ? void 0 : ZZ.colour)
```

#### 563. `bundles/bloxd.io/main.js` (Changed code · before: `L13633` → after: `L13632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13632) · [Before (L13633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13633)

```diff
-               return [kt, `${kt}s`, `${kt}es`].some((tt => Nt.endsWith(tt))) ? "" : Bt + kt
+               return [aZ, `${aZ}s`, `${aZ}es`].some((ZZ => GZ.endsWith(ZZ))) ? "" : QZ + aZ
```

#### 564. `bundles/bloxd.io/main.js` (Changed code · before: `L13744` → after: `L13743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13743) · [Before (L13744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13744)

```diff
-               utm_campaign: `${Bt}.${rt}`
+               utm_campaign: `${QZ}.${fZ}`
```

#### 565. `bundles/bloxd.io/main.js` (Changed code · before: `L13751` → after: `L13750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13750) · [Before (L13751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13751)

```diff
-               value: `${tt}:${rt}`
+               value: `${ZZ}:${fZ}`
```

#### 566. `bundles/bloxd.io/main.js` (Changed code · before: `L13758` → after: `L13757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13757) · [Before (L13758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13758)

```diff
-               value: `${tt}:${rt}`
+               value: `${ZZ}:${fZ}`
```

#### 567. `bundles/bloxd.io/main.js` (Changed code · before: `L13802` → after: `L13801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13801) · [Before (L13802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13802)

```diff
-             Xr = 500;
+             of = 500;
```

#### 568. `bundles/bloxd.io/main.js` (Changed code · before: `L13809` → after: `L13808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13808) · [Before (L13809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13809)

```diff
-         }, , , (tt, rt, Bt) => {
+         }, , , , , , , , , (ZZ, fZ, QZ) => {
```

#### 569. `bundles/bloxd.io/main.js` (Changed code · before: `L13811-L13812` → after: `L13810-L13811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13810-L13811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13810-L13811) · [Before (L13811-L13812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13811-L13812)

```diff
-             d: () => Nt,
-             g: () => gt
+             c: () => GZ,
+             f: () => pZ
```

#### 570. `bundles/bloxd.io/main.js` (Changed code · before: `L13822` → after: `L13821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13821) · [Before (L13822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13822)

```diff
-             return Nt(tt) ? tt : void 0
+             return GZ(ZZ) ? ZZ : void 0
```

#### 571. `bundles/bloxd.io/main.js` (Changed code · before: `L13824` → after: `L13823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13823) · [Before (L13824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13824)

```diff
-         }, , , , , , , , (tt, rt, Bt) => {
+         }, , , (ZZ, fZ, QZ) => {
```

#### 572. `bundles/bloxd.io/main.js` (Changed code · before: `L13826-L13829` → after: `L13825-L13828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13825-L13828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13825-L13828) · [Before (L13826-L13829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13826-L13829)

```diff
-             b: () => gt,
-             f: () => kt,
-             i: () => Nt,
-             k: () => St
+             d: () => pZ,
+             h: () => aZ,
+             l: () => GZ,
+             n: () => sZ
```

#### 573. `bundles/bloxd.io/main.js` (Changed code · before: `L13837` → after: `L13836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13836) · [Before (L13837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13837)

```diff
-         }, , , , , , (tt, rt, Bt) => {
+         }, , , , , , , , , (ZZ, fZ, QZ) => {
```

#### 574. `bundles/bloxd.io/main.js` (Changed code · before: `L13862` → after: `L13861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13861) · [Before (L13862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13862)

```diff
-         }, , , , , , (tt, rt, Bt) => {
+         }, , (ZZ, fZ, QZ) => {
```

#### 575. `bundles/bloxd.io/main.js` (Changed code · before: `L13864` → after: `L13863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13863) · [Before (L13864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13864)

```diff
-             e: () => kt
+             b: () => aZ
```

#### 576. `bundles/bloxd.io/main.js` (Changed code · before: `L13879` → after: `L13878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13878) · [Before (L13879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13879)

```diff
-         }, , , , , , , , , (tt, rt, Bt) => {
+         }, , , , , , , (ZZ, fZ, QZ) => {
```

#### 577. `bundles/bloxd.io/main.js` (Changed code · before: `L13898` → after: `L13897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13897) · [Before (L13898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13898)

```diff
-         }, , , , (tt, rt, Bt) => {
+         }, , , , , , , , (ZZ, fZ, QZ) => {
```

#### 578. `bundles/bloxd.io/main.js` (Changed code · before: `L13900` → after: `L13899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13899) · [Before (L13900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13900)

```diff
-             c: () => kt
+             d: () => aZ
```

#### 579. `bundles/bloxd.io/main.js` (Changed code · before: `L13922` → after: `L13921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13921) · [Before (L13922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13922)

```diff
-         }, , , , , , , (tt, rt, Bt) => {
+         }, , , (ZZ, fZ, QZ) => {
```

#### 580. `bundles/bloxd.io/main.js` (Changed code · before: `L13948` → after: `L13947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13947) · [Before (L13948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13948)

```diff
-         }, , , , , , , , , (tt, rt, Bt) => {
+         }, , , , (ZZ, fZ, QZ) => {
```

#### 581. `bundles/bloxd.io/main.js` (Changed code · before: `L13950` → after: `L13949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13949) · [Before (L13950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13950)

```diff
-             e: () => kt
+             d: () => aZ
```

#### 582. `bundles/bloxd.io/main.js` (Changed code · before: `L13978` → after: `L13977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L13977) · [Before (L13978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L13978)

```diff
-         }, , , , , , , , (tt, rt, Bt) => {
+         }, , , (ZZ, fZ, QZ) => {
```

#### 583. `bundles/bloxd.io/main.js` (Changed code · before: `L14002` → after: `L14001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14001) · [Before (L14002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14002)

```diff
-         }, , , , , , , , , (tt, rt, Bt) => {
+         }, , , , (ZZ, fZ, QZ) => {
```

#### 584. `bundles/bloxd.io/main.js` (Changed code · before: `L14004` → after: `L14003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14003) · [Before (L14004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14004)

```diff
-             b: () => kt
+             c: () => aZ
```

#### 585. `bundles/bloxd.io/main.js` (Changed code · before: `L14030` → after: `L14029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14029) · [Before (L14030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14030)

```diff
-         }, , , , , , , (tt, rt, Bt) => {
+         }, , , (ZZ, fZ, QZ) => {
```

#### 586. `bundles/bloxd.io/main.js` (Changed code · before: `L14032` → after: `L14031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14031) · [Before (L14032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14032)

```diff
-             b: () => kt
+             e: () => aZ
```

#### 587. `bundles/bloxd.io/main.js` (Changed code · before: `L14045` → after: `L14044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14044) · [Before (L14045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14045)

```diff
-               dateAdded: Bt(555).f
+               dateAdded: QZ(544).f
```

#### 588. `bundles/bloxd.io/main.js` (Changed code · before: `L14051` → after: `L14050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14050) · [Before (L14051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14051)

```diff
-             e: () => kt,
+             d: () => aZ,
```

#### 589. `bundles/bloxd.io/main.js` (Changed code · before: `L14057` → after: `L14056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14056) · [Before (L14057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14057)

```diff
-         }, , , , , , , (tt, rt, Bt) => {
+         }, , , (ZZ, fZ, QZ) => {
```

#### 590. `bundles/bloxd.io/main.js` (Changed code · before: `L14059` → after: `L14058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14058) · [Before (L14059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14059)

```diff
-             c: () => kt
+             d: () => aZ
```

#### 591. `bundles/bloxd.io/main.js` (Changed code · before: `L14089` → after: `L14088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14088) · [Before (L14089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14089)

```diff
-         }, , , , (tt, rt, Bt) => {
+         }, , , , , , , (ZZ, fZ, QZ) => {
```

#### 592. `bundles/bloxd.io/main.js` (Changed code · before: `L14091` → after: `L14090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14090) · [Before (L14091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14091)

```diff
-             c: () => kt
+             d: () => aZ
```

#### 593. `bundles/bloxd.io/main.js` (Changed code · before: `L14106` → after: `L14105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14105) · [Before (L14106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14106)

```diff
-         }, , , , , , , , , (tt, rt, Bt) => {
+         }, , , , , , , (ZZ, fZ, QZ) => {
```

#### 594. `bundles/bloxd.io/main.js` (Changed code · before: `L14108` → after: `L14107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14107) · [Before (L14108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14108)

```diff
-             d: () => kt
+             c: () => aZ
```

#### 595. `bundles/bloxd.io/main.js` (Changed code · before: `L14125` → after: `L14124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14124) · [Before (L14125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14125)

```diff
-         }, , , , , , (tt, rt, Bt) => {
+         }, , , , , , , (ZZ, fZ, QZ) => {
```

#### 596. `bundles/bloxd.io/main.js` (Changed code · before: `L14127` → after: `L14126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14126) · [Before (L14127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14127)

```diff
-             b: () => kt
+             c: () => aZ
```

#### 597. `bundles/bloxd.io/main.js` (Changed code · before: `L14152` → after: `L14151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14151) · [Before (L14152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14152)

```diff
-             e: () => kt
+             c: () => aZ
```

#### 598. `bundles/bloxd.io/main.js` (Changed code · before: `L14167` → after: `L14166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14166) · [Before (L14167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14167)

```diff
-         }, , , , , (tt, rt, Bt) => {
+         }, , , , , , (ZZ, fZ, QZ) => {
```

#### 599. `bundles/bloxd.io/main.js` (Changed code · before: `L14185` → after: `L14184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14184) · [Before (L14185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14185)

```diff
-         }, , (tt, rt, Bt) => {
+         }, , , , , , , (ZZ, fZ, QZ) => {
```

#### 600. `bundles/bloxd.io/main.js` (Changed code · before: `L14213` → after: `L14212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14212) · [Before (L14213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14213)

```diff
-         }, , , , , (tt, rt, Bt) => {
+         }, , , , (ZZ, fZ, QZ) => {
```

#### 601. `bundles/bloxd.io/main.js` (Changed code · before: `L14215` → after: `L14214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14214) · [Before (L14215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14215)

```diff
-             b: () => kt
+             c: () => aZ
```

#### 602. `bundles/bloxd.io/main.js` (Changed code · before: `L14240` → after: `L14239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14239) · [Before (L14240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14240)

```diff
-         }, , , , , , , , , (tt, rt, Bt) => {
+         }, , , , , , , (ZZ, fZ, QZ) => {
```

#### 603. `bundles/bloxd.io/main.js` (Changed code · before: `L14242` → after: `L14241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14241) · [Before (L14242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14242)

```diff
-             e: () => kt
+             c: () => aZ
```

#### 604. `bundles/bloxd.io/main.js` (Changed code · before: `L14267` → after: `L14266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14266) · [Before (L14267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14267)

```diff
-         }, , (tt, rt, Bt) => {
+         }, , , (ZZ, fZ, QZ) => {
```

#### 605. `bundles/bloxd.io/main.js` (Changed code · before: `L14269` → after: `L14268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14268) · [Before (L14269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14269)

```diff
-             c: () => kt
+             d: () => aZ
```

#### 606. `bundles/bloxd.io/main.js` (Changed code · before: `L14292` → after: `L14291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14291) · [Before (L14292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14292)

```diff
-             c: () => kt
+             d: () => aZ
```

#### 607. `bundles/bloxd.io/main.js` (Changed code · before: `L14306` → after: `L14305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14305) · [Before (L14306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14306)

```diff
-         }, , , , , (tt, rt, Bt) => {
+         }, , , , (ZZ, fZ, QZ) => {
```

#### 608. `bundles/bloxd.io/main.js` (Changed code · before: `L14308-L14309` → after: `L14307-L14308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14307-L14308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14307-L14308) · [Before (L14308-L14309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14308-L14309)

```diff
-             d: () => kt,
-             f: () => St
+             b: () => aZ,
+             e: () => sZ
```

#### 609. `bundles/bloxd.io/main.js` (Changed code · before: `L14332` → after: `L14331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14331) · [Before (L14332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14332)

```diff
-         }, , (tt, rt, Bt) => {
+         }, , , , , , (ZZ, fZ, QZ) => {
```

#### 610. `bundles/bloxd.io/main.js` (Changed code · before: `L14334` → after: `L14333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14333) · [Before (L14334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14334)

```diff
-             b: () => kt
+             c: () => aZ
```

#### 611. `bundles/bloxd.io/main.js` (Changed code · before: `L14352` → after: `L14351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14351) · [Before (L14352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14352)

```diff
-         }, , , , , , (tt, rt, Bt) => {
+         }, , , , , (ZZ, fZ, QZ) => {
```

#### 612. `bundles/bloxd.io/main.js` (Changed code · before: `L14370` → after: `L14369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14369) · [Before (L14370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14370)

```diff
-             d: () => kt
+             b: () => aZ
```

#### 613. `bundles/bloxd.io/main.js` (Changed code · before: `L14396` → after: `L14395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14395) · [Before (L14396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14396)

```diff
-         }, , , , , , , , (tt, rt, Bt) => {
+         }, , , (ZZ, fZ, QZ) => {
```

#### 614. `bundles/bloxd.io/main.js` (Changed code · before: `L14398` → after: `L14397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14397) · [Before (L14398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14398)

```diff
-             d: () => kt
+             b: () => aZ
```

#### 615. `bundles/bloxd.io/main.js` (Changed code · before: `L14414` → after: `L14413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14413) · [Before (L14414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14414)

```diff
-         }, , , , , , , , (tt, rt, Bt) => {
+         }, , (ZZ, fZ, QZ) => {
```

#### 616. `bundles/bloxd.io/main.js` (Changed code · before: `L14416` → after: `L14415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14415) · [Before (L14416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14416)

```diff
-             d: () => kt
+             c: () => aZ
```

#### 617. `bundles/bloxd.io/main.js` (Changed code · before: `L14433` → after: `L14432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14432) · [Before (L14433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14433)

```diff
-         }, , , (tt, rt, Bt) => {
+         }, , , , , , , , , (ZZ, fZ, QZ) => {
```

#### 618. `bundles/bloxd.io/main.js` (Changed code · before: `L14435` → after: `L14434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14434) · [Before (L14435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14435)

```diff
-             d: () => kt
+             b: () => aZ
```

#### 619. `bundles/bloxd.io/main.js` (Changed code · before: `L14453` → after: `L14452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14452) · [Before (L14453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14453)

```diff
-         }, , , (tt, rt, Bt) => {
+         }, , , , , , (ZZ, fZ, QZ) => {
```

#### 620. `bundles/bloxd.io/main.js` (Changed code · before: `L14455` → after: `L14454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14454) · [Before (L14455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14455)

```diff
-             d: () => kt
+             b: () => aZ
```

#### 621. `bundles/bloxd.io/main.js` (Changed code · before: `L14471` → after: `L14470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14470) · [Before (L14471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14471)

```diff
-         }, , , , , , , , , (tt, rt, Bt) => {
+         }, , , , (ZZ, fZ, QZ) => {
```

#### 622. `bundles/bloxd.io/main.js` (Changed code · before: `L14473` → after: `L14472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14472) · [Before (L14473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14473)

```diff
-             c: () => kt
+             d: () => aZ
```

#### 623. `bundles/bloxd.io/main.js` (Changed code · before: `L14493` → after: `L14492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14492) · [Before (L14493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14493)

```diff
-         }, , (tt, rt, Bt) => {
+         }, , , (ZZ, fZ, QZ) => {
```

#### 624. `bundles/bloxd.io/main.js` (Changed code · before: `L14495` → after: `L14494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14494) · [Before (L14495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14495)

```diff
-             e: () => kt
+             b: () => aZ
```

#### 625. `bundles/bloxd.io/main.js` (Changed code · before: `L14512` → after: `L14511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14511) · [Before (L14512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14512)

```diff
-         }, , , , , , , , , (tt, rt, Bt) => {
+         }, , (ZZ, fZ, QZ) => {
```

#### 626. `bundles/bloxd.io/main.js` (Changed code · before: `L14528` → after: `L14527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14527) · [Before (L14528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14528)

```diff
-         }, , , , , , (tt, rt, Bt) => {
+         }, , , (ZZ, fZ, QZ) => {
```

#### 627. `bundles/bloxd.io/main.js` (Changed code · before: `L14548` → after: `L14547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14547) · [Before (L14548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14548)

```diff
-         }, , , , , (tt, rt, Bt) => {
+         }, , , , , , , , (ZZ, fZ, QZ) => {
```

#### 628. `bundles/bloxd.io/main.js` (Changed code · before: `L14569` → after: `L14568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14568) · [Before (L14569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14569)

```diff
-         }, , , (tt, rt, Bt) => {
+         }, , (ZZ, fZ, QZ) => {
```

#### 629. `bundles/bloxd.io/main.js` (Changed code · before: `L14571` → after: `L14570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14570) · [Before (L14571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14571)

```diff
-             d: () => kt
+             b: () => aZ
```

#### 630. `bundles/bloxd.io/main.js` (Changed code · before: `L14585` → after: `L14584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14584) · [Before (L14585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14585)

```diff
-         }, , (tt, rt, Bt) => {
+         }, , , , (ZZ, fZ, QZ) => {
```

#### 631. `bundles/bloxd.io/main.js` (Changed code · before: `L14587` → after: `L14586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14586) · [Before (L14587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14587)

```diff
-             d: () => kt
+             e: () => aZ
```

#### 632. `bundles/bloxd.io/main.js` (Changed code · before: `L14600` → after: `L14599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14599) · [Before (L14600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14600)

```diff
-         }, , , , , , , (tt, rt, Bt) => {
+         }, , , , , , (ZZ, fZ, QZ) => {
```

#### 633. `bundles/bloxd.io/main.js` (Changed code · before: `L14616` → after: `L14615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14615) · [Before (L14616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14616)

```diff
-         }, , , , , , , , , (tt, rt, Bt) => {
+         }, , , , , (ZZ, fZ, QZ) => {
```

#### 634. `bundles/bloxd.io/main.js` (Changed code · before: `L14638` → after: `L14637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14637) · [Before (L14638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14638)

```diff
-         }, , (tt, rt, Bt) => {
+         }, , , , (ZZ, fZ, QZ) => {
```

#### 635. `bundles/bloxd.io/main.js` (Changed code · before: `L14654` → after: `L14653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14653) · [Before (L14654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14654)

```diff
-         }, , , , , , (tt, rt, Bt) => {
+         }, , , , , , , , (ZZ, fZ, QZ) => {
```

#### 636. `bundles/bloxd.io/main.js` (Changed code · before: `L14656` → after: `L14655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14655) · [Before (L14656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14656)

```diff
-             e: () => kt
+             c: () => aZ
```

#### 637. `bundles/bloxd.io/main.js` (Changed code · before: `L14674` → after: `L14673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14673) · [Before (L14674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14674)

```diff
-         }, , , , , (tt, rt, Bt) => {
+         }, , , , (ZZ, fZ, QZ) => {
```

#### 638. `bundles/bloxd.io/main.js` (Changed code · before: `L14692` → after: `L14691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14691) · [Before (L14692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14692)

```diff
-         }, , , (tt, rt, Bt) => {
+         }, , (ZZ, fZ, QZ) => {
```

#### 639. `bundles/bloxd.io/main.js` (Changed code · before: `L14694` → after: `L14693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14693) · [Before (L14694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14694)

```diff
-             c: () => kt
+             e: () => aZ
```

#### 640. `bundles/bloxd.io/main.js` (Changed code · before: `L14710` → after: `L14709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14709) · [Before (L14710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14710)

```diff
-             c: () => kt
+             b: () => aZ
```

#### 641. `bundles/bloxd.io/main.js` (Changed code · before: `L14727` → after: `L14726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14726) · [Before (L14727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14727)

```diff
-         }, , , , , (tt, rt, Bt) => {
+         }, , , , , , , , (ZZ, fZ, QZ) => {
```

#### 642. `bundles/bloxd.io/main.js` (Changed code · before: `L14744` → after: `L14743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14743) · [Before (L14744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14744)

```diff
-         }, , , , , , , , , (tt, rt, Bt) => {
+         }, , , , (ZZ, fZ, QZ) => {
```

#### 643. `bundles/bloxd.io/main.js` (Changed code · before: `L14746` → after: `L14745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14745) · [Before (L14746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14746)

```diff
-             e: () => kt
+             d: () => aZ
```

#### 644. `bundles/bloxd.io/main.js` (Changed code · before: `L14761` → after: `L14760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14760) · [Before (L14761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14761)

```diff
-         }, , , , , , (tt, rt, Bt) => {
+         }, , , , , (ZZ, fZ, QZ) => {
```

#### 645. `bundles/bloxd.io/main.js` (Changed code · before: `L14776` → after: `L14775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14775) · [Before (L14776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14776)

```diff
-         }, , , (tt, rt, Bt) => {
+         }, , , , , , , (ZZ, fZ, QZ) => {
```

#### 646. `bundles/bloxd.io/main.js` (Changed code · before: `L14778` → after: `L14777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14777) · [Before (L14778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14778)

```diff
-             c: () => kt
+             d: () => aZ
```

#### 647. `bundles/bloxd.io/main.js` (Changed code · before: `L14792` → after: `L14791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14791) · [Before (L14792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14792)

```diff
-         }, , , (tt, rt, Bt) => {
+         }, , (ZZ, fZ, QZ) => {
```

#### 648. `bundles/bloxd.io/main.js` (Changed code · before: `L14796-L14798` → after: `L14795-L14797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14795-L14797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14795-L14797) · [Before (L14796-L14798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14796-L14798)

```diff
-           var kt = Bt(147),
-             St = Bt(141),
-             Nt = Bt(767);
+           var aZ = QZ(155),
+             sZ = QZ(151),
+             GZ = QZ(739);
```

#### 649. `bundles/bloxd.io/main.js` (Changed code · before: `L14821` → after: `L14820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14820) · [Before (L14821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14821)

```diff
-           (0, St.i)() && (! function(tt) {
+           (0, sZ.m)() && (! function(ZZ) {
```

#### 650. `bundles/bloxd.io/main.js` (Changed code · before: `L14823` → after: `L14822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14822) · [Before (L14823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14823)

```diff
-               const Bt = (0, kt.c)({
+               const QZ = (0, aZ.e)({
```

#### 651. `bundles/bloxd.io/main.js` (Changed code · before: `L14827` → after: `L14826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14826) · [Before (L14827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14827)

```diff
-               if (void 0 !== Bt) throw new Error(`Rename ${rt} to ${Bt} in packages/shared/src/localConfigValues.ts`);
+               if (void 0 !== QZ) throw new Error(`Rename ${fZ} to ${QZ} in packages/shared/src/localConfigValues.ts`);
```

#### 652. `bundles/bloxd.io/main.js` (Changed code · before: `L14830` → after: `L14829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14829) · [Before (L14830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14830)

```diff
-             if (null !== gt.localCountry && !Nt.e.includes(gt.localCountry)) throw new Error(`Set localCountry in packages/shared/src/localConfigValues.ts to a country code such as "GB", not ${String(gt.localCountry)}`)
+             if (null !== pZ.localCountry && !GZ.d.includes(pZ.localCountry)) throw new Error(`Set localCountry in packages/shared/src/localConfigValues.ts to a country code such as "GB", not ${String(pZ.localCountry)}`)
```

#### 653. `bundles/bloxd.io/main.js` (Changed code · before: `L14833` → after: `L14832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14832) · [Before (L14833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14833)

```diff
-               const tt = Bt(771);
+               const ZZ = QZ(744);
```

#### 654. `bundles/bloxd.io/main.js` (Changed code · before: `L14853` → after: `L14852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14852) · [Before (L14853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14853)

```diff
-         }, , , , , , , , , (tt, rt, Bt) => {
+         }, , , (ZZ, fZ, QZ) => {
```

#### 655. `bundles/bloxd.io/main.js` (Changed code · before: `L14855-L14856` → after: `L14854-L14855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14854-L14855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14854-L14855) · [Before (L14855-L14856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14855-L14856)

```diff
-             e: () => St,
-             i: () => kt
+             d: () => sZ,
+             e: () => aZ
```

#### 656. `bundles/bloxd.io/main.js` (Changed code · before: `L14860` → after: `L14859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14859) · [Before (L14860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14860)

```diff
-         }, , , , tt => {
+         }, , , , , ZZ => {
```

#### 657. `bundles/bloxd.io/main.js` (Changed code · before: `L14865-L14866` → after: `L14864-L14865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14864-L14865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14864-L14865) · [Before (L14865-L14866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14865-L14866)

```diff
-           rt.keys = () => [], rt.resolve = rt, rt.id = 771, tt.exports = rt
-         }, , , , , , , (tt, rt, Bt) => {
+           fZ.keys = () => [], fZ.resolve = fZ, fZ.id = 744, ZZ.exports = fZ
+         }, , (ZZ, fZ, QZ) => {
```

#### 658. `bundles/bloxd.io/main.js` (Changed code · before: `L14869-L14876` → after: `L14869-L14877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14869-L14877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14869-L14877) · [Before (L14869-L14876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14869-L14876)

```diff
-             D: () => Zt,
-             H: () => it,
-             J: () => Br,
-             N: () => pt,
-             P: () => st,
-             S: () => Nr,
-             W: () => jt,
-             Y: () => Wt,
+             C: () => AZ,
+             F: () => zZ,
+             I: () => oZ,
+             K: () => uZ,
+             M: () => Zf,
+             Q: () => EZ,
+             T: () => tZ,
+             X: () => af,
+             _: () => WZ,
```

#### 659. `bundles/bloxd.io/main.js` (Changed code · before: `L14878-L14880` → after: `L14879-L14882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14879-L14882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14879-L14882) · [Before (L14878-L14880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14878-L14880)

```diff
-             c: () => Xt,
-             d: () => Sr,
-             eb: () => Tt,
+             bb: () => PZ,
+             db: () => eZ,
+             e: () => nZ,
+             fb: () => LZ,
```

#### 660. `bundles/bloxd.io/main.js` (Changed code · before: `L14882-L14883` → after: `L14884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14884) · [Before (L14882-L14883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14882-L14883)

```diff
-             hb: () => bt,
-             jb: () => ct,
+             ib: () => cZ,
```

#### 661. `bundles/bloxd.io/main.js` (Changed code · before: `L14888-L14891` → after: `L14889-L14890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14889-L14890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14889-L14890) · [Before (L14888-L14891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14888-L14891)

```diff
-             qb: () => ht,
-             t: () => Ct,
-             tb: () => mt,
-             x: () => Kt,
+             r: () => JZ,
+             u: () => BZ,
```

#### 662. `bundles/bloxd.io/main.js` (Changed code · before: `L14894-L14905` → after: `L14893-L14904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14893-L14904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14893-L14904) · [Before (L14894-L14905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14894-L14905)

```diff
-           var kt = Bt(482),
-             St = Bt(782),
-             Nt = Bt(136),
-             gt = Bt(155),
-             Lt = Bt(153),
-             Yt = Bt(790),
-             Dt = Bt(467),
-             dt = Bt(799),
-             xt = Bt(455),
-             nt = Bt(471),
-             Ut = Bt(469),
-             Mt = Bt(147);
+           var aZ = QZ(493),
+             sZ = QZ(754),
+             GZ = QZ(143),
+             pZ = QZ(167),
+             yZ = QZ(164),
+             rZ = QZ(757),
+             NZ = QZ(472),
+             gZ = QZ(764),
+             IZ = QZ(450),
+             CZ = QZ(481),
+             KZ = QZ(475),
+             vZ = QZ(155);
```

#### 663. `bundles/bloxd.io/main.js` (Changed code · before: `L14910` → after: `L14909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14909) · [Before (L14910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14910)

```diff
-             return !(0, Dt.D)((0, gt.hd)(tt))
+             return !(0, NZ.I)((0, pZ.od)(ZZ))
```

#### 664. `bundles/bloxd.io/main.js` (Changed code · before: `L14918` → after: `L14917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14917) · [Before (L14918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14918)

```diff
-             return (0, Mt.e)(tt)
+             return (0, vZ.f)(ZZ)
```

#### 665. `bundles/bloxd.io/main.js` (Changed code · before: `L14923` → after: `L14922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14922) · [Before (L14923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14923)

```diff
-             return !ft(rt) || null === (Bt = null === (kt = (0, Nt.q)(tt)) || void 0 === kt ? void 0 : kt.canJoinPublicRequestedLobbyName) || void 0 === Bt || Bt
+             return !zZ(fZ) || null === (QZ = null === (aZ = (0, GZ.r)(ZZ)) || void 0 === aZ ? void 0 : aZ.canJoinPublicRequestedLobbyName) || void 0 === QZ || QZ
```

#### 666. `bundles/bloxd.io/main.js` (Changed code · before: `L14927` → after: `L14926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14926) · [Before (L14927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14927)

```diff
-             return St.l.lobbyNameIsGuild(tt) ? kt.b.DISCORD_GUILD : St.k.lobbyNameIsDm(tt) ? kt.b.DISCORD_DM : kt.b.STANDARD
+             return sZ.f.lobbyNameIsGuild(ZZ) ? aZ.d.DISCORD_GUILD : sZ.e.lobbyNameIsDm(ZZ) ? aZ.d.DISCORD_DM : aZ.d.STANDARD
```

#### 667. `bundles/bloxd.io/main.js` (Changed code · before: `L14933` → after: `L14932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14932) · [Before (L14933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14933)

```diff
-               const St = (0, gt.hd)(tt);
+               const sZ = (0, pZ.od)(ZZ);
```

#### 668. `bundles/bloxd.io/main.js` (Changed code · before: `L14937-L14938` → after: `L14936-L14937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14936-L14937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14936-L14937) · [Before (L14937-L14938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14937-L14938)

```diff
-                 const Nt = (null !== (rt = null === (Bt = tt.match(/^0+\d/)) || void 0 === Bt || null === (kt = Bt[0]) || void 0 === kt ? void 0 : kt.length) && void 0 !== rt ? rt : 1) - 1;
-                 tt = `${"0".repeat(Nt)}${St}`
+                 const GZ = (null !== (fZ = null === (QZ = ZZ.match(/^0+\d/)) || void 0 === QZ || null === (aZ = QZ[0]) || void 0 === aZ ? void 0 : aZ.length) && void 0 !== fZ ? fZ : 1) - 1;
+                 ZZ = `${"0".repeat(GZ)}${sZ}`
```

#### 669. `bundles/bloxd.io/main.js` (Changed code · before: `L14951` → after: `L14950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14950) · [Before (L14951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14951)

```diff
-             if (Ot(kt) || rt.push("Game name is not valid"), (0, Nt.h)(kt) || rt.push("This game does not support creating custom lobbies"), tt.listedOptions.emojis && (St = tt.listedOptions.emojis, /^[\p{Emoji}]{1,3}$/u.test(St) || rt.push("You can only choose up to 3 emojis")), … [truncated]
+             if (AZ(aZ) || fZ.push("Game name is not valid"), (0, GZ.g)(aZ) || fZ.push("This game does not support creating custom lobbies"), ZZ.listedOptions.emojis && (sZ = ZZ.listedOptions.emojis, /^[\p{Emoji}]{1,3}$/u.test(sZ) || fZ.push("You can only choose up to 3 emojis")), … [truncated]
```

#### 670. `bundles/bloxd.io/main.js` (Changed code · before: `L14954` → after: `L14953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14953) · [Before (L14954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14954)

```diff
-               tt.worldOptions.voidDeathHeight && (Bt < dt.N || Bt > dt.F) && rt.push(`Void Death Height must be between ${dt.N} and ${dt.F}`), tt.worldOptions.worldBorder && (kt < dt.R || kt > dt.J) && rt.push(`World Border must be between ${dt.R} and ${dt.J}`), tt.worldOptions.w … [truncated]
+               ZZ.worldOptions.voidDeathHeight && (QZ < gZ.L || QZ > gZ.H) && fZ.push(`Void Death Height must be between ${gZ.L} and ${gZ.H}`), ZZ.worldOptions.worldBorder && (aZ < gZ.O || aZ > gZ.J) && fZ.push(`World Border must be between ${gZ.O} and ${gZ.J}`), ZZ.worldOptions.w … [truncated]
```

#### 671. `bundles/bloxd.io/main.js` (Changed code · before: `L14960` → after: `L14959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14959) · [Before (L14960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14960)

```diff
-             return tt !== kt.k && (void 0 !== (0, Mt.c)(Nt.d, tt) || (0, Lt.j)(tt))
+             return ZZ !== aZ.n && (void 0 !== (0, vZ.e)(GZ.e, ZZ) || (0, yZ.l)(ZZ))
```

#### 672. `bundles/bloxd.io/main.js` (Changed code · before: `L14966` → after: `L14965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14965) · [Before (L14966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14966)

```diff
-               const Bt = /^[a-z]+:\/\//i.test(tt) ? tt : `https://${tt}`;
+               const QZ = /^[a-z]+:\/\//i.test(ZZ) ? ZZ : `https://${ZZ}`;
```

#### 673. `bundles/bloxd.io/main.js` (Changed code · before: `L14975` → after: `L14974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14974) · [Before (L14975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14975)

```diff
-             const gt = Object.values(nt.d).find((tt => tt === `${St}.${Nt}`));
+             const pZ = Object.values(CZ.h).find((ZZ => ZZ === `${sZ}.${GZ}`));
```

#### 674. `bundles/bloxd.io/main.js` (Changed code · before: `L14998` → after: `L14997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L14997) · [Before (L14998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L14998)

```diff
-             } : rt && (0, Yt.c)(tt).length < Yt.r ? {
+             } : fZ && (0, rZ.d)(ZZ).length < rZ.w ? {
```

#### 675. `bundles/bloxd.io/main.js` (Changed code · before: `L15001` → after: `L15000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15000) · [Before (L15001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15001)

```diff
-                 min: String(Yt.r)
+                 min: String(rZ.w)
```

#### 676. `bundles/bloxd.io/main.js` (Changed code · before: `L15015` → after: `L15014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15014) · [Before (L15015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15015)

```diff
-                     if ("string" !== typeof rt.type) throw new Error(`Unknown schema type. typeof schema.type: ${typeof rt.type}. schema.type: ${rt.type}`);
+                     if ("string" !== typeof fZ.type) throw new Error(`Unknown schema type. typeof schema.type: ${typeof fZ.type}. schema.type: ${fZ.type}`);
```

#### 677. `bundles/bloxd.io/main.js` (Changed code · before: `L15051` → after: `L15050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15050) · [Before (L15051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15051)

```diff
-           const It = [42, 0, 47, 1, "h", 180, "a", 9, "f", 4, 8, 255, "length", 95, "g", 241, "e", "i", "undefined", void 0, "c", 239, 151, 86, 231, 63, 6, "fromCodePoint", 7, 12, "push", 249, 3, 2, 76, 28, 91, 8191, 88, 13, 14, "d", !1, 243, 5, 159, 120, 33554432, 67108864, 140, … [truncated]
+           const lZ = [92, 0, 1, "h", 3, "a", "i", 28, "e", 6, 4, 8, 255, "length", "undefined", void 0, "c", 2, 63, "fromCodePoint", 7, 12, "push", "d"];
```

#### 678. `bundles/bloxd.io/main.js` (Changed code · before: `L15054-L15065` → after: `L15053-L15065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15053-L15065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15053-L15065) · [Before (L15054-L15065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15054-L15065)

```diff
-             return tt[It[12]] = It[3], typeof Jt[tt[It[1]]] === It[18] ? Jt[tt[It[1]]] = function(...tt) {
-               for (tr(tt[It[12]] = It[3], tt[It[6]] = 'qHsCjLrkUoDJhlbRGQfWYBSZXNpOnIgPAiFmKEaeVTMctz}5:7!@8&y[x#>;)|,w{=v."2+~1u_<?^`%34$60/*(9]d', tt[It[0]] = "" + (tt[It[1]] || ""), tt[It[5]] = tt[It[0]].length, tt[It[9]] = [], tt[-It[2]] = It[1], tt[It[8]] = It[1], tt[It[2]]  … [truncated]
-                 if (tt[It[7]] = tt[It[6]].indexOf(tt[It[0]][tt[It[4]]]), tt[It[7]] !== -It[3])
-                   if (tt[It[2]] < It[1]) tt[It[2]] = tt[It[7]];
-                   else {
-                     tr(tt[It[2]] += tt[It[7]] * It[36], tt[-It[2]] |= tt[It[2]] << tt[It[8]], tt[It[8]] += (tt[It[2]] & It[37]) > It[38] ? It[39] : It[40]);
-                     do {
-                       tr(tt[It[9]].push(tt[-It[2]] & It[11]), tt[-It[2]] >>= It[10], tt[It[8]] -= It[10])
-                     } while (tt[It[8]] > It[28]);
-                     tt[It[2]] = -It[3]
-                   } return tt[It[2]] > -It[3] && tt[It[9]].push((tt[-It[2]] | tt[It[2]] << tt[It[8]]) & It[11]), Rt(tt[It[9]])
-             }(At[tt[It[1]]]) : Jt[tt[It[1]]]
+             for (jZ(ZZ[lZ[13]] = lZ[2], ZZ[lZ[5]] = '{JUnphmgKILPDFjeZ57Vc`3Qo2>BO[$u?N^|/"#df%M9.1_zRvlHSabE,~Y+=sGC!T(;)&ri*X@0xyktW4Aw<q68]}:', ZZ[lZ[0]] = "" + (ZZ[lZ[1]] || ""), ZZ[lZ[4]] = ZZ[lZ[0]].length, ZZ[lZ[10]] = [], ZZ[lZ[8]] = lZ[1], ZZ[lZ[9]] = lZ[1], ZZ[-lZ[7]] = … [truncated]
+               if (ZZ[lZ[6]] = ZZ[lZ[5]].indexOf(ZZ[lZ[0]][ZZ[lZ[3]]]), ZZ[lZ[6]] !== -lZ[2])
+                 if (ZZ[-lZ[7]] < lZ[1]) ZZ[-lZ[7]] = ZZ[lZ[6]];
+                 else {
+                   jZ(ZZ[-lZ[7]] += 91 * ZZ[lZ[6]], ZZ[lZ[8]] |= ZZ[-lZ[7]] << ZZ[lZ[9]], ZZ[lZ[9]] += (8191 & ZZ[-lZ[7]]) > 88 ? 13 : 14);
+                   do {
+                     jZ(ZZ[lZ[10]].push(ZZ[lZ[8]] & lZ[12]), ZZ[lZ[8]] >>= lZ[11], ZZ[lZ[9]] -= lZ[11])
+                   } while (ZZ[lZ[9]] > lZ[20]);
+                   ZZ[-lZ[7]] = -lZ[2]
+                 } return ZZ[-lZ[7]] > -lZ[2] && ZZ[lZ[10]].push((ZZ[lZ[8]] | ZZ[-lZ[7]] << ZZ[lZ[9]]) & lZ[12]),
+               function(...ZZ) {
+                 return ZZ[lZ[13]] = lZ[2], typeof YZ !== lZ[14] && YZ ? (new YZ).decode(new OZ(ZZ[lZ[1]])) : typeof FZ !== lZ[14] && FZ ? FZ.from(ZZ[lZ[1]]).toString("utf-8") : mZ(ZZ[lZ[1]])
+               }(ZZ[lZ[10]])
```

#### 679. `bundles/bloxd.io/main.js` (Changed code · before: `L15069` → after: `L15069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15069) · [Before (L15069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15069)

```diff
-             return tt[It[12]] = It[3], typeof zt !== It[18] && zt ? (new zt).decode(new lt(tt[It[1]])) : typeof ot !== It[18] && ot ? ot.from(tt[It[1]]).toString("utf-8") : vt(tt[It[1]])
+             return ZZ[lZ[13]] = lZ[2], typeof kZ[ZZ[lZ[1]]] === lZ[14] ? kZ[ZZ[lZ[1]]] = xZ(VZ[ZZ[lZ[1]]]) : kZ[ZZ[lZ[1]]]
```

#### 680. `bundles/bloxd.io/main.js` (Changed code · before: `L15083` → after: `L15081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15081) · [Before (L15083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15083)

```diff
-                 colour: Bt ? xt.v[Bt] : void 0
+                 colour: QZ ? IZ.s[QZ] : void 0
```

#### 681. `bundles/bloxd.io/main.js` (Changed code · before: `L15090` → after: `L15088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15088) · [Before (L15090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15090)

```diff
-             return tt > 999999 ? `${(tt/1e6).toFixed(rt)}m` : tt > 999 ? `${(tt/1e3).toFixed(rt)}k` : tt.toString()
+             return ZZ > 999999 ? `${(ZZ/1e6).toFixed(fZ)}m` : ZZ > 999 ? `${(ZZ/1e3).toFixed(fZ)}k` : ZZ.toString()
```

#### 682. `bundles/bloxd.io/main.js` (Changed code · before: `L15092-L15093` → after: `L15090-L15091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15090-L15091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15090-L15091) · [Before (L15092-L15093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15092-L15093)

```diff
-           tr(Jt = {}, At = ['VC4rz<imzfQFc>Ufo">&"&mWGR$S!N6Tu"5j`K%#S{d.~O,g5rArY', "uC<IRa>X|;mPgL}Vwy+kl!x>rWPkVO_pQVU`02[HQyZ@hRkN)~n^B!>_r", "KZ8^%69hDQ", "eh6&G42IsWwv^K#TKRPn`,%HSlG,+l]TRcI[S?+}DQBEPbuNJ_an|^}fk", 'l"?I!7]Q.o82%mvg#,4@J[q', '6n*k>)(ZM=wnKC"NK#D^M30_U>KvhC^ … [truncated]
-             tr(tt[It[12]] = It[1], tt[It[16]] = [function() {
+           jZ(kZ = {}, VZ = ["_5kx_yH%R~Y+I<]OmDoX%sM_VIvS7h", "tuD@3l*Slb~y;e,Ofb%$l0$os+XJk2=|8+J*$q!$0GK*[p92S1Uh", ';Q"g>wjU^C:@^v/7/DRb?+BzZeH`ceC"Piqu"+2|m', "3)laD6/oGeAraZVO$[bSdzUoy+eTF*vfh~?be4P4[+|", "q1fbayfDH~&WweT$)b&E)aeg8FKYYF:MCbU", 'tHRB>wcYHI[FRw3O+"XHRv,$y7fEuU … [truncated]
+             var ZZ, fZ, QZ, aZ = [function() {
```

#### 683. `bundles/bloxd.io/main.js` (Changed code · before: `L15101` → after: `L15099-L15100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15099-L15100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15099-L15100) · [Before (L15101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15101)

```diff
-             }], tt[It[13]] = It[19], tt[It[14]] = []);
+             }];
+             jZ(ZZ = void 0, fZ = []);
```

#### 684. `bundles/bloxd.io/main.js` (Changed code · before: `L15103` → after: `L15102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15102) · [Before (L15103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15103)

```diff
-               tr(tt[It[13]] = Object, tt[It[14]][It[30]]("".__proto__.constructor.name))
+               jZ(ZZ = Object, fZ[lZ[22]]("".__proto__.constructor.name))
```

#### 685. `bundles/bloxd.io/main.js` (Changed code · before: `L15105-L15108` → after: `L15104-L15108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15104-L15108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15104-L15108) · [Before (L15105-L15108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15105-L15108)

```diff
-             tt: for (tt[-It[15]] = It[1]; tt[-It[15]] < tt[It[16]][It[12]]; tt[-It[15]]++) try {
-               for (tt[It[13]] = tt[It[16]][tt[-It[15]]](), tt[It[17]] = It[1]; tt[It[17]] < tt[It[14]][It[12]]; tt[It[17]]++)
-                 if (typeof tt[It[13]][tt[It[14]][tt[It[17]]]] === It[18]) continue tt;
-               return tt[It[13]]
+             ZZ: for (QZ = lZ[1]; QZ < aZ[lZ[13]]; QZ++) try {
+               var sZ;
+               for (ZZ = aZ[QZ](), sZ = lZ[1]; sZ < fZ[lZ[13]]; sZ++)
+                 if (typeof ZZ[fZ[sZ]] === lZ[14]) continue ZZ;
+               return ZZ
```

#### 686. `bundles/bloxd.io/main.js` (Changed code · before: `L15110-L15112` → after: `L15110-L15112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15110-L15112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15110-L15112) · [Before (L15110-L15112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15110-L15112)

```diff
-             return tt[It[13]] || this
-           }() || {}, zt = qt.TextDecoder, lt = qt.Uint8Array, ot = qt.Cx, et = qt.String || String, Ht = qt.Array || Array, vt = function(...tt) {
-             return tr(tt[It[12]] = It[1], tt[-It[31]] = new Ht(128), tt[It[20]] = et[It[27]] || et.fromCharCode, tt[-It[21]] = []),
+             return ZZ || this
+           }() || {}, YZ = DZ.TextDecoder, OZ = DZ.Uint8Array, FZ = DZ.BI, TZ = DZ.String || String, RZ = DZ.Array || Array, mZ = function(...ZZ) {
+             return jZ(ZZ[lZ[13]] = lZ[1], ZZ[lZ[5]] = new RZ(128), ZZ[lZ[2]] = TZ[lZ[19]] || TZ.fromCharCode, ZZ[lZ[16]] = []),
```

#### 687. `bundles/bloxd.io/main.js` (Changed code · before: `L15114-L15115` → after: `L15114-L15115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15114-L15115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15114-L15115) · [Before (L15114-L15115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15114-L15115)

```diff
-                 for (tr(rt[It[12]] = It[3], rt[It[24]] = It[19], rt[It[23]] = It[19], rt[It[20]] = rt[It[1]][It[12]], tt[-It[21]][It[12]] = It[1]), rt[It[22]] = It[1]; rt[It[22]] < rt[It[20]];) tr(rt[It[23]] = rt[It[1]][rt[It[22]]++], rt[It[23]] <= 127 ? rt[It[24]] = rt[It[23]] : … [truncated]
-                 return tt[-It[21]].join("")
+                 for (jZ(fZ[lZ[13]] = lZ[2], fZ[lZ[2]] = lZ[15], fZ[lZ[17]] = lZ[15], fZ[lZ[4]] = fZ[lZ[1]][lZ[13]], ZZ[lZ[16]][lZ[13]] = lZ[1]), fZ[lZ[10]] = lZ[1]; fZ[lZ[10]] < fZ[lZ[4]];) jZ(fZ[lZ[17]] = fZ[lZ[1]][fZ[lZ[10]]++], fZ[lZ[17]] <= 127 ? fZ[lZ[2]] = fZ[lZ[17]] : fZ[l … [truncated]
+                 return ZZ[lZ[16]].join("")
```

#### 688. `bundles/bloxd.io/main.js` (Changed code · before: `L15117-L15170` → after: `L15117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15117) · [Before (L15117-L15170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15117-L15170)

```diff
-           }()), Gt(77) + "n" in Et && function(...tt) {
-             function rt(...tt) {
-               for (tr(tt[It[12]] = It[3], tt[It[3]] = '9nkcI;=e|x/CuH1RZEj.}<%rF7hyv2fp68GiNXJ>[q:Om$d{s)zaPo"`DB3MTAS4gKQ+Vbt&_W*l^~?50U!YL]#(w,@', tt[It[33]] = "" + (tt[It[1]] || ""), tt[It[32]] = tt[It[33]].length, tt[It[41]] = [], tt[It[16]] = It[1], tt[It[8]] = It[1], tt[It[ … [truncated]
-                 if (tt[It[35]] = tt[It[3]].indexOf(tt[It[33]][tt[-It[34]]]), tt[It[35]] !== -It[3])
-                   if (tt[It[14]] < It[1]) tt[It[14]] = tt[It[35]];
-                   else {
-                     tr(tt[It[14]] += tt[It[35]] * It[36], tt[It[16]] |= tt[It[14]] << tt[It[8]], tt[It[8]] += (tt[It[14]] & It[37]) > It[38] ? It[39] : It[40]);
-                     do {
-                       tr(tt[It[41]].push(tt[It[16]] & It[11]), tt[It[16]] >>= It[10], tt[It[8]] -= It[10])
-                     } while (tt[It[8]] > It[28]);
-                     tt[It[14]] = -It[3]
-                   } return tt[It[14]] > -It[3] && tt[It[41]].push((tt[It[16]] | tt[It[14]] << tt[It[8]]) & It[11]), Rt(tt[It[41]])
-             }
- 
-             function Bt(...tt) {
-               return tt[It[12]] = It[3], typeof Jt[tt[It[1]]] === It[18] ? Jt[tt[It[1]]] = rt(At[tt[It[1]]]) : Jt[tt[It[1]]]
- ... (38 more removed lines; see GitHub link above)
+           }()), UZ = Math[wZ(117)](111 * Math[wZ(118)](KZ[lZ[23]] * (KZ[lZ[23]] - lZ[2]))) + 165;
```

#### 689. `bundles/bloxd.io/main.js` (Changed code · before: `L15174` → after: `L15121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15121) · [Before (L15174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15174)

```diff
-         }, , , , (tt, rt, Bt) => {
+         }, , , , , , , , (ZZ, fZ, QZ) => {
```

#### 690. `bundles/bloxd.io/main.js` (Changed code · before: `L15176-L15180` → after: `L15123-L15127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15123-L15127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15123-L15127) · [Before (L15176-L15180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15176-L15180)

```diff
-             c: () => St,
-             g: () => Nt,
-             k: () => gt,
-             l: () => Lt,
-             o: () => Yt
+             b: () => sZ,
+             d: () => GZ,
+             e: () => pZ,
+             f: () => yZ,
+             g: () => rZ
```

#### 691. `bundles/bloxd.io/main.js` (Changed code · before: `L15182` → after: `L15129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15129) · [Before (L15182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15182)

```diff
-           var kt = Bt(471);
+           var aZ = QZ(481);
```

#### 692. `bundles/bloxd.io/main.js` (Changed code · before: `L15200` → after: `L15147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15147) · [Before (L15200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15200)

```diff
-               return `${tt}-${rt=rt.padStart(this.MIN_SNOWFLAKE_LENGTH,"0")}`
+               return `${ZZ}-${fZ=fZ.padStart(this.MIN_SNOWFLAKE_LENGTH,"0")}`
```

#### 693. `bundles/bloxd.io/main.js` (Changed code · before: `L15209` → after: `L15156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15156) · [Before (L15209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15209)

```diff
-                   throw new Error(`Failed to parse Discord-context parameters: ${JSON.stringify(tt)}`)
+                   throw new Error(`Failed to parse Discord-context parameters: ${JSON.stringify(ZZ)}`)
```

#### 694. `bundles/bloxd.io/main.js` (Changed code · before: `L15265-L15267` → after: `L15212-L15214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15212-L15214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15212-L15214) · [Before (L15265-L15267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15265-L15267)

```diff
-             [kt.b.LOCAL]: "http://localhost:3000/auth-callback/discord",
-             [kt.b.PREPROD]: "https://preprod.bloxd.io/auth-callback/discord",
-             [kt.b.PRODUCTION]: "https://bloxd.io/auth-callback/discord"
+             [aZ.e.LOCAL]: "http://localhost:3000/auth-callback/discord",
+             [aZ.e.PREPROD]: "https://preprod.bloxd.io/auth-callback/discord",
+             [aZ.e.PRODUCTION]: "https://bloxd.io/auth-callback/discord"
```

#### 695. `bundles/bloxd.io/main.js` (Changed code · before: `L15269` → after: `L15216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15216) · [Before (L15269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15269)

```diff
-         }, , , , , , , , (tt, rt, Bt) => {
+         }, , , (ZZ, fZ, QZ) => {
```

#### 696. `bundles/bloxd.io/main.js` (Changed code · before: `L15271-L15272` → after: `L15218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15218) · [Before (L15271-L15272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15271-L15272)

```diff
-             c: () => gt,
-             e: () => Ut,
+             d: () => pZ,
```

#### 697. `bundles/bloxd.io/main.js` (Changed code · before: `L15276-L15278` → after: `L15222-L15225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15222-L15225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15222-L15225) · [Before (L15276-L15278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15276-L15278)

```diff
-             l: () => Dt,
-             p: () => St,
-             r: () => Nt
+             n: () => rZ,
+             o: () => NZ,
+             s: () => sZ,
+             w: () => GZ
```

#### 698. `bundles/bloxd.io/main.js` (Changed code · before: `L15293` → after: `L15240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15240) · [Before (L15293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15293)

```diff
-             return rt.length >= Nt ? rt : null
+             return fZ.length >= GZ ? fZ : null
```

#### 699. `bundles/bloxd.io/main.js` (Changed code · before: `L15297` → after: `L15244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15244) · [Before (L15297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15297)

```diff
-             return Bt ? `/${tt}/${rt}/${encodeURIComponent(Bt)}` : `/${tt}/${rt}`
+             return QZ ? `/${ZZ}/${fZ}/${encodeURIComponent(QZ)}` : `/${ZZ}/${fZ}`
```

#### 700. `bundles/bloxd.io/main.js` (Changed code · before: `L15306` → after: `L15253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15253) · [Before (L15306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15306)

```diff
-             return tt.urlId ? Yt("player", tt.urlId, null !== (rt = Lt(tt.name)) && void 0 !== rt ? rt : tt.name) : `/player/${encodeURIComponent(tt.name)}`
+             return ZZ.urlId ? rZ("player", ZZ.urlId, null !== (fZ = yZ(ZZ.name)) && void 0 !== fZ ? fZ : ZZ.name) : `/player/${encodeURIComponent(ZZ.name)}`
```

#### 701. `bundles/bloxd.io/main.js` (Changed code · before: `L15331` → after: `L15278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15278) · [Before (L15331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15331)

```diff
-         }, , , , , , , , , (tt, rt, Bt) => {
+         }, , , , , , , (ZZ, fZ, QZ) => {
```

#### 702. `bundles/bloxd.io/main.js` (Changed code · before: `L15338-L15342` → after: `L15285-L15289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15285-L15289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15285-L15289) · [Before (L15338-L15342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15338-L15342)

```diff
-             N: () => Kt,
-             R: () => Wt,
-             V: () => dt,
-             Y: () => gt,
-             d: () => Lt,
+             L: () => hZ,
+             O: () => qZ,
+             P: () => gZ,
+             T: () => pZ,
+             e: () => yZ,
```

#### 703. `bundles/bloxd.io/main.js` (Changed code · before: `L15345-L15346` → after: `L15292-L15294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15292-L15294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15292-L15294) · [Before (L15345-L15346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15345-L15346)

```diff
-             l: () => xt,
-             m: () => Nt,
+             j: () => IZ,
+             k: () => GZ,
+             o: () => CZ,
```

#### 704. `bundles/bloxd.io/main.js` (Changed code · before: `L15349-L15350` → after: `L15297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15297) · [Before (L15349-L15350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15349-L15350)

```diff
-             w: () => Xt,
-             x: () => kt
+             w: () => aZ
```

#### 705. `bundles/bloxd.io/main.js` (Changed code · before: `L15363` → after: `L15310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15310) · [Before (L15363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15363)

```diff
-               return null !== (kt = null === tt || void 0 === tt ? void 0 : tt[Bt]) && void 0 !== kt ? kt : ""
+               return null !== (aZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ[QZ]) && void 0 !== aZ ? aZ : ""
```

#### 706. `bundles/bloxd.io/main.js` (Changed code · before: `L15388` → after: `L15335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15335) · [Before (L15388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15388)

```diff
-         }, , , , , , , , , (tt, rt, Bt) => {
+         }, , , (ZZ, fZ, QZ) => {
```

#### 707. `bundles/bloxd.io/main.js` (Changed code · before: `L15393` → after: `L15340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15340) · [Before (L15393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15393)

```diff
-         }, , , (tt, rt, Bt) => {
+         }, , , , , , , (ZZ, fZ, QZ) => {
```

#### 708. `bundles/bloxd.io/main.js` (Changed code · before: `L15395` → after: `L15342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15342) · [Before (L15395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15395)

```diff
-             b: () => it
+             c: () => uZ
```

#### 709. `bundles/bloxd.io/main.js` (Changed code · before: `L15425` → after: `L15372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15372) · [Before (L15425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15425)

```diff
-         }, , , (tt, rt, Bt) => {
+         }, , , , , , , (ZZ, fZ, QZ) => {
```

#### 710. `bundles/bloxd.io/main.js` (Changed code · before: `L15427-L15428` → after: `L15374-L15375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15374-L15375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15374-L15375) · [Before (L15427-L15428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15427-L15428)

```diff
-             B: () => Nt.m,
-             F: () => Qt,
+             B: () => pZ,
+             C: () => GZ.n,
```

#### 711. `bundles/bloxd.io/main.js` (Changed code · before: `L15433-L15439` → after: `L15379-L15387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15379-L15387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15379-L15387) · [Before (L15433-L15439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15433-L15439)

```diff
-             L: () => Xt,
-             e: () => Lt,
-             i: () => Yt,
-             m: () => dt,
-             q: () => it,
-             s: () => Mt,
-             u: () => Wt,
+             N: () => zZ,
+             O: () => cZ,
+             Q: () => nZ,
+             b: () => yZ,
+             c: () => rZ,
+             g: () => gZ,
+             k: () => uZ,
+             o: () => vZ,
+             r: () => qZ,
```

#### 712. `bundles/bloxd.io/main.js` (Changed code · before: `L15442-L15443` → after: `L15390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15390) · [Before (L15442-L15443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15442-L15443)

```diff
-             x: () => Ut,
-             y: () => gt
+             x: () => KZ
```

#### 713. `bundles/bloxd.io/main.js` (Changed code · before: `L15445` → after: `L15392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15392) · [Before (L15445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15445)

```diff
-           var kt = Bt(120),
+           var aZ = QZ(121),
```

#### 714. `bundles/bloxd.io/main.js` (Changed code · before: `L15447` → after: `L15394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15394) · [Before (L15447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15447)

```diff
-             Nt = Bt(816);
+             GZ = QZ(787);
```

#### 715. `bundles/bloxd.io/main.js` (Changed code · before: `L15451` → after: `L15398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15398) · [Before (L15451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15451)

```diff
-             return null !== (tt = navigator.gpu) && void 0 !== tt ? tt : null
+             return null !== (ZZ = navigator.gpu) && void 0 !== ZZ ? ZZ : null
```

#### 716. `bundles/bloxd.io/main.js` (Changed code · before: `L15455` → after: `L15402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15402) · [Before (L15455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15455)

```diff
-               return tt ? await (0, Nt.k)(tt) : null
+               return ZZ ? await (0, GZ.l)(ZZ) : null
```

#### 717. `bundles/bloxd.io/main.js` (Changed code · before: `L15457` → after: `L15404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15404) · [Before (L15457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15457)

```diff
-               return console.error(`Couldn't get a WebGPU adapter to ${rt}.`, Bt), null
+               return console.error(`Couldn't get a WebGPU adapter to ${fZ}.`, QZ), null
```

#### 718. `bundles/bloxd.io/main.js` (Changed code · before: `L15479` → after: `L15426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15426) · [Before (L15479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15479)

```diff
-             return nt(tt, "gen-12lp", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (rt = null === (Bt = globalThis.navigator) || void 0 === Bt ? void 0 : Bt.userAgent) && void 0 !== rt ? rt : "")
+             return CZ(ZZ, "gen-12lp", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (fZ = null === (QZ = globalThis.navigator) || void 0 === QZ ? void 0 : QZ.userAgent) && void 0 !== fZ ? fZ : "")
```

#### 719. `bundles/bloxd.io/main.js` (Changed code · before: `L15488` → after: `L15435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15435) · [Before (L15488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15488)

```diff
-             return nt(tt, "gen-9", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (rt = null === (Bt = globalThis.navigator) || void 0 === Bt ? void 0 : Bt.userAgent) && void 0 !== rt ? rt : "")
+             return CZ(ZZ, "gen-9", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (fZ = null === (QZ = globalThis.navigator) || void 0 === QZ ? void 0 : QZ.userAgent) && void 0 !== fZ ? fZ : "")
```

#### 720. `bundles/bloxd.io/main.js` (Changed code · before: `L15493` → after: `L15440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15440) · [Before (L15493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15493)

```diff
-             let kt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (rt = null === (Bt = globalThis.navigator) || void 0 === Bt ? void 0 : Bt.userAgent) && void 0 !== rt ? rt : "";
+             let aZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (fZ = null === (QZ = globalThis.navigator) || void 0 === QZ ? void 0 : QZ.userAgent) && void 0 !== fZ ? fZ : "";
```

#### 721. `bundles/bloxd.io/main.js` (Changed code · before: `L15503` → after: `L15450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15450) · [Before (L15503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15503)

```diff
-             let kt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (rt = null === (Bt = globalThis.navigator) || void 0 === Bt ? void 0 : Bt.userAgent) && void 0 !== rt ? rt : "";
+             let aZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (fZ = null === (QZ = globalThis.navigator) || void 0 === QZ ? void 0 : QZ.userAgent) && void 0 !== fZ ? fZ : "";
```

#### 722. `bundles/bloxd.io/main.js` (Changed code · before: `L15512` → after: `L15459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15459) · [Before (L15512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15512)

```diff
-         }, , (tt, rt, Bt) => {
+         }, , , , , , (ZZ, fZ, QZ) => {
```

#### 723. `bundles/bloxd.io/main.js` (Changed code · before: `L15514` → after: `L15461-L15462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15461-L15462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15461-L15462) · [Before (L15514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15514)

```diff
-             d: () => gt,
+             c: () => pZ,
+             g: () => GZ,
```

#### 724. `bundles/bloxd.io/main.js` (Changed code · before: `L15516-L15518` → after: `L15464-L15465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15464-L15465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15464-L15465) · [Before (L15516-L15518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15516-L15518)

```diff
-             i: () => Lt,
-             k: () => Dt,
-             m: () => St
+             l: () => NZ,
+             n: () => sZ
```

#### 725. `bundles/bloxd.io/main.js` (Changed code · before: `L15520` → after: `L15467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15467) · [Before (L15520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15520)

```diff
-           var kt = Bt(824);
+           var aZ = QZ(796);
```

#### 726. `bundles/bloxd.io/main.js` (Changed code · before: `L15548` → after: `L15495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15495) · [Before (L15548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15548)

```diff
-               (0, kt.E)(tt, rt, dt)
+               (0, aZ.K)(ZZ, fZ, gZ)
```

#### 727. `bundles/bloxd.io/main.js` (Changed code · before: `L15562-L15563` → after: `L15509-L15510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15509-L15510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15509-L15510) · [Before (L15562-L15563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15562-L15563)

```diff
-               vendor: null !== (rt = null === (Bt = tt.info) || void 0 === Bt ? void 0 : Bt.vendor) && void 0 !== rt ? rt : "",
-               architecture: null !== (kt = null === (St = tt.info) || void 0 === St ? void 0 : St.architecture) && void 0 !== kt ? kt : ""
+               vendor: null !== (fZ = null === (QZ = ZZ.info) || void 0 === QZ ? void 0 : QZ.vendor) && void 0 !== fZ ? fZ : "",
+               architecture: null !== (aZ = null === (sZ = ZZ.info) || void 0 === sZ ? void 0 : sZ.architecture) && void 0 !== aZ ? aZ : ""
```

#### 728. `bundles/bloxd.io/main.js` (Changed code · before: `L15569` → after: `L15516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15516) · [Before (L15569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15569)

```diff
-             return /swiftshader/i.test(`${null!==(rt=null===(Bt=tt.info)||void 0===Bt?void 0:Bt.vendor)&&void 0!==rt?rt:""} ${null!==(kt=null===(St=tt.info)||void 0===St?void 0:St.architecture)&&void 0!==kt?kt:""}`)
+             return /swiftshader/i.test(`${null!==(fZ=null===(QZ=ZZ.info)||void 0===QZ?void 0:QZ.vendor)&&void 0!==fZ?fZ:""} ${null!==(aZ=null===(sZ=ZZ.info)||void 0===sZ?void 0:sZ.architecture)&&void 0!==aZ?aZ:""}`)
```

#### 729. `bundles/bloxd.io/main.js` (Changed code · before: `L15574` → after: `L15521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15521) · [Before (L15574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15574)

```diff
-             return null !== (rt = null !== (Bt = null === (kt = tt.info) || void 0 === kt ? void 0 : kt.isFallbackAdapter) && void 0 !== Bt ? Bt : tt.isFallbackAdapter) && void 0 !== rt && rt
+             return null !== (fZ = null !== (QZ = null === (aZ = ZZ.info) || void 0 === aZ ? void 0 : aZ.isFallbackAdapter) && void 0 !== QZ ? QZ : ZZ.isFallbackAdapter) && void 0 !== fZ && fZ
```

#### 730. `bundles/bloxd.io/main.js` (Changed code · before: `L15580` → after: `L15527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15527) · [Before (L15580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15580)

```diff
-         }, , , , , , , , (tt, rt, Bt) => {
+         }, , , , , , , , , (ZZ, fZ, QZ) => {
```

#### 731. `bundles/bloxd.io/main.js` (Changed code · before: `L15584-L15586` → after: `L15530-L15533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15530-L15533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15530-L15533) · [Before (L15584-L15586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15584-L15586)

```diff
-             C: () => wt,
-             E: () => ft,
-             F: () => Wt,
+             D: () => rZ,
+             H: () => cZ,
+             K: () => zZ,
+             N: () => qZ,
```

#### 732. `bundles/bloxd.io/main.js` (Changed code · before: `L15588-L15594` → after: `L15535-L15541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15535-L15541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15535-L15541) · [Before (L15588-L15594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15588-L15594)

```diff
-             h: () => ht,
-             l: () => Qt,
-             p: () => Xt,
-             s: () => Kt,
-             u: () => Dt,
-             x: () => xt,
-             y: () => dt
+             g: () => bZ,
+             j: () => JZ,
+             m: () => nZ,
+             n: () => hZ,
+             r: () => NZ,
+             v: () => IZ,
+             z: () => gZ
```

#### 733. `bundles/bloxd.io/main.js` (Changed code · before: `L15618` → after: `L15565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15565) · [Before (L15618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15618)

```diff
-                     vendor: null !== (Bt = tt.getParameter(null !== (kt = null === Yt || void 0 === Yt ? void 0 : Yt.UNMASKED_VENDOR_WEBGL) && void 0 !== kt ? kt : tt.VENDOR)) && void 0 !== Bt ? Bt : "",
+                     vendor: null !== (QZ = ZZ.getParameter(null !== (aZ = null === rZ || void 0 === rZ ? void 0 : rZ.UNMASKED_VENDOR_WEBGL) && void 0 !== aZ ? aZ : ZZ.VENDOR)) && void 0 !== QZ ? QZ : "",
```

#### 734. `bundles/bloxd.io/main.js` (Changed code · before: `L15645` → after: `L15592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15592) · [Before (L15645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15645)

```diff
-             return St ? kt : void 0
+             return sZ ? aZ : void 0
```

#### 735. `bundles/bloxd.io/main.js` (Changed code · before: `L15672` → after: `L15619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15619) · [Before (L15672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15672)

```diff
-             return St && null !== (tt = kt) && void 0 !== tt && tt.renderer ? kt : nt
+             return sZ && null !== (ZZ = aZ) && void 0 !== ZZ && ZZ.renderer ? aZ : CZ
```

#### 736. `bundles/bloxd.io/main.js` (Changed code · before: `L15689` → after: `L15636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15636) · [Before (L15689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15689)

```diff
-             it ??= null !== (rt = null === (Bt = tt.getSupportedExtensions()) || void 0 === Bt ? void 0 : Bt.includes("KHR_parallel_shader_compile")) && void 0 !== rt ? rt : null
+             uZ ??= null !== (fZ = null === (QZ = ZZ.getSupportedExtensions()) || void 0 === QZ ? void 0 : QZ.includes("KHR_parallel_shader_compile")) && void 0 !== fZ ? fZ : null
```

#### 737. `bundles/bloxd.io/main.js` (Changed code · before: `L15709` → after: `L15656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15656) · [Before (L15709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15709)

```diff
-         }, , , (tt, rt, Bt) => {
+         }, , , , , (ZZ, fZ, QZ) => {
```

#### 738. `bundles/bloxd.io/main.js` (Changed code · before: `L15711-L15713` → after: `L15658-L15659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15658-L15659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15658-L15659) · [Before (L15711-L15713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15711-L15713)

```diff
-             B: () => jt,
-             E: () => ft,
-             G: () => wt,
+             c: () => qZ,
+             d: () => CZ,
```

#### 739. `bundles/bloxd.io/main.js` (Changed code · before: `L15716-L15719` → after: `L15663-L15665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15663-L15665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15663-L15665) · [Before (L15716-L15719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15716-L15719)

```diff
-             k: () => Ot,
-             l: () => ht,
-             o: () => Xt,
-             s: () => Pt,
+             m: () => SZ,
+             n: () => oZ,
+             q: () => hZ,
```

#### 740. `bundles/bloxd.io/main.js` (Changed code · before: `L15721-L15722` → after: `L15667-L15669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15667-L15669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15667-L15669) · [Before (L15721-L15722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15721-L15722)

```diff
-             v: () => Kt,
-             x: () => Ut
+             x: () => WZ,
+             y: () => zZ,
+             z: () => cZ
```

#### 741. `bundles/bloxd.io/main.js` (Changed code · before: `L15724-L15726` → after: `L15671-L15673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15671-L15673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15671-L15673) · [Before (L15724-L15726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15724-L15726)

```diff
-           var kt = Bt(848),
-             St = Bt(831),
-             Nt = Bt(31);
+           var aZ = QZ(820),
+             sZ = QZ(806),
+             GZ = QZ(34);
```

#### 742. `bundles/bloxd.io/main.js` (Changed code · before: `L15745` → after: `L15692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15692) · [Before (L15745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15745)

```diff
-             tt && !Zt() && Nt.i.setItem(gt, !0), ft()
+             ZZ && !oZ() && GZ.j.setItem(pZ, !0), zZ()
```

#### 743. `bundles/bloxd.io/main.js` (Changed code · before: `L15764` → after: `L15711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15711) · [Before (L15764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15764)

```diff
-             return !0 === Nt.i.getItem(gt)
+             return !0 === GZ.j.getItem(pZ)
```

#### 744. `bundles/bloxd.io/main.js` (Changed code · before: `L15768-L15769` → after: `L15715-L15716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15715-L15716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15715-L15716) · [Before (L15768-L15769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15768-L15769)

```diff
-             const tt = Nt.i.getItem(Lt);
-             return kt.m.includes(tt) ? tt : null
+             const ZZ = GZ.j.getItem(yZ);
+             return aZ.m.includes(ZZ) ? ZZ : null
```

#### 745. `bundles/bloxd.io/main.js` (Changed code · before: `L15773-L15774` → after: `L15720-L15721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15720-L15721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15720-L15721) · [Before (L15773-L15774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15773-L15774)

```diff
-             const tt = Nt.i.getItem(Dt);
-             return "number" === typeof tt && Number.isFinite(tt) ? tt : 0
+             const ZZ = GZ.j.getItem(NZ);
+             return "number" === typeof ZZ && Number.isFinite(ZZ) ? ZZ : 0
```

#### 746. `bundles/bloxd.io/main.js` (Changed code · before: `L15778` → after: `L15725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15725) · [Before (L15778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15778)

```diff
-             Nt.i.setItem(Lt, tt), Nt.i.setItem(Yt, !rt);
+             GZ.j.setItem(yZ, ZZ), GZ.j.setItem(rZ, !fZ);
```

#### 747. `bundles/bloxd.io/main.js` (Changed code · before: `L15780` → after: `L15727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15727) · [Before (L15780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15780)

```diff
-             Nt.i.setItem(Dt, Bt ? Qt() + 1 : 0)
+             GZ.j.setItem(NZ, QZ ? JZ() + 1 : 0)
```

#### 748. `bundles/bloxd.io/main.js` (Changed code · before: `L15784` → after: `L15731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15731) · [Before (L15784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15784)

```diff
-             return !0 === Nt.i.getItem(Yt)
+             return !0 === GZ.j.getItem(rZ)
```

#### 749. `bundles/bloxd.io/main.js` (Changed code · before: `L15788` → after: `L15735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15735) · [Before (L15788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15788)

```diff
-             let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : St.d.old_intel_webgpu_v1,
+             let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sZ.c.old_intel_webgpu_v1,
```

#### 750. `bundles/bloxd.io/main.js` (Changed code · before: `L15803` → after: `L15750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15750) · [Before (L15803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15803)

```diff
-         }, , , , (tt, rt, Bt) => {
+         }, , , , , (ZZ, fZ, QZ) => {
```

#### 751. `bundles/bloxd.io/main.js` (Changed code · before: `L15807-L15808` → after: `L15755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15755) · [Before (L15807-L15808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15807-L15808)

```diff
-             k: () => Yt,
-             l: () => xt
+             k: () => IZ
```

#### 752. `bundles/bloxd.io/main.js` (Changed code · before: `L15810-L15812` → after: `L15757-L15759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15757-L15759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15757-L15759) · [Before (L15810-L15812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15810-L15812)

```diff
-           var kt = Bt(837),
-             St = Bt(31),
-             Nt = Bt(846);
+           var aZ = QZ(814),
+             sZ = QZ(34),
+             GZ = QZ(817);
```

#### 753. `bundles/bloxd.io/main.js` (Changed code · before: `L15816` → after: `L15763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15763) · [Before (L15816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15816)

```diff
-               const Bt = Nt.Qb[tt].bucketWeights;
+               const QZ = GZ.Kb[ZZ].bucketWeights;
```

#### 754. `bundles/bloxd.io/main.js` (Changed code · before: `L15819` → after: `L15766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15766) · [Before (L15819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15819)

```diff
-               const rt = `ab_p_${tt}`;
+               const fZ = `ab_p_${ZZ}`;
```

#### 755. `bundles/bloxd.io/main.js` (Changed code · before: `L15822` → after: `L15769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15769) · [Before (L15822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15822)

```diff
-                 Bt = parseFloat(St.i.getItem(rt))
+                 QZ = parseFloat(sZ.j.getItem(fZ))
```

#### 756. `bundles/bloxd.io/main.js` (Changed code · before: `L15824` → after: `L15771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15771) · [Before (L15824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15824)

```diff
-                 console.error(`Failed to parse user percentile for "${tt}", defaulting to a random percentile:`, kt)
+                 console.error(`Failed to parse user percentile for "${ZZ}", defaulting to a random percentile:`, aZ)
```

#### 757. `bundles/bloxd.io/main.js` (Changed code · before: `L15826` → after: `L15773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15773) · [Before (L15826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15826)

```diff
-               return (isNaN(Bt) || Bt < 0 || Bt >= 1) && (Bt = Math.random()), St.i.setItem(rt, Bt), Bt
+               return (isNaN(QZ) || QZ < 0 || QZ >= 1) && (QZ = Math.random()), sZ.j.setItem(fZ, QZ), QZ
```

#### 758. `bundles/bloxd.io/main.js` (Changed code · before: `L15831` → after: `L15778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15778) · [Before (L15831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15831)

```diff
-             for (const rt in Nt.Qb) tt[rt] = gt(rt);
+             for (const fZ in GZ.Kb) ZZ[fZ] = pZ(fZ);
```

#### 759. `bundles/bloxd.io/main.js` (Changed code · before: `L15836` → after: `L15783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15783) · [Before (L15836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15836)

```diff
-             const rt = Nt.Qb[tt].bucketWeights;
+             const fZ = GZ.Kb[ZZ].bucketWeights;
```

#### 760. `bundles/bloxd.io/main.js` (Changed code · before: `L15845` → after: `L15792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15792) · [Before (L15845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15845)

```diff
-             return `ab_exposed_${tt}`
+             return `ab_exposed_${ZZ}`
```

#### 761. `bundles/bloxd.io/main.js` (Changed code · before: `L15849` → after: `L15796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15796) · [Before (L15849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15849)

```diff
-             Dt.has(tt) || (Dt.add(tt), St.i.setItem(dt(tt), !0))
+             NZ.has(ZZ) || (NZ.add(ZZ), sZ.j.setItem(gZ(ZZ), !0))
```

#### 762. `bundles/bloxd.io/main.js` (Changed code · before: `L15853` → after: `L15800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15800) · [Before (L15853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15853)

```diff
-             return Dt.has(tt) || !0 === St.i.getItem(dt(tt))
+             return NZ.has(ZZ) || !0 === sZ.j.getItem(gZ(ZZ))
```

#### 763. `bundles/bloxd.io/main.js` (Changed code · before: `L15855` → after: `L15802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15802) · [Before (L15855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15855)

```diff
-         }, , , , , , (tt, rt, Bt) => {
+         }, , , , , , , , (ZZ, fZ, QZ) => {
```

#### 764. `bundles/bloxd.io/main.js` (Changed code · before: `L15862` → after: `L15809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15809) · [Before (L15862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15862)

```diff
-             throw new Error(`Failed to determine A/B testing bucket: test key=${Bt} user percentile=${rt} bucket weights=${JSON.stringify(tt)}`)
+             throw new Error(`Failed to determine A/B testing bucket: test key=${QZ} user percentile=${fZ} bucket weights=${JSON.stringify(ZZ)}`)
```

#### 765. `bundles/bloxd.io/main.js` (Changed code · before: `L15867` → after: `L15814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15814) · [Before (L15867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15867)

```diff
-         }, , , , , , , , , (tt, rt, Bt) => {
+         }, , , (ZZ, fZ, QZ) => {
```

#### 766. `bundles/bloxd.io/main.js` (Changed code · before: `L15873-L15877` → after: `L15820-L15824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15820-L15824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15820-L15824) · [Before (L15873-L15877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15873-L15877)

```diff
-             A: () => ut,
-             Bb: () => Ft,
-             Cb: () => Qt,
-             E: () => At,
-             Eb: () => qt,
+             B: () => PZ,
+             Db: () => rZ,
+             F: () => vZ,
+             Gb: () => sZ,
+             H: () => eZ,
```

#### 767. `bundles/bloxd.io/main.js` (Changed code · before: `L15879-L15880` → after: `L15826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15826) · [Before (L15879-L15880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15879-L15880)

```diff
-             I: () => Mt,
-             K: () => bt,
+             J: () => CZ,
```

#### 768. `bundles/bloxd.io/main.js` (Changed code · before: `L15885-L15886` → after: `L15831-L15832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15831-L15832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15831-L15832) · [Before (L15885-L15886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15885-L15886)

```diff
-             Qb: () => zt,
-             Sb: () => kt,
+             S: () => KZ,
+             T: () => oZ,
```

#### 769. `bundles/bloxd.io/main.js` (Changed code · before: `L15890-L15891` → after: `L15835-L15836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15835-L15836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15835-L15836) · [Before (L15890-L15891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15890-L15891)

```diff
-             b: () => Nt,
-             bb: () => ht,
+             ab: () => hZ,
+             cb: () => WZ,
```

#### 770. `bundles/bloxd.io/main.js` (Changed code · before: `L15903-L15904` → after: `L15846-L15847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15846-L15847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15846-L15847) · [Before (L15903-L15904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15903-L15904)

```diff
-             q: () => st,
-             qb: () => Dt,
+             o: () => dZ,
+             ob: () => qZ,
```

#### 771. `bundles/bloxd.io/main.js` (Changed code · before: `L15910` → after: `L15853-L15854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15853-L15854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15853-L15854) · [Before (L15910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15910)

```diff
-             yb: () => Tt
+             y: () => iZ,
+             zb: () => UZ
```

#### 772. `bundles/bloxd.io/main.js` (Changed code · before: `L15993` → after: `L15934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15934) · [Before (L15993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L15993)

```diff
-                 ccuAnalyticsOtherLabels: ["zL", "VL"]
+                 ccuAnalyticsOtherLabels: ["vN", "yN"]
```

#### 773. `bundles/bloxd.io/main.js` (Changed code · before: `L16013` → after: `L15954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15954) · [Before (L16013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L16013)

```diff
-                 ccuAnalyticsOtherLabels: ["zL", "VL"]
+                 ccuAnalyticsOtherLabels: ["vN", "yN"]
```

#### 774. `bundles/bloxd.io/main.js` (Changed code · before: `L16033` → after: `L15974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15974) · [Before (L16033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L16033)

```diff
-                 ccuAnalyticsOtherLabels: ["zL", "VL"],
+                 ccuAnalyticsOtherLabels: ["vN", "yN"],
```

#### 775. `bundles/bloxd.io/main.js` (Changed code · before: `L16054` → after: `L15995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L15995) · [Before (L16054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L16054)

```diff
-                 ccuAnalyticsOtherLabels: ["zL", "VL"],
+                 ccuAnalyticsOtherLabels: ["vN", "yN"],
```

#### 776. `bundles/bloxd.io/main.js` (Changed code · before: `L16075` → after: `L16016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16016) · [Before (L16075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L16075)

```diff
-                 ccuAnalyticsOtherLabels: ["zL", "VL"],
+                 ccuAnalyticsOtherLabels: ["vN", "yN"],
```

#### 777. `bundles/bloxd.io/main.js` (Changed code · before: `L16096` → after: `L16037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16037) · [Before (L16096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L16096)

```diff
-                 ccuAnalyticsOtherLabels: ["zL", "VL"],
+                 ccuAnalyticsOtherLabels: ["vN", "yN"],
```

#### 778. `bundles/bloxd.io/main.js` (Changed code · before: `L16117` → after: `L16058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16058) · [Before (L16117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L16117)

```diff
-                 ccuAnalyticsOtherLabels: ["zL", "VL"],
+                 ccuAnalyticsOtherLabels: ["vN", "yN"],
```

#### 779. `bundles/bloxd.io/main.js` (Changed code · before: `L16143` → after: `L16084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16084) · [Before (L16143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L16143)

```diff
-                 ccuAnalyticsOtherLabels: ["zL", "VL"],
+                 ccuAnalyticsOtherLabels: ["vN", "yN"],
```

#### 780. `bundles/bloxd.io/main.js` (Changed code · before: `L16164` → after: `L16105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16105) · [Before (L16164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L16164)

```diff
-                 ccuAnalyticsOtherLabels: ["zL", "VL"],
+                 ccuAnalyticsOtherLabels: ["vN", "yN"],
```

#### 781. `bundles/bloxd.io/main.js` (Changed code · before: `L16186` → after: `L16127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16127) · [Before (L16186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L16186)

```diff
-                 ccuAnalyticsOtherLabels: ["zL", "VL"],
+                 ccuAnalyticsOtherLabels: ["vN", "yN"],
```

#### 782. `bundles/bloxd.io/main.js` (Changed code · before: `L16208` → after: `L16149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16149) · [Before (L16208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L16208)

```diff
-                 ccuAnalyticsOtherLabels: ["zL"],
+                 ccuAnalyticsOtherLabels: ["vN"],
```

#### 783. `bundles/bloxd.io/main.js` (Changed code · before: `L16240` → after: `L16181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16181) · [Before (L16240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L16240)

```diff
-                 ccuAnalyticsOtherLabels: ["sL"],
+                 ccuAnalyticsOtherLabels: ["GN"],
```

#### 784. `bundles/bloxd.io/main.js` (Changed code · before: `L16262` → after: `L16203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16203) · [Before (L16262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L16262)

```diff
-                 ccuAnalyticsOtherLabels: ["uL"]
+                 ccuAnalyticsOtherLabels: ["NN"]
```

#### 785. `bundles/bloxd.io/main.js` (Changed code · before: `L16282` → after: `L16223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16223) · [Before (L16282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L16282)

```diff
-                 ccuAnalyticsOtherLabels: ["AL", "site_used"],
+                 ccuAnalyticsOtherLabels: ["CN", "site_used"],
```

#### 786. `bundles/bloxd.io/main.js` (Changed code · before: `L16303-L16330` → after: `L16244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16244) · [Before (L16303-L16330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L16303-L16330)

```diff
-                 ccuAnalyticsOtherLabels: ["AL", "site_used"],
-                 primaryMetric: "return_days_1_to_7"
-               },
-               first_world_setup_v3: {
-                 name: "First My World popup: Play or options first",
-                 summary: "Ended 12-23: every player's first My World popup now shows its options first, as round 2's did, not Play first.",
-                 arms: {
-                   setup: {
-                     label: "Play first",
-                     description: "A popup with one big Play and options behind Customize; closing it starts the world too."
-                   },
-                   v2: {
-                     label: "Options first (current)",
-                     description: "Round 2's popup: pick gamemode, map and rules, then Play; closing it makes no world."
-                   },
-                   control: {
- ... (12 more removed lines; see GitHub link above)
+                 ccuAnalyticsOtherLabels: ["CN", "site_used"],
```

#### 787. `bundles/bloxd.io/main.js` (Changed code · before: `L16398` → after: `L16312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16312) · [Before (L16398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L16398)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "sL"],
+                 ccuAnalyticsOtherLabels: ["site_used", "GN"],
```

#### 788. `bundles/bloxd.io/main.js` (Changed code · before: `L16430` → after: `L16344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16344) · [Before (L16430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L16430)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "sL"],
+                 ccuAnalyticsOtherLabels: ["site_used", "GN"],
```

#### 789. `bundles/bloxd.io/main.js` (Changed code · before: `L16452` → after: `L16366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16366) · [Before (L16452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L16452)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "sL"],
+                 ccuAnalyticsOtherLabels: ["site_used", "GN"],
```

#### 790. `bundles/bloxd.io/main.js` (Changed code · before: `L16474` → after: `L16388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16388) · [Before (L16474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L16474)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "sL"],
+                 ccuAnalyticsOtherLabels: ["site_used", "GN"],
```

#### 791. `bundles/bloxd.io/main.js` (Changed code · before: `L16496` → after: `L16410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16410) · [Before (L16496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L16496)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "sL"],
+                 ccuAnalyticsOtherLabels: ["site_used", "GN"],
```

#### 792. `bundles/bloxd.io/main.js` (Changed code · before: `L16518` → after: `L16432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16432) · [Before (L16518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L16518)

```diff
-                 ccuAnalyticsOtherLabels: ["UY"],
+                 ccuAnalyticsOtherLabels: ["kN"],
```

#### 793. `bundles/bloxd.io/main.js` (Changed code · before: `L16540` → after: `L16454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16454) · [Before (L16540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L16540)

```diff
-                 ccuAnalyticsOtherLabels: ["UY"],
+                 ccuAnalyticsOtherLabels: ["kN"],
```

#### 794. `bundles/bloxd.io/main.js` (Changed code · before: `L16567` → after: `L16481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16481) · [Before (L16567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L16567)

```diff
-                 ccuAnalyticsOtherLabels: ["sL"],
+                 ccuAnalyticsOtherLabels: ["GN"],
```

#### 795. `bundles/bloxd.io/main.js` (Changed code · before: `L16637` → after: `L16551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16551) · [Before (L16637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L16637)

```diff
-                 ccuAnalyticsOtherLabels: ["sL"],
+                 ccuAnalyticsOtherLabels: ["GN"],
```

#### 796. `bundles/bloxd.io/main.js` (Changed code · before: `L16659` → after: `L16573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16573) · [Before (L16659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L16659)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "sL"],
+                 ccuAnalyticsOtherLabels: ["site_used", "GN"],
```

#### 797. `bundles/bloxd.io/main.js` (Changed code · before: `L16770` → after: `L16684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16684) · [Before (L16770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L16770)

```diff
-                 ccuAnalyticsOtherLabels: ["UY"],
+                 ccuAnalyticsOtherLabels: ["kN"],
```

#### 798. `bundles/bloxd.io/main.js` (Changed code · before: `L16792` → after: `L16706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16706) · [Before (L16792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L16792)

```diff
-                 ccuAnalyticsOtherLabels: ["UY"],
+                 ccuAnalyticsOtherLabels: ["kN"],
```

#### 799. `bundles/bloxd.io/main.js` (Changed code · before: `L16867` → after: `L16781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16781) · [Before (L16867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L16867)

```diff
-                 ccuAnalyticsOtherLabels: ["sL"],
+                 ccuAnalyticsOtherLabels: ["GN"],
```

#### 800. `bundles/bloxd.io/main.js` (Changed code · before: `L16894` → after: `L16808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16808) · [Before (L16894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L16894)

```diff
-                 ccuAnalyticsOtherLabels: ["sL"],
+                 ccuAnalyticsOtherLabels: ["GN"],
```

#### 801. `bundles/bloxd.io/main.js` (Changed code · before: `L16938` → after: `L16852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16852) · [Before (L16938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L16938)

```diff
-                 ccuAnalyticsOtherLabels: ["sL"],
+                 ccuAnalyticsOtherLabels: ["GN"],
```

#### 802. `bundles/bloxd.io/main.js` (Changed code · before: `L16981` → after: `L16895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16895) · [Before (L16981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L16981)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "sL"],
+                 ccuAnalyticsOtherLabels: ["site_used", "GN"],
```

#### 803. `bundles/bloxd.io/main.js` (Changed code · before: `L17003` → after: `L16917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16917) · [Before (L17003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17003)

```diff
-                 ccuAnalyticsOtherLabels: ["sL"],
+                 ccuAnalyticsOtherLabels: ["GN"],
```

#### 804. `bundles/bloxd.io/main.js` (Changed code · before: `L17025` → after: `L16939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16939) · [Before (L17025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17025)

```diff
-                 ccuAnalyticsOtherLabels: ["zL", "VL"],
+                 ccuAnalyticsOtherLabels: ["vN", "yN"],
```

#### 805. `bundles/bloxd.io/main.js` (Changed code · before: `L17030` → after: `L16944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16944) · [Before (L17030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17030)

```diff
-                 summary: "Whether compiling warm-up shaders only while the player is idle cuts freezes in play on Intel Windows PCs' WebGL2.",
+                 summary: "Ended 12-26: compiling warm-up shaders only while idle did not clearly cut freezes on Intel Windows PCs, so any time.",
```

#### 806. `bundles/bloxd.io/main.js` (Changed code · before: `L17042-L17043` → after: `L16956-L16957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16956-L16957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16956-L16957) · [Before (L17042-L17043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17042-L17043)

```diff
-                   gate_on: 50,
-                   gate_off: 50
+                   gate_on: 0,
+                   gate_off: 1
```

#### 807. `bundles/bloxd.io/main.js` (Changed code · before: `L17046` → after: `L16960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L16960) · [Before (L17046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17046)

```diff
-                 ccuAnalyticsOtherLabels: ["zL", "VL"],
+                 ccuAnalyticsOtherLabels: ["vN", "yN"],
```

#### 808. `bundles/bloxd.io/main.js` (Changed code · before: `L17094` → after: `L17008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17008) · [Before (L17094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17094)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "sL"],
+                 ccuAnalyticsOtherLabels: ["site_used", "GN"],
```

#### 809. `bundles/bloxd.io/main.js` (Changed code · before: `L17116` → after: `L17030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17030) · [Before (L17116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17116)

```diff
-                 ccuAnalyticsOtherLabels: ["UY"],
+                 ccuAnalyticsOtherLabels: ["kN"],
```

#### 810. `bundles/bloxd.io/main.js` (Changed code · before: `L17165` → after: `L17057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17057) · [Before (L17165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17165)

```diff
-                 ccuAnalyticsOtherLabels: ["zL", "VL"],
+                 ccuAnalyticsOtherLabels: ["vN", "yN"],
```

#### 811. `bundles/bloxd.io/main.js` (Changed code · before: `L17186` → after: `L17078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17078) · [Before (L17186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17186)

```diff
-                 ccuAnalyticsOtherLabels: ["sL"],
+                 ccuAnalyticsOtherLabels: ["GN"],
```

#### 812. `bundles/bloxd.io/main.js` (Changed code · before: `L17209` → after: `L17101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17101) · [Before (L17209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17209)

```diff
-                 ccuAnalyticsOtherLabels: ["sL"],
+                 ccuAnalyticsOtherLabels: ["GN"],
```

#### 813. `bundles/bloxd.io/main.js` (Changed code · before: `L17261-L17273` → after: `L17153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17153) · [Before (L17261-L17273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17261-L17273)

```diff
-               quality_probe_v1: {
-                 name: "Sharper picture on weak phones",
-                 summary: "Stopped 12-21: whether weak-graphics phones may try a sharper picture at little frame-rate cost; it was less sharp, so as before.",
-                 arms: {
-                   step_up: {
-                     label: "Try sharper when cheap",
-                     description: "After a slowdown lowers the picture's sharpness, it goes back up only where that keeps 98% of the frame rate."
-                   },
-                   control: {
-                     label: "As before (current)",
-                     description: "The picture's sharpness steps down and back up as before."
-                   }
-                 },
+               inventory_character_v1: {
```

#### 814. `bundles/bloxd.io/main.js` (Changed code · before: `L17275-L17286` → after: `L17155-L17156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17155-L17156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17155-L17156) · [Before (L17275-L17286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17275-L17286)

```diff
-                   step_up: 0,
-                   control: 1
-                 },
-                 recordCcuAnalytics: !0,
-                 ccuAnalyticsOtherLabels: ["zL", "VL"],
-                 extraLabelValues: [Ft],
-                 primaryMetric: "visit_play_minutes"
-               },
-               inventory_character_v1: {
-                 bucketWeights: {
-                   control: 1,
-                   beside: 1
+                   control: 1,
+                   beside: 1
```

#### 815. `bundles/bloxd.io/main.js` (Changed code · before: `L17323` → after: `L17193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17193) · [Before (L17323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17323)

```diff
-                 ccuAnalyticsOtherLabels: ["VL"],
+                 ccuAnalyticsOtherLabels: ["yN"],
```

#### 816. `bundles/bloxd.io/main.js` (Changed code · before: `L17345` → after: `L17215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17215) · [Before (L17345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17345)

```diff
-                 ccuAnalyticsOtherLabels: ["VL"],
+                 ccuAnalyticsOtherLabels: ["yN"],
```

#### 817. `bundles/bloxd.io/main.js` (Changed code · before: `L17367` → after: `L17237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17237) · [Before (L17367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17367)

```diff
-                 ccuAnalyticsOtherLabels: ["sL"],
+                 ccuAnalyticsOtherLabels: ["GN"],
```

#### 818. `bundles/bloxd.io/main.js` (Changed code · before: `L17389` → after: `L17259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17259) · [Before (L17389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17389)

```diff
-                 ccuAnalyticsOtherLabels: ["zL", "VL"],
+                 ccuAnalyticsOtherLabels: ["vN", "yN"],
```

#### 819. `bundles/bloxd.io/main.js` (Changed code · before: `L17430` → after: `L17300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17300) · [Before (L17430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17430)

```diff
-                 ccuAnalyticsOtherLabels: ["UY"],
+                 ccuAnalyticsOtherLabels: ["kN"],
```

#### 820. `bundles/bloxd.io/main.js` (Changed code · before: `L17473` → after: `L17343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17343) · [Before (L17473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17473)

```diff
-                 ccuAnalyticsOtherLabels: ["UY"],
+                 ccuAnalyticsOtherLabels: ["kN"],
```

#### 821. `bundles/bloxd.io/main.js` (Changed code · before: `L17556` → after: `L17406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17406) · [Before (L17556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17556)

```diff
-                 ccuAnalyticsOtherLabels: ["AL"],
+                 ccuAnalyticsOtherLabels: ["CN"],
```

#### 822. `bundles/bloxd.io/main.js` (Changed code · before: `L17598` → after: `L17428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17428) · [Before (L17598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17598)

```diff
-                 ccuAnalyticsOtherLabels: ["sL"],
+                 ccuAnalyticsOtherLabels: ["GN"],
```

#### 823. `bundles/bloxd.io/main.js` (Changed code · before: `L17620` → after: `L17450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17450) · [Before (L17620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17620)

```diff
-                 ccuAnalyticsOtherLabels: ["UY"],
+                 ccuAnalyticsOtherLabels: ["kN"],
```

#### 824. `bundles/bloxd.io/main.js` (Changed code · before: `L17647` → after: `L17477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17477) · [Before (L17647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17647)

```diff
-                 ccuAnalyticsOtherLabels: ["zL", "VL"],
+                 ccuAnalyticsOtherLabels: ["vN", "yN"],
```

#### 825. `bundles/bloxd.io/main.js` (Changed code · before: `L17669` → after: `L17499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17499) · [Before (L17669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17669)

```diff
-                 ccuAnalyticsOtherLabels: ["zL", "VL"],
+                 ccuAnalyticsOtherLabels: ["vN", "yN"],
```

#### 826. `bundles/bloxd.io/main.js` (Changed code · before: `L17690` → after: `L17520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17520) · [Before (L17690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17690)

```diff
-                 ccuAnalyticsOtherLabels: ["UY"],
+                 ccuAnalyticsOtherLabels: ["kN"],
```

#### 827. `bundles/bloxd.io/main.js` (Changed code · before: `L17712` → after: `L17542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17542) · [Before (L17712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17712)

```diff
-                 ccuAnalyticsOtherLabels: ["zL", "VL"],
+                 ccuAnalyticsOtherLabels: ["vN", "yN"],
```

#### 828. `bundles/bloxd.io/main.js` (Changed code · before: `L17733` → after: `L17563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17563) · [Before (L17733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17733)

```diff
-                 ccuAnalyticsOtherLabels: ["zL", "VL"],
+                 ccuAnalyticsOtherLabels: ["vN", "yN"],
```

#### 829. `bundles/bloxd.io/main.js` (Changed code · before: `L17755` → after: `L17585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17585) · [Before (L17755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17755)

```diff
-                 ccuAnalyticsOtherLabels: ["zL", "VL"],
+                 ccuAnalyticsOtherLabels: ["vN", "yN"],
```

#### 830. `bundles/bloxd.io/main.js` (Changed code · before: `L17798` → after: `L17628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17628) · [Before (L17798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17798)

```diff
-                 ccuAnalyticsOtherLabels: ["UY"],
+                 ccuAnalyticsOtherLabels: ["kN"],
```

#### 831. `bundles/bloxd.io/main.js` (Changed code · before: `L17841` → after: `L17671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17671) · [Before (L17841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17841)

```diff
-                 ccuAnalyticsOtherLabels: ["zL"],
+                 ccuAnalyticsOtherLabels: ["vN"],
```

#### 832. `bundles/bloxd.io/main.js` (Changed code · before: `L17884` → after: `L17714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17714) · [Before (L17884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17884)

```diff
-                 ccuAnalyticsOtherLabels: ["zL"],
+                 ccuAnalyticsOtherLabels: ["vN"],
```

#### 833. `bundles/bloxd.io/main.js` (Changed code · before: `L17910` → after: `L17740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17740) · [Before (L17910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17910)

```diff
-         }, , (tt, rt, Bt) => {
+         }, , , (ZZ, fZ, QZ) => {
```

#### 834. `bundles/bloxd.io/main.js` (Changed code · before: `L17912-L17913` → after: `L17742-L17744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17742-L17744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17742-L17744) · [Before (L17912-L17913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17912-L17913)

```diff
-             e: () => kt,
-             h: () => St,
+             d: () => aZ,
+             f: () => sZ,
+             i: () => rZ,
```

#### 835. `bundles/bloxd.io/main.js` (Changed code · before: `L17919-L17920` → after: `L17748-L17750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17748-L17750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17748-L17750) · [Before (L17919-L17920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17919-L17920)

```diff
-             s: () => xt,
-             w: () => Nt
+             u: () => NZ,
+             w: () => IZ,
+             z: () => GZ
```

#### 836. `bundles/bloxd.io/main.js` (Changed code · before: `L17927-L17941` → after: `L17757-L17771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17757-L17771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17757-L17771) · [Before (L17927-L17941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17927-L17941)

```diff
-               operatingSystem: "uL",
-               platformType: "sL",
-               gpuVendor: "CL",
-               gpuFamily: "lL",
-               softwareRenderer: "NY",
-               iosDeviceClass: "UY",
-               deviceMemory: "dY",
-               screenResolutionBand: "iY",
-               refreshHzBand: "nY",
-               renderBackend: "VL",
-               webgpuFallbackReason: "rY",
-               antiAliasing: "MY",
-               shaderPackActive: "RL",
-               shaderPackShadows: "LY",
-               gpuClass: "zL"
+               operatingSystem: "NN",
+               platformType: "GN",
+               gpuVendor: "pN",
+               gpuFamily: "uN",
+               softwareRenderer: "XN",
+               iosDeviceClass: "kN",
+               deviceMemory: "HN",
+               screenResolutionBand: "DN",
+               refreshHzBand: "UN",
+               renderBackend: "yN",
+               webgpuFallbackReason: "SN",
+               antiAliasing: "VN",
+               shaderPackActive: "cN",
+               shaderPackShadows: "EN",
+               gpuClass: "vN"
```

#### 837. `bundles/bloxd.io/main.js` (Changed code · before: `L17947` → after: `L17777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17777) · [Before (L17947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17947)

```diff
-         }, , , , , , , (tt, rt, Bt) => {
+         }, , , , , , (ZZ, fZ, QZ) => {
```

#### 838. `bundles/bloxd.io/main.js` (Changed code · before: `L17965` → after: `L17795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17795) · [Before (L17965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17965)

```diff
-           var kt = Bt(899),
+           var aZ = QZ(867),
```

#### 839. `bundles/bloxd.io/main.js` (Changed code · before: `L17967-L17971` → after: `L17797-L17801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17797-L17801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17797-L17801) · [Before (L17967-L17971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L17967-L17971)

```diff
-             Nt = Bt(31),
-             gt = Bt(122),
-             Lt = Bt(864),
-             Yt = Bt(883),
-             Dt = Bt(892);
+             GZ = QZ(34),
+             pZ = QZ(128),
+             yZ = QZ(835),
+             rZ = QZ(859),
+             NZ = QZ(861);
```

#### 840. `bundles/bloxd.io/main.js` (Changed code · before: `L18152-L18153` → after: `L17982-L17983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17982-L17983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17982-L17983) · [Before (L18152-L18153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L18152-L18153)

```diff
-             it = St.U.filter((tt => Ut[tt].enabled)),
-             Wt = St._.filter((tt => Mt[tt].enabled)),
+             uZ = sZ.Z.filter((ZZ => KZ[ZZ].enabled)),
+             qZ = sZ.db.filter((ZZ => vZ[ZZ].enabled)),
```

#### 841. `bundles/bloxd.io/main.js` (Changed code · before: `L18159` → after: `L17989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L17989) · [Before (L18159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L18159)

```diff
-             return St.u.includes(tt) && Ut[tt].enabled
+             return sZ.s.includes(ZZ) && KZ[ZZ].enabled
```

#### 842. `bundles/bloxd.io/main.js` (Changed code · before: `L18177` → after: `L18007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L18007) · [Before (L18177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L18177)

```diff
-             if (Xt(St)) return console.info(`Site used is ${St}, kept from this tab's entry URL`), St;
+             if (nZ(sZ)) return console.info(`Site used is ${sZ}, kept from this tab's entry URL`), sZ;
```

#### 843. `bundles/bloxd.io/main.js` (Changed code · before: `L18183` → after: `L18013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L18013) · [Before (L18183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L18183)

```diff
-             return dt().includes("discord") && !dt().includes("/auth-callback/discord") && (tt = "discord"), (dt().includes("coolmathgames") || gt.currentUrl.hasSearchParam("coolmath")) && (tt = "coolmathgames"), dt().includes("gx.games") && (tt = "gxGames"), console.info(`Site u … [truncated]
+             return gZ().includes("discord") && !gZ().includes("/auth-callback/discord") && (ZZ = "discord"), (gZ().includes("coolmathgames") || pZ.currentUrl.hasSearchParam("coolmath")) && (ZZ = "coolmathgames"), gZ().includes("gx.games") && (ZZ = "gxGames"), console.info(`Site u … [truncated]
```

#### 844. `bundles/bloxd.io/main.js` (Changed code · before: `L18206` → after: `L18036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L18036) · [Before (L18206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L18206)

```diff
-               return !(nt(tt) || -1 !== tt.indexOf("localhost:") || -1 !== tt.indexOf("https://bloxdhop") || -1 !== tt.indexOf("https://www.bloxdhop") || -1 !== tt.indexOf("bloxd.io") || -1 !== tt.indexOf("192.168") || !(0, Yt.h)() && (0, kt.p)(function(tt) {
+               return !(CZ(ZZ) || -1 !== ZZ.indexOf("localhost:") || -1 !== ZZ.indexOf("https://bloxdhop") || -1 !== ZZ.indexOf("https://www.bloxdhop") || -1 !== ZZ.indexOf("bloxd.io") || -1 !== ZZ.indexOf("192.168") || !(0, rZ.c)() && (0, aZ.h)(function(ZZ) {
```

#### 845. `bundles/bloxd.io/main.js` (Changed code · before: `L18234` → after: `L18064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L18064) · [Before (L18234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L18234)

```diff
-             j: () => Dt
+             h: () => NZ
```

#### 846. `bundles/bloxd.io/main.js` (Changed code · before: `L18236-L18237` → after: `L18066-L18067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18066-L18067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L18066-L18067) · [Before (L18236-L18237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L18236-L18237)

```diff
-           var kt = Bt(867),
-             St = Bt(872);
+           var aZ = QZ(842),
+             sZ = QZ(845);
```

#### 847. `bundles/bloxd.io/main.js` (Changed code · before: `L18251-L18252` → after: `L18081-L18082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18081-L18082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L18081-L18082) · [Before (L18251-L18252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L18251-L18252)

```diff
-                 const Bt = St.h.safeParse(rt[St.e]);
-                 return Bt.success ? Bt.data : (console.warn(`App bridge: the app's injected hello is invalid: ${kt.N(Bt.error)}`), null)
+                 const QZ = sZ.j.safeParse(fZ[sZ.e]);
+                 return QZ.success ? QZ.data : (console.warn(`App bridge: the app's injected hello is invalid: ${aZ.W(QZ.error)}`), null)
```

#### 848. `bundles/bloxd.io/main.js` (Changed code · before: `L18279` → after: `L18109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L18109) · [Before (L18279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L18279)

```diff
-         }, , , (tt, rt, Bt) => {
+         }, , , , , , , (ZZ, fZ, QZ) => {
```

#### 849. `bundles/bloxd.io/main.js` (Changed code · before: `L18282` → after: `L18112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L18112) · [Before (L18282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L18282)

```diff
-             c: () => er,
+             e: () => mf,
```

#### 850. `bundles/bloxd.io/main.js` (Changed code · before: `L18285-L18286` → after: `L18115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L18115) · [Before (L18285-L18286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L18285-L18286)

```diff
-             l: () => rB,
-             o: () => gB,
+             m: () => QQ,
```

#### 851. `bundles/bloxd.io/main.js` (Changed code · before: `L18288-L18293` → after: `L18117-L18120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18117-L18120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L18117-L18120) · [Before (L18288-L18293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L18288-L18293)

```diff
-             r: () => YB,
-             s: () => yr,
-             v: () => Fr,
-             x: () => MB,
-             y: () => Tr,
-             B: () => vr,
+             t: () => jf,
+             w: () => NQ,
+             C: () => Xf,
+             E: () => df,
```

#### 852. `bundles/bloxd.io/main.js` (Changed code · before: `L18298-L18300` → after: `L18125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L18125) · [Before (L18298-L18300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L18298-L18300)

```diff
-             O: () => kB,
-             Q: () => wB,
-             S: () => pr,
+             P: () => GQ,
```

#### 853. `bundles/bloxd.io/main.js` (Changed code · before: `L18302` → after: `L18127-L18128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18127-L18128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L18127-L18128) · [Before (L18302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L18302)

```diff
-             X: () => Cr,
+             W: () => tZ,
+             _: () => sQ,
```

#### 854. `bundles/bloxd.io/main.js` (Changed code · before: `L18304-L18305` → after: `L18130-L18135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18130-L18135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L18130-L18135) · [Before (L18304-L18305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L18304-L18305)

```diff
-             cb: () => Er,
-             fb: () => qr
+             ab: () => Ef,
+             db: () => wf,
+             eb: () => Pf,
+             fb: () => IQ,
+             gb: () => ZQ,
+             jb: () => Of
```

#### 855. `bundles/bloxd.io/main.js` (Changed code · before: `L18334` → after: `L18164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L18164) · [Before (L18334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L18334)

```diff
-               const St = Bt?.Parent ? new Nt : this;
+               const sZ = QZ?.Parent ? new GZ : this;
```

#### 856. `bundles/bloxd.io/main.js` (Changed code · before: `L18357` → after: `L18187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L18187) · [Before (L18357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L18357)

```diff
-               super(`Encountered unidirectional transform during encode: ${tt}`), this.name = "ZodEncodeError"
+               super(`Encountered unidirectional transform during encode: ${ZZ}`), this.name = "ZodEncodeError"
```

#### 857. `bundles/bloxd.io/main.js` (Changed code · before: `L18505` → after: `L18335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L18335) · [Before (L18505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L18505)

```diff
-             return "string" === typeof tt ? tt : tt?.message
+             return "string" === typeof ZZ ? ZZ : ZZ?.message
```

#### 858. `bundles/bloxd.io/main.js` (Changed code · before: `L18543` → after: `L18373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L18373) · [Before (L18543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L18543)

```diff
-             for (const kt of Bt) "number" === typeof kt ? rt.push(`[${kt}]`) : "symbol" === typeof kt ? rt.push(`[${JSON.stringify(String(kt))}]`) : /[^\w$]/.test(kt) ? rt.push(`[${JSON.stringify(kt)}]`) : (rt.length && rt.push("."), rt.push(kt));
+             for (const aZ of QZ) "number" === typeof aZ ? fZ.push(`[${aZ}]`) : "symbol" === typeof aZ ? fZ.push(`[${JSON.stringify(String(aZ))}]`) : /[^\w$]/.test(aZ) ? fZ.push(`[${JSON.stringify(aZ)}]`) : (fZ.length && fZ.push("."), fZ.push(aZ));
```

#### 859. `bundles/bloxd.io/main.js` (Changed code · before: `L18550` → after: `L18380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L18380) · [Before (L18550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L18550)

```diff
-             for (const kt of Bt) rt.push(`\u2716 ${kt.message}`), kt.path?.length && rt.push(`  \u2192 at ${pt(kt.path)}`);
+             for (const aZ of QZ) fZ.push(`\u2716 ${aZ.message}`), aZ.path?.length && fZ.push(`  \u2192 at ${EZ(aZ.path)}`);
```

#### 860. `bundles/bloxd.io/main.js` (Changed code · before: `L18795` → after: `L18625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L18625) · [Before (L18795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L18795)

```diff
-               Et.init(tt, rt), tt._zod.pattern = [...tt?._zod.bag?.patterns ?? []].pop() ?? (Bt = tt._zod.bag, new RegExp(`^${Bt?`[\\s\\S]{${Bt?.minimum??0},${Bt?.maximum??""}}`:"[\\s\\S]*"}$`)), tt._zod.parse = (Bt, kt) => {
+               jZ.init(ZZ, fZ), ZZ._zod.pattern = [...ZZ?._zod.bag?.patterns ?? []].pop() ?? (QZ = ZZ._zod.bag, new RegExp(`^${QZ?`[\\s\\S]{${QZ?.minimum??0},${QZ?.maximum??""}}`:"[\\s\\S]*"}$`)), ZZ._zod.parse = (QZ, aZ) => {
```

#### 861. `bundles/bloxd.io/main.js` (Changed code · before: `L18889` → after: `L18719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L18719) · [Before (L18889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L18889)

```diff
-               if (!tt.shape?.[St]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${St}": expected a Zod schema`);
+               if (!ZZ.shape?.[sZ]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${sZ}": expected a Zod schema`);
```

#### 862. `bundles/bloxd.io/main.js` (Changed code · before: `L19000` → after: `L18830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L18830) · [Before (L19000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19000)

```diff
-                 return new RegExp(`^(${tt.map((tt=>nt(tt.source))).join("|")})$`)
+                 return new RegExp(`^(${ZZ.map((ZZ=>CZ(ZZ.source))).join("|")})$`)
```

#### 863. `bundles/bloxd.io/main.js` (Changed code · before: `L19030` → after: `L18860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L18860) · [Before (L19030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19030)

```diff
-                 if (!kt || 0 === Object.keys(kt).length) throw new Error(`Invalid discriminated union option at index "${rt.options.indexOf(Bt)}"`);
+                 if (!aZ || 0 === Object.keys(aZ).length) throw new Error(`Invalid discriminated union option at index "${fZ.options.indexOf(QZ)}"`);
```

#### 864. `bundles/bloxd.io/main.js` (Changed code · before: `L19043` → after: `L18873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L18873) · [Before (L19043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19043)

```diff
-                 if (!tt || 0 === tt.size) throw new Error(`Invalid discriminated union option at index "${rt.options.indexOf(kt)}"`);
+                 if (!ZZ || 0 === ZZ.size) throw new Error(`Invalid discriminated union option at index "${fZ.options.indexOf(aZ)}"`);
```

#### 865. `bundles/bloxd.io/main.js` (Changed code · before: `L19045` → after: `L18875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L18875) · [Before (L19045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19045)

```diff
-                   if (Bt.has(rt)) throw new Error(`Duplicate discriminator value "${String(rt)}"`);
+                   if (QZ.has(fZ)) throw new Error(`Duplicate discriminator value "${String(fZ)}"`);
```

#### 866. `bundles/bloxd.io/main.js` (Changed code · before: `L19147` → after: `L18977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L18977) · [Before (L19147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19147)

```diff
-               tt._zod.values = kt, tt._zod.pattern = new RegExp(`^(${Bt.filter((tt=>Xt.has(typeof tt))).map((tt=>"string"===typeof tt?Qt(tt):tt.toString())).join("|")})$`), tt._zod.parse = (rt, St) => {
+               ZZ._zod.values = aZ, ZZ._zod.pattern = new RegExp(`^(${QZ.filter((ZZ=>nZ.has(typeof ZZ))).map((ZZ=>"string"===typeof ZZ?JZ(ZZ):ZZ.toString())).join("|")})$`), ZZ._zod.parse = (fZ, sZ) => {
```

#### 867. `bundles/bloxd.io/main.js` (Changed code · before: `L19160` → after: `L18990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L18990) · [Before (L19160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19160)

```diff
-               tt._zod.values = Bt, tt._zod.pattern = new RegExp(`^(${rt.values.map((tt=>"string"===typeof tt?Qt(tt):tt?Qt(tt.toString()):String(tt))).join("|")})$`), tt._zod.parse = (kt, St) => {
+               ZZ._zod.values = QZ, ZZ._zod.pattern = new RegExp(`^(${fZ.values.map((ZZ=>"string"===typeof ZZ?JZ(ZZ):ZZ?JZ(ZZ.toString()):String(ZZ))).join("|")})$`), ZZ._zod.parse = (aZ, sZ) => {
```

#### 868. `bundles/bloxd.io/main.js` (Changed code · before: `L19175` → after: `L19005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19005) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19005) · [Before (L19175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19175)

```diff
-                   return (gt instanceof Promise ? gt : Promise.resolve(gt)).then((tt => (Bt.value = tt, Bt)))
+                   return (pZ instanceof Promise ? pZ : Promise.resolve(pZ)).then((ZZ => (QZ.value = ZZ, QZ)))
```

#### 869. `bundles/bloxd.io/main.js` (Changed code · before: `L19191` → after: `L19021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19021) · [Before (L19191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19191)

```diff
-                 return tt ? new RegExp(`^(${nt(tt.source)})?$`) : void 0
+                 return ZZ ? new RegExp(`^(${CZ(ZZ.source)})?$`) : void 0
```

#### 870. `bundles/bloxd.io/main.js` (Changed code · before: `L19197` → after: `L19027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19027) · [Before (L19197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19197)

```diff
-                 return void 0 === tt.value ? tt : rt.innerType._zod.run(tt, Bt)
+                 return void 0 === ZZ.value ? ZZ : fZ.innerType._zod.run(ZZ, QZ)
```

#### 871. `bundles/bloxd.io/main.js` (Changed code · before: `L19200` → after: `L19030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19030) · [Before (L19200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19200)

```diff
-             Xr = kt("$ZodNullable", ((tt, rt) => {
+             of = aZ("$ZodNullable", ((ZZ, fZ) => {
```

#### 872. `bundles/bloxd.io/main.js` (Changed code · before: `L19203-L19204` → after: `L19033-L19034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19033-L19034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19033-L19034) · [Before (L19203-L19204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19203-L19204)

```diff
-                 return tt ? new RegExp(`^(${nt(tt.source)}|null)$`) : void 0
-               })), Mt(tt._zod, "values", (() => rt.innerType._zod.values ? new Set([...rt.innerType._zod.values, null]) : void 0)), tt._zod.parse = (tt, Bt) => null === tt.value ? tt : rt.innerType._zod.run(tt, Bt)
+                 return ZZ ? new RegExp(`^(${CZ(ZZ.source)}|null)$`) : void 0
+               })), vZ(ZZ._zod, "values", (() => fZ.innerType._zod.values ? new Set([...fZ.innerType._zod.values, null]) : void 0)), ZZ._zod.parse = (ZZ, QZ) => null === ZZ.value ? ZZ : fZ.innerType._zod.run(ZZ, QZ)
```

#### 873. `bundles/bloxd.io/main.js` (Changed code · before: `L19314` → after: `L19144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19144) · [Before (L19314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19314)

```diff
-                 return Object.keys(kt).length ? kt : void 0
+                 return Object.keys(aZ).length ? aZ : void 0
```

#### 874. `bundles/bloxd.io/main.js` (Changed code · before: `L19550` → after: `L19380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19380) · [Before (L19550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19550)

```diff
-               values: Array.isArray(tt) ? tt : [tt],
+               values: Array.isArray(ZZ) ? ZZ : [ZZ],
```

#### 875. `bundles/bloxd.io/main.js` (Changed code · before: `L19575` → after: `L19405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19405) · [Before (L19575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19575)

```diff
-             Xr.init(tt, rt), ar.init(tt, rt)
+             of.init(ZZ, fZ), tf.init(ZZ, fZ)
```

#### 876. `bundles/bloxd.io/main.js` (Changed code · before: `L19608` → after: `L19438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19438) · [Before (L19608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19608)

```diff
-               catchValue: "function" === typeof rt ? rt : () => rt
+               catchValue: "function" === typeof fZ ? fZ : () => fZ
```

#### 877. `bundles/bloxd.io/main.js` (Changed code · before: `L19636` → after: `L19466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19466) · [Before (L19636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19636)

```diff
-         }, , , , , (tt, rt, Bt) => {
+         }, , , (ZZ, fZ, QZ) => {
```

#### 878. `bundles/bloxd.io/main.js` (Changed code · before: `L19641-L19642` → after: `L19470-L19472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19470-L19472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19470-L19472) · [Before (L19641-L19642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19641-L19642)

```diff
-             i: () => Ut,
-             l: () => xt
+             j: () => NZ,
+             k: () => KZ,
+             m: () => IZ
```

#### 879. `bundles/bloxd.io/main.js` (Changed code · before: `L19644-L19648` → after: `L19474-L19478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19474-L19478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19474-L19478) · [Before (L19644-L19648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19644-L19648)

```diff
-           var kt = Bt(867),
-             St = Bt(875),
-             Nt = Bt(879);
-           const gt = kt.B({
-               safeArea: St.g,
+           var aZ = QZ(842),
+             sZ = QZ(852),
+             GZ = QZ(855);
+           const pZ = aZ.J({
+               safeArea: sZ.h,
```

#### 880. `bundles/bloxd.io/main.js` (Changed code · before: `L19650-L19651` → after: `L19480-L19481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19480-L19481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19480-L19481) · [Before (L19650-L19651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19650-L19651)

```diff
-               pushToken: kt.x(kt.X()),
-               privacyOptionsRequired: kt.x(kt.f())
+               pushToken: aZ.F(aZ.eb()),
+               privacyOptionsRequired: aZ.F(aZ.f())
```

#### 881. `bundles/bloxd.io/main.js` (Changed code · before: `L19653-L19658` → after: `L19483-L19488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19483-L19488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19483-L19488) · [Before (L19653-L19658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19653-L19658)

```diff
-             Lt = kt.B({
-               protocol: kt.y(),
-               platform: kt.o(["ios", "android"]),
-               appVersion: kt.X(),
-               build: kt.X(),
-               capabilities: kt.O(kt.X(), kt.y())
+             yZ = aZ.J({
+               protocol: aZ.G(),
+               platform: aZ.q(["ios", "android"]),
+               appVersion: aZ.eb(),
+               build: aZ.eb(),
+               capabilities: aZ._(aZ.eb(), aZ.G())
```

#### 882. `bundles/bloxd.io/main.js` (Changed code · before: `L19660-L19661` → after: `L19490-L19491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19490-L19491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19490-L19491) · [Before (L19660-L19661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19660-L19661)

```diff
-             Yt = kt.F(kt.x(Nt.g)),
-             Dt = kt.q(Lt, {
+             rZ = aZ.N(aZ.F(GZ.e)),
+             NZ = aZ.t(yZ, {
```

#### 883. `bundles/bloxd.io/main.js` (Changed code · before: `L19664` → after: `L19494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19494) · [Before (L19664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19664)

```diff
-             dt = kt.q(Lt, {
+             gZ = aZ.t(yZ, {
```

#### 884. `bundles/bloxd.io/main.js` (Changed code · before: `L19668-L19670` → after: `L19498-L19500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19498-L19500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19498-L19500) · [Before (L19668-L19670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19668-L19670)

```diff
-             xt = kt.B({
-               protocols: kt.c(kt.y()),
-               webVersion: kt.X()
+             IZ = aZ.J({
+               protocols: aZ.e(aZ.G()),
+               webVersion: aZ.eb()
```

#### 885. `bundles/bloxd.io/main.js` (Changed code · before: `L19678` → after: `L19508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19508) · [Before (L19678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19678)

```diff
-         }, , , (tt, rt, Bt) => {
+         }, , , , , , , (ZZ, fZ, QZ) => {
```

#### 886. `bundles/bloxd.io/main.js` (Changed code · before: `L19680-L19682` → after: `L19510-L19512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19510-L19512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19510-L19512) · [Before (L19680-L19682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19680-L19682)

```diff
-             b: () => gt,
-             e: () => Nt,
-             g: () => St
+             c: () => pZ,
+             d: () => GZ,
+             h: () => sZ
```

#### 887. `bundles/bloxd.io/main.js` (Changed code · before: `L19684-L19689` → after: `L19514-L19519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19514-L19519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19514-L19519) · [Before (L19684-L19689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19684-L19689)

```diff
-           var kt = Bt(867);
-           const St = kt.B({
-               top: kt.y(),
-               right: kt.y(),
-               bottom: kt.y(),
-               left: kt.y()
+           var aZ = QZ(842);
+           const sZ = aZ.J({
+               top: aZ.G(),
+               right: aZ.G(),
+               bottom: aZ.G(),
+               left: aZ.G()
```

#### 888. `bundles/bloxd.io/main.js` (Changed code · before: `L19692-L19693` → after: `L19522-L19523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19522-L19523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19522-L19523) · [Before (L19692-L19693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19692-L19693)

```diff
-               setOrientation: kt.B({
-                 orientation: kt.o(["portrait", "landscape", "default"])
+               setOrientation: aZ.J({
+                 orientation: aZ.q(["portrait", "landscape", "default"])
```

#### 889. `bundles/bloxd.io/main.js` (Changed code · before: `L19699` → after: `L19529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19529) · [Before (L19699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19699)

```diff
-         }, , , , (tt, rt, Bt) => {
+         }, , , (ZZ, fZ, QZ) => {
```

#### 890. `bundles/bloxd.io/main.js` (Changed code · before: `L19701-L19702` → after: `L19531-L19532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19531-L19532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19531-L19532) · [Before (L19701-L19702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19701-L19702)

```diff
-             e: () => Nt,
-             g: () => St
+             b: () => GZ,
+             e: () => sZ
```

#### 891. `bundles/bloxd.io/main.js` (Changed code · before: `L19704-L19706` → after: `L19534-L19536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19534-L19536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19534-L19536) · [Before (L19704-L19706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19704-L19706)

```diff
-           var kt = Bt(867);
-           const St = kt.B({
-               token: kt.X(),
+           var aZ = QZ(842);
+           const sZ = aZ.J({
+               token: aZ.eb(),
```

#### 892. `bundles/bloxd.io/main.js` (Changed code · before: `L19708` → after: `L19538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19538) · [Before (L19708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19708)

```diff
-               accountId: kt.F(kt.X())
+               accountId: aZ.N(aZ.eb())
```

#### 893. `bundles/bloxd.io/main.js` (Changed code · before: `L19712-L19713` → after: `L19542-L19543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19542-L19543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19542-L19543) · [Before (L19712-L19713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19712-L19713)

```diff
-                 params: kt.B({
-                   token: kt.x(kt.X()),
+                 params: aZ.J({
+                   token: aZ.F(aZ.eb()),
```

#### 894. `bundles/bloxd.io/main.js` (Changed code · before: `L19715` → after: `L19545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19545) · [Before (L19715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19715)

```diff
-                   accountId: kt.F(kt.X())
+                   accountId: aZ.N(aZ.eb())
```

#### 895. `bundles/bloxd.io/main.js` (Changed code · before: `L19717` → after: `L19547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19547) · [Before (L19717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19717)

```diff
-                 result: kt.B({}),
+                 result: aZ.J({}),
```

#### 896. `bundles/bloxd.io/main.js` (Changed code · before: `L19738-L19739` → after: `L19568-L19569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19568-L19569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19568-L19569) · [Before (L19738-L19739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19738-L19739)

```diff
-             e: () => kt,
-             h: () => St
+             b: () => aZ,
+             c: () => sZ
```

#### 897. `bundles/bloxd.io/main.js` (Changed code · before: `L19741` → after: `L19571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19571) · [Before (L19741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19741)

```diff
-         }, , , , , , , , , (tt, rt, Bt) => {
+         }, , (ZZ, fZ, QZ) => {
```

#### 898. `bundles/bloxd.io/main.js` (Changed code · before: `L19755` → after: `L19585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19585) · [Before (L19755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19755)

```diff
-         }, , , , , , , (tt, rt, Bt) => {
+         }, , , , , , (ZZ, fZ, QZ) => {
```

#### 899. `bundles/bloxd.io/main.js` (Changed code · before: `L19757` → after: `L19587-L19589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19587-L19589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19587-L19589) · [Before (L19757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19757)

```diff
-             e: () => St,
+             b: () => sZ,
+             c: () => GZ,
+             d: () => pZ,
```

#### 900. `bundles/bloxd.io/main.js` (Changed code · before: `L19760` → after: `L19593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19593) · [Before (L19760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19760)

```diff
-             n: () => dt,
+             m: () => vZ,
```

#### 901. `bundles/bloxd.io/main.js` (Changed code · before: `L19762-L19765` → after: `L19595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19595) · [Before (L19762-L19765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19762-L19765)

```diff
-             t: () => Ut,
-             u: () => Mt,
-             x: () => Yt,
-             y: () => Dt
+             q: () => NZ
```

#### 902. `bundles/bloxd.io/main.js` (Changed code · before: `L19767` → after: `L19597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19597) · [Before (L19767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19767)

```diff
-           var kt = Bt(758);
+           var aZ = QZ(736);
```

#### 903. `bundles/bloxd.io/main.js` (Changed code · before: `L19776-L19777` → after: `L19606-L19607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19606-L19607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19606-L19607) · [Before (L19776-L19777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19776-L19777)

```diff
-               Dt = null !== (rt = null === (Bt = Yt.get(Nt)) || void 0 === Bt ? void 0 : Bt.trim()) && void 0 !== rt ? rt : "",
-               dt = null !== (kt = null === (St = Yt.get(gt)) || void 0 === St ? void 0 : St.trim()) && void 0 !== kt ? kt : "";
+               NZ = null !== (fZ = null === (QZ = rZ.get(GZ)) || void 0 === QZ ? void 0 : QZ.trim()) && void 0 !== fZ ? fZ : "",
+               gZ = null !== (aZ = null === (sZ = rZ.get(pZ)) || void 0 === sZ ? void 0 : sZ.trim()) && void 0 !== aZ ? aZ : "";
```

#### 904. `bundles/bloxd.io/main.js` (Changed code · before: `L19785` → after: `L19615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19615) · [Before (L19785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19785)

```diff
-             return `?${new URLSearchParams({[Nt]:tt.host,[gt]:tt.key}).toString()}`
+             return `?${new URLSearchParams({[GZ]:ZZ.host,[pZ]:ZZ.key}).toString()}`
```

#### 905. `bundles/bloxd.io/main.js` (Changed code · before: `L19807` → after: `L19637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/main.js#L19637) · [Before (L19807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/main.js#L19807)

```diff
-             return null !== rt && dt(tt) && xt(rt) ? rt : tt
+             return null !== fZ && gZ(ZZ) && IZ(fZ) ? fZ : ZZ
```
