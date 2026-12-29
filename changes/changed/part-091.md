# Changed — Bundle Modifications Report (Part 091 / 100)

- **Updated at**: `2026-12-30T01:02 JST`
- **Part**: `91 / 100` (**363** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 090](part-090.md) · [Part 092 →](part-092.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (1293 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed)

#### 1219. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13895-L13900` → after: `L15011-L15015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15011-L15015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15011-L15015) · [Before (L13895-L13900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13895-L13900)

```diff
-   }
-   class Vf extends kf {
-     linkAlive;
-     constructor(ZZ, fZ) {
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       super(ZZ, fZ), this.linkAlive = QZ
+     getTreeGenerator() {
+       return this.defaultGenerator.treeGenerator
+     }
+     getOresForChunkColumn(hh, bh) {
+       return this.defaultGenerator.getOresForChunkColumn(hh, bh)
```

#### 1220. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13921-L13922` → after: `L15019-L15030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15019-L15030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15019-L15030) · [Before (L13921-L13922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13921-L13922)

```diff
-   function fQ() {
-     return "ready" === Yf
+   function rB(hh, bh) {
+     if (hh.tb >= hh.fb) throw new Error(`Custom world-gen layer has minY (${hh.tb}) >= maxY (${hh.fb})`);
+     if (hh.tb % JB.z !== 0 || hh.fb % JB.z !== 0 || hh.Xb % JB.z !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${JB.z}); got minY=${hh.tb}, maxY=${hh.fb}, groundY=${hh.Xb}`);
+     if (function(hh, bh) {
+         if (void 0 === (0, JB.E)(hh.lb, bh)) throw new Error(`Custom world-gen caves lavaPitBlock "${hh.lb}" not found in blockMetadata`);
+         if (hh.Cb)
+           for (const Bh of hh.Cb) UB(Bh, bh)
+       }(hh.mb, bh), 0 === hh.sb.length) throw new Error("Custom world-gen layer must have at least one biome");
+     let Bh = 0;
+     for (const xh of hh.sb) EB(xh, bh), Bh += xh.frequency;
+     if (Bh <= 0) throw new Error("Custom world-gen layer biome frequencies must sum to > 0");
+     for (const xh of hh.eb) uB(xh, bh)
```

#### 1221. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13925-L13926` → after: `L15033-L15045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15033-L15045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15033-L15045) · [Before (L13925-L13926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13925-L13926)

```diff
-   function QQ() {
-     return Yf
+   function UB(hh, bh) {
+     const {
+       blockName: Bh,
+       Yb: xh,
+       Qb: Vh,
+       Lb: kh
+     } = hh;
+     if (void 0 === (0, JB.E)(Bh, bh)) throw new Error(`Custom world-gen cave decoration blockName "${Bh}" not found in blockMetadata`);
+     if (!xh && !Vh && !kh) throw new Error(`Custom world-gen cave decoration "${Bh}" must allow at least one of floor/walls/ceiling anchoring`);
+     if (Vh)
+       for (const Oh of ["meta|rot1|side", "meta|rot2|side", "meta|rot3|side", "meta|rot4|side"]) AB(Bh, Oh, bh);
+     if (kh && AB(Bh, "meta|rot1|top", bh), MB(hh.pb, Bh, "pb"), MB(hh.Ib, Bh, "Ib"), !Number.isInteger(hh.Jb) || hh.Jb < 0) throw new Error(`Custom world-gen cave decoration "${Bh}" minPlacements must be a non-negative integer, got ${hh.Jb}`);
+     if (!(0, JB.K)(hh.Sb) && (MB(hh.Sb.Nb, Bh, "depthRamp.deepClusterChance"), hh.Sb.gb <= hh.Sb.Fb)) throw new Error(`Custom world-gen cave decoration "${Bh}" deepY must be strictly smaller than shallowY, but ${hh.Sb.gb} <= ${hh.Sb.Fb} `)
```

#### 1222. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13929-L13931` → after: `L15048-L15050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15048-L15050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15048-L15050) · [Before (L13929-L13931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13929-L13931)

```diff
-   function aQ() {
-     return null === Of ? "not failed" : `${Of}: ${(ZZ=Ff)instanceof Error?`${ZZ.name}: ${ZZ.message}`:String(ZZ)}`;
-     var ZZ
+   function AB(hh, bh, Bh) {
+     const xh = `${hh}|${bh}`;
+     if (void 0 === (0, JB.E)(xh, Bh)) throw new Error(`Custom world-gen cave decoration "${hh}" is missing directional variant "${xh}" required for wall/ceiling anchoring`)
```

#### 1223. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13934-L13936` → after: `L15053-L15054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15053-L15054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15053-L15054) · [Before (L13934-L13936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13934-L13936)

```diff
-   function sQ() {
-     if (!fQ()) throw new Error(`Bloxd wasm is not ready (${QQ()}): check isBloxdWasmReady() first`);
-     return xf
+   function MB(hh, bh, Bh) {
+     if (hh < 0 || hh > 1) throw new Error(`Custom world-gen cave decoration "${bh}" ${Bh} must be in [0, 1], got ${hh}`)
```

#### 1224. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13939-L13940` → after: `L15057-L15065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15057-L15065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15057-L15065) · [Before (L13939-L13940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13939-L13940)

```diff
-   function GQ() {
-     return jf
+   function EB(hh, bh) {
+     if (hh.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${hh.frequency}`);
+     if (void 0 === (0, JB.E)(hh.zb, bh)) throw new Error(`Custom world-gen biome topsoilBlock "${hh.zb}" not found in blockMetadata`);
+     if (void 0 === (0, JB.E)(hh.cb, bh)) throw new Error(`Custom world-gen biome lowsoilBlock "${hh.cb}" not found in blockMetadata`);
+     if (0 === hh.Db.length) throw new Error("Custom world-gen biome must have at least one stoneType");
+     for (const Bh of hh.Db) {
+       if (Bh.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${Bh.frequency}`);
+       if (void 0 === (0, JB.E)(Bh.blockName, bh)) throw new Error(`Custom world-gen biome stoneType blockName "${Bh.blockName}" not found in blockMetadata`)
+     }
```

#### 1225. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13943-L13947` → after: `L15068-L15073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15068-L15073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15068-L15073) · [Before (L13943-L13947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13943-L13947)

```diff
-   function pQ() {
-     if (!mf || 0 === ZQ) return 0;
-     const ZZ = new Uint32Array(mf.buffer, ZQ, 1),
-       fZ = ZZ[0] ?? 0;
-     return ZZ[0] = 0, fZ
+   function uB(hh, bh) {
+     if (void 0 === (0, JB.E)(hh.blockName, bh)) throw new Error(`Custom world-gen ore blockName "${hh.blockName}" not found in blockMetadata`);
+     if (hh.radius < 0) throw new Error(`Custom world-gen ore "${hh.blockName}" radius must be >= 0, got ${hh.radius}`);
+     if (hh.yb <= 0) throw new Error(`Custom world-gen ore "${hh.blockName}" minDistBetweenDeposits must be > 0, got ${hh.yb}`);
+     if (hh.tb > hh.fb) throw new Error(`Custom world-gen ore "${hh.blockName}" minY (${hh.tb}) must be <= maxY (${hh.fb})`);
+     if (hh.Pb < 0 || hh.Pb > 1) throw new Error(`Custom world-gen ore "${hh.blockName}" spawnChance must be in [0, 1], got ${hh.Pb}`)
```

#### 1226. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13949-L13952` → after: `L15075-L15109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15075-L15109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15075-L15109) · [Before (L13949-L13952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13949-L13952)

```diff
- 
-   function yQ() {
-     if (!mf) throw new Error("Bloxd wasm has not been instantiated");
-     return mf
+   class hx {
+     constructor() {
+       this.numbers = [], this.units = []
+     }
+     f() {
+       for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
+       for (const xh of bh) this.numbers.push(xh)
+     }
+     bool(hh) {
+       this.numbers.push(hh ? 1 : 0)
+     }
+     opt(hh) {
+       this.bool(null !== hh), null !== hh && this.f(hh)
+     }
+     str(hh) {
+       this.numbers.push(hh.length);
+ ... (19 more added lines; see GitHub link above)
```

#### 1227. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13956-L13965` → after: `L15114-L15119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15114-L15119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15114-L15119) · [Before (L13956-L13965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13956-L13965)

```diff
-     let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-     if (NQ()) {
-       let sZ;
-       try {
-         sZ = ZZ()
-       } catch (aZ) {
-         return IQ(aZ, function(ZZ) {
-           return ZZ instanceof Df ? "integrity" : ZZ instanceof Vf ? "timeout" : ZZ instanceof kf ? "fetch" : "compile"
-         }(aZ)), !1
-       }
+     const Bh = new Error(bh);
+     throw hh(Bh), Bh
+   }
+ 
+   function xx(hh) {
+     return bh => {
```

#### 1228. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13967-L13969` → after: `L15121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15121) · [Before (L13967-L13969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13967-L13969)

```diff
-         gQ(QZ, fZ, sZ, fZ.initSync({
-           module: sZ
-         }))
+         return bh()
```

#### 1229. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13971` → after: `L15123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15123) · [Before (L13971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13971)

```diff
-         IQ(aZ, "instantiate")
+         throw hh(Bh), Bh
```

#### 1230. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13977-L13978` → after: `L15128-L15187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15128-L15187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15128-L15187) · [Before (L13977-L13978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13977-L13978)

```diff
-   function NQ() {
-     return "unloaded" === Yf && (Yf = "loading", !0)
+   function Vx(hh, bh, Bh) {
+     let {
+       wasmView: xh,
+       WasmBufferView: Vh
+     } = bh;
+     const kh = hh.dT;
+     let Oh = null;
+     const vh = hh => Bx(Bh, `world-gen fill has no fill ${hh}`),
+       Zh = xx(Bh);
+     return {
+       addFill: bh => {
+         const [Bh, xh] = function(hh) {
+           const bh = new hx;
+           bh.f(hh.sb.length);
+           for (const Bh of hh.sb) "wasteland" in Bh ? bh.f(2) : "snow" in Bh ? bh.f(1, Bh.snow, Bh.stone, Bh.grass, Bh.rockyDirt, Bh.dirt) : bh.f(0, Bh.topsoil, Bh.lowsoil);
+           bh.f(hh.mb.length);
+ ... (44 more added lines; see GitHub link above)
```

#### 1231. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13982-L13984` → after: `L15191-L15192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15191-L15192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15191-L15192) · [Before (L13982-L13984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13982-L13984)

```diff
-     wf = ZZ, xf = fZ, Rf = QZ, mf = aZ.memory;
-     const {
-       ZK: sZ
+     let {
+       wasmView: Vh
```

#### 1232. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13986-L13996` → after: `L15194-L15209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15194-L15209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15194-L15209) · [Before (L13986-L13996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13986-L13996)

```diff
-     ZQ = "function" === typeof sZ ? sZ() : 0, Yf = "ready",
-       function() {
-         if (Bf) return;
-         Bf = !0;
-         const ZZ = console.error;
-         console.error = function() {
-           for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
-           const [sZ] = QZ;
-           "string" === typeof sZ && sZ.startsWith("panicked at") && (jf = sZ, pQ()), ZZ.apply(console, QZ)
-         }
-       }()
+     const kh = xx(Bh),
+       Oh = (hh, bh) => 3 === hh ? Bx(Bh, `world-gen has no ${bh}`) : hh;
+     return {
+       makeChunk: (bh, Bh, Vh, vh, Zh, Rh, nh) => {
+         const oh = kh((() => {
+           var kh, Oh;
+           return 0 !== Rh.length && xh(Rh), hh.lT(bh, Bh, Vh, vh, Zh, Rh.length, null !== (kh = null === nh || void 0 === nh ? void 0 : nh.x) && void 0 !== kh ? kh : NaN, null !== (Oh = null === nh || void 0 === nh ? void 0 : nh.z) && void 0 !== Oh ? Oh : NaN)
+         }));
+         return Oh(oh, `terrain ${bh} or fill ${Bh}`)
+       },
+       chunkPrefabs: () => kh((() => Vh(Float64Array, hh.iT(), hh.CT()).slice())),
+       finishChunk: (bh, Bh, xh, Vh, vh) => {
+         const Zh = kh((() => hh.wT(bh, Bh, xh, Vh, vh)));
+         return Oh(Zh, `fill ${bh}`)
+       }
+     }
```

#### 1233. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14000-L14003` → after: `L15213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15213) · [Before (L14000-L14003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L14000-L14003)

```diff
-     Yf = "failed", Of = fZ, Ff = ZZ, Tf = !1, console.error(`Bloxd wasm failed (${fZ}):`, ZZ);
-     const QZ = [...lf];
-     lf.clear();
-     for (const aZ of QZ) CQ(aZ)
+     hh.f(bh.multiplier, bh.offset)
```

#### 1234. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14007-L14018` → after: `L15217-L15235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15217-L15235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15217-L15235) · [Before (L14007-L14018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L14007-L14018)

```diff
-     try {
-       ZZ()
-     } catch (fZ) {
-       console.error("A Bloxd wasm failure listener threw:", fZ)
-     }
-   }
- 
-   function KQ() {
-     return function(ZZ, fZ) {
-       if (!fQ()) throw new Error(`Bloxd wasm is not ready (${QQ()}): check isBloxdWasmReady() first`);
-       if (xf !== ZZ) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${fZ}`)
-     }(aZ, "the wasm client's workers' exports"), aZ
+     const bh = new hx;
+     return bh.str(hh.seed),
+       function(hh, bh) {
+         hh.f(bh.slots, bh.qualities.length);
+         for (const Bh of bh.qualities) {
+           hh.f(Bh.categories.length);
+           for (const bh of Bh.categories) {
+             Ox(hh, bh.numItems), hh.cv(bh.cv), hh.f(bh.items.length);
+             for (const Bh of bh.items) {
+               hh.str(Bh.name), hh.bool(null !== Bh.amount), null !== Bh.amount && Ox(hh, Bh.amount), hh.bool(null !== Bh.mob), null !== Bh.mob && hh.str(Bh.mob), hh.f(Bh.perks.length);
+               for (const bh of Bh.perks) hh.str(bh)
+             }
+           }
+           hh.f(Bh.enchantProbability), hh.str(Bh.tier), hh.f(Bh.enchantments)
+         }
+         hh.cv(bh.adjectives), hh.f(bh.adjectiveNames.length);
+ ... (3 more added lines; see GitHub link above)
```

#### 1235. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14020` → after: `L15237-L15239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15237-L15239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15237-L15239) · [Before (L14020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L14020)

```diff
-   const vQ = ["none", "idle", "now"];
+   const Zx = new Float64Array(0),
+     Rx = new Uint16Array(0);
+   const nx = new WeakMap;
```

#### 1236. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14022-L14029` → after: `L15241-L15269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15241-L15269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15241-L15269) · [Before (L14022-L14029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L14022-L14029)

```diff
-   function uQ() {
-     const ZZ = () => sQ();
-     return {
-       memoryBytes: () => yQ().buffer.byteLength,
-       reserveUpFront: fZ => ZZ().lC(fZ),
-       reserveAhead: fZ => ZZ().mC(fZ),
-       setCeiling: fZ => {
-         ZZ().xC(fZ)
+   function ox(hh, bh, Bh) {
+     var xh;
+     const {
+       wasmView: Vh,
+       WasmBufferView: kh
+     } = bh, Oh = hh.eT, vh = hh.XT;
+     let Zh = null;
+     const Rh = () => (Zh ??= {
+         heights: new kh(Float64Array, hh.mT(), 2048),
+         chunk: new kh(Int16Array, hh.fT(), 32768),
+         column: new kh(Float64Array, hh.KT(), 32)
+       }, Zh),
+       nh = (hh, bh) => 1 === hh || 0 !== hh && Bx(Bh, `world-gen caves has no generator ${bh}`);
+     let oh = null;
+     const Wh = () => (oh ??= {
+         fixed: new kh(Float64Array, hh.OH(), 5 * IB.v),
+ ... (13 more added lines; see GitHub link above)
```

#### 1237. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14031-L14052` → after: `L15271-L15307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15271-L15307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15271-L15307) · [Before (L14031-L14052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L14031-L14052)

```diff
-       lowWater: () => vQ[ZZ().RC()] ?? "none",
-       stats: () => function(ZZ) {
-         const fZ = new Uint32Array(yQ().buffer, ZZ, 17),
-           QZ = ZZ => fZ[ZZ] ?? 0,
-           aZ = ZZ => ({
-             upFront: QZ(ZZ),
-             ahead: QZ(ZZ + 1),
-             onDemandInFrame: QZ(ZZ + 2),
-             onDemand: QZ(ZZ + 3)
-           });
-         return {
-           memoryBytes: QZ(0),
-           initialBytes: QZ(1),
-           liveBytes: QZ(2),
-           peakLiveBytes: QZ(3),
-           headroomBytes: QZ(4),
- ... (6 more removed lines; see GitHub link above)
+       Hh = hh => Bx(Bh, `world-gen terrain has no generator ${hh}`),
+       th = (hh, bh) => 1 === hh || 3 === hh || 0 === hh ? hh : Hh(bh),
+       fh = hh.VH,
+       Xh = hh.RH;
+     let Kh = null,
+       mh = null;
+     const wh = new TextDecoder,
+       lh = xx(Bh),
+       Ch = hh.yT,
+       ih = null !== (xh = nx.get(Ch)) && void 0 !== xh ? xh : {
+         value: 0
+       };
+     return nx.set(Ch, ih), {
+       fill: Vx(hh, bh, Bh),
+       chunk: kx(hh, bh, Bh, (hh => {
+         Th(Wh(), hh)
+ ... (21 more added lines; see GitHub link above)
```

#### 1238. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14054-L14086` → after: `L15309-L15346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15309-L15346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15309-L15346) · [Before (L14054-L14086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L14054-L14086)

```diff
-       }(ZZ().wC()),
-       takeBallast: () => ZZ().jC(),
-       takePressure: () => ZZ().BC()
-     }
-   }
-   var qQ = QZ(66892),
-     zQ = QZ(472),
-     hQ = function(ZZ) {
-       return ZZ[ZZ.Water = 1] = "Water", ZZ[ZZ.CaveOpening = 2] = "CaveOpening", ZZ[ZZ.Occupied = 4] = "Occupied", ZZ
-     }(hQ || {});
-   class oQ {
-     constructor(ZZ, fZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ) {
-       var gZ, IZ;
-       let CZ = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : {
-         es: !1
-       };
- ... (17 more removed lines; see GitHub link above)
+         return Vh !== Vh && bh - bh === 0 && xh - xh === 0 ? Bx(Bh, `world-gen noise has no octaves ${hh}`) : Vh
+       },
+       poissonCell: (bh, Bh, xh, Vh, kh) => {
+         var Oh;
+         const vh = Wx(bh);
+         return null !== (Oh = lh((() => hh.rT(vh, Bh, xh, Vh, kh)))) && void 0 !== Oh ? Oh : null
+       },
+       poissonCellVariable: (bh, Bh, xh, Vh, kh, Oh, vh) => {
+         const Zh = Wx(bh),
+           Rh = {
+             threw: !1,
+             error: void 0
+           },
+           nh = (hh, bh) => {
+             try {
+               return vh(hh, bh)
+ ... (22 more added lines; see GitHub link above)
```

#### 1239. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14088-L14092` → after: `L15348-L15411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15348-L15411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15348-L15411) · [Before (L14088-L14092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L14088-L14092)

```diff
-         const GZ = sZ(),
-           pZ = function(ZZ, fZ) {
-             if (!fZ.parseOptions) {
-               if (null !== ZZ.Ss) throw new Error(`Custom world-gen terrain "${ZZ.name}" takes no options`);
-               return null
+         return nh(Oh, hh) ? Zh.view() : null
+       },
+       addTerrain: (bh, Bh, xh, Vh) => {
+         const [kh, Oh] = function(hh) {
+           const bh = new hx;
+           bh.str(hh.seed), bh.f(hh.sb.length);
+           for (const kh of hh.sb) {
+             const {
+               height: hh
+             } = kh;
+             if ("octaves" === hh.kind) bh.f(0), bh.octaves(hh.octaves);
+             else if ("wasteland" === hh.kind) {
+               const {
+                 tables: Bh
+               } = hh;
+               bh.f(2, Bh.look, Bh.heights.length);
+ ... (48 more added lines; see GitHub link above)
```

#### 1240. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14094-L14100` → after: `L15413-L15436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15413-L15436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15413-L15436) · [Before (L14094-L14100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L14094-L14100)

```diff
-             let QZ = null;
-             if (null !== ZZ.Ss) try {
-               QZ = JSON.parse(ZZ.Ss)
-             } catch (aZ) {
-               throw new Error(`Custom world-gen terrain "${ZZ.name}" has invalid optionsJson: ${String(aZ)}`, {
-                 cause: aZ
-               })
+           }
+           bh.f(hh.sb.length);
+           for (const xh of hh.sb) {
+             bh.f(xh.topwaterBlock), bh.bool(xh.hasScatteredLakes), bh.f(xh.maxFloraHeight);
+             const {
+               flora: hh
+             } = xh;
+             bh.bool("number" !== typeof hh), "number" === typeof hh ? bh.f(hh) : bh.f(hh.salt, ...hh.chances, hh.outcropChance)
+           }
+           return bh.f(hh.baseFlora, hh.lilyPadId), bh.encoded()
+         }(xh), [Rh, nh] = null === Vh ? [Zx, Rx] : function(hh) {
+           const bh = new hx;
+           bh.str(hh.seed), bh.f(hh.prefabRadius, hh.hN.length);
+           for (const Bh of hh.hN) bh.f(Bh.prefabType, Bh.density), bh.jitter(Bh.points);
+           bh.cv(hh.rotation), bh.cv(hh.mirror), bh.f(hh.rotationValues.length, ...hh.rotationValues), bh.f(hh.mirrorValues.length);
+           for (const Bh of hh.mirrorValues) bh.bool(Bh);
+ ... (8 more added lines; see GitHub link above)
```

#### 1241. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14102-L14106` → after: `L15438-L15462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15438-L15462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15438-L15462) · [Before (L14102-L14106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L14102-L14106)

```diff
-             return fZ.parseOptions(QZ)
-           }(aZ, GZ);
-         return {
-           Ls: ZZ.Ls,
-           buildBiomes: ZZ => GZ.buildBiomes(ZZ, pZ)
+           }
+           bh.f(hh.sb.length);
+           for (const Bh of hh.sb) {
+             for (const hh of Bh.tables) bh.bool(null !== hh), null !== hh && (bh.f(hh.density), bh.cv(hh.cv), bh.f(hh.prefabs.length, ...hh.prefabs));
+             bh.opt(Bh.lakeEdgeMax), bh.opt(Bh.maxRelief), bh.bool(Bh.clearsSinkholes), bh.opt(Bh.treeMinDist), bh.f(Bh.densityDist, Bh.treeChances.length);
+             for (const hh of Bh.treeChances) bh.f(...hh);
+             bh.f(Bh.totalTreeChance)
+           }
+           bh.points(hh.treePoints), bh.f(hh.treeMin, hh.treeMax, hh.maxTreeRadius, hh.treeInfos.length);
+           for (const Bh of hh.treeInfos) bh.f(Bh.minHeight, Bh.maxHeight, Bh.vineProbability);
+           return bh.f(hh.fallenLogType), bh.encoded()
+         }(Vh);
+         return lh((() => hh.uT(kh, Oh, null !== Bh && void 0 !== Bh ? Bh : 4294967295, vh, Zh, Rh, nh)))
+       },
+       terrainChunk: (bh, Bh, xh, Vh, kh) => {
+         const Oh = lh(Wh),
+ ... (9 more added lines; see GitHub link above)
```

#### 1242. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14108-L14124` → after: `L15464-L15472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15464-L15472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15464-L15472) · [Before (L14108-L14124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L14108-L14124)

```diff
-       }(null !== (gZ = null === yZ || void 0 === yZ ? void 0 : yZ.cs) && void 0 !== gZ ? gZ : null, rZ, fZ);
-       this.defaultGenerator = new vZ(ZZ, fZ, aZ, sZ, GZ, pZ, null, uZ, NZ, KZ);
-       const qZ = null !== (IZ = null === yZ || void 0 === yZ ? void 0 : yZ.layers) && void 0 !== IZ ? IZ : [];
-       ! function(ZZ, fZ) {
-         for (const aZ of ZZ) nQ(aZ, fZ);
-         const QZ = [...ZZ].sort(((ZZ, fZ) => ZZ.Va - fZ.Va));
-         for (let aZ = 1; aZ < QZ.length; aZ++)
-           if (QZ[aZ].Va < QZ[aZ - 1].Da) throw new Error(`Custom world-gen layers overlap: [${QZ[aZ-1].Va}, ${QZ[aZ-1].Da}) and [${QZ[aZ].Va}, ${QZ[aZ].Da})`)
-       }(qZ, fZ), this.layerEntries = qZ.map((QZ => ({
-         layer: QZ,
-         generator: new vZ(ZZ, fZ, aZ, sZ, GZ, pZ, QZ, null, NZ, KZ)
-       })))
-     }
-     getChunk(ZZ, fZ, QZ, aZ) {
-       for (const {
-           layer: sZ,
- ... (1 more removed lines; see GitHub link above)
+       },
+       terrainColumn: (hh, bh, xh, Vh, kh, Oh, vh) => {
+         let Zh, Rh;
+         try {
+           var nh, oh;
+           const Bh = Wh();
+           Rh = Bh.column, Th(Bh, Oh), Zh = fh(hh, bh, xh, Vh, kh, Oh.length, null !== (nh = null === vh || void 0 === vh ? void 0 : vh.x) && void 0 !== nh ? nh : NaN, null !== (oh = null === vh || void 0 === vh ? void 0 : vh.z) && void 0 !== oh ? oh : NaN)
+         } catch (Hh) {
+           throw Bh(Hh), Hh
```

#### 1243. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14126-L14141` → after: `L15474-L15477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15474-L15477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15474-L15477) · [Before (L14126-L14141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L14126-L14141)

```diff
-         of this.layerEntries)
-         if (QZ >= sZ.Va && QZ < sZ.Da) return GZ.getChunk(ZZ, fZ, QZ - sZ.Ya, aZ);
-       return this.defaultGenerator.getChunk(ZZ, fZ, QZ, aZ)
-     }
-     getBiomeSelector() {
-       return this.defaultGenerator.biomeSelector
-     }
-     getPrefabLootChests(ZZ, fZ, QZ, aZ, sZ) {
-       return this.defaultGenerator.getPrefabLootChests(ZZ, fZ, QZ, aZ, sZ)
-     }
-     getGroundColumn(ZZ, fZ) {
-       return this.defaultGenerator.getGroundColumn(ZZ, fZ)
-     }
-     getGroundColumns(ZZ, fZ) {
-       return function(ZZ) {
-         const fZ = new Int16Array(zQ.z * zQ.z * 2);
+         return 1 === th(Zh, hh) ? Rh.view() : null
+       },
+       terrainSurface: (bh, Bh, xh, Oh) => 1 !== ((hh, bh) => 1 === hh || 0 === hh ? hh : Hh(bh))(lh((() => Xh(bh, Bh, xh, Oh))), bh) ? null : lh((() => (Kh ??= new kh(Float64Array, hh.nH(), 15), function(hh, bh, Bh) {
+         const [xh, Vh, kh, Oh, vh, Zh, Rh, nh] = bh, oh = bh[8], Wh = bh[9], Th = 1 === bh[10], Hh = hh(Int32Array, xh, kh + Oh + vh + Zh + Rh);
```

#### 1244. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14143-L14151` → after: `L15479-L15526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15479-L15526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15479-L15526) · [Before (L14143-L14151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L14143-L14151)

```diff
-         for (let aZ = 0; aZ < zQ.z; aZ++)
-           for (let sZ = 0; sZ < zQ.z; sZ++) {
-             const {
-               Ya: GZ,
-               hasWater: pZ,
-               hasCaveOpening: yZ,
-               isOccupied: rZ
-             } = ZZ(aZ, sZ);
-             fZ[QZ++] = GZ, fZ[QZ++] = (pZ ? hQ.Water : 0) | (yZ ? hQ.CaveOpening : 0) | (rZ ? hQ.Occupied : 0)
+         const fh = hh => {
+             const bh = Hh.slice(th, th + hh);
+             return th += hh, bh
+           },
+           Xh = fh(kh),
+           Kh = fh(Oh),
+           mh = fh(vh),
+           wh = fh(Zh),
+           lh = fh(Rh);
+         let Ch = null;
+         if (Bh & IB.O) {
+           const bh = hh(Float64Array, Vh, nh);
+           Ch = [];
+           for (let hh = 0; hh + 3 < bh.length; hh += 4) Ch.push({
+             x: bh[hh],
+             y: bh[hh + 1],
+ ... (32 more added lines; see GitHub link above)
```

#### 1245. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14153-L14160` → after: `L15528-L15532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15528-L15532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15528-L15532) · [Before (L14153-L14160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L14153-L14160)

```diff
-         return fZ
-       }(((QZ, aZ) => this.getGroundColumn(ZZ + QZ, fZ + aZ)))
-     }
-     getTreeGenerator() {
-       return this.defaultGenerator.treeGenerator
-     }
-     getOresForChunkColumn(ZZ, fZ) {
-       return this.defaultGenerator.getOresForChunkColumn(ZZ, fZ)
+         } catch (oh) {
+           throw Bh(oh), oh
+         }
+         return 1 === Rh || 0 === Rh ? nh : Bx(Bh, `world-gen loot has no generator ${bh}`)
+       }
```

#### 1246. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14164-L14190` → after: `L15536-L15538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15536-L15538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15536-L15538) · [Before (L14164-L14190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L14164-L14190)

```diff
-   function nQ(ZZ, fZ) {
-     if (ZZ.Va >= ZZ.Da) throw new Error(`Custom world-gen layer has minY (${ZZ.Va}) >= maxY (${ZZ.Da})`);
-     if (ZZ.Va % zQ.z !== 0 || ZZ.Da % zQ.z !== 0 || ZZ.Ya % zQ.z !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${zQ.z}); got minY=${ZZ.Va}, maxY=${ZZ.Da}, groundY=${ZZ.Ya}`);
-     if (function(ZZ, fZ) {
-         if (void 0 === (0, zQ.E)(ZZ.Ra, fZ)) throw new Error(`Custom world-gen caves lavaPitBlock "${ZZ.Ra}" not found in blockMetadata`);
-         if (ZZ.ma)
-           for (const QZ of ZZ.ma) JQ(QZ, fZ)
-       }(ZZ.Fa, fZ), 0 === ZZ.Ns.length) throw new Error("Custom world-gen layer must have at least one biome");
-     let QZ = 0;
-     for (const aZ of ZZ.Ns) AQ(aZ, fZ), QZ += aZ.frequency;
-     if (QZ <= 0) throw new Error("Custom world-gen layer biome frequencies must sum to > 0");
-     for (const aZ of ZZ.qs) WQ(aZ, fZ)
-   }
- 
-   function JQ(ZZ, fZ) {
-     const {
- ... (11 more removed lines; see GitHub link above)
+   function Wx(hh) {
+     const bh = new Uint16Array(hh.length);
+     return Hx(hh, bh, 0), bh
```

#### 1247. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14193-L14195` → after: `L15541-L15549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15541-L15549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15541-L15549) · [Before (L14193-L14195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L14193-L14195)

```diff
-   function cQ(ZZ, fZ, QZ) {
-     const aZ = `${ZZ}|${fZ}`;
-     if (void 0 === (0, zQ.E)(aZ, QZ)) throw new Error(`Custom world-gen cave decoration "${ZZ}" is missing directional variant "${aZ}" required for wall/ceiling anchoring`)
+   function Tx(hh) {
+     let bh = 0;
+     for (const kh of hh) bh += kh.length;
+     const Bh = new Uint16Array(bh),
+       xh = new Uint32Array(hh.length);
+     let Vh = 0;
+     return hh.forEach(((hh, bh) => {
+       Vh = Hx(hh, Bh, Vh), xh[bh] = hh.length
+     })), [Bh, xh]
```

#### 1248. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14199-L14218` → after: `L15553-L15554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15553-L15554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15553-L15554) · [Before (L14199-L14218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L14199-L14218)

```diff
-     if (ZZ < 0 || ZZ > 1) throw new Error(`Custom world-gen cave decoration "${fZ}" ${QZ} must be in [0, 1], got ${ZZ}`)
-   }
- 
-   function AQ(ZZ, fZ) {
-     if (ZZ.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${ZZ.frequency}`);
-     if (void 0 === (0, zQ.E)(ZZ.Is, fZ)) throw new Error(`Custom world-gen biome topsoilBlock "${ZZ.Is}" not found in blockMetadata`);
-     if (void 0 === (0, zQ.E)(ZZ.Cs, fZ)) throw new Error(`Custom world-gen biome lowsoilBlock "${ZZ.Cs}" not found in blockMetadata`);
-     if (0 === ZZ.Ks.length) throw new Error("Custom world-gen biome must have at least one stoneType");
-     for (const QZ of ZZ.Ks) {
-       if (QZ.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${QZ.frequency}`);
-       if (void 0 === (0, zQ.E)(QZ.blockName, fZ)) throw new Error(`Custom world-gen biome stoneType blockName "${QZ.blockName}" not found in blockMetadata`)
-     }
-   }
- 
-   function WQ(ZZ, fZ) {
-     if (void 0 === (0, zQ.E)(ZZ.blockName, fZ)) throw new Error(`Custom world-gen ore blockName "${ZZ.blockName}" not found in blockMetadata`);
- ... (4 more removed lines; see GitHub link above)
+     for (let xh = 0; xh < hh.length; xh++) bh[Bh + xh] = hh.charCodeAt(xh);
+     return Bh + hh.length
```

#### 1249. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14224-L14227` → after: `L15560-L15563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15560-L15563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15560-L15563) · [Before (L14224-L14227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L14224-L14227)

```diff
-       hs: 10,
-       Va: -98,
-       Da: -78,
-       os: .4
+       yb: 10,
+       tb: -98,
+       fb: -78,
+       Pb: .4
```

#### 1250. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14232-L14235` → after: `L15568-L15571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15568-L15571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15568-L15571) · [Before (L14232-L14235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L14232-L14235)

```diff
-       hs: 6,
-       Va: -40,
-       Da: 20,
-       os: .6
+       yb: 6,
+       tb: -40,
+       fb: 20,
+       Pb: .6
```

#### 1251. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14239-L14242` → after: `L15575-L15578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15575-L15578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15575-L15578) · [Before (L14239-L14242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L14239-L14242)

```diff
-       hs: 10,
-       Va: -75,
-       Da: -55,
-       os: .4
+       yb: 10,
+       tb: -75,
+       fb: -55,
+       Pb: .4
```

#### 1252. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14246` → after: `L15582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15582) · [Before (L14246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L14246)

```diff
-       Ss: null
+       Mb: null
```

#### 1253. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14249` → after: `L15585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15585) · [Before (L14249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L14249)

```diff
-     [SQ]: () => QZ(66868).d
+     [tx]: () => Bh(66815).d
```

#### 1254. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14273` → after: `L15609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15609) · [Before (L14273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L14273)

```diff
-       if (!VQ.includes(fZ)) throw new Error(`Invalid port offset "${ZZ}". Must be one of: ${VQ.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
+       if (!dx.includes(bh)) throw new Error(`Invalid port offset "${hh}". Must be one of: ${dx.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
```

#### 1255. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14351` → after: `L15687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR15687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L15687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15687) · [Before (L14351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L14351)

```diff
-     const fZ = PQ() ? FQ : TQ;
+     const bh = Qx() ? ax : Nx;
```

#### 1256. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14698-L14981` → after: `L16034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16034) · [Before (L14698-L14981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L14698-L14981)

```diff
-         canReconnect: !1
-       },
-       roomOutOfMemory: {
-         code: 4067,
-         text: "Lobby has run out of memory.",
-         canReconnect: !0
-       },
-       webSocketRateLimit: {
-         code: 4068,
-         text: "We have received too many requests.\nPlease try rejoining."
-       },
-       kickedBeforeJoinFinished: {
-         code: 4069,
-         text: "You were kicked from the game.",
-         canReconnect: !1
-       },
- ... (268 more removed lines; see GitHub link above)
+         canReconnect: !1
```

#### 1257. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14983-L14986` → after: `L16036-L16039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16036-L16039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16036-L16039) · [Before (L14983-L14986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L14983-L14986)

```diff
-       reset: () => {
-         nZ.value++, hZ((() => {
-           oZ()
-         }))
+       roomOutOfMemory: {
+         code: 4067,
+         text: "Lobby has run out of memory.",
+         canReconnect: !0
```

#### 1258. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14988-L14990` → after: `L16041-L16043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16041-L16043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16041-L16043) · [Before (L14988-L14990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L14988-L14990)

```diff
-       addOctaves: (fZ, QZ, aZ) => {
-         const [sZ, GZ] = za(fZ);
-         return hZ((() => ZZ.zK(sZ, GZ, Float64Array.from(QZ), Float64Array.from(aZ))))
+       webSocketRateLimit: {
+         code: 4068,
+         text: "We have received too many requests.\nPlease try rejoining."
```

#### 1259. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14992-L14994` → after: `L16045-L16048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16045-L16048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16045-L16048) · [Before (L14992-L14994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L14992-L14994)

```diff
-       addThreshold: (fZ, QZ, aZ, sZ, GZ, pZ) => {
-         const [yZ, rZ] = za(fZ);
-         return hZ((() => ZZ.hK(yZ, rZ, Float64Array.from(QZ), Float64Array.from(aZ), Float64Array.from(sZ), GZ, pZ)))
+       kickedBeforeJoinFinished: {
+         code: 4069,
+         text: "You were kicked from the game.",
+         canReconnect: !1
```

#### 1260. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14996-L15003` → after: `L16050-L16053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16050-L16053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16050-L16053) · [Before (L14996-L15003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L14996-L15003)

```diff
-       octaves: (ZZ, QZ, sZ) => {
-         let GZ;
-         try {
-           GZ = aZ(ZZ, QZ, sZ)
-         } catch (pZ) {
-           throw fZ(pZ), pZ
-         }
-         return GZ !== GZ && QZ - QZ === 0 && sZ - sZ === 0 ? ra(fZ, `world-gen noise has no octaves ${ZZ}`) : GZ
+       worldCodeTimeout: {
+         code: 4070,
+         text: "This world's custom code has an error and stopped responding.",
+         canReconnect: !0
```

#### 1261. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15005-L15008` → after: `L16055-L16058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16055-L16058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16055-L16058) · [Before (L15005-L15008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15005-L15008)

```diff
-       poissonCell: (fZ, QZ, aZ, sZ, GZ) => {
-         var pZ;
-         const yZ = qa(fZ);
-         return null !== (pZ = hZ((() => ZZ.JK(yZ, QZ, aZ, sZ, GZ)))) && void 0 !== pZ ? pZ : null
+       roomWorkerCrashed: {
+         code: 4071,
+         text: "This lobby stopped unexpectedly.",
+         canReconnect: !0
```

#### 1262. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15010-L15025` → after: `L16060-L16063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16060-L16063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16060-L16063) · [Before (L15010-L15025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15010-L15025)

```diff
-       poissonCellVariable: (fZ, QZ, aZ, sZ, GZ, pZ, yZ) => {
-         const rZ = qa(fZ),
-           NZ = {
-             threw: !1,
-             error: void 0
-           },
-           gZ = (ZZ, fZ) => {
-             try {
-               return yZ(ZZ, fZ)
-             } catch (QZ) {
-               return NZ.threw = !0, NZ.error = QZ, NaN
-             }
-           },
-           IZ = hZ((() => ZZ.cK(rZ, QZ, aZ, sZ, GZ, pZ, gZ)));
-         if (NZ.threw) throw NZ.error;
-         return null !== IZ && void 0 !== IZ ? IZ : null
+       serverRoomLimitReached: {
+         code: 4072,
+         text: "This server has no space for a new lobby. Please try rejoining.",
+         canReconnect: !0
```

#### 1263. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15027-L15029` → after: `L16065-L16068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16065-L16068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16065-L16068) · [Before (L15027-L15029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15027-L15029)

```diff
-       addCaves: fZ => {
-         const QZ = qa(fZ);
-         return hZ((() => ZZ.aK(QZ)))
+       serverUpdating: {
+         code: 4073,
+         text: "Bloxd is updating.",
+         canReconnect: !0
```

#### 1264. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15031-L15033` → after: `L16070-L16073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16070-L16073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16070-L16073) · [Before (L15031-L15033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15031-L15033)

```diff
-       cavesChunk: (fZ, QZ, aZ, sZ) => {
-         const GZ = hZ((() => (pZ().heights.view().set(sZ), ZZ.sK(fZ, QZ, aZ))));
-         return yZ(GZ, fZ) ? pZ().chunk.view().slice() : null
+       wasmClientNotAllowed: {
+         code: 4074,
+         text: "This server can't run this version of Bloxd yet. Please try again later.",
+         canReconnect: !1
```

#### 1265. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15035-L15042` → after: `L16075-L16078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16075-L16078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16075-L16078) · [Before (L15035-L15042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15035-L15042)

```diff
-       cavesColumn: (ZZ, QZ, aZ, GZ, rZ) => {
-         let NZ, gZ;
-         try {
-           gZ = pZ().column, NZ = sZ(ZZ, QZ, aZ, GZ, rZ)
-         } catch (IZ) {
-           throw fZ(IZ), IZ
-         }
-         return yZ(NZ, ZZ) ? gZ.view() : null
+       missingLobbyVariation: {
+         code: 4075,
+         text: "Pick a mode first, e.g. /play/bedwars_solo",
+         canReconnect: !1
```

#### 1266. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15044-L15121` → after: `L16080-L16083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16080-L16083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16080-L16083) · [Before (L15044-L15121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15044-L15121)

```diff
-       addTerrain: (fZ, QZ, aZ, sZ) => {
-         const [GZ, pZ] = function(ZZ) {
-           const fZ = new ya;
-           fZ.str(ZZ.seed), fZ.f(ZZ.Ns.length);
-           for (const sZ of ZZ.Ns) {
-             const {
-               height: ZZ
-             } = sZ;
-             "octaves" === ZZ.kind ? (fZ.f(0), fZ.octaves(ZZ.octaves)) : (fZ.f(1, ZZ.ridgedAmplitude), fZ.octaves(ZZ.ridged1), fZ.octaves(ZZ.ridged2), fZ.octaves(ZZ.nonRidged)), fZ.f(sZ.offsettedHeight), fZ.bool(sZ.hasScatteredLakes), fZ.f(sZ.minDistanceFromOrigin, sZ.waterKept)
-           }
-           fZ.f(ZZ.entries.length);
-           for (const sZ of ZZ.entries) fZ.f(sZ.biome, sZ.frequency, sZ.altEntry, sZ.stoneIds.length, ...sZ.stoneIds, ...sZ.stoneFrequencies, sZ.stonesTotalFrequency);
-           fZ.f(ZZ.biomesTotalFrequency), fZ.points(ZZ.biomePoints), fZ.octaves(ZZ.biomeOffset), fZ.f(ZZ.biomeOffsetBound), fZ.octaves(ZZ.globalOffset), fZ.octaves(ZZ.perturb), fZ.bool(ZZ.Oa);
-           const {
-             water: QZ
-           } = ZZ;
- ... (62 more removed lines; see GitHub link above)
+       customGameTakenDown: {
+         code: 4076,
+         text: "This game was removed by moderators.",
+         canReconnect: !1
```

#### 1267. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15123-L15131` → after: `L16085-L16088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16085-L16088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16085-L16088) · [Before (L15123-L15131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15123-L15131)

```diff
-       terrainChunk: (fZ, QZ, aZ, sZ) => {
-         const GZ = hZ(NZ),
-           pZ = hZ((() => (gZ(GZ, sZ), ZZ.eK(fZ, QZ, aZ, sZ.length))));
-         return 0 === CZ(pZ, fZ) ? null : {
-           heightmap: GZ.heightmap.view(),
-           biomeIds: GZ.biomeIds.view(),
-           stoneIds: GZ.stoneIds.view(),
-           Fa: 1 === pZ ? GZ.Fa.view() : null
-         }
+       accountPendingDeletion: {
+         code: 4077,
+         text: "This account is being deleted.\nRefresh the page to restore it.",
+         canReconnect: !1
```

#### 1268. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15133-L15141` → after: `L16090-L16093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16090-L16093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16090-L16093) · [Before (L15133-L15141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15133-L15141)

```diff
-       terrainColumn: (ZZ, QZ, aZ, sZ, GZ, pZ) => {
-         let yZ, rZ;
-         try {
-           const fZ = NZ();
-           rZ = fZ.column, gZ(fZ, pZ), yZ = KZ(ZZ, QZ, aZ, sZ, GZ, pZ.length)
-         } catch (IZ) {
-           throw fZ(IZ), IZ
-         }
-         return 1 === CZ(yZ, ZZ) ? rZ.view() : null
+       reviewLobbyEmpty: {
+         code: 4078,
+         text: "No one is in this lobby to review.",
+         canReconnect: !1
```

#### 1269. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15143-L15185` → after: `L16095-L16098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16095-L16098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16095-L16098) · [Before (L15143-L15185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15143-L15185)

```diff
-       terrainSurface: (fZ, QZ, aZ, sZ) => 1 !== ((ZZ, fZ) => 1 === ZZ || 0 === ZZ ? ZZ : IZ(fZ))(hZ((() => vZ(fZ, QZ, aZ, sZ))), fZ) ? null : hZ((() => (uZ ??= new pa(Float64Array, ZZ.kK(), 15), function(ZZ, fZ) {
-         const [QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ] = ZZ, gZ = ZZ[8], IZ = ZZ[9], CZ = 1 === ZZ[10], KZ = Ga(Int32Array, QZ, sZ + GZ + pZ + yZ + rZ);
-         let vZ = 0;
-         const uZ = ZZ => {
-             const fZ = KZ.slice(vZ, vZ + ZZ);
-             return vZ += ZZ, fZ
-           },
-           qZ = uZ(sZ),
-           zZ = uZ(GZ),
-           hZ = uZ(pZ),
-           oZ = uZ(yZ),
-           nZ = uZ(rZ);
-         let JZ = null;
-         if (fZ & qQ.J) {
-           const ZZ = Ga(Float64Array, aZ, NZ);
-           JZ = [];
- ... (27 more removed lines; see GitHub link above)
+       discordActivityGuestUnconfirmed: {
+         code: 4079,
+         text: "Couldn't confirm you're in this Discord Activity.\nSign in with Discord, or relaunch the Activity.",
+         canReconnect: !1
```

#### 1270. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15187-L15198` → after: `L16100-L16103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16100-L16103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16100-L16103) · [Before (L15187-L15198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15187-L15198)

```diff
-       lootChest: (QZ, aZ, sZ, GZ, pZ) => {
-         let yZ, rZ = null;
-         try {
-           if (yZ = ZZ.uK(QZ, aZ, sZ, GZ, pZ), 1 === yZ) {
-             qZ ??= new pa(Float64Array, ZZ.qK(), 2);
-             const [fZ, QZ] = qZ.view();
-             rZ = zZ.decode(Ga(Uint8Array, fZ, QZ))
-           }
-         } catch (NZ) {
-           throw fZ(NZ), NZ
-         }
-         return 1 === yZ || 0 === yZ ? rZ : ra(fZ, `world-gen loot has no generator ${QZ}`)
+       socialUnreachable: {
+         code: 4080,
+         text: "Couldn't reach our servers.\nPlease try again.",
+         canReconnect: !0
```

#### 1271. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15200-L15201` → after: `L16105-L16116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16105-L16116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16105-L16116) · [Before (L15200-L15201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15200-L15201)

```diff
-     }
-   }
+     });
+   atob("I0lW");
+   const cx = new Set;
+   for (const Ax in zx) {
+     const hh = zx[Ax].code;
+     if (cx.has(hh)) throw new Error(`Duplicate leave code: ${hh}`);
+     cx.add(hh)
+   }! function() {
+     const hh = jx(sx + 1, qx + 1);
+     let bh = hh;
+     for (; Dx(bh) < hh;) bh++
+   }();
```

#### 1272. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15204-L15205` → after: `L16119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16119) · [Before (L15204-L15205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15204-L15205)

```diff
-     const fZ = new Uint16Array(ZZ.length);
-     return ha(ZZ, fZ, 0), fZ
+     return hh - Math.floor(hh / 6)
```

#### 1273. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15208-L15212` → after: `L16122-L16124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16122-L16124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16122-L16124) · [Before (L15208-L15212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15208-L15212)

```diff
-   function za(ZZ) {
-     let fZ = 0;
-     for (const GZ of ZZ) fZ += GZ.length;
-     const QZ = new Uint16Array(fZ),
-       aZ = new Uint32Array(ZZ.length);
+   function jx(hh, bh) {
+     const Bh = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && bh >= 2 && hh >= 2.5,
+       xh = Math.max(hh, bh);
```

#### 1274. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15214-L15216` → after: `L16126-L16129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16126-L16129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16126-L16129) · [Before (L15214-L15216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15214-L15216)

```diff
-     return ZZ.forEach(((ZZ, fZ) => {
-       sZ = ha(ZZ, QZ, sZ), aZ[fZ] = ZZ.length
-     })), [QZ, aZ]
+     for (let kh = -xh; kh <= xh; kh++)
+       for (let Oh = -xh; Oh <= xh; Oh++)
+         for (let vh = -xh; vh <= xh; vh++) ex(hh, bh, kh, Bh && 1 === Math.abs(Oh) ? 0 : Oh, vh) && Vh++;
+     return Vh
```

#### 1275. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15219-L15221` → after: `L16132-L16134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16132-L16134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16132-L16134) · [Before (L15219-L15221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15219-L15221)

```diff
-   function ha(ZZ, fZ, QZ) {
-     for (let aZ = 0; aZ < ZZ.length; aZ++) fZ[QZ + aZ] = ZZ.charCodeAt(aZ);
-     return QZ + ZZ.length
+   function ex(hh, bh, Bh, xh, Vh) {
+     const kh = Bh * Bh + Vh * Vh;
+     return hh === bh ? kh + xh * xh <= hh * hh : hh > bh ? Math.abs(xh) <= bh && kh + xh * xh <= hh * hh : kh <= hh * hh && kh + xh * xh <= bh * bh
```

#### 1276. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15231` → after: `L16152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16152) · [Before (L15231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15231)

```diff
-     const ZZ = Promise.all([QZ.e(101), QZ.e(103), QZ.e(102), QZ.e(104), QZ.e(100), QZ.e(96)]).then((() => QZ(68820))).then((ZZ => {
+     const hh = Promise.all([Bh.e(102), Bh.e(104), Bh.e(103), Bh.e(105), Bh.e(101), Bh.e(97)]).then((() => Bh(68774))).then((hh => {
```

#### 1277. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15281` → after: `L16202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16202) · [Before (L15281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15281)

```diff
-               reason: `its memory stats trapped (${String(fZ)})`,
+               reason: `its memory stats trapped (${String(bh)})`,
```

#### 1278. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15288-L15289` → after: `L16209-L16214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16209-L16214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16209-L16214) · [Before (L15288-L15289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15288-L15289)

```diff
-               const QZ = NZ.mK();
-               new Uint16Array(yQ().buffer, QZ, ZZ.length).set(ZZ), NZ.encode(fZ);
+               var Bh, xh;
+               if (hh !== Hh && hh === (null === (Bh = Wh) || void 0 === Bh || null === (xh = Bh.fill) || void 0 === xh ? void 0 : xh.fillOut())) Rh.tH(bh);
+               else {
+                 const Bh = Rh.HH();
+                 new Uint16Array(KB().buffer, Bh, hh.length).set(hh), Rh.encode(bh)
+               }
```

#### 1279. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15291` → after: `L16216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16216) · [Before (L15291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15291)

```diff
-                 return String.fromCharCode(...new Uint8Array(yQ().buffer, ZZ.lK(), 32))
+                 return String.fromCharCode(...new Uint8Array(KB().buffer, hh.fH(), 32))
```

#### 1280. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15304` → after: `L16229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16229) · [Before (L15304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15304)

```diff
-               yZ = IZ.IC, vZ = new Uint16Array(yZ * yZ * yZ),
+               vh = oh.KW, Hh = new Uint16Array(vh * vh * vh),
```

#### 1281. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15313` → after: `L16238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16238) · [Before (L15313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15313)

```diff
-                           reason: `the memory ceiling was not set (${String(aZ)})`
+                           reason: `the memory ceiling was not set (${String(xh)})`
```

#### 1282. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15317` → after: `L16242-L16245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16242-L16245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16242-L16245) · [Before (L15317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15317)

```diff
-                         CZ = ua(pZ(), zZ)
+                         Wh = ox(Oh(), {
+                           wasmView: pB,
+                           WasmBufferView: dB
+                         }, Xh)
```

#### 1283. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15321` → after: `L16249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16249) · [Before (L15321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15321)

```diff
-                           reason: `world-gen noise did not start (${String(aZ)})`
+                           reason: `world-gen noise did not start (${String(xh)})`
```

#### 1284. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15325` → after: `L16253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16253) · [Before (L15325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15325)

```diff
-                         NZ = new(KQ().OC)
+                         Rh = new(YB().EW)
```

#### 1285. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15329` → after: `L16257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16257) · [Before (L15329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15329)

```diff
-                           reason: `GeneratedChunkEncoder did not start (${String(aZ)})`
+                           reason: `GeneratedChunkEncoder did not start (${String(xh)})`
```

#### 1286. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15339` → after: `L16267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16267) · [Before (L15339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15339)

```diff
-                           reason: `${sa} (${String(fZ)})`
+                           reason: `${Px} (${String(bh)})`
```

#### 1287. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15344` → after: `L16272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16272) · [Before (L15344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15344)

```diff
-                       reason: `wasm did not start (${aQ()})`
+                       reason: `wasm did not start (${HB()})`
```

#### 1288. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15348` → after: `L16276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16276) · [Before (L15348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15348)

```diff
-                     reason: `chunk size ${yZ} is not the encoder's 32`
+                     reason: `chunk size ${vh} is not the encoder's 32`
```

#### 1289. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15361-L15362` → after: `L16289-L16290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16289-L16290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16289-L16290) · [Before (L15361-L15362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15361-L15362)

```diff
-                 KZ = (0, qQ.cb)(CZ, (() => new oQ(yZ, fZ.blockMetadata, fZ.itemMetadata, ZZ.ta, !1, ZZ.ia, ZZ.Pa, aZ, oZ, {
-                   es: ZZ.es
+                 Th = (0, IB.cb)(Wh, (() => new PB(vh, bh.blockMetadata, bh.itemMetadata, hh.Rb, !1, hh.nb, hh.Wb, xh, mh, {
+                   bB: hh.bB
```

#### 1290. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15379` → after: `L16307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16307) · [Before (L15379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15379)

```diff
-                   trap: null !== (rZ = qZ) && void 0 !== rZ ? rZ : zZ(new Error("no encoder"))
+                   trap: null !== (Zh = fh) && void 0 !== Zh ? Zh : Xh(new Error("no encoder"))
```

#### 1291. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15394` → after: `L16322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16322) · [Before (L15394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15394)

```diff
-                     const QZ = ZZ.xK(),
+                     const Bh = hh.XH(),
```

#### 1292. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15396` → after: `L16324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16324) · [Before (L15396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15396)

```diff
-                       sZ = fZ.byteLength >= aZ ? fZ : new ArrayBuffer(aZ),
+                       Vh = bh.byteLength >= xh ? bh : new ArrayBuffer(xh),
```

#### 1293. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15399` → after: `L16327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR16327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L16327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L16327) · [Before (L15399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L15399)

```diff
-                     return pZ.set(new Uint8Array(GZ, ZZ.lK(), iQ)), pZ.set(new Uint8Array(GZ, ZZ.wK(), QZ), iQ), {
+                     return Oh.set(new Uint8Array(kh, hh.fH(), ix)), Oh.set(new Uint8Array(kh, hh.mH(), Bh), ix), {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/worldgenWorkerLoader.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/worldgenWorkerLoader.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-df576023a671a3016d0c142e9de2d13fb49ae72e22837444ac178f1df1dac0d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-df576023a671a3016d0c142e9de2d13fb49ae72e22837444ac178f1df1dac0d0R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-df576023a671a3016d0c142e9de2d13fb49ae72e22837444ac178f1df1dac0d0) · [After (L1-L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorkerLoader.js#L1-L2) · [Before (L1-L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorkerLoader.js#L1-L2)

```diff
- export const id = 98;
- export const ids = [98];
+ export const id = 99;
+ export const ids = [99];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-df576023a671a3016d0c142e9de2d13fb49ae72e22837444ac178f1df1dac0d0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-df576023a671a3016d0c142e9de2d13fb49ae72e22837444ac178f1df1dac0d0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorkerLoader.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorkerLoader.js#L4)

```diff
-   55979: (ZZ, fZ, QZ) => {
+   56100: (hh, bh, Bh) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-df576023a671a3016d0c142e9de2d13fb49ae72e22837444ac178f1df1dac0d0R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-df576023a671a3016d0c142e9de2d13fb49ae72e22837444ac178f1df1dac0d0) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/worldgenWorkerLoader.js#L12) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/worldgenWorkerLoader.js#L12)

```diff
-     const aZ = new(QZ(42108).d)(new URL(QZ.p + QZ.u(97), QZ.b), {
+     const xh = new(Bh(42054).b)(new URL(Bh.p + Bh.u(98), Bh.b), {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495)

#### 1. `bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495) · [After (L1-L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L1-L2) · [Before (L1-L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L1-L2)

```diff
- export const id = 99;
- export const ids = [99];
+ export const id = 100;
+ export const ids = [100];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L4)

```diff
-   8166: (ZZ, fZ, QZ) => {
+   8176: (hh, bh, Bh) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L9) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L9)

```diff
-       sZ = QZ(8169),
+       Vh = Bh(8185),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495) · [After (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L22) · [Before (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L22)

```diff
-       return 0 === ZZ.count ? "reqs=0" : `reqs=${ZZ.count} top=${ZZ.topBusy?"busy":"ready"}`
+       return 0 === hh.count ? "reqs=0" : `reqs=${hh.count} top=${hh.topBusy?"busy":"ready"}`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L29) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L29)

```diff
-       return QZ ? `${fZ}.${QZ}` : fZ
+       return Bh ? `${bh}.${Bh}` : bh
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495) · [After (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L45) · [Before (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L45)

```diff
-         textEntry: (0, sZ.d)(ZZ.target) || uZ(ZZ.target),
+         textEntry: (0, Vh.c)(hh.target) || th(hh.target),
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495) · [After (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L64) · [Before (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L64)

```diff
-               fZ < rZ && (fZ += 1, ZZ.log(fZ === rZ ? `${QZ} (last line this page)` : QZ))
+               bh < Zh && (bh += 1, hh.log(bh === Zh ? `${Bh} (last line this page)` : Bh))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495) · [After (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L68) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L68)

```diff
-               return fZ.count !== QZ && (CZ(`requests ${QZ}->${fZ.count}`), fZ.count > QZ && (sZ = !1), 0 === fZ.count && (aZ = ZZ.now()), QZ = fZ.count), fZ
+               return bh.count !== Bh && (Wh(`requests ${Bh}->${bh.count}`), bh.count > Bh && (Vh = !1), 0 === bh.count && (xh = hh.now()), Bh = bh.count), bh
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495) · [After (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L75) · [Before (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L75)

```diff
-               return fZ > 0 && ZZ.push(`+${fZ} in a text field`), ZZ.length > 0 ? ZZ.join(",") : "none"
+               return bh > 0 && hh.push(`+${bh} in a text field`), hh.length > 0 ? hh.join(",") : "none"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495) · [After (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L97) · [Before (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L97)

```diff
-                 hZ = fZ.textEntry ? `${fZ.code} in a text field` : `${fZ.code} key=${fZ.key}`,
+                 Kh = bh.textEntry ? `${bh.code} in a text field` : `${bh.code} key=${bh.key}`,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L100` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495R100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495) · [After (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L100) · [Before (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L100)

```diff
-                 CZ(`down ${hZ}${fZ.textEntry?"":` mods=${gZ(fZ)}`} held=${oZ}${fZ.repeat?" repeat":""} trusted=${fZ.trusted?1:0} target=${fZ.target} active=${zZ} locked=${rZ?1:0} focused=${qZ?1:0} ${IZ(pZ)} window=${aZ.reachedWindow?1:0} prevented=${aZ.prevented?1:0}`)
+                 Wh(`down ${Kh}${bh.textEntry?"":` mods=${nh(bh)}`} held=${mh}${bh.repeat?" repeat":""} trusted=${bh.trusted?1:0} target=${bh.target} active=${Xh} locked=${Zh?1:0} focused=${fh?1:0} ${oh(Oh)} window=${xh.reachedWindow?1:0} prevented=${xh.prevented?1:0}`)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L103` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495R103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495) · [After (L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L103) · [Before (L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L103)

```diff
-                 CZ(`after ${fZ.code} reqs ${pZ.count}->${ZZ.count}${ZZ.count>0?" top="+(ZZ.topBusy?"busy":"ready"):""}`)
+                 Wh(`after ${bh.code} reqs ${Oh.count}->${hh.count}${hh.count>0?" top="+(hh.topBusy?"busy":"ready"):""}`)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L110-L111` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495) · [After (L110-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L110-L111) · [Before (L110-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L110-L111)

```diff
-                 sZ = QZ ? ` after=${Math.round(ZZ.now()-QZ.at)}ms repeats=${QZ.repeats}` : " (down unheard)";
-               CZ(`up ${aZ}${sZ} mods=${gZ(fZ)} held=${uZ()}`)
+                 Vh = Bh ? ` after=${Math.round(hh.now()-Bh.at)}ms repeats=${Bh.repeats}` : " (down unheard)";
+               Wh(`up ${xh}${Vh} mods=${nh(bh)} held=${th()}`)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495) · [After (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L114) · [Before (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L114)

```diff
-               vZ() && CZ(`publish ${fZ} held=${uZ()} ${IZ(ZZ.requests())}`)
+               Hh() && Wh(`publish ${bh} held=${th()} ${oh(hh.requests())}`)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L117` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495) · [After (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L117) · [Before (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L117)

```diff
-               CZ(`press on request held=${uZ()} ${IZ(KZ())}`)
+               Wh(`press on request held=${th()} ${oh(Th())}`)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L120-L122` → after: `L120-L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495R120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495) · [After (L120-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L120-L122) · [Before (L120-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L120-L122)

```diff
-               GZ.size > 0 && vZ() && CZ(`blur held=${uZ()}`), GZ.clear()
-             },
-             oC: () => {
+               kh.size > 0 && Hh() && Wh(`blur held=${th()}`), kh.clear()
+             },
+             pW: () => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495R128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495) · [After (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L128) · [Before (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L128)

```diff
-             (0, GZ.i)("yesno", ZZ)
+             (0, kh.h)("yesno", hh)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L177) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L177)

```diff
-       for (const GZ of ["XKeyPressed", "YKeyPressed"]) aZ.l.subscribe(GZ, (() => {
+       for (const kh of ["XKeyPressed", "YKeyPressed"]) xh.i.subscribe(kh, (() => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L181` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495) · [After (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L181) · [Before (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L181)

```diff
-         QZ.oC()
+         Bh.pW()
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L185` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495) · [After (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L185) · [Before (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L185)

```diff
-   8169: (ZZ, fZ, QZ) => {
+   8185: (hh, bh, Bh) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495R188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495) · [After (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L188) · [Before (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L188)

```diff
-       d: () => pZ,
+       c: () => Oh,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L191-L192` → after: `L191-L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495R191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495) · [After (L191-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L191-L192) · [Before (L191-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L191-L192)

```diff
-     var aZ = QZ(4543),
-       sZ = QZ(4548);
+     var xh = Bh(4835),
+       Vh = Bh(4843);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L203` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495R203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495) · [After (L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L203) · [Before (L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L203)

```diff
-           sZ !== fZ && (fZ = sZ, ZZ(aZ.l.UiCapture, aZ.B.Keyboard, 0, 0, sZ ? aZ.B.Keyboard : 0))
+           Vh !== bh && (bh = Vh, hh(xh.j.UiCapture, xh.z.Keyboard, 0, 0, Vh ? xh.z.Keyboard : 0))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L227` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495R227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495) · [After (L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L227) · [Before (L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L227)

```diff
-       rZ.set(aZ, (null !== (QZ = rZ.get(aZ)) && void 0 !== QZ ? QZ : 0) & ~ZZ | fZ & ZZ);
+       Zh.set(xh, (null !== (Bh = Zh.get(xh)) && void 0 !== Bh ? Bh : 0) & ~hh | bh & hh);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L230` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495R230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-caf1012aa73030de7052706e100f78986a1be67116eb6131a732f4129937d495) · [After (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L230) · [Before (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/yesNoDebug.js#L230)

```diff
-       return (0, sZ.u)(ZZ, GZ & ZZ)
+       return (0, Vh.E)(hh, kh & hh)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/main.css` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/main.css` (1396 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a)

#### 1. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L3176-L3177` → after: `L3176-L3177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR3176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L3176-L3177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L3176-L3177) · [Before (L3176-L3177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L3176-L3177)

```diff
-   --buttonTextColour: #191202;
-   --buttonTextBorderColour: transparent
+   --buttonTextColour: #fff;
+   --buttonTextBorderColour: #2e3a66
```

#### 2. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L3188-L3189` → after: `L3193-L3194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR3193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L3193-L3194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L3193-L3194) · [Before (L3188-L3189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L3188-L3189)

```diff
-   --buttonTextColour: #ecedf0;
-   --buttonTextBorderColour: transparent
+   --buttonTextColour: #fff;
+   --buttonTextBorderColour: #2e3a66
```

#### 3. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L3196-L3197` → after: `L3201-L3202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR3201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L3201-L3202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L3201-L3202) · [Before (L3196-L3197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L3196-L3197)

```diff
-   --buttonTextColour: #eaf2fd;
-   --buttonTextBorderColour: transparent
+   --buttonTextColour: #fff;
+   --buttonTextBorderColour: #2e3a66
```

#### 4. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L3204-L3205` → after: `L3209-L3210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR3209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L3209-L3210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L3209-L3210) · [Before (L3204-L3205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L3204-L3205)

```diff
-   --buttonTextColour: #050d18;
-   --buttonTextBorderColour: transparent
+   --buttonTextColour: #fff;
+   --buttonTextBorderColour: #2e3a66
```

#### 5. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L3212-L3213` → after: `L3217-L3218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR3217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L3217-L3218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L3217-L3218) · [Before (L3212-L3213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L3212-L3213)

```diff
-   --buttonTextColour: #f5ebfb;
-   --buttonTextBorderColour: transparent
+   --buttonTextColour: #fff;
+   --buttonTextBorderColour: #2e3a66
```

#### 6. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L3220-L3221` → after: `L3225-L3226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR3225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L3225-L3226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L3225-L3226) · [Before (L3220-L3221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L3220-L3221)

```diff
-   --buttonTextColour: #03150b;
-   --buttonTextBorderColour: transparent
+   --buttonTextColour: #fff;
+   --buttonTextBorderColour: #2e3a66
```

#### 7. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L3228-L3229` → after: `L3233-L3234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR3233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L3233-L3234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L3233-L3234) · [Before (L3228-L3229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L3228-L3229)

```diff
-   --buttonTextColour: #170505;
-   --buttonTextBorderColour: transparent
+   --buttonTextColour: #fff;
+   --buttonTextBorderColour: #2e3a66
```

#### 8. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L3237` → after: `L3242-L3243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR3242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L3242-L3243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L3242-L3243) · [Before (L3237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L3237)

```diff
-   --buttonTextColour: #d2d2d2
+   --buttonTextColour: #d2d2d2;
+   --buttonTextBorderColour: transparent
```

#### 9. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L3245` → after: `L3251-L3252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR3251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L3251-L3252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L3251-L3252) · [Before (L3245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L3245)

```diff
-     --buttonTextColour: #170505;
+     --buttonTextColour: #fff;
+     --buttonTextBorderColour: #2e3a66;
```

#### 10. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L3255` → after: `L3262-L3263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR3262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L3262-L3263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L3262-L3263) · [Before (L3255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L3255)

```diff
-   --buttonTextColour: #170505;
+   --buttonTextColour: #fff;
+   --buttonTextBorderColour: #2e3a66;
```

#### 11. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L3264` → after: `L3272-L3273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR3272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L3272-L3273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L3272-L3273) · [Before (L3264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L3264)

```diff
-   --buttonTextColour: #170505;
+   --buttonTextColour: #fff;
+   --buttonTextBorderColour: #2e3a66;
```

#### 12. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L3273` → after: `L3282-L3283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR3282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L3282-L3283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L3282-L3283) · [Before (L3273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L3273)

```diff
-   --buttonTextColour: #170505;
+   --buttonTextColour: #fff;
+   --buttonTextBorderColour: #2e3a66;
```

#### 13. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L4579` → after: `L4595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR4595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L4595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L4595) · [Before (L4579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L4579)

```diff
-   top: calc(var(--InGameHeaderRowsHeight, 2.5rem) + .5rem);
+   top: calc(var(--InGameHeaderRowsHeight, 2.5rem) + .5rem + var(--inventory-ad-height, 0px));
```

#### 14. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L4587` → after: `L4603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR4603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L4603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L4603) · [Before (L4587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L4587)

```diff
- .TopRightElements:has(.TopRightIcons.Column) .TopRightAlerts>.NotificationToasts {
+ .TopRightElements:has(.TopRightIcons.Column) .TopRightAlerts>.NotificationToasts-inGame {
```

#### 15. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L4591` → after: `L4607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR4607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L4607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L4607) · [Before (L4591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L4591)

```diff
- .TopRightElements:has(.TopRightIcons.Column) .TopRightAlerts>.NotificationToasts .NotificationToast {
+ .TopRightElements:has(.TopRightIcons.Column) .TopRightAlerts>.NotificationToasts-inGame .NotificationToast {
```

#### 16. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L4595` → after: `L4611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR4611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L4611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L4611) · [Before (L4595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L4595)

```diff
- .TopRightElements:has(.TopRightIcons.Column) .TopRightAlerts>.NotificationToasts .NotificationToast:not(.NotificationToastMessage) {
+ .TopRightElements:has(.TopRightIcons.Column) .TopRightAlerts>.NotificationToasts-inGame .NotificationToast:not(.NotificationToastMessage) {
```

#### 17. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L5847-L5848` → after: `L5863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR5863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L5863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L5863) · [Before (L5847-L5848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L5847-L5848)

```diff
- .UiRequests {
-   align-items: flex-end;
+ .DirectMessagePopup {
```

#### 18. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L5851-L5853` → after: `L5866-L5868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR5866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L5866-L5868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L5866-L5868) · [Before (L5851-L5853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L5851-L5853)

```diff
-   gap: .5rem;
-   pointer-events: auto;
-   z-index: 1
+   gap: .8rem;
+   text-align: left;
+   width: min(34rem, 100vw - 4rem)
```

#### 19. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L5856-L5859` → after: `L5871-L5876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR5871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L5871-L5876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L5871-L5876) · [Before (L5856-L5859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L5856-L5859)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .UiRequests {
-     max-width: calc(65vw - 1rem)
-   }
+ .DirectMessagePopup .DirectMessagePopupHeader {
+   align-items: center;
+   display: flex;
+   min-height: 3rem;
+   padding-right: 4.4rem
+ }
```

#### 20. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L5861-L5863` → after: `L5878-L5882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR5878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L5878-L5882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L5878-L5882) · [Before (L5861-L5863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L5861-L5863)

```diff
-   .UiRequests .UiRequestText {
-     overflow-wrap: anywhere
-   }
+ .DirectMessagePopup .DirectMessagePopupHeader .ProfilePreview {
+   cursor: default;
+   flex: 1 1;
+   font-size: 1.4rem
+ }
```

#### 21. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L5865-L5866` → after: `L5884-L5886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR5884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L5884-L5886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L5884-L5886) · [Before (L5865-L5866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L5865-L5866)

```diff
-   .UiRequests .UiRequestText .TextFromServerEntityName {
-     white-space: normal
+ @media(hover:hover) {
+   .DirectMessagePopup .DirectMessagePopupHeader .ProfilePreview:hover {
+     background-color: transparent
```

#### 22. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L5870-L5873` → after: `L5890-L5891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR5890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L5890-L5891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L5890-L5891) · [Before (L5870-L5873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L5870-L5873)

```diff
- .UiRequests .UiRequestContainer.UiRequestContainer-exit {
-   opacity: 1;
-   pointer-events: none;
-   transform: translateX(0)
+ .DirectMessagePopup .DirectMessagePopupHeader .ProfilePreview.pad-focused {
+   background-color: transparent
```

#### 23. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L5876-L5880` → after: `L5894-L5897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR5894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L5894-L5897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L5894-L5897) · [Before (L5876-L5880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L5876-L5880)

```diff
- .UiRequests .UiRequestContainer.UiRequestContainer-exit-active {
-   opacity: 0;
-   pointer-events: none;
-   transform: translateX(1.5rem);
-   transition: opacity .2s ease-in, transform .2s ease-in
+ @media(hover:none) {
+   .DirectMessagePopup .DirectMessagePopupHeader .ProfilePreview:active {
+     background-color: transparent
+   }
```

#### 24. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L5883-L5885` → after: `L5900-L5903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR5900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L5900-L5903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L5900-L5903) · [Before (L5883-L5885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L5883-L5885)

```diff
- .UiRequests .UiRequestContainer.RewardedAdUiRequestContainer {
-   animation: shake 3s infinite;
-   animation-delay: 6s
+ .DirectMessagePopup .DirectMessagePopupHeader .DirectMessagePopupFallbackName {
+   overflow-x: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 25. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L5888-L5890` → after: `L5906-L5908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR5906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L5906-L5908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L5906-L5908) · [Before (L5888-L5890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L5888-L5890)

```diff
- .UiRequests .UiRequestContainer.RewardedAdUiRequestContainer .UiRequest .UiRequestInner {
-   --boxEdgeColour: #ffb914;
-   isolation: isolate
+ .DirectMessagePopup .DirectMessagePopupActions {
+   display: flex;
+   gap: .5rem
```

#### 26. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L5893-L5901` → after: `L5911-L5912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR5911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L5911-L5912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L5911-L5912) · [Before (L5893-L5901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L5893-L5901)

```diff
- .UiRequests .UiRequestContainer.RewardedAdUiRequestContainer .UiRequest .UiRequestInner:before {
-   animation: shine 4s linear infinite;
-   background: linear-gradient(110deg, #2e3a66, #2e3a66 2rem, #394980 0, #394980 4rem, #2e3a66 0, #2e3a66);
-   background-position: -4rem 0;
-   background-size: calc(200% + 4rem) 100%;
-   content: "";
-   inset: var(--boxRimWidth);
-   position: absolute;
-   z-index: -1
+ .DirectMessagePopup .DirectMessagePopupActions>* {
+   font-size: 1.05rem
```

#### 27. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L5904-L5907` → after: `L5915-L5920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR5915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L5915-L5920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L5915-L5920) · [Before (L5904-L5907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L5904-L5907)

```diff
- @keyframes shine {
-   0% {
-     background-position: -4rem 0
-   }
+ .DirectMessagePopup .DirectMessagePopupChat {
+   border: 1px solid #101010;
+   display: flex;
+   flex-direction: column;
+   overflow: hidden
+ }
```

#### 28. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L5909-L5911` → after: `L5922-L5929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR5922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L5922-L5929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L5922-L5929) · [Before (L5909-L5911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L5909-L5911)

```diff
-   12.5% {
-     background-position: -100% 0
-   }
+ .DirectMessagePopup .DirectMessagePopupChat .DirectMessagePopupBanner {
+   background: #1d2540;
+   color: #adadad;
+   font-size: .75em;
+   padding: .25rem .7rem;
+   text-align: center;
+   text-shadow: none
+ }
```

#### 29. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L5913-L5915` → after: `L5931-L5941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR5931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L5931-L5941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L5931-L5941) · [Before (L5913-L5915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L5913-L5915)

```diff
-   to {
-     background-position: -100% 0
-   }
+ .DirectMessagePopup .DirectMessagePopupMessages {
+   background: #171d33;
+   display: flex;
+   flex-direction: column;
+   gap: .4rem;
+   height: min(24rem, 40vh);
+   overflow-anchor: none;
+   overflow-y: auto;
+   padding: .6rem;
+   scrollbar-color: #3c4b68 #1d2540;
+   scrollbar-width: thin
```

#### 30. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L5918-L5923` → after: `L5944-L5946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR5944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L5944-L5946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L5944-L5946) · [Before (L5918-L5923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L5918-L5923)

```diff
- .UiRequests .UiRequestContainer .UiRequest {
-   animation-duration: .25s;
-   animation-fill-mode: backwards;
-   animation-iteration-count: 1;
-   animation-name: topRightStackIn;
-   animation-timing-function: cubic-bezier(.2, .8, .2, 1)
+ .DirectMessagePopup .DirectMessagePopupMessages::-webkit-scrollbar {
+   height: 6px;
+   width: 6px
```

#### 31. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L5926-L5933` → after: `L5949-L5950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR5949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L5949-L5950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L5949-L5950) · [Before (L5926-L5933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L5926-L5933)

```diff
- .UiRequests .UiRequestContainer .UiRequest .UiRequestInner {
-   align-items: center;
-   display: flex;
-   gap: .5rem;
-   justify-content: flex-start;
-   overflow: hidden;
-   padding: .5rem 1rem .5rem .5rem;
-   position: relative
+ .DirectMessagePopup .DirectMessagePopupMessages::-webkit-scrollbar-track {
+   background-color: #1d2540
```

#### 32. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L5936-L5947` → after: `L5953-L5955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR5953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L5953-L5955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L5953-L5955) · [Before (L5936-L5947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L5936-L5947)

```diff
- .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestOverlay {
-   align-items: center;
-   display: flex;
-   gap: 1rem;
-   height: 100%;
-   justify-content: center;
-   left: 0;
-   pointer-events: none;
-   position: absolute;
-   top: 0;
-   width: 100%;
-   z-index: 2
+ .DirectMessagePopup .DirectMessagePopupMessages::-webkit-scrollbar-thumb {
+   background-color: #3c4b68;
+   border-radius: 0
```

#### 33. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L5950-L5951` → after: `L5958-L5960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR5958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L5958-L5960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L5958-L5960) · [Before (L5950-L5951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L5950-L5951)

```diff
- .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestOverlay.UiRequestOverlayDefault {
-   background-color: transparent
+ .DirectMessagePopup .DirectMessagePopupMessages .DirectMessagePopupEmpty {
+   color: #adadad;
+   margin: auto
```

#### 34. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L5954-L5956` → after: `L5963-L5965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR5963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L5963-L5965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L5963-L5965) · [Before (L5954-L5956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L5954-L5956)

```diff
- .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestOverlay.UiRequestOverlayLoading {
-   background-color: rgba(46, 58, 102, .9);
-   font-size: 2rem
+ .DirectMessagePopup .DirectMessagePopupMessages .DirectMessagePopupLoadOlder {
+   align-self: center;
+   flex-shrink: 0
```

#### 35. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L5959-L5960` → after: `L5968-L5973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR5968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L5968-L5973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L5968-L5973) · [Before (L5959-L5960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L5959-L5960)

```diff
- .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestOverlay.UiRequestOverlaySuccess {
-   background-color: rgba(46, 58, 102, .9)
+ .DirectMessagePopup .DirectMessagePopupMessages .DirectMessagePopupMessage {
+   font-size: 1.2rem;
+   max-width: 80%;
+   overflow-wrap: anywhere;
+   padding: .4rem .7rem;
+   white-space: pre-wrap
```

#### 36. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L5963-L5965` → after: `L5976-L5978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR5976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L5976-L5978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L5976-L5978) · [Before (L5963-L5965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L5963-L5965)

```diff
- .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestOverlay.UiRequestOverlaySuccess .UiRequestSuccessOverlayIcon {
-   font-size: 2rem;
-   position: relative
+ .DirectMessagePopup .DirectMessagePopupMessages .DirectMessagePopupMessageLabel {
+   color: #adadad;
+   font-size: .75em
```

#### 37. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L5968-L5970` → after: `L5981-L5983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR5981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L5981-L5983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L5981-L5983) · [Before (L5968-L5970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L5968-L5970)

```diff
- .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestOverlay.UiRequestOverlaySuccess .UiRequestSuccessOverlayText {
-   font-size: 1.3rem;
-   font-weight: 700
+ .DirectMessagePopup .DirectMessagePopupMessages .DirectMessagePopupMessageMine {
+   align-self: flex-end;
+   background: #2e80ee
```

#### 38. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L5973-L5979` → after: `L5986-L5988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR5986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L5986-L5988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L5986-L5988) · [Before (L5973-L5979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L5973-L5979)

```diff
- .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestLeft {
-   align-items: center;
-   display: flex;
-   font-size: 3rem;
-   height: 5rem;
-   justify-content: center;
-   width: 5rem
+ .DirectMessagePopup .DirectMessagePopupMessages .DirectMessagePopupMessageTheirs {
+   align-self: flex-start;
+   background: #394980
```

#### 39. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L5982-L5983` → after: `L5991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR5991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L5991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L5991) · [Before (L5982-L5983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L5982-L5983)

```diff
- .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestRight {
-   align-items: stretch;
+ .DirectMessagePopup .DirectMessagePopupComposer {
```

#### 40. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L5989-L5993` → after: `L5996-L6003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR5996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L5996-L6003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L5996-L6003) · [Before (L5989-L5993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L5989-L5993)

```diff
- .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestRight .UiRequestText {
-   font-size: 1.3rem;
-   font-weight: 700;
-   margin-right: auto;
-   padding: .25rem 1.25rem .25rem .4rem
+ .DirectMessagePopup .DirectMessagePopupComposer .DirectMessagePopupInput {
+   background: #171d33;
+   flex: 1 1;
+   font-size: 1.2rem;
+   min-width: 0;
+   padding: .5rem .7rem;
+   text-align: left;
+   text-shadow: none
```

#### 41. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L5996-L6000` → after: `L6006-L6013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6006-L6013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6006-L6013) · [Before (L5996-L6000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L5996-L6000)

```diff
- .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestRight .UiRequestButtonList {
-   align-items: center;
-   display: flex;
-   gap: .5rem;
-   justify-content: center
+ .DirectMessagePopup .DirectMessagePopupSafety {
+   background: rgba(255, 185, 20, .15);
+   border: 1px solid rgba(255, 185, 20, .5);
+   color: #ffd572;
+   font-size: .9em;
+   padding: .4rem .7rem;
+   text-align: center;
+   text-shadow: none
```

#### 42. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6003-L6006` → after: `L6016-L6017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6016-L6017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6016-L6017) · [Before (L6003-L6006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6003-L6006)

```diff
- .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestRight .UiRequestButtonList .UiRequestButton {
-   flex-grow: 1;
-   font-size: 1rem;
-   font-weight: 700
+ .DirectMessagePopup .DirectMessagePopupError {
+   color: #f39898
```

#### 43. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6009-L6010` → after: `L6020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6020) · [Before (L6009-L6010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6009-L6010)

```diff
- .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestRight .UiRequestButtonList .UiRequestButton .ButtonBody {
-   align-items: center;
+ .DirectMessagePopup .DirectMessagePopupReport {
```

#### 44. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6012-L6013` → after: `L6022-L6023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6022-L6023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6022-L6023) · [Before (L6012-L6013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6012-L6013)

```diff
-   gap: 1rem;
-   justify-content: center
+   flex-direction: column;
+   gap: .6rem
```

#### 45. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6016-L6017` → after: `L6026-L6029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6026-L6029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6026-L6029) · [Before (L6016-L6017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6016-L6017)

```diff
- .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestRight .UiRequestButtonList .UiRequestButton .KeyboardButtonRepresentation {
-   font-size: .8rem
+ .DirectMessagePopup .DirectMessagePopupReport .DirectMessagePopupReportPolicies {
+   display: flex;
+   flex-direction: column;
+   gap: .3rem
```

#### 46. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6020-L6023` → after: `L6032-L6039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6032-L6039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6032-L6039) · [Before (L6020-L6023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6020-L6023)

```diff
- @keyframes chestShake {
-   0% {
-     transform: translateX(-50%) rotate(6deg)
-   }
+ .DirectMessagePopup .DirectMessagePopupReport .DirectMessagePopupReportPolicies .DirectMessagePopupReportPolicy {
+   align-items: center;
+   background: rgba(57, 73, 128, .4);
+   cursor: pointer;
+   display: flex;
+   gap: .6rem;
+   padding: .4rem .6rem
+ }
```

#### 47. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6025-L6027` → after: `L6041-L6044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6041-L6044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6041-L6044) · [Before (L6025-L6027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6025-L6027)

```diff
-   25% {
-     transform: translateX(-50%) rotate(-4deg)
-   }
+ .DirectMessagePopup .DirectMessagePopupReport .DirectMessagePopupReportPolicies .DirectMessagePopupReportPolicy.Selected,
+ .DirectMessagePopup .DirectMessagePopupReport .DirectMessagePopupReportPolicies .DirectMessagePopupReportPolicy:hover {
+   background: rgba(57, 73, 128, .6)
+ }
```

#### 48. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6029-L6031` → after: `L6046-L6051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6046-L6051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6046-L6051) · [Before (L6029-L6031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6029-L6031)

```diff
-   50% {
-     transform: translateX(-50%) rotate(6deg)
-   }
+ .DirectMessagePopup .DirectMessagePopupConfirmRemove {
+   display: flex;
+   flex-direction: column;
+   gap: .8rem;
+   padding: .5rem 0
+ }
```

#### 49. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6033-L6035` → after: `L6053-L6057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6053-L6057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6053-L6057) · [Before (L6033-L6035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6033-L6035)

```diff
-   75% {
-     transform: translateX(-50%) rotate(-4deg)
-   }
+ .DirectMessagePopup .DirectMessagePopupConfirmButtons {
+   display: flex;
+   gap: .5rem;
+   justify-content: flex-end
+ }
```

#### 50. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6037-L6039` → after: `L6059-L6065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6059-L6065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6059-L6065) · [Before (L6037-L6039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6037-L6039)

```diff
-   to {
-     transform: translateX(-50%) rotate(0)
-   }
+ .DirectMessagePopup .DirectMessagePopupReported {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   gap: .8rem;
+   padding: 1rem 0;
+   text-align: center
```

#### 51. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6042-L6046` → after: `L6068-L6079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6068-L6079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6068-L6079) · [Before (L6042-L6046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6042-L6046)

```diff
- @keyframes pop {
-   0% {
-     bottom: 0;
-     opacity: 0
-   }
+ .ProfilePreview {
+   align-items: stretch;
+   border-radius: 0;
+   cursor: pointer;
+   display: flex;
+   font-size: 1rem;
+   justify-content: flex-start;
+   min-width: 0;
+   overflow: visible;
+   position: relative;
+   transition: opacity .3s
+ }
```

#### 52. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6048-L6050` → after: `L6081-L6083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6081-L6083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6081-L6083) · [Before (L6048-L6050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6048-L6050)

```diff
-   to {
-     bottom: 1.5rem;
-     opacity: 0
+ @media(hover:hover) {
+   .ProfilePreview:hover {
+     background-color: rgba(57, 73, 128, .6)
```

#### 53. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6054-L6057` → after: `L6087-L6088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6087-L6088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6087-L6088) · [Before (L6054-L6057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6054-L6057)

```diff
- .ChestContainer {
-   height: 5.5rem;
-   position: relative;
-   width: 5rem
+ .ProfilePreview.pad-focused {
+   background-color: rgba(57, 73, 128, .6)
```

#### 54. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6060-L6068` → after: `L6091-L6102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6091-L6102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6091-L6102) · [Before (L6060-L6068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6060-L6068)

```diff
- .ChestContainer .ChestImage {
-   -ms-interpolation-mode: nearest-neighbor;
-   animation: chestShake .4s 3;
-   bottom: 0;
-   image-rendering: optimizeSpeed;
-   image-rendering: -o-crisp-edges;
-   image-rendering: pixelated;
-   image-rendering: optimize-contrast;
-   left: 50%;
+ @media(hover:none) {
+   .ProfilePreview:active {
+     background-color: rgba(57, 73, 128, .6)
+   }
+ }
+ 
+ .ProfilePreview .ProfilePreviewBackground {
+   border-radius: inherit;
+   font-size: .5em;
+   inset: 0;
+   opacity: .6;
+   pointer-events: none;
```

#### 55. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6070-L6073` → after: `L6104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6104) · [Before (L6070-L6073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6070-L6073)

```diff
-   transform: translateX(-50%);
-   transform-origin: center center;
-   transition: width .2s;
-   width: 4rem
+   z-index: 0
```

#### 56. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6076-L6077` → after: `L6107-L6113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6107-L6113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6107-L6113) · [Before (L6076-L6077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6076-L6077)

```diff
- .ChestContainer .ChestImage.ChestImageSmall {
-   width: 2.5rem
+ .ProfilePreview .ProfilePreviewBackground:after {
+   background-color: rgba(0, 0, 0, .5);
+   border-radius: inherit;
+   content: "";
+   inset: 0;
+   pointer-events: none;
+   position: absolute
```

#### 57. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6080-L6092` → after: `L6116-L6125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6116-L6125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6116-L6125) · [Before (L6080-L6092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6080-L6092)

```diff
- .ChestContainer .ChestShine {
-   animation-delay: .2s;
-   animation-duration: .2s;
-   animation-fill-mode: backwards;
-   animation-iteration-count: 1;
-   animation-name: fadeInScaleUp;
-   bottom: 1rem;
-   clip-path: polygon(0 0, 100% 0, 70% 100%, 30% 100%);
-   height: 2.5rem;
-   isolation: isolate;
-   left: calc(50% - 1.9rem);
-   position: absolute;
-   width: 3.8rem
+ .ProfilePreview .ProfilePreviewLeft {
+   border-radius: 0;
+   box-sizing: border-box;
+   flex-shrink: 0;
+   height: 2.7em;
+   pointer-events: none;
+   position: relative;
+   transform: translateY(-.5em);
+   width: 2.7em;
+   z-index: 1
```

#### 58. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6095-L6098` → after: `L6128-L6132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6128-L6132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6128-L6132) · [Before (L6095-L6098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6095-L6098)

```diff
- .ChestContainer .ChestShine .ChestShineBackground {
-   background: linear-gradient(0, rgba(255, 185, 20, .8), rgba(255, 185, 20, 0));
-   bottom: 0;
-   height: 100%;
+ .ProfilePreview .ProfilePreviewLeft .ProfilePreviewPFPHat {
+   align-items: flex-end;
+   display: flex;
+   height: auto;
+   justify-content: center;
```

#### 59. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6104` → after: `L6140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6140) · [Before (L6104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6104)

```diff
- .ChestContainer .RewardItemsContainer {
+ .ProfilePreview .ProfilePreviewLeft .ProfilePreviewPFP {
```

#### 60. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6107-L6108` → after: `L6146-L6147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6146-L6147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6146-L6147) · [Before (L6107-L6108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6107-L6108)

```diff
-   gap: .4rem;
-   height: 3rem;
+   font-size: 1.8em;
+   height: 100%;
```

#### 61. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6116-L6121` → after: `L6152-L6154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6152-L6154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6152-L6154) · [Before (L6116-L6121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6116-L6121)

```diff
- .ChestContainer .RewardItemsContainer .RewardItem {
-   font-size: 1.5rem;
-   height: 100%;
-   position: relative;
-   transform-origin: center bottom;
-   width: 0
+ .ProfilePreview .ProfilePreviewLeft .ProfilePreviewPFP .svg-inline--fa {
+   color: #d2d2d2;
+   font-size: .83em
```

#### 62. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6124-L6126` → after: `L6157-L6158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6157-L6158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6157-L6158) · [Before (L6124-L6126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6124-L6126)

```diff
- .ChestContainer .RewardItemsContainer .RewardItem.RewardItemShow .TextFromServer {
-   bottom: .25rem;
-   opacity: 1
+ .ProfilePreview .ProfilePreviewLeft .ProfilePreviewPFP .ProfilePicture {
+   z-index: 1
```

#### 63. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6129-L6131` → after: `L6161-L6164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6161-L6164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6161-L6164) · [Before (L6129-L6131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6129-L6131)

```diff
- .ChestContainer .RewardItemsContainer .RewardItem .TextFromServer {
-   bottom: -1rem;
-   opacity: 0;
+ .ProfilePreview .ProfilePreviewLeft .ProfilePreviewStatusDot {
+   border: .2em solid #394980;
+   bottom: 0;
+   height: .6em;
```

#### 64. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6133-L6135` → after: `L6166-L6168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6166-L6168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6166-L6168) · [Before (L6133-L6135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6133-L6135)

```diff
-   transform: translateX(-50%);
-   transition: opacity .4s, bottom .4s;
-   transition-delay: .2s
+   right: -.3em;
+   width: .6em;
+   z-index: 2
```

#### 65. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6138` → after: `L6171-L6172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6171-L6172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6171-L6172) · [Before (L6138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6138)

```diff
- .SaveProgressPopup .SaveProgressValue .SaveProgressHeader {
+ .ProfilePreview .ProfilePreviewTrailing {
+   align-items: center;
```

#### 66. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6140` → after: `L6174-L6177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6174-L6177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6174-L6177) · [Before (L6140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6140)

```diff
-   justify-content: center
+   flex-shrink: 0;
+   margin-left: auto;
+   position: relative;
+   z-index: 1
```

#### 67. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6143-L6146` → after: `L6180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6180) · [Before (L6143-L6146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6143-L6146)

```diff
- .SaveProgressPopup .SaveProgressValue .SaveProgressBadge {
-   align-items: center;
-   background-color: rgba(255, 185, 20, .15);
-   color: #ffb914;
+ .ProfilePreview .ProfilePreviewRight {
```

#### 68. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6148-L6150` → after: `L6182-L6186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6182-L6186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6182-L6186) · [Before (L6148-L6150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6148-L6150)

```diff
-   font-size: 2.6rem;
-   height: 5rem;
-   justify-content: center;
+   flex-direction: column;
+   justify-content: space-around;
+   min-width: 0;
+   padding: 0 .5em;
+   pointer-events: none;
```

#### 69. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6152` → after: `L6188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6188) · [Before (L6152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6152)

```diff
-   width: 5rem
+   z-index: 1
```

#### 70. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6155-L6168` → after: `L6191-L6193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6191-L6193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6191-L6193) · [Before (L6155-L6168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6155-L6168)

```diff
- .SaveProgressPopup .SaveProgressValue .SaveProgressBadge .SaveProgressBadgeCheck {
-   align-items: center;
-   background-color: rgba(255, 185, 20, .15);
-   background-color: #2e3a66;
-   bottom: -.6rem;
-   color: #ffb914;
-   color: #1dd06d;
-   display: flex;
-   font-size: 1.1rem;
-   height: 2rem;
-   justify-content: center;
-   position: absolute;
-   right: -.6rem;
-   width: 2rem
+ .ProfilePreview .ProfilePreviewRight .ProfilePreviewName {
+   font-size: 1em;
+   font-weight: 700
```

#### 71. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6171` → after: `L6196-L6204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6196-L6204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6196-L6204) · [Before (L6171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6171)

```diff
- .SaveProgressPopup .SaveProgressValue .SaveProgressBody {
+ .ProfilePreview .ProfilePreviewRight .ProfilePreviewStatus {
+   font-size: .8em;
+   font-weight: 700;
+   overflow-x: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
+ }
+ 
+ .ProfilePreview .ProfilePreviewRight .ProfilePreviewRightError {
```

#### 72. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6173-L6175` → after: `L6206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6206) · [Before (L6173-L6175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6173-L6175)

```diff
-   font-size: 1.05rem;
-   line-height: 1.4;
-   text-align: center
+   font-size: 1em
```

#### 73. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6178-L6189` → after: `L6209-L6210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6209-L6210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6209-L6210) · [Before (L6178-L6189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6178-L6189)

```diff
- .SaveProgressChip {
-   align-items: stretch;
-   animation-duration: .2s;
-   animation-fill-mode: backwards;
-   animation-iteration-count: 1;
-   animation-name: fadeInScaleUp;
-   display: flex;
-   gap: .3rem;
-   isolation: isolate;
-   justify-content: flex-end;
-   margin-top: .4rem;
-   pointer-events: auto
+ .ProfilePreview.IsHomeScreen .ProfilePreviewStatus {
+   color: #5899f1
```

#### 74. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6192-L6195` → after: `L6213-L6214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6213-L6214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6213-L6214) · [Before (L6192-L6195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6192-L6195)

```diff
- .SaveProgressChip .SaveProgressChipSave {
-   font-size: 1rem;
-   gap: .4rem;
-   padding: .3rem .8rem
+ .ProfilePreview.IsPlaying .ProfilePreviewStatus {
+   color: #1dd06d
```

#### 75. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6198-L6203` → after: `L6217-L6218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6217-L6218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6217-L6218) · [Before (L6198-L6203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6198-L6203)

```diff
- @media(pointer:coarse) {
-   .SaveProgressChip .SaveProgressChipSave {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .ProfilePreview.IsInMatch .ProfilePreviewStatus {
+   color: #d2d2d2
```

#### 76. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6206-L6207` → after: `L6221-L6222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6221-L6222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6221-L6222) · [Before (L6206-L6207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6206-L6207)

```diff
- .SaveProgressChip .SaveProgressChipClose {
-   padding: .3rem .6rem
+ .ProfilePreview.IsHomeScreen .ProfilePreviewLeft .ProfilePreviewStatusDot {
+   background-color: #5899f1
```

#### 77. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6210-L6215` → after: `L6225-L6227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6225-L6227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6225-L6227) · [Before (L6210-L6215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6210-L6215)

```diff
- @media(pointer:coarse) {
-   .SaveProgressChip .SaveProgressChipClose {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .ProfilePreview.IsInMatch .ProfilePreviewLeft .ProfilePreviewStatusDot,
+ .ProfilePreview.IsPlaying .ProfilePreviewLeft .ProfilePreviewStatusDot {
+   background-color: #1dd06d
```

#### 78. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6218-L6222` → after: `L6230-L6231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6230-L6231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6230-L6231) · [Before (L6218-L6222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6218-L6222)

```diff
- .SaveProgressChip.SaveProgressChipOverMenu {
-   position: fixed;
-   right: calc(.6rem + env(safe-area-inset-right, 0px));
-   top: calc(4.5rem + env(safe-area-inset-top, 0px));
-   z-index: 21
+ .ProfilePreview.IsOffline .ProfilePreviewLeft {
+   filter: brightness(60%)
```

#### 79. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6225-L6226` → after: `L6234-L6235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6234-L6235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6234-L6235) · [Before (L6225-L6226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6225-L6226)

```diff
- .InGamePromptLuckySkinBlock {
-   font-size: 1.3rem
+ .ProfilePreview.IsOffline .ProfilePreviewLeft .ProfilePreviewStatusDot {
+   background-color: #838383
```

#### 80. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6229-L6230` → after: `L6238-L6239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6238-L6239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6238-L6239) · [Before (L6229-L6230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6229-L6230)

```diff
- .InGamePromptHint {
-   color: #d2d2d2
+ .ProfilePreview.IsOffline .ProfilePreviewLeft .ProfilePreviewStatus {
+   color: #adadad
```

#### 81. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L6233-L6238` → after: `L6242-L6243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR6242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L6242-L6243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L6242-L6243) · [Before (L6233-L6238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L6233-L6238)

```diff
- .CosmeticPackGrantedIcon {
-   font-size: 1rem;
-   height: 3.9rem;
-   overflow: hidden;
-   position: relative;
-   width: 3.9rem
+ .ProfilePreview.IsOffline .ProfilePreviewRight {
+   filter: brightness(60%)
```

#### 82. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8610-L8623` → after: `L8491-L8494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8491-L8494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8491-L8494) · [Before (L8610-L8623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8610-L8623)

```diff
- .PaymentEntryIcon {
-   align-items: center;
-   color: #ffb914;
-   display: flex;
-   flex-shrink: 0;
-   font-size: 1.6rem;
-   justify-content: center;
-   position: relative
- }
- 
- .PaymentEntryIcon .PaymentEntryIconRevokedBadge {
-   bottom: -.3rem;
-   color: #f39898;
-   font-size: 1rem;
+ .CharacterPreviewLoading {
+   contain: strict;
+   inset: 0;
+   pointer-events: none;
```

#### 83. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8625-L8632` → after: `L8496-L8497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8496-L8497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8496-L8497) · [Before (L8625-L8632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8625-L8632)

```diff
-   right: -.3rem
- }
- 
- .CurrencyIcon {
-   flex-shrink: 0;
-   height: 1.1em;
-   vertical-align: -.15em;
-   width: 1.1em
+   transition: opacity .15s ease-out;
+   z-index: 1
```

#### 84. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8635-L8639` → after: `L8500-L8501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8500-L8501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8500-L8501) · [Before (L8635-L8639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8635-L8639)

```diff
- .CurrencyAmount {
-   align-items: center;
-   display: inline-flex;
-   gap: .3em;
-   white-space: nowrap
+ .CharacterPreviewLoading.CharacterPreviewLoadingLeaving {
+   opacity: 0
```

#### 85. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8642-L8644` → after: `L8504-L8514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8504-L8514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8504-L8514) · [Before (L8642-L8644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8642-L8644)

```diff
- .CurrencyAmount .CurrencyAmountPending {
-   position: relative;
-   visibility: hidden
+ .CharacterPreviewLoading .CharacterPreviewLoadingFigure {
+   background-color: #525252;
+   inset: 0;
+   -webkit-mask-position: center;
+   mask-position: center;
+   -webkit-mask-repeat: no-repeat;
+   mask-repeat: no-repeat;
+   -webkit-mask-size: auto 100%;
+   mask-size: auto 100%;
+   overflow: hidden;
+   position: absolute
```

#### 86. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8647-L8648` → after: `L8517-L8521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8517-L8521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8517-L8521) · [Before (L8647-L8648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8647-L8648)

```diff
- .CurrencyAmount .CurrencyAmountPending:after {
-   content: "...";
+ .CharacterPreviewLoading .CharacterPreviewLoadingSweep {
+   animation: CharacterPreviewLoadingSweep ease-in-out infinite;
+   aspect-ratio: 1;
+   background: linear-gradient(100deg, transparent 30%, hsla(0, 0%, 96%, .22) 50%, transparent 70%);
+   height: 100%;
```

#### 87. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8652-L8653` → after: `L8525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8525) · [Before (L8652-L8653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8652-L8653)

```diff
-   transform: translateX(-50%);
-   visibility: visible
+   transform: translateX(-100%)
```

#### 88. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8656-L8664` → after: `L8528-L8532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8528-L8532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8528-L8532) · [Before (L8656-L8664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8656-L8664)

```diff
- .CurrencyAmount.PremiumCurrencyAmountBalance {
-   color: #ffb914;
-   display: flex;
-   font-size: 1.25rem;
-   font-weight: 800;
-   gap: .4rem;
-   padding: .25rem 0;
-   pointer-events: none;
-   text-shadow: -1px -1px 0 rgba(46, 58, 102, .6), -1px 0 0 rgba(46, 58, 102, .6), -1px 1px 0 rgba(46, 58, 102, .6), 0 -1px 0 rgba(46, 58, 102, .6), 0 0 0 rgba(46, 58, 102, .6), 0 1px 0 rgba(46, 58, 102, .6), 1px -1px 0 rgba(46, 58, 102, .6), 1px 0 0 rgba(46, 58, 102, .6), 1px 1px … [truncated]
+ @media(prefers-reduced-motion:reduce) {
+   .CharacterPreviewLoading .CharacterPreviewLoadingSweep {
+     animation: none;
+     display: none
+   }
```

#### 89. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8667-L8669` → after: `L8535-L8538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8535-L8538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8535-L8538) · [Before (L8667-L8669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8667-L8669)

```diff
- .CurrencyAmount.PremiumCurrencyAmountBalance .svg-inline--fa,
- .CurrencyAmount.PremiumCurrencyAmountBalance.svg-inline--fa {
-   paint-order: stroke fill
+ @keyframes CharacterPreviewLoadingSweep {
+   to {
+     transform: translateX(0)
+   }
```

#### 90. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8672-L8677` → after: `L8541-L8542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8541-L8542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8541-L8542) · [Before (L8672-L8677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8672-L8677)

```diff
- .CurrencyAmount.PremiumCurrencyAmountBalance .svg-inline--fa path:only-of-type,
- .CurrencyAmount.PremiumCurrencyAmountBalance.svg-inline--fa path:only-of-type {
-   stroke: rgba(46, 58, 102, .6);
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+ :where(.CharCustomisationPreview) {
+   position: relative
```

#### 91. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8680-L8685` → after: `L8545-L8546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8545-L8546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8545-L8546) · [Before (L8680-L8685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8680-L8685)

```diff
- .BottomLeftIcons {
-   color: #fff;
-   display: flex;
-   font-size: 2rem;
-   gap: 1.25rem;
-   z-index: 4
+ :where(.CharCustomisationPreview)>canvas {
+   transition: opacity .15s ease-out
```

#### 92. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8688-L8690` → after: `L8549-L8550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8549-L8550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8549-L8550) · [Before (L8688-L8690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8688-L8690)

```diff
- .BottomLeftIcons .BottomLeftIcon {
-   cursor: pointer;
-   pointer-events: auto
+ .CharCustomisationPreview.CharCustomisationPreviewLoading>canvas {
+   opacity: 0
```

#### 93. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8693-L8697` → after: `L8553-L8555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8553-L8555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8553-L8555) · [Before (L8693-L8697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8693-L8697)

```diff
- .HomeLinkButtons {
-   align-items: stretch;
-   display: flex;
-   gap: .5rem;
-   min-width: 0
+ .GameBackgroundScreen.ReportBackgroundScreen {
+   background-color: rgba(23, 29, 51, .6);
+   z-index: 17
```

#### 94. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8700-L8702` → after: `L8558-L8563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8558-L8563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8558-L8563) · [Before (L8700-L8702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8700-L8702)

```diff
- .HomeLinkButtons .HomeLinkButton {
-   font-size: 1.2rem;
-   padding: 0 .8rem
+ .GameBackgroundScreen.ReportBackgroundScreen .ReportPanel {
+   --popupPadding: 1.5rem;
+   color: #fff;
+   max-width: 80vw;
+   padding: var(--popupPadding);
+   text-align: center
```

#### 95. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8705-L8706` → after: `L8566-L8573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8566-L8573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8566-L8573) · [Before (L8705-L8706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8705-L8706)

```diff
- .HomeLinkButtons .HomeLinkButton .svg-inline--fa {
-   color: #ffb914
+ .PromptGenericPopup.ReportCard {
+   display: flex;
+   flex-direction: column;
+   font-size: 1.25rem;
+   max-height: calc(100vh - 5rem);
+   max-height: calc(100dvh - 5rem);
+   max-width: none;
+   width: min(50rem, 80vw)
```

#### 96. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8709-L8712` → after: `L8576-L8577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8576-L8577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8576-L8577) · [Before (L8709-L8712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8709-L8712)

```diff
- .HomeLinkButtons .HomeLinkButton[data-pressing] {
-   border-color: #ffb914;
-   color: #ffb914;
-   transition: none
+ .PromptGenericPopup.ReportCard>* {
+   flex-shrink: 0
```

#### 97. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8715-L8719` → after: `L8580-L8587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8580-L8587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8580-L8587) · [Before (L8715-L8719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8715-L8719)

```diff
- .HomeLinkButtons.HomeLinkButtonsIconOnly .HomeLinkButton {
-   flex: 1 1;
-   font-size: 1.3rem;
-   min-width: 0;
-   padding: .4rem 0
+ .PromptGenericPopup.ReportCard .PromptGenericPopupSubtitle {
+   -webkit-box-orient: vertical;
+   -webkit-line-clamp: 2;
+   display: -webkit-box;
+   margin-bottom: 1rem;
+   overflow: hidden;
+   overflow-wrap: anywhere;
+   padding-bottom: 0
```

#### 98. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8722-L8723` → after: `L8590-L8593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8590-L8593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8590-L8593) · [Before (L8722-L8723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8722-L8723)

```diff
- .HomeLinkButtons.HomeLinkButtonsIconOnly .HomeLinkButton .svg-inline--fa {
-   color: inherit
+ .PromptGenericPopup.ReportCard .ReportCardReasons {
+   flex-shrink: 1;
+   min-height: 0;
+   overflow-y: auto
```

#### 99. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8726-L8729` → after: `L8596-L8603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8596-L8603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8596-L8603) · [Before (L8726-L8729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8726-L8729)

```diff
- .LinksPopup {
-   max-width: 90vw;
-   position: relative;
-   width: 24rem
+ .PromptGenericPopup.ReportCard .ReportCardReasons .ReportCardReasonColumns {
+   column-count: 2;
+   column-gap: 1.5rem;
+   margin: 0 auto;
+   max-width: 100%;
+   text-align: left;
+   width: -moz-fit-content;
+   width: fit-content
```

#### 100. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8732-L8738` → after: `L8606-L8607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8606-L8607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8606-L8607) · [Before (L8732-L8738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8732-L8738)

```diff
- .LinksPopup .LinksPopupLabel {
-   color: #ffce5b;
-   font-size: .7rem;
-   font-weight: 700;
-   letter-spacing: .14rem;
-   margin-top: .75rem;
-   text-transform: uppercase
+ .PromptGenericPopup.ReportCard .ReportCardReasons .ReportCardReasonColumns.OneColumn {
+   columns: auto
```

#### 101. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8741-L8742` → after: `L8610-L8613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8610-L8613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8610-L8613) · [Before (L8741-L8742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8741-L8742)

```diff
- .LinksPopup .LinksPopupLinks {
-   padding: 1.25rem 1.5rem 1.5rem
+ @media(orientation:portrait)and (max-width:600px) {
+   .PromptGenericPopup.ReportCard .ReportCardReasons .ReportCardReasonColumns {
+     columns: auto
+   }
```

#### 102. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8745-L8747` → after: `L8616-L8618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8616-L8618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8616-L8618) · [Before (L8745-L8747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8745-L8747)

```diff
- .LinksPopupLink {
-   align-items: center;
-   color: #fff;
+ .PromptGenericPopup.ReportCard .ReportCardReasons .ReportCardReason {
+   align-items: flex-start;
+   break-inside: avoid;
```

#### 103. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8750-L8765` → after: `L8621-L8624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8621-L8624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8621-L8624) · [Before (L8750-L8765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8750-L8765)

```diff
-   gap: .85rem;
-   padding: .7rem .85rem;
-   text-decoration: none;
-   transition: transform .2s, background-color .2s
- }
- 
- @media(hover:hover) {
-   .LinksPopupLink:hover {
-     --boxBackground: #394980;
-     transform: scale(1.02)
-   }
- }
- 
- .LinksPopupLink.pad-focused {
-   --boxBackground: #394980;
-   transform: scale(1.02)
+   gap: .75rem;
+   line-height: 1.3;
+   padding: .375rem 0;
+   page-break-inside: avoid
```

#### 104. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8768-L8772` → after: `L8627-L8633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8627-L8633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8627-L8633) · [Before (L8768-L8772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8768-L8772)

```diff
- @media(hover:none) {
-   .LinksPopupLink:active {
-     --boxBackground: #394980;
-     transform: scale(1.02)
-   }
+ .PromptGenericPopup.ReportCard .ReportCardReasons .ReportCardReason input {
+   accent-color: #ffb914;
+   flex-shrink: 0;
+   font-size: inherit;
+   height: 1em;
+   margin: .15em 0 0;
+   width: 1em
```

#### 105. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8775-L8776` → after: `L8636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8636) · [Before (L8775-L8776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8775-L8776)

```diff
- .LinksPopupLink.LinksPopupInstall,
- .LinksPopupLink.LinksPopupLinkPick {
+ .PromptGenericPopup.ReportCard .ReportCardDetails {
```

#### 106. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8778` → after: `L8638-L8644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8638-L8644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8638-L8644) · [Before (L8778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8778)

```diff
-   font: inherit;
+   font-size: inherit;
+   height: calc(4.5em + 1rem + 2px);
+   line-height: 1.5;
+   margin-top: 1rem;
+   padding: .5rem;
+   resize: none;
+   text-align: left;
```

#### 107. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8782-L8784` → after: `L8648-L8651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8648-L8651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8648-L8651) · [Before (L8782-L8784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8782-L8784)

```diff
- .LinksPopupLink.LinksPopupInstall .LinksPopupLinkIcon {
-   --boxBackground: #ffb914;
-   color: #1d2540
+ @media(orientation:landscape)and (max-height:500px) {
+   .PromptGenericPopup.ReportCard .ReportCardDetails {
+     height: calc(3em + 1rem + 2px)
+   }
```

#### 108. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8787-L8789` → after: `L8654-L8655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8654-L8655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8654-L8655) · [Before (L8787-L8789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8787-L8789)

```diff
- .LinksPopupLink .LinksPopupLinkIcon {
-   align-items: center;
-   color: #fff;
+ .PromptGenericPopup.ReportCard .ReportCardDetailsNeeded {
+   color: #d2d2d2;
```

#### 109. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8792-L8795` → after: `L8664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8664) · [Before (L8792-L8795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8792-L8795)

```diff
-   font-size: 1.2rem;
-   height: 2.2rem;
-   justify-content: center;
-   width: 2.2rem
+   font-size: .85em
```

#### 110. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8798-L8802` → after: `L8667-L8670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8667-L8670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8667-L8670) · [Before (L8798-L8802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8798-L8802)

```diff
- .LinksPopupLink .LinksPopupLinkIcon.LinksPopupLinkIconUnboxed {
-   height: auto;
-   min-height: 2.2rem;
-   min-width: 2.2rem;
-   width: auto
+ .PromptGenericPopup.ReportCard .ReportCardNote,
+ .PromptGenericPopup.ReportKeyBox .ReportCardNote {
+   color: #ffd572;
+   padding-top: 1rem
```

#### 111. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8805-L8810` → after: `L8673-L8674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8673-L8674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8673-L8674) · [Before (L8805-L8810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8805-L8810)

```diff
- .LinksPopupLink .LinksPopupLinkText {
-   display: flex;
-   flex: 1 1;
-   flex-direction: column;
-   gap: .1rem;
-   min-width: 0
+ .PromptGenericPopup.ReportThanks .ReportThanksSupport {
+   padding-top: .75rem
```

#### 112. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8813-L8815` → after: `L8677-L8682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8677-L8682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8677-L8682) · [Before (L8813-L8815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8813-L8815)

```diff
- .LinksPopupLink .LinksPopupLinkText .LinksPopupLinkName {
-   font-size: .95rem;
-   font-weight: 700
+ .PromptGenericPopup.ReportKeyBox .ReportKeyRow {
+   align-items: center;
+   display: flex;
+   font-size: 1.25rem;
+   gap: 1.5rem;
+   justify-content: center
```

#### 113. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8818-L8823` → after: `L8685-L8689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8685-L8689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8685-L8689) · [Before (L8818-L8823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8818-L8823)

```diff
- .LinksPopupLink .LinksPopupLinkText .LinksPopupLinkHandle {
-   color: #adadad;
-   font-size: .75rem;
-   font-weight: 600;
-   overflow: hidden;
-   text-overflow: ellipsis;
+ .PromptGenericPopup.ReportKeyBox .ReportKeyRow .ReportKeyInner {
+   overflow-x: auto;
+   padding: .5rem;
+   -webkit-user-select: all;
+   user-select: all;
```

#### 114. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8827-L8831` → after: `L8693-L8694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8693-L8694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8693-L8694) · [Before (L8827-L8831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8827-L8831)

```diff
- .LinksPopupLink .LinksPopupLinkArrow {
-   color: #adadad;
-   flex-shrink: 0;
-   font-size: 1.2rem;
-   font-weight: 700
+ .PromptGenericPopup.ReportKeyBox .ReportKeyRow .ReportKeyCopyButton .ButtonBody {
+   padding: .75rem 1.5rem
```

#### 115. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8834` → after: `L8697-L8698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8697-L8698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8697-L8698) · [Before (L8834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8834)

```diff
- .LinkRowList {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.MessagesPopupPanel {
+   box-sizing: border-box;
```

#### 116. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8837` → after: `L8701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8701) · [Before (L8837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8837)

```diff
-   gap: .6rem
+   max-height: 100%
```

#### 117. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8840-L8847` → after: `L8704-L8709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8704-L8709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8704-L8709) · [Before (L8840-L8847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8840-L8847)

```diff
- .YoutubeIcon {
-   aspect-ratio: 28.57/20;
-   display: block;
-   flex-shrink: 0;
-   height: max(20px, 1.5rem);
-   min-height: 20px;
-   min-width: 28.57px;
-   width: auto
+ @media(orientation:portrait)and (max-width:600px) {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.MessagesPopupPanel {
+     box-sizing: border-box;
+     max-width: none;
+     width: calc(100vw - 2rem)
+   }
```

#### 118. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8850-L8851` → after: `L8712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8712) · [Before (L8850-L8851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8850-L8851)

```diff
- .AppsPopupQr {
-   align-items: center;
+ .MessagesPopup {
```

#### 119. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8854` → after: `L8715-L8720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8715-L8720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8715-L8720) · [Before (L8854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8854)

```diff
-   padding-bottom: .4rem
+   gap: 1rem;
+   height: min(40rem, 100vh - 6rem);
+   max-width: 100%;
+   min-height: 14rem;
+   text-align: left;
+   width: 68rem
```

#### 120. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8857-L8860` → after: `L8723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8723) · [Before (L8857-L8860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8857-L8860)

```diff
- .AppsPopupQr .AppsPopupQrCode {
-   align-items: center;
-   aspect-ratio: 1;
-   background-color: #f6f6f6;
+ .MessagesPopup .MessagesPopupBody {
```

#### 121. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8862-L8867` → after: `L8725-L8727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8725-L8727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8725-L8727) · [Before (L8862-L8867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8862-L8867)

```diff
-   justify-content: center;
-   width: min(16rem, 60vw, 55vh)
- }
- 
- .AppsPopupQr .AppsPopupQrCode path {
-   fill: #101010
+   flex: 1 1;
+   gap: 1.2rem;
+   min-height: 0
```

#### 122. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8870` → after: `L8730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8730) · [Before (L8870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8870)

```diff
- .TitleContainer {
+ .MessagesPopup .MessagesPaneHeader {
```

#### 123. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8874-L8880` → after: `L8733-L8736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8733-L8736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8733-L8736) · [Before (L8874-L8880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8874-L8880)

```diff
-   flex-direction: column;
-   font-family: rubik, rubik-fallback-arial, rubik-fallback-roboto, sans-serif;
-   font-size: 3.4rem;
-   gap: .3rem;
-   justify-content: center;
-   opacity: 1;
-   position: relative
+   flex-shrink: 0;
+   font-weight: 700;
+   gap: .6rem;
+   min-height: 3rem
```

#### 124. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8883-L8886` → after: `L8739-L8744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8739-L8744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8739-L8744) · [Before (L8883-L8886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8883-L8886)

```diff
- @media(hover:hover) {
-   .TitleContainer:hover .LogoContainer {
-     --boxOffset: calc(var(--boxLift)*-1)
-   }
+ .MessagesPopup .MessagesPaneTitle {
+   flex: 1 1;
+   min-width: 0;
+   overflow-x: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 125. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8889-L8890` → after: `L8747-L8748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8747-L8748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8747-L8748) · [Before (L8889-L8890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8889-L8890)

```diff
- .TitleContainer.pad-focused .LogoContainer {
-   --boxOffset: calc(var(--boxLift)*-1)
+ .MessagesPopup .MessagesPaneBack {
+   display: none
```

#### 126. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8893-L8894` → after: `L8751-L8754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8751-L8754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8751-L8754) · [Before (L8893-L8894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8893-L8894)

```diff
- .TitleContainer:active:not(:has(button:active, [role=button]:active)) .LogoContainer {
-   --boxOffset: var(--boxSink)
+ .MessagesPopup .MessagesPopupEmpty {
+   color: #adadad;
+   margin: auto;
+   text-align: center
```

#### 127. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8897-L8899` → after: `L8757-L8763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8757-L8763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8757-L8763) · [Before (L8897-L8899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8897-L8899)

```diff
- .TitleContainer[data-pressing]:not(:has(button:active, [role=button]:active)) .LogoContainer {
-   --boxOffset: var(--boxSink);
-   transition: none
+ .MessagesPopup .MessagesPopupList {
+   display: flex;
+   flex: 0 0 22rem;
+   flex-direction: column;
+   gap: .6rem;
+   min-height: 0;
+   min-width: 0
```

#### 128. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8902-L8903` → after: `L8766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8766) · [Before (L8902-L8903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8902-L8903)

```diff
- .TitleContainer .TitleContainerTop {
-   align-items: center;
+ .MessagesPopup .MessagesPopupRows {
```

#### 129. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8905-L8907` → after: `L8768-L8774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8768-L8774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8768-L8774) · [Before (L8905-L8907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8905-L8907)

```diff
-   gap: .3rem;
-   justify-content: center;
-   position: relative
+   flex: 1 1;
+   flex-direction: column;
+   gap: .4rem;
+   min-height: 0;
+   overflow-y: auto;
+   scrollbar-color: #3c4b68 #1d2540;
+   scrollbar-width: thin
```

#### 130. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8910-L8917` → after: `L8777-L8779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8777-L8779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8777-L8779) · [Before (L8910-L8917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8910-L8917)

```diff
- .TitleContainer .TitleContainerTop .Title {
-   color: #fff;
-   font-weight: 900;
-   line-height: 0;
-   padding-top: .15rem;
-   position: relative;
-   text-shadow: -.2rem -.2rem 0 #2e3a66, 0 -.2rem 0 #2e3a66, .3rem -.2rem 0 #2e3a66, .3rem 0 0 #2e3a66, .3rem .2rem 0 #2e3a66, 0 .2rem 0 #2e3a66, -.2rem .2rem 0 #2e3a66;
-   white-space: nowrap
+ .MessagesPopup .MessagesPopupRows::-webkit-scrollbar {
+   height: 6px;
+   width: 6px
```

#### 131. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8920-L8941` → after: `L8782-L8783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8782-L8783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8782-L8783) · [Before (L8920-L8941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8920-L8941)

```diff
- .TitleContainer .TitleContainerTop .Title.TitleNinetyNineNightsBundle {
-   font-size: .65em;
-   line-height: 1.1;
-   white-space: pre-line
- }
- 
- .TitleContainer .TitleContainerTop .LogoContainer {
-   --boxStripColour: #a86d47;
-   clip-path: inset(-100vmax -100vmax min(var(--boxOffset), (var(--boxOffset) - .01px) * 1000000) -100vmax);
-   display: flex;
-   position: relative;
-   top: var(--boxOffset);
-   transition: --boxOffset .1s, translate .1s var(--boxLiftEase, ease)
- }
- 
- .TitleContainer .TitleContainerTop .LogoContainer:after {
- ... (6 more removed lines; see GitHub link above)
+ .MessagesPopup .MessagesPopupRows::-webkit-scrollbar-track {
+   background-color: #1d2540
```

#### 132. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8944-L8945` → after: `L8786-L8788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8786-L8788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8786-L8788) · [Before (L8944-L8945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8944-L8945)

```diff
- .TitleContainer .TitleContainerTop .LogoContainer .LogoLoader {
-   font-size: .9em
+ .MessagesPopup .MessagesPopupRows::-webkit-scrollbar-thumb {
+   background-color: #3c4b68;
+   border-radius: 0
```

#### 133. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8948-L8954` → after: `L8791-L8793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8791-L8793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8791-L8793) · [Before (L8948-L8954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8948-L8954)

```diff
- .TitleContainer .TitleContainerBottom {
-   align-items: center;
-   display: flex;
-   flex-wrap: wrap;
-   gap: .4rem;
-   justify-content: center;
-   max-width: 100%
+ .MessagesPopup .MessagesPopupLoadOlder {
+   align-self: center;
+   flex-shrink: 0
```

#### 134. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8957-L8961` → after: `L8796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8796) · [Before (L8957-L8961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8957-L8961)

```diff
- .TitleContainer .TitleContainerBottom .HomeTitleCcu {
-   align-items: center;
-   background-color: rgba(57, 73, 128, .45);
-   box-sizing: border-box;
-   color: #f6f6f6;
+ .MessagesPopup .MessagesPopupPane {
```

#### 135. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8963-L8970` → after: `L8798-L8801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8798-L8801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8798-L8801) · [Before (L8963-L8970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8963-L8970)

```diff
-   font-size: 1.2rem;
-   font-weight: 700;
-   gap: .4rem;
-   justify-content: center;
-   max-width: 100%;
-   min-width: 0;
-   padding: .1rem .7rem;
-   white-space: nowrap
+   flex: 1 1;
+   flex-direction: column;
+   min-height: 0;
+   min-width: 0
```

#### 136. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8973-L8976` → after: `L8804-L8807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8804-L8807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8804-L8807) · [Before (L8973-L8976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8973-L8976)

```diff
- .TitleContainer .TitleContainerBottom .HomeTitleCcu .HomeTitleCcuLabel {
-   display: flex;
-   min-width: 0;
-   white-space: pre
+ .MessagesPopup .MessagesPopupPane .DirectMessagePopup {
+   flex: 1 1;
+   min-height: 0;
+   width: auto
```

#### 137. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8979-L8980` → after: `L8810-L8812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8810-L8812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8810-L8812) · [Before (L8979-L8980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8979-L8980)

```diff
- .TitleContainer .TitleContainerBottom .HomeTitleCcu .HomeTitleCcuWords {
-   flex-shrink: 0
+ .MessagesPopup .MessagesPopupPane .DirectMessagePopupChat {
+   flex: 1 1;
+   min-height: 0
```

#### 138. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8983-L8986` → after: `L8815-L8818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8815-L8818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8815-L8818) · [Before (L8983-L8986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8983-L8986)

```diff
- .TitleContainer .TitleContainerBottom .HomeTitleCcu .HomeTitleCcuText {
-   min-width: 0;
-   overflow: hidden;
-   text-overflow: ellipsis
+ .MessagesPopup .MessagesPopupPane .DirectMessagePopupMessages {
+   flex: 1 1;
+   height: auto;
+   min-height: 0
```

#### 139. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8989-L8991` → after: `L8821-L8824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8821-L8824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8821-L8824) · [Before (L8989-L8991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8989-L8991)

```diff
- .TitleContainer .TitleContainerBottom .HomeTitleCcu .HomeTitleCcuDot {
-   animation: HomeTitleCcuPulse 1.6s ease-in-out infinite;
-   background-color: #1dd06d;
+ .MessagesPopup .MessagesPopupMembers {
+   background: rgba(57, 73, 128, .4);
+   display: flex;
+   flex-direction: column;
```

#### 140. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L8993-L9000` → after: `L8826-L8831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8826-L8831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8826-L8831) · [Before (L8993-L9000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L8993-L9000)

```diff
-   height: .45rem;
-   width: .45rem
- }
- 
- .TitleContainer .TitleContainerBottom .HomeTitleCcu .HomeTitleCcuDot.HomeTitleCcuDotImage {
-   animation: none;
-   background: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACGFjVEwAAAAoAAAAAHj8pNUAAAAaZmNUTAAAAAAAAAABAAAAAQAAAAAAAAAAACgD6AAALn3WhQAAAA1JREFUeNpjkL2Q+x8ABMICWrqFBgkAAAAaZmNUTAAAAAEAAAABAAAAAQAAAAAAAAAAACgD6AAAtQ48UQAAABFmZEFUAAAAAnjaY5C9kPsPAATBAlkx … [truncated]
-   transform: translateZ(0)
+   gap: .4rem;
+   max-height: 50%;
+   overflow-y: auto;
+   padding: .6rem;
+   scrollbar-color: #3c4b68 #1d2540;
+   scrollbar-width: thin
```

#### 141. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9003-L9004` → after: `L8834-L8836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8834-L8836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8834-L8836) · [Before (L9003-L9004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9003-L9004)

```diff
- .TitleContainer .TitleContainerBottom .HomeTitleCcu.HomeTitleCcuUnknown {
-   color: #d2d2d2
+ .MessagesPopup .MessagesPopupMembers::-webkit-scrollbar {
+   height: 6px;
+   width: 6px
```

#### 142. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9007-L9009` → after: `L8839-L8840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8839-L8840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8839-L8840) · [Before (L9007-L9009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9007-L9009)

```diff
- .TitleContainer .TitleContainerBottom .HomeTitleCcu.HomeTitleCcuUnknown .HomeTitleCcuDot {
-   animation: none;
-   background: #838383
+ .MessagesPopup .MessagesPopupMembers::-webkit-scrollbar-track {
+   background-color: #1d2540
```

#### 143. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9012-L9016` → after: `L8843-L8845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8843-L8845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8843-L8845) · [Before (L9012-L9016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9012-L9016)

```diff
- @media(orientation:portrait) {
-   .TitleContainer .TitleContainerBottom .HomeTitleCcu {
-     font-size: 1rem;
-     padding: .1rem .5rem
-   }
+ .MessagesPopup .MessagesPopupMembers::-webkit-scrollbar-thumb {
+   background-color: #3c4b68;
+   border-radius: 0
```

#### 144. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9019` → after: `L8848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8848) · [Before (L9019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9019)

```diff
- .TitleContainer .TitleContainerBottom .SubTitleList {
+ .MessagesPopup .MessagesPopupMember {
```

#### 145. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9022` → after: `L8851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8851) · [Before (L9022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9022)

```diff
-   gap: .2rem
+   gap: .6rem
```

#### 146. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9025-L9036` → after: `L8854-L8859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8854-L8859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8854-L8859) · [Before (L9025-L9036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9025-L9036)

```diff
- .TitleContainer .TitleContainerBottom .SubTitleList .SubTitle {
-   -webkit-text-stroke: 0 transparent;
-   background-color: #2973d6;
-   border-radius: 0;
-   color: #fff;
-   font-size: 1rem;
-   font-weight: 700;
-   padding: .2rem .8rem;
-   text-shadow: none;
-   white-space: nowrap;
-   width: -moz-fit-content;
-   width: fit-content
+ .MessagesPopup .MessagesPopupMemberName {
+   flex: 1 1;
+   min-width: 0;
+   overflow-x: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 147. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9039-L9041` → after: `L8862-L8863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8862-L8863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8862-L8863) · [Before (L9039-L9041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9039-L9041)

```diff
- .TitleContainer .TitleContainerBottom .SubTitleList .SubTitle.StudioSubTitle {
-   background-color: #ffb914;
-   color: #000
+ .MessagesPopup .MessagesPopupLeaveNote {
+   flex: 1 1
```

#### 148. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9044` → after: `L8866-L8869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8866-L8869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8866-L8869) · [Before (L9044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9044)

```diff
- @keyframes HomeTitleCcuPulse {
+ .MessagesPopup .MessagesPopupNote {
+   color: #adadad;
+   font-size: .9em
+ }
```

#### 149. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9046-L9048` → after: `L8871-L8880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8871-L8880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8871-L8880) · [Before (L9046-L9048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9046-L9048)

```diff
-   0%,
-   to {
-     opacity: 1
+ .MessagesPopup .MessagesPopupChosen {
+   display: flex;
+   flex-shrink: 0;
+   flex-wrap: wrap;
+   gap: .4rem
+ }
+ 
+ @media(max-width:800px) {
+   .MessagesPopup .MessagesPopupList {
+     flex: 1 1
```

#### 150. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9051-L9052` → after: `L8883-L8884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8883-L8884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8883-L8884) · [Before (L9051-L9052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9051-L9052)

```diff
-   50% {
-     opacity: .25
+   .MessagesPopup .MessagesPaneBack {
+     display: flex
```

#### 151. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9056-L9062` → after: `L8887-L8890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8887-L8890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8887-L8890) · [Before (L9056-L9062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9056-L9062)

```diff
- .CharacterPreviewLoading {
-   contain: strict;
-   inset: 0;
-   pointer-events: none;
-   position: absolute;
-   transition: opacity .15s ease-out;
-   z-index: 1
+   .MessagesPopup.MessagesPopupShowsPane .MessagesPopupList,
+   .MessagesPopup:not(.MessagesPopupShowsPane) .MessagesPopupPane {
+     display: none
+   }
```

#### 152. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9065-L9066` → after: `L8893-L8897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8893-L8897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8893-L8897) · [Before (L9065-L9066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9065-L9066)

```diff
- .CharacterPreviewLoading.CharacterPreviewLoadingLeaving {
-   opacity: 0
+ .PlayerRows {
+   min-width: 0;
+   position: relative;
+   width: 100%;
+   z-index: 0
```

#### 153. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9069-L9079` → after: `L8900-L8908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8900-L8908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8900-L8908) · [Before (L9069-L9079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9069-L9079)

```diff
- .CharacterPreviewLoading .CharacterPreviewLoadingFigure {
-   background-color: #525252;
-   inset: 0;
-   -webkit-mask-position: center;
-   mask-position: center;
-   -webkit-mask-repeat: no-repeat;
-   mask-repeat: no-repeat;
-   -webkit-mask-size: auto 100%;
-   mask-size: auto 100%;
-   overflow: hidden;
-   position: absolute
+ .PlayerRows,
+ .PlayerRows .PartyInviteFriendsLazy,
+ .PlayerRows .SocialBarFriendsLazy,
+ .PlayerRows .SocialMenuFriendsLazy,
+ .PlayerRows .SocialMenuRecentPlayersLazy,
+ .PlayerRows .SocialMenuRequestsLazy {
+   display: flex;
+   flex-direction: column;
+   gap: .5rem
```

#### 154. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9082-L9090` → after: `L8911-L8918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8911-L8918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8911-L8918) · [Before (L9082-L9090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9082-L9090)

```diff
- .CharacterPreviewLoading .CharacterPreviewLoadingSweep {
-   animation: CharacterPreviewLoadingSweep ease-in-out infinite;
-   aspect-ratio: 1;
-   background: linear-gradient(100deg, transparent 30%, hsla(0, 0%, 96%, .22) 50%, transparent 70%);
-   height: 100%;
-   left: 50%;
-   position: absolute;
-   top: 0;
-   transform: translateX(-100%)
+ .PlayerRows .PartyInviteFriendsLazy .LazyLoadedItemWrapper,
+ .PlayerRows .SocialBarFriendsLazy .LazyLoadedItemWrapper,
+ .PlayerRows .SocialMenuFriendsLazy .LazyLoadedItemWrapper,
+ .PlayerRows .SocialMenuRecentPlayersLazy .LazyLoadedItemWrapper,
+ .PlayerRows .SocialMenuRequestsLazy .LazyLoadedItemWrapper {
+   display: flex;
+   flex-shrink: 0;
+   min-height: 2.7rem
```

#### 155. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9093-L9098` → after: `L8921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8921) · [Before (L9093-L9098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9093-L9098)

```diff
- @media(prefers-reduced-motion:reduce) {
-   .CharacterPreviewLoading .CharacterPreviewLoadingSweep {
-     animation: none;
-     display: none
-   }
- }
+ @media(pointer:coarse) {
```

#### 156. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9100-L9102` → after: `L8923-L8925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8923-L8925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8923-L8925) · [Before (L9100-L9102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9100-L9102)

```diff
- @keyframes CharacterPreviewLoadingSweep {
-   to {
-     transform: translateX(0)
+   .PlayerRows .SocialMenuRecentPlayersLazy .LazyLoadedItemWrapper,
+   .PlayerRows .SocialMenuRequestsLazy .LazyLoadedItemWrapper {
+     min-height: 44px
```

#### 157. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9106-L9111` → after: `L8929-L8934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8929-L8934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8929-L8934) · [Before (L9106-L9111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9106-L9111)

```diff
- :where(.CharCustomisationPreview) {
-   position: relative
- }
- 
- :where(.CharCustomisationPreview)>canvas {
-   transition: opacity .15s ease-out
+ .PlayerRows .PlayerRow {
+   align-items: center;
+   display: flex;
+   justify-content: flex-start;
+   min-width: 0;
+   width: 100%
```

#### 158. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9114-L9115` → after: `L8937-L8939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8937-L8939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8937-L8939) · [Before (L9114-L9115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9114-L9115)

```diff
- .CharCustomisationPreview.CharCustomisationPreviewLoading>canvas {
-   opacity: 0
+ .PlayerRows .PlayerRow .ProfilePreview {
+   flex-grow: 1;
+   min-width: 0
```

#### 159. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9118` → after: `L8942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8942) · [Before (L9118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9118)

```diff
- .SocialCountBadge {
+ .PlayerRows .PlayerRow .PlayerRowActions {
```

#### 160. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9120-L9121` → after: `L8944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8944) · [Before (L9120-L9121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9120-L9121)

```diff
-   box-sizing: border-box;
-   color: #2e3a66;
+   align-self: stretch;
```

#### 161. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9123-L9129` → after: `L8946-L8948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8946-L8948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8946-L8948) · [Before (L9123-L9129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9123-L9129)

```diff
-   font-size: 1rem;
-   font-weight: 700;
-   gap: .25rem;
-   height: 1.6rem;
-   justify-content: center;
-   min-width: 1.6rem;
-   padding: 0 .4rem
+   flex-shrink: 0;
+   gap: .4rem;
+   justify-content: flex-end
```

#### 162. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9132-L9133` → after: `L8951-L8954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8951-L8954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8951-L8954) · [Before (L9132-L9133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9132-L9133)

```diff
- .SocialCountBadge svg {
-   font-size: .8em
+ @media(pointer:coarse) {
+   .PlayerRows .PlayerRow .PlayerRowActions {
+     gap: 8px
+   }
```

#### 163. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9136-L9137` → after: `L8957-L8958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8957-L8958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8957-L8958) · [Before (L9136-L9137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9136-L9137)

```diff
- .SocialCountBadge.SocialCountBadgeOnline {
-   background-color: #1dd06d
+ .PlayerRows .PlayerRow .PlayerRowActions .FriendRequestButton {
+   font-size: 1.1rem
```

#### 164. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9140-L9148` → after: `L8961-L8966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8961-L8966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8961-L8966) · [Before (L9140-L9148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9140-L9148)

```diff
- .SocialCountBadge.SocialCountBadgeRequests {
-   background-color: #e94646;
-   color: #fff;
-   text-shadow: -1px -1px 0 #2e3a66, -1px 0 0 #2e3a66, -1px 1px 0 #2e3a66, 0 -1px 0 #2e3a66, 0 0 0 #2e3a66, 0 1px 0 #2e3a66, 1px -1px 0 #2e3a66, 1px 0 0 #2e3a66, 1px 1px 0 #2e3a66
- }
- 
- .SocialCountBadge.SocialCountBadgeRequests .svg-inline--fa,
- .SocialCountBadge.SocialCountBadgeRequests.svg-inline--fa {
-   paint-order: stroke fill
+ @media(pointer:coarse) {
+   .PlayerRows .PlayerRow .PlayerRowActions .FriendRequestButton {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
```

#### 165. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9151-L9156` → after: `L8969-L8976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8969-L8976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8969-L8976) · [Before (L9151-L9156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9151-L9156)

```diff
- .SocialCountBadge.SocialCountBadgeRequests .svg-inline--fa path:only-of-type,
- .SocialCountBadge.SocialCountBadgeRequests.svg-inline--fa path:only-of-type {
-   stroke: #2e3a66;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+ .PlayerRows .PlayerRow .PlayerRowActions .FriendRequestButton .ButtonBody {
+   align-items: center;
+   box-sizing: border-box;
+   display: flex;
+   gap: .3em;
+   justify-content: center;
+   min-width: 1.8em;
+   padding: .4em
```

#### 166. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9159-L9164` → after: `L8979-L8982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8979-L8982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8979-L8982) · [Before (L9159-L9164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9159-L9164)

```diff
- .DailyDropPointerOutline {
-   animation: DailyDropPointerFlash .9s ease-in-out 6 alternate;
-   border: max(min(4px, .15em), 2px) solid #ffb914;
-   inset: 0;
-   pointer-events: none;
-   position: absolute
+ .PlayerRows .PlayerRow .PlayerRowActions .JoinFriendButton,
+ .PlayerRows .PlayerRow .PlayerRowActions .PartyInviteFriendButton {
+   align-self: stretch;
+   font-size: 1.1rem
```

#### 167. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9167-L9170` → after: `L8985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8985) · [Before (L9167-L9170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9167-L9170)

```diff
- .DailyDropPointerOutline[data-off-screen],
- html[data-app-covered] .WholeAppWrapper .DailyDropPointerOutline {
-   animation-play-state: paused
- }
+ @media(pointer:coarse) {
```

#### 168. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9172-L9174` → after: `L8987-L8990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8987-L8990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8987-L8990) · [Before (L9172-L9174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9172-L9174)

```diff
- @media(prefers-reduced-motion:reduce) {
-   .DailyDropPointerOutline {
-     animation: none
+   .PlayerRows .PlayerRow .PlayerRowActions .JoinFriendButton,
+   .PlayerRows .PlayerRow .PlayerRowActions .PartyInviteFriendButton {
+     box-sizing: border-box;
+     min-width: 44px
```

#### 169. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9178-L9183` → after: `L8994-L8997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8994-L8997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8994-L8997) · [Before (L9178-L9183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9178-L9183)

```diff
- .DailyDropBubble {
-   --boxBackground: #ffb914;
-   align-items: center;
-   animation: 1.8s ease-in-out 3;
-   color: #1d2540;
-   cursor: pointer;
+ .SocialSectionTitle {
+   align-items: baseline;
+   box-sizing: border-box;
+   color: #adadad;
```

#### 170. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9185` → after: `L8999-L9000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR8999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L8999-L9000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L8999-L9000) · [Before (L9185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9185)

```diff
-   font-size: 1.35rem;
+   flex: 0 0 auto;
+   font-size: 1rem;
```

#### 171. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9188-L9189` → after: `L9003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9003) · [Before (L9188-L9189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9188-L9189)

```diff
-   line-height: 1;
-   padding: .3rem .8rem .3rem .3rem;
+   letter-spacing: .06em;
```

#### 172. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9191` → after: `L9005-L9007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9005) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9005-L9007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9005-L9007) · [Before (L9191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9191)

```diff
-   white-space: nowrap
+   text-transform: uppercase;
+   width: 100%;
+   z-index: 1
```

#### 173. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9194-L9199` → after: `L9010-L9011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9010-L9011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9010-L9011) · [Before (L9194-L9199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9194-L9199)

```diff
- .DailyDropBubble:after,
- .DailyDropBubble:before {
-   border-color: transparent;
-   border-style: solid;
-   content: "";
-   position: absolute
+ .SocialSectionTitle.SocialSectionTitleClickable {
+   cursor: pointer
```

#### 174. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9202-L9208` → after: `L9014-L9017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9014-L9017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9014-L9017) · [Before (L9202-L9208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9202-L9208)

```diff
- .DailyDropBubble .DailyDropBubbleBlock {
-   animation: DailyDropBlockHop 1.8s ease-out 3;
-   background-color: #171d33;
-   border: 1px solid #101010;
-   display: flex;
-   font-size: 1.35rem;
-   padding: .1rem
+ @media(hover:hover) {
+   .SocialSectionTitle.SocialSectionTitleClickable:hover {
+     color: #f6f6f6
+   }
```

#### 175. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9211-L9212` → after: `L9020-L9021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9020-L9021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9020-L9021) · [Before (L9211-L9212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9211-L9212)

```diff
- .DailyDropBubble.DailyDropBubbleBeside {
-   animation-name: DailyDropBubbleNudgeSideways
+ .SocialSectionTitle.SocialSectionTitleClickable.pad-focused {
+   color: #f6f6f6
```

#### 176. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9215-L9220` → after: `L9024-L9027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9024-L9027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9024-L9027) · [Before (L9215-L9220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9215-L9220)

```diff
- .DailyDropBubble.DailyDropBubbleBeside:before {
-   border-right-color: #101010;
-   border-width: calc(.5rem + 1px) calc(.5rem + 1px) calc(.5rem + 1px) 0;
-   margin-top: calc(-.5rem + -1px);
-   right: calc(100% + 1px);
-   top: 50%
+ @media(hover:none) {
+   .SocialSectionTitle.SocialSectionTitleClickable:active {
+     color: #f6f6f6
+   }
```

#### 177. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9223-L9228` → after: `L9030-L9032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9030-L9032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9030-L9032) · [Before (L9223-L9228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9223-L9228)

```diff
- .DailyDropBubble.DailyDropBubbleBeside:after {
-   border-right-color: #ffb914;
-   border-width: .5rem .5rem .5rem 0;
-   margin-top: -.5rem;
-   right: 100%;
-   top: 50%
+ .SocialSectionTitle.SocialSectionTitleClickable[data-pressing] {
+   color: #ffb914;
+   transition: none
```

#### 178. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9231-L9235` → after: `L9035-L9039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9035-L9039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9035-L9039) · [Before (L9231-L9235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9231-L9235)

```diff
- .DailyDropBubble.DailyDropBubbleBelow {
-   animation-name: DailyDropBubbleNudgeDown;
-   position: absolute;
-   right: calc(var(--daily-drop-bubble-shift, 0px)*-1);
-   top: calc(100% + var(--daily-drop-bubble-clear, 0px) + .8rem)
+ .SocialSectionTitle .SocialSectionTitleLabel {
+   min-width: 0;
+   overflow-x: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 179. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9238-L9242` → after: `L9042-L9043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9042-L9043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9042-L9043) · [Before (L9238-L9242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9238-L9242)

```diff
- .DailyDropBubble.DailyDropBubbleBelow:before {
-   border-bottom-color: #101010;
-   border-width: 0 calc(.5rem + 1px) calc(.5rem + 1px);
-   bottom: calc(100% + 1px);
-   right: calc(var(--daily-drop-anchor-width)/2 - .5rem - 2px + var(--daily-drop-bubble-shift, 0px))
+ .SocialSectionTitle:has(.SocialSectionTitlePills) {
+   align-items: center
```

#### 180. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9245-L9249` → after: `L9046-L9051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9046-L9051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9046-L9051) · [Before (L9245-L9249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9245-L9249)

```diff
- .DailyDropBubble.DailyDropBubbleBelow:after {
-   border-bottom-color: #ffb914;
-   border-width: 0 .5rem .5rem;
-   bottom: 100%;
-   right: calc(var(--daily-drop-anchor-width)/2 - .5rem - 1px + var(--daily-drop-bubble-shift, 0px))
+ .SocialSectionTitle .SocialSectionTitlePills {
+   align-items: center;
+   display: flex;
+   flex-shrink: 0;
+   gap: .4rem;
+   min-height: 1.6rem
```

#### 181. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9252-L9256` → after: `L9054-L9056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9054-L9056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9054-L9056) · [Before (L9252-L9256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9252-L9256)

```diff
- .DailyDropBubble[data-off-screen],
- .DailyDropBubble[data-off-screen] .DailyDropBubbleBlock,
- html[data-app-covered] .WholeAppWrapper .DailyDropBubble,
- html[data-app-covered] .WholeAppWrapper .DailyDropBubble .DailyDropBubbleBlock {
-   animation-play-state: paused
+ .SocialSectionTitle .SocialSectionTitleMeta {
+   flex-shrink: 0;
+   margin-left: auto
```

#### 182. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9259` → after: `L9059-L9063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9059-L9063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9059-L9063) · [Before (L9259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9259)

```diff
- @media(prefers-reduced-motion:reduce) {
+ .SocialSectionTitle .SocialSectionTitleMeta .svg-inline--fa {
+   font-size: .8em;
+   margin-left: .2rem;
+   transform: rotate(90deg)
+ }
```

#### 183. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9261-L9265` → after: `L9065-L9067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9065-L9067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9065-L9067) · [Before (L9261-L9265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9261-L9265)

```diff
-   .DailyDropBubble .DailyDropBubbleBlock,
-   .DailyDropBubble.DailyDropBubbleBelow,
-   .DailyDropBubble.DailyDropBubbleBeside {
-     animation: none
-   }
+ .SocialSectionTitle .SocialSectionTitleMeta .SocialSectionTitleLimit {
+   color: #ffce5b;
+   margin-left: .4rem
```

#### 184. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9268-L9269` → after: `L9070-L9078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9070-L9078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9070-L9078) · [Before (L9268-L9269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9268-L9269)

```diff
- .DailyDropBubbleBesidePositioner {
-   z-index: 15
+ .SocialSectionTitle .SocialSectionTitleMeta .SocialSectionCount {
+   background-color: var(--SocialSectionAccent, #adadad);
+   box-sizing: border-box;
+   color: #171d33;
+   display: inline-block;
+   letter-spacing: 0;
+   min-width: 1.7em;
+   padding: .1em .45em;
+   text-align: center
```

#### 185. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9272-L9273` → after: `L9081-L9083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9081-L9083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9081-L9083) · [Before (L9272-L9273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9272-L9273)

```diff
- .DailyDropBubbleBesidePositioner[data-popper-reference-hidden=true] {
-   visibility: hidden
+ .SocialSectionTitle .SocialSectionTitleMeta .SocialSectionCount.SocialSectionCountNone {
+   background-color: #171d33;
+   color: #adadad
```

#### 186. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9276-L9279` → after: `L9086-L9095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9086-L9095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9086-L9095) · [Before (L9276-L9279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9276-L9279)

```diff
- @keyframes DailyDropPointerFlash {
-   0% {
-     opacity: 1
-   }
+ .ConversationRow {
+   background: rgba(57, 73, 128, .4);
+   border-left: .3rem solid transparent;
+   cursor: pointer;
+   flex: 0 0 auto;
+   font-size: 1.2rem;
+   min-width: 0;
+   padding: .6rem .8rem;
+   text-align: left
+ }
```

#### 187. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9281-L9282` → after: `L9097-L9099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9097-L9099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9097-L9099) · [Before (L9281-L9282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9281-L9282)

```diff
-   to {
-     opacity: .15
+ @media(hover:hover) {
+   .ConversationRow:hover {
+     background: rgba(57, 73, 128, .6)
```

#### 188. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9286` → after: `L9103-L9105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9103-L9105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9103-L9105) · [Before (L9286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9286)

```diff
- @keyframes DailyDropBubbleNudgeSideways {
+ .ConversationRow.pad-focused {
+   background: rgba(57, 73, 128, .6)
+ }
```

#### 189. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9288-L9291` → after: `L9107-L9109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9107-L9109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9107-L9109) · [Before (L9288-L9291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9288-L9291)

```diff
-   0%,
-   60%,
-   to {
-     transform: translateX(0)
+ @media(hover:none) {
+   .ConversationRow:active {
+     background: rgba(57, 73, 128, .6)
```

#### 190. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9294-L9296` → after: `L9113-L9114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9113-L9114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9113-L9114) · [Before (L9294-L9296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9294-L9296)

```diff
-   30% {
-     transform: translateX(.4rem)
-   }
+ .ConversationRow.ConversationRowOpen {
+   background: #394980
```

#### 191. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9299` → after: `L9117-L9119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9117-L9119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9117-L9119) · [Before (L9299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9299)

```diff
- @keyframes DailyDropBubbleNudgeDown {
+ .ConversationRow.ConversationRowUnread {
+   border-left-color: #ffb914
+ }
```

#### 192. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9301-L9305` → after: `L9121-L9125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9121-L9125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9121-L9125) · [Before (L9301-L9305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9301-L9305)

```diff
-   0%,
-   60%,
-   to {
-     transform: translateY(0)
-   }
+ .ConversationRow .ConversationRowTop {
+   align-items: baseline;
+   display: flex;
+   gap: .6rem
+ }
```

#### 193. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9307-L9309` → after: `L9127-L9133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9127-L9133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9127-L9133) · [Before (L9307-L9309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9307-L9309)

```diff
-   30% {
-     transform: translateY(.4rem)
-   }
+ .ConversationRow .ConversationRowName {
+   flex: 1 1;
+   font-weight: 700;
+   min-width: 0;
+   overflow-x: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 194. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9312` → after: `L9136-L9139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9136-L9139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9136-L9139) · [Before (L9312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9312)

```diff
- @keyframes DailyDropBlockHop {
+ .ConversationRow .ConversationRowText,
+ .ConversationRow .ConversationRowTime {
+   color: #d2d2d2
+ }
```

#### 195. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9314-L9319` → after: `L9141-L9144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9141-L9144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9141-L9144) · [Before (L9314-L9319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9314-L9319)

```diff
-   0%,
-   55%,
-   85%,
-   to {
-     transform: translateY(0)
-   }
+ .ConversationRow .ConversationRowTime {
+   flex-shrink: 0;
+   font-size: .8em
+ }
```

#### 196. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9321-L9323` → after: `L9146-L9149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9146-L9149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9146-L9149) · [Before (L9321-L9323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9321-L9323)

```diff
-   70% {
-     transform: translateY(-.3em)
-   }
+ .ConversationRow .ConversationRowText {
+   overflow-x: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 197. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9326-L9327` → after: `L9152-L9153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9152-L9153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9152-L9153) · [Before (L9326-L9327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9326-L9327)

```diff
- .LuckySkinBlock {
-   align-items: center;
+ .UiRequests {
+   align-items: flex-end;
```

#### 198. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9329-L9332` → after: `L9155-L9158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9155-L9158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9155-L9158) · [Before (L9329-L9332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9329-L9332)

```diff
-   height: 1.6em;
-   justify-content: center;
-   perspective: 8em;
-   width: 1.6em
+   flex-direction: column;
+   gap: .5rem;
+   pointer-events: auto;
+   z-index: 1
```

#### 199. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9335-L9340` → after: `L9161-L9172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9161-L9172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9161-L9172) · [Before (L9335-L9340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9335-L9340)

```diff
- .LuckySkinBlock .LuckySkinBlockCube {
-   height: 1em;
-   position: relative;
-   transform: rotateX(-28deg) rotateY(-45deg);
-   transform-style: preserve-3d;
-   width: 1em
+ @media(orientation:portrait)and (max-width:600px) {
+   .UiRequests {
+     max-width: calc(65vw - 1rem)
+   }
+ 
+   .UiRequests .UiRequestText {
+     overflow-wrap: anywhere
+   }
+ 
+   .UiRequests .UiRequestText .TextFromServerEntityName {
+     white-space: normal
+   }
```

#### 200. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9343-L9352` → after: `L9175-L9178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9175-L9178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9175-L9178) · [Before (L9343-L9352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9343-L9352)

```diff
- .LuckySkinBlock .LuckySkinBlockFace {
-   -ms-interpolation-mode: nearest-neighbor;
-   backface-visibility: hidden;
-   background-size: 100% 100%;
-   image-rendering: optimizeSpeed;
-   image-rendering: -o-crisp-edges;
-   image-rendering: pixelated;
-   image-rendering: optimize-contrast;
-   inset: 0;
-   position: absolute
+ .UiRequests .UiRequestContainer.UiRequestContainer-exit {
+   opacity: 1;
+   pointer-events: none;
+   transform: translateX(0)
```

#### 201. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9355-L9356` → after: `L9181-L9185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9181-L9185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9181-L9185) · [Before (L9355-L9356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9355-L9356)

```diff
- .LuckySkinBlock .LuckySkinBlockFace.LuckySkinBlockFront {
-   transform: translateZ(.5em)
+ .UiRequests .UiRequestContainer.UiRequestContainer-exit-active {
+   opacity: 0;
+   pointer-events: none;
+   transform: translateX(1.5rem);
+   transition: opacity .2s ease-in, transform .2s ease-in
```

#### 202. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9359-L9361` → after: `L9188-L9190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9188-L9190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9188-L9190) · [Before (L9359-L9361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9359-L9361)

```diff
- .LuckySkinBlock .LuckySkinBlockFace.LuckySkinBlockSide {
-   filter: brightness(.8);
-   transform: rotateY(90deg) translateZ(.5em)
+ .UiRequests .UiRequestContainer.RewardedAdUiRequestContainer {
+   animation: shake 3s infinite;
+   animation-delay: 6s
```

#### 203. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9364-L9366` → after: `L9193-L9195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9193-L9195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9193-L9195) · [Before (L9364-L9366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9364-L9366)

```diff
- .LuckySkinBlock .LuckySkinBlockFace.LuckySkinBlockTop {
-   transform: rotateX(90deg) translateZ(.5em);
-   transition: transform .45s ease-out, opacity .45s ease-in
+ .UiRequests .UiRequestContainer.RewardedAdUiRequestContainer .UiRequest .UiRequestInner {
+   --boxEdgeColour: #ffb914;
+   isolation: isolate
```

#### 204. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9369-L9371` → after: `L9198-L9206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9198-L9206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9198-L9206) · [Before (L9369-L9371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9369-L9371)

```diff
- .LuckySkinBlock.LuckySkinBlockOpen .LuckySkinBlockFace.LuckySkinBlockTop {
-   opacity: 0;
-   transform: translateY(-.9em) rotateX(90deg) rotateY(-35deg) translateZ(.5em)
+ .UiRequests .UiRequestContainer.RewardedAdUiRequestContainer .UiRequest .UiRequestInner:before {
+   animation: shine 4s linear infinite;
+   background: linear-gradient(110deg, #2e3a66, #2e3a66 2rem, #394980 0, #394980 4rem, #2e3a66 0, #2e3a66);
+   background-position: -4rem 0;
+   background-size: calc(200% + 4rem) 100%;
+   content: "";
+   inset: var(--boxRimWidth);
+   position: absolute;
+   z-index: -1
```

#### 205. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9374-L9376` → after: `L9209-L9211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9209-L9211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9209-L9211) · [Before (L9374-L9376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9374-L9376)

```diff
- @media(prefers-reduced-motion:reduce) {
-   .LuckySkinBlock .LuckySkinBlockFace.LuckySkinBlockTop {
-     transition: opacity .2s linear
+ @keyframes shine {
+   0% {
+     background-position: -4rem 0
```

#### 206. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9379-L9380` → after: `L9214-L9215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9214-L9215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9214-L9215) · [Before (L9379-L9380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9379-L9380)

```diff
-   .LuckySkinBlock.LuckySkinBlockOpen .LuckySkinBlockFace.LuckySkinBlockTop {
-     transform: rotateX(90deg) translateZ(.5em)
+   12.5% {
+     background-position: -100% 0
```

#### 207. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9393-L9395` → after: `L9218-L9220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9218-L9220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9218-L9220) · [Before (L9393-L9395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9393-L9395)

```diff
- .NewPlayerDealChip svg {
-   height: .85em;
-   width: .85em
+   to {
+     background-position: -100% 0
+   }
```

#### 208. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9398-L9401` → after: `L9223-L9228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9223-L9228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9223-L9228) · [Before (L9398-L9401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9398-L9401)

```diff
- .NewPlayerDealChip.NewPlayerDealChipPill {
-   --boxBackground: #171d33;
-   color: #ffce5b;
-   padding: .1rem .45rem
+ .UiRequests .UiRequestContainer .UiRequest {
+   animation-duration: .25s;
+   animation-fill-mode: backwards;
+   animation-iteration-count: 1;
+   animation-name: topRightStackIn;
+   animation-timing-function: cubic-bezier(.2, .8, .2, 1)
```

#### 209. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9404-L9407` → after: `L9231-L9238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9231-L9238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9231-L9238) · [Before (L9404-L9407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9404-L9407)

```diff
- .NewPlayerDealChip.NewPlayerDealChipInButton {
-   -webkit-text-fill-color: currentColor;
-   color: #ffce5b;
-   font-size: max(.8rem, 10px)
+ .UiRequests .UiRequestContainer .UiRequest .UiRequestInner {
+   align-items: center;
+   display: flex;
+   gap: .5rem;
+   justify-content: flex-start;
+   overflow: hidden;
+   padding: .5rem 1rem .5rem .5rem;
+   position: relative
```

#### 210. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9410-L9414` → after: `L9241-L9252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9241-L9252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9241-L9252) · [Before (L9410-L9414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9410-L9414)

```diff
- .NewPlayerDealChip.NewPlayerDealChipTag {
-   --boxBackground: #ffb914;
-   color: #171d33;
-   padding: .05rem .35rem;
-   text-shadow: none
+ .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestOverlay {
+   align-items: center;
+   display: flex;
+   gap: 1rem;
+   height: 100%;
+   justify-content: center;
+   left: 0;
+   pointer-events: none;
+   position: absolute;
+   top: 0;
+   width: 100%;
+   z-index: 2
```

#### 211. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9417-L9419` → after: `L9255-L9256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9255-L9256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9255-L9256) · [Before (L9417-L9419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9417-L9419)

```diff
- .CountdownTime {
-   display: inline-flex;
-   justify-content: flex-start
+ .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestOverlay.UiRequestOverlayDefault {
+   background-color: transparent
```

#### 212. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9422-L9424` → after: `L9259-L9261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9259-L9261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9259-L9261) · [Before (L9422-L9424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9422-L9424)

```diff
- .CountdownTime .CountdownTimePart {
-   background-color: rgba(0, 0, 0, .2);
-   padding: 0 .1rem
+ .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestOverlay.UiRequestOverlayLoading {
+   background-color: rgba(46, 58, 102, .9);
+   font-size: 2rem
```

#### 213. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9427-L9430` → after: `L9264-L9265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9264-L9265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9264-L9265) · [Before (L9427-L9430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9427-L9430)

```diff
- .DaysClockCountdown {
-   font-feature-settings: "tnum";
-   font-variant-numeric: tabular-nums;
-   white-space: nowrap
+ .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestOverlay.UiRequestOverlaySuccess {
+   background-color: rgba(46, 58, 102, .9)
```

#### 214. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9433-L9436` → after: `L9268-L9270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9268-L9270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9268-L9270) · [Before (L9433-L9436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9433-L9436)

```diff
- .StoreWallet {
-   align-items: center;
-   display: flex;
-   gap: .6rem
+ .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestOverlay.UiRequestOverlaySuccess .UiRequestSuccessOverlayIcon {
+   font-size: 2rem;
+   position: relative
```

#### 215. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9439-L9440` → after: `L9273-L9275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9273-L9275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9273-L9275) · [Before (L9439-L9440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9439-L9440)

```diff
- .StoreWallet .PremiumCurrencyAmountBalance {
-   font-size: 1.6rem
+ .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestOverlay.UiRequestOverlaySuccess .UiRequestSuccessOverlayText {
+   font-size: 1.3rem;
+   font-weight: 700
```

#### 216. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9443` → after: `L9278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9278) · [Before (L9443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9443)

```diff
- .StoreWallet .StoreWalletPlusContainer {
+ .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestLeft {
```

#### 217. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9447` → after: `L9281-L9282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9281-L9282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9281-L9282) · [Before (L9447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9447)

```diff
-   height: 1.6rem;
+   font-size: 3rem;
+   height: 5rem;
```

#### 218. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9449-L9463` → after: `L9284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9284) · [Before (L9449-L9463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9449-L9463)

```diff
-   width: 1.6rem
- }
- 
- .StoreWallet .StoreWalletPlusContainer .StoreWalletPlus {
-   color: #fff;
-   font-size: 1.2rem
- }
- 
- .BlueButton.JoinDiscordWorldButton {
-   text-shadow: -1px -1px 0 #2e3a66, -1px 0 0 #2e3a66, -1px 1px 0 #2e3a66, 0 -1px 0 #2e3a66, 0 0 0 #2e3a66, 0 1px 0 #2e3a66, 1px -1px 0 #2e3a66, 1px 0 0 #2e3a66, 1px 1px 0 #2e3a66
- }
- 
- .BlueButton.JoinDiscordWorldButton .svg-inline--fa,
- .BlueButton.JoinDiscordWorldButton.svg-inline--fa {
-   paint-order: stroke fill
+   width: 5rem
```

#### 219. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9466-L9471` → after: `L9287-L9291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9287-L9291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9287-L9291) · [Before (L9466-L9471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9466-L9471)

```diff
- .BlueButton.JoinDiscordWorldButton .svg-inline--fa path:only-of-type,
- .BlueButton.JoinDiscordWorldButton.svg-inline--fa path:only-of-type {
-   stroke: #2e3a66;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+ .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestRight {
+   align-items: stretch;
+   display: flex;
+   flex-direction: column;
+   gap: .5rem
```

#### 220. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9474-L9479` → after: `L9294-L9298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9294-L9298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9294-L9298) · [Before (L9474-L9479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9474-L9479)

```diff
- .BlueButton.JoinDiscordWorldButton {
-   --boxBackground: #5865f2;
-   --boxRimColour: #707bf4;
-   --boxStripColour: #404ff0;
-   --buttonTextColour: #fff;
-   --buttonTextBorderColour: #2e3a66
+ .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestRight .UiRequestText {
+   font-size: 1.3rem;
+   font-weight: 700;
+   margin-right: auto;
+   padding: .25rem 1.25rem .25rem .4rem
```

#### 221. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9482-L9483` → after: `L9301-L9302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9301-L9302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9301-L9302) · [Before (L9482-L9483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9482-L9483)

```diff
- .BlueButton.JoinDiscordWorldButton .ButtonBody {
-   align-items: baseline;
+ .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestRight .UiRequestButtonList {
+   align-items: center;
```

#### 222. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9485-L9489` → after: `L9304-L9305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9304-L9305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9304-L9305) · [Before (L9485-L9489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9485-L9489)

```diff
-   justify-content: center;
-   overflow-x: hidden;
-   padding: 0 .5rem;
-   text-overflow: ellipsis;
-   white-space: nowrap
+   gap: .5rem;
+   justify-content: center
```

#### 223. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9492-L9497` → after: `L9308-L9311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9308-L9311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9308-L9311) · [Before (L9492-L9497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9492-L9497)

```diff
- .BlueButton.JoinDiscordWorldButton.DisabledNewButton {
-   --boxBackground: #a4a4a4;
-   --boxRimColour: #d2d2d2;
-   --boxStripColour: #838383;
-   --buttonTextColour: #313131;
-   --buttonTextBorderColour: transparent
+ .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestRight .UiRequestButtonList .UiRequestButton {
+   flex-grow: 1;
+   font-size: 1rem;
+   font-weight: 700
```

#### 224. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9500` → after: `L9314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9314) · [Before (L9500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9500)

```diff
- .BlueButton.JoinDiscordWorldButton .DiscordGuildContainer {
+ .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestRight .UiRequestButtonList .UiRequestButton .ButtonBody {
```

#### 225. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9503` → after: `L9317-L9318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9317-L9318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9317-L9318) · [Before (L9503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9503)

```diff
-   opacity: .6
+   gap: 1rem;
+   justify-content: center
```

#### 226. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9506-L9510` → after: `L9321-L9322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9321-L9322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9321-L9322) · [Before (L9506-L9510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9506-L9510)

```diff
- .BlueButton.JoinDiscordWorldButton .DiscordGuildContainer .DiscordGuild {
-   max-width: 10rem;
-   overflow-x: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
+ .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestRight .UiRequestButtonList .UiRequestButton .KeyboardButtonRepresentation {
+   font-size: .8rem
```

#### 227. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9513-L9517` → after: `L9325-L9327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9325-L9327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9325-L9327) · [Before (L9513-L9517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9513-L9517)

```diff
- @keyframes storeSearchPulse {
- 
-   0%,
-   to {
-     box-shadow: 0 0 0 .3rem rgba(243, 138, 182, .25)
+ @keyframes chestShake {
+   0% {
+     transform: translateX(-50%) rotate(6deg)
```

#### 228. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9520-L9521` → after: `L9330-L9331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9330-L9331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9330-L9331) · [Before (L9520-L9521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9520-L9521)

```diff
-   50% {
-     box-shadow: 0 0 0 .7rem rgba(243, 138, 182, .45)
+   25% {
+     transform: translateX(-50%) rotate(-4deg)
```

#### 229. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9525-L9528` → after: `L9334-L9335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9334-L9335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9334-L9335) · [Before (L9525-L9528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9525-L9528)

```diff
- @keyframes storeNoticePop {
-   0% {
-     opacity: 0;
-     transform: scale(.9)
+   50% {
+     transform: translateX(-50%) rotate(6deg)
```

#### 230. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9531-L9533` → after: `L9338-L9339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9338-L9339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9338-L9339) · [Before (L9531-L9533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9531-L9533)

```diff
-   60% {
-     opacity: 1;
-     transform: scale(1.03)
+   75% {
+     transform: translateX(-50%) rotate(-4deg)
```

#### 231. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9537` → after: `L9343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9343) · [Before (L9537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9537)

```diff
-     transform: scale(1)
+     transform: translateX(-50%) rotate(0)
```

#### 232. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9541-L9545` → after: `L9347-L9351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9347-L9351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9347-L9351) · [Before (L9541-L9545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9541-L9545)

```diff
- .Store {
-   --storeGap: 1rem;
-   --storePad: 1.2rem;
-   align-items: center
- }
+ @keyframes pop {
+   0% {
+     bottom: 0;
+     opacity: 0
+   }
```

#### 233. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9547-L9548` → after: `L9353-L9356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9353-L9356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9353-L9356) · [Before (L9547-L9548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9547-L9548)

```diff
- .Store.StoreGift {
-   background: radial-gradient(circle at 100% 0, rgba(243, 138, 182, .16), transparent 45%)
+   to {
+     bottom: 1.5rem;
+     opacity: 0
+   }
```

#### 234. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9551-L9563` → after: `L9359-L9360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9359-L9360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9359-L9360) · [Before (L9551-L9563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9551-L9563)

```diff
- .Store .StoreScroller {
-   box-sizing: border-box;
-   contain: size;
-   display: flex;
-   flex: 1 1;
-   flex-direction: column;
-   gap: var(--storeGap);
-   max-width: 130rem;
-   min-height: 0;
-   overflow-x: hidden;
-   overflow-y: auto;
-   padding: var(--storePad) calc(var(--storePad)*1.5);
-   padding-bottom: calc(var(--storePad) + var(--notchBottom));
+ .ChestContainer {
+   height: 5.5rem;
```

#### 235. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9565-L9566` → after: `L9362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9362) · [Before (L9565-L9566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9565-L9566)

```diff
-   scroll-padding-bottom: var(--notchBottom);
-   width: 100%
+   width: 5rem
```

#### 236. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9569-L9575` → after: `L9365-L9378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9365-L9378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9365-L9378) · [Before (L9569-L9575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9569-L9575)

```diff
- .Store .StoreSubscribe {
-   align-items: flex-start;
-   display: flex;
-   flex-direction: column;
-   flex-shrink: 0;
-   gap: .5rem;
-   max-width: 100%
+ .ChestContainer .ChestImage {
+   -ms-interpolation-mode: nearest-neighbor;
+   animation: chestShake .4s 3;
+   bottom: 0;
+   image-rendering: optimizeSpeed;
+   image-rendering: -o-crisp-edges;
+   image-rendering: pixelated;
+   image-rendering: optimize-contrast;
+   left: 50%;
+   position: absolute;
+   transform: translateX(-50%);
+   transform-origin: center center;
+   transition: width .2s;
+   width: 4rem
```

#### 237. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9578-L9579` → after: `L9381-L9382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9381-L9382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9381-L9382) · [Before (L9578-L9579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9578-L9579)

```diff
- .Store .StoreSubscribe .StoreCta {
-   align-self: stretch
+ .ChestContainer .ChestImage.ChestImageSmall {
+   width: 2.5rem
```

#### 238. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9582-L9583` → after: `L9385-L9397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9385-L9397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9385-L9397) · [Before (L9582-L9583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9582-L9583)

```diff
- .Store .StoreSubscribe .StoreCta .NewButton {
-   width: 100%
+ .ChestContainer .ChestShine {
+   animation-delay: .2s;
+   animation-duration: .2s;
+   animation-fill-mode: backwards;
+   animation-iteration-count: 1;
+   animation-name: fadeInScaleUp;
+   bottom: 1rem;
+   clip-path: polygon(0 0, 100% 0, 70% 100%, 30% 100%);
+   height: 2.5rem;
+   isolation: isolate;
+   left: calc(50% - 1.9rem);
+   position: absolute;
+   width: 3.8rem
```

#### 239. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9586-L9587` → after: `L9400-L9406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9400-L9406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9400-L9406) · [Before (L9586-L9587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9586-L9587)

```diff
- .Store .StoreSubscribe .StoreSubscribeCta {
-   position: relative
+ .ChestContainer .ChestShine .ChestShineBackground {
+   background: linear-gradient(0, rgba(255, 185, 20, .8), rgba(255, 185, 20, 0));
+   bottom: 0;
+   height: 100%;
+   left: 0;
+   position: absolute;
+   width: 100%
```

#### 240. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9590-L9596` → after: `L9409-L9415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9409-L9415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9409-L9415) · [Before (L9590-L9596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9590-L9596)

```diff
- .Store .StoreSubscribe .StoreSubscribeSave {
-   background-color: #1dd06d;
-   color: #171d33;
-   font-size: .8rem;
-   font-weight: 800;
-   padding: .1rem .6rem;
-   pointer-events: none;
+ .ChestContainer .RewardItemsContainer {
+   align-items: center;
+   display: flex;
+   gap: .4rem;
+   height: 3rem;
+   justify-content: center;
+   left: 0;
```

#### 241. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9601-L9603` → after: `L9418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9418) · [Before (L9601-L9603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9601-L9603)

```diff
-   transform: translate(.4rem, -50%);
-   white-space: nowrap;
-   z-index: 1
+   width: 100%
```

#### 242. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9606-L9610` → after: `L9421-L9426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9421-L9426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9421-L9426) · [Before (L9606-L9610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9606-L9610)

```diff
- .StoreBarControls {
-   align-items: center;
-   display: flex;
-   flex: 1 1;
-   min-width: 0
+ .ChestContainer .RewardItemsContainer .RewardItem {
+   font-size: 1.5rem;
+   height: 100%;
+   position: relative;
+   transform-origin: center bottom;
+   width: 0
```

#### 243. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9613-L9620` → after: `L9429-L9431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9429-L9431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9429-L9431) · [Before (L9613-L9620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9613-L9620)

```diff
- .StoreBarControls .StoreRecipientStrip,
- .StoreBarControls.StoreCompact .StoreRecipientStrip {
-   --stripPad: 0rem;
-   --stripBorder: 0rem;
-   --stripHeight: 4rem;
-   background-color: transparent;
-   flex: 1 1;
-   min-width: 0
+ .ChestContainer .RewardItemsContainer .RewardItem.RewardItemShow .TextFromServer {
+   bottom: .25rem;
+   opacity: 1
```

#### 244. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9623-L9636` → after: `L9434-L9440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9434-L9440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9434-L9440) · [Before (L9623-L9636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9623-L9636)

```diff
- .StoreRecipientStrip {
-   --stripPad: 0.4rem;
-   --stripHeight: 4.4rem;
-   --stripBorder: 0.2rem;
-   align-items: center;
-   background-color: #222c4d;
-   border: var(--stripBorder) solid #3c4b68;
-   box-sizing: border-box;
-   display: flex;
-   flex-shrink: 0;
-   gap: .8rem;
-   height: var(--stripHeight);
-   padding: var(--stripPad);
-   position: relative
+ .ChestContainer .RewardItemsContainer .RewardItem .TextFromServer {
+   bottom: -1rem;
+   opacity: 0;
+   position: absolute;
+   transform: translateX(-50%);
+   transition: opacity .4s, bottom .4s;
+   transition-delay: .2s
```

#### 245. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9639-L9645` → after: `L9443-L9445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9443-L9445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9443-L9445) · [Before (L9639-L9645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9639-L9645)

```diff
- .StoreRecipientStrip .StoreRecipientLabel {
-   color: #d2d2d2;
-   flex-shrink: 0;
-   font-size: 1.4rem;
-   font-weight: 800;
-   padding-left: .4rem;
-   white-space: nowrap
+ .SaveProgressPopup .SaveProgressValue .SaveProgressHeader {
+   display: flex;
+   justify-content: center
```

#### 246. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9648-L9650` → after: `L9448-L9457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9448-L9457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9448-L9457) · [Before (L9648-L9650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9648-L9650)

```diff
- .StoreRecipientStrip.StoreRecipientStripDisabled {
-   opacity: .6;
-   pointer-events: none
+ .SaveProgressPopup .SaveProgressValue .SaveProgressBadge {
+   align-items: center;
+   background-color: rgba(255, 185, 20, .15);
+   color: #ffb914;
+   display: flex;
+   font-size: 2.6rem;
+   height: 5rem;
+   justify-content: center;
+   position: relative;
+   width: 5rem
```

#### 247. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9653` → after: `L9460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9460) · [Before (L9653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9653)

```diff
- .StoreRecipientStrip .StoreRecipientRadios {
+ .SaveProgressPopup .SaveProgressValue .SaveProgressBadge .SaveProgressBadgeCheck {
```

#### 248. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9656-L9659` → after: `L9468-L9473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9468-L9473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9468-L9473) · [Before (L9656-L9659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9656-L9659)

```diff
-   flex: 1 1;
-   gap: .8rem;
-   height: 100%;
-   min-width: 0
+   font-size: 1.1rem;
+   height: 2rem;
+   justify-content: center;
+   position: absolute;
+   right: -.6rem;
+   width: 2rem
```

#### 249. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9662-L9663` → after: `L9476-L9480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9476-L9480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9476-L9480) · [Before (L9662-L9663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9662-L9663)

```diff
- .StoreRecipientStrip.StoreRecipientStripNoChips .StoreRecipientRadios {
-   flex: 0 0 auto
+ .SaveProgressPopup .SaveProgressValue .SaveProgressBody {
+   color: #d2d2d2;
+   font-size: 1.05rem;
+   line-height: 1.4;
+   text-align: center
```

#### 250. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9666-L9668` → after: `L9483-L9494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9483-L9494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9483-L9494) · [Before (L9666-L9668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9666-L9668)

```diff
- .StoreRecipientStrip.StoreRecipientStripNoChips .StoreRecipientSearch {
-   flex: 1 1;
-   max-width: 36rem
+ .SaveProgressChip {
+   align-items: stretch;
+   animation-duration: .2s;
+   animation-fill-mode: backwards;
+   animation-iteration-count: 1;
+   animation-name: fadeInScaleUp;
+   display: flex;
+   gap: .3rem;
+   isolation: isolate;
+   justify-content: flex-end;
+   margin-top: .4rem;
+   pointer-events: auto
```

#### 251. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9671-L9672` → after: `L9497-L9500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9497-L9500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9497-L9500) · [Before (L9671-L9672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9671-L9672)

```diff
- .StoreRecipientStrip [role=radio] {
-   cursor: pointer
+ .SaveProgressChip .SaveProgressChipSave {
+   font-size: 1rem;
+   gap: .4rem;
+   padding: .3rem .8rem
```

#### 252. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9675-L9677` → after: `L9503-L9508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9503-L9508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9503-L9508) · [Before (L9675-L9677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9675-L9677)

```diff
- .StoreRecipientStrip [role=radio]:focus-visible {
-   outline: .3rem solid #fff;
-   outline-offset: -.3rem
+ @media(pointer:coarse) {
+   .SaveProgressChip .SaveProgressChipSave {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
```

#### 253. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9680-L9694` → after: `L9511-L9512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9511-L9512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9511-L9512) · [Before (L9680-L9694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9680-L9694)

```diff
- .StoreRecipientStrip .StoreRecipientMe {
-   align-items: center;
-   background-color: rgba(57, 73, 128, .4);
-   border: .2rem solid #3c4b68;
-   box-sizing: border-box;
-   color: #d2d2d2;
-   display: flex;
-   flex-shrink: 0;
-   font-size: 1.6rem;
-   font-weight: 800;
-   gap: .6rem;
-   height: 100%;
-   padding: 0 1.6rem;
-   transition: background-color .15s;
-   white-space: nowrap
+ .SaveProgressChip .SaveProgressChipClose {
+   padding: .3rem .6rem
```

#### 254. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9697-L9699` → after: `L9515-L9519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9515-L9519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9515-L9519) · [Before (L9697-L9699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9697-L9699)

```diff
- @media(hover:hover) {
-   .StoreRecipientStrip .StoreRecipientMe:not(.StoreRecipientChecked):hover {
-     border-color: rgba(255, 185, 20, .6)
+ @media(pointer:coarse) {
+   .SaveProgressChip .SaveProgressChipClose {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
```

#### 255. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9703-L9704` → after: `L9523-L9527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9523-L9527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9523-L9527) · [Before (L9703-L9704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9703-L9704)

```diff
- .StoreRecipientStrip .StoreRecipientMe:not(.StoreRecipientChecked).pad-focused {
-   border-color: rgba(255, 185, 20, .6)
+ .SaveProgressChip.SaveProgressChipOverMenu {
+   position: fixed;
+   right: calc(.6rem + env(safe-area-inset-right, 0px));
+   top: calc(4.5rem + env(safe-area-inset-top, 0px));
+   z-index: 21
```

#### 256. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9707-L9710` → after: `L9530-L9531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9530-L9531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9530-L9531) · [Before (L9707-L9710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9707-L9710)

```diff
- @media(hover:none) {
-   .StoreRecipientStrip .StoreRecipientMe:not(.StoreRecipientChecked):active {
-     border-color: rgba(255, 185, 20, .6)
-   }
+ .InGamePromptLuckySkinBlock {
+   font-size: 1.3rem
```

#### 257. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9713-L9715` → after: `L9534-L9535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9534-L9535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9534-L9535) · [Before (L9713-L9715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9713-L9715)

```diff
- .StoreRecipientStrip .StoreRecipientMe.StoreRecipientChecked {
-   border-color: #ffb914;
-   color: #ffb914
+ .InGamePromptHint {
+   color: #d2d2d2
```

#### 258. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9718-L9731` → after: `L9538-L9543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9538-L9543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9538-L9543) · [Before (L9718-L9731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9718-L9731)

```diff
- .StoreRecipientStrip .StoreRecipientChips {
-   --headRoom: 0.8rem;
-   --scrollbarRoom: 0.6rem;
-   display: flex;
-   flex: 1 1;
-   gap: 0 .6rem;
-   height: calc(100% + var(--scrollbarRoom));
-   margin: calc(var(--headRoom)*-1) 0 calc(var(--scrollbarRoom)*-1);
-   min-width: 0;
-   overflow-x: auto;
-   overflow-y: hidden;
-   padding-top: var(--headRoom);
-   scrollbar-color: #3c4b68 transparent;
-   scrollbar-width: thin
+ .CosmeticPackGrantedIcon {
+   font-size: 1rem;
+   height: 3.9rem;
+   overflow: hidden;
+   position: relative;
+   width: 3.9rem
```

#### 259. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9734-L9736` → after: `L9546-L9547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9546-L9547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9546-L9547) · [Before (L9734-L9736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9734-L9736)

```diff
- .StoreRecipientStrip .StoreRecipientChips::-webkit-scrollbar {
-   height: 6px;
-   width: 6px
+ .UpdateLogPopupOuter {
+   z-index: 21
```

#### 260. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9739-L9740` → after: `L9550-L9552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9550-L9552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/main.css#L9550-L9552) · [Before (L9739-L9740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/main.css#L9739-L9740)

```diff
- .StoreRecipientStrip .StoreRecipientChips::-webkit-scrollbar-track {
-   background-color: transparent
+ .UpdateLogPopupOuter .UpdateLogPopup {
+   background: linear-gradient(125deg, #ffb914 25%, #9b39d5 0, #9b39d5 50%, #463bd9 0, #463bd9 75%, #e94646 0, #e94646);
+   padding: .2rem
```
