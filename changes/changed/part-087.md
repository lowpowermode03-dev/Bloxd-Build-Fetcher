# Changed — Bundle Modifications Report (Part 087 / 097)

- **Updated at**: `2026-12-30T02:01 JST`
- **Part**: `87 / 97` (**367** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 086](part-086.md) · [Part 088 →](part-088.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/worldgenWorker.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/chunks/js/worldgenWorker.js` (1293 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032)

#### 1002. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11179` → after: `L11443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11443) · [Before (L11179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11179)

```diff
-           const QZ = Zf.db.prototype;
+           const Bh = qb.N.prototype;
```

#### 1003. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11199-L11200` → after: `L11467-L11468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11467-L11468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11467-L11468) · [Before (L11199-L11200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11199-L11200)

```diff
-           constructor(ZZ, fZ) {
-             this.backend = ZZ, this.tables = fZ, this.registration = void 0, this.registration = new CZ.b(ZZ, (() => ZZ.addFill(fZ.spec)))
+           constructor(hh, bh, Bh, xh, Vh) {
+             this.methods = bh, this.tables = Bh, this.prefabGenerator = xh, this.caveFreeCentre = Vh, this.registration = void 0, this.prefabs = void 0, this.isWasteland = void 0, this.prefabs = null === Bh.spec.overlays ? null : new Hx(hh, bh, xh), this.isWasteland = Bh.spec.sb. … [truncated]
```

#### 1004. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11202` → after: `L11470-L11484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11470-L11484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11470-L11484) · [Before (L11202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11202)

```diff
-           base(ZZ, fZ, QZ, aZ, sZ, GZ, yZ, rZ, NZ, gZ) {
+           idNow() {
+             return this.registration.idNow()
+           }
+           get isWhole() {
+             return null !== this.prefabs
+           }
+           prefabValues(hh, bh, Bh, xh) {
+             var Vh, kh;
+             return null !== (Vh = null === (kh = this.prefabs) || void 0 === kh ? void 0 : kh.columnValues(hh, bh, Bh, xh)) && void 0 !== Vh ? Vh : null
+           }
+           out() {
+             return this.methods.fillOut()
+           }
+           fill(hh, bh, Bh, xh, Vh) {
+             var kh;
```

#### 1005. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11204-L11237` → after: `L11486-L11588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11486-L11588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11486-L11588) · [Before (L11204-L11237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11204-L11237)

```diff
-             if (!(IZ instanceof Uint16Array) || 32768 !== IZ.length || 0 !== ZZ.offset || 1024 !== ZZ.stride[0] || 32 !== ZZ.stride[1] || 1 !== ZZ.stride[2] || (0 | fZ) !== fZ || (0 | QZ) !== QZ || (0 | aZ) !== aZ) return !1;
-             if (function(ZZ, fZ) {
-                 return ZZ > fZ.maxTerrainHeight + 1 && !(pZ.u.bedrockLevel >= ZZ && pZ.u.bedrockLevel < ZZ + 32)
-               }(QZ, gZ)) return !1;
-             const KZ = this.backend,
-               vZ = this.registration.idNow();
-             let uZ = KZ.fillBase(vZ, fZ, QZ, aZ);
-             if (uZ === CZ.f) {
-               const ZZ = function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
-                 var NZ, gZ;
-                 if (16 !== GZ.numCaveTypes || 32 !== GZ.IC || GZ.caveTypeToBlockIds !== ZZ.caveTypeToBlockIds || GZ.caveTypePrioritization !== ZZ.caveTypePrioritization || !(pZ instanceof Int32Array) || !(rZ.banks instanceof Int32Array) || !(rZ.flora instanceof Int32Array)) retur … [truncated]
-                 const IZ = null !== (NZ = null === (gZ = aZ.int16DataAt) || void 0 === gZ ? void 0 : gZ.call(aZ, fZ, QZ)) && void 0 !== NZ ? NZ : null,
-                   CZ = sZ.biomeIds.int16DataAt(fZ, QZ),
-                   KZ = sZ.stoneTypeIds.int16DataAt(fZ, QZ),
-                   vZ = GZ.int16DataAt(fZ, QZ);
-                 if (null === IZ || null === CZ || null === KZ || null === vZ) return null;
- ... (18 more removed lines; see GitHub link above)
+             if (this.isWasteland || !(Oh instanceof Uint16Array) || 32768 !== Oh.length || 0 !== hh.offset || 1024 !== hh.stride[0] || 32 !== hh.stride[1] || 1 !== hh.stride[2] || !Xx(bh, Bh, xh)) return "none";
+             const {
+               methods: vh
+             } = this, Zh = this.registration.idNow(), Rh = this.caveFreeCentre(bh, xh);
+             let nh = vh.fillChunk(Zh, bh, Bh, xh, Rh);
+             if (nh === Wh.t) {
+               const hh = this.prefabValues(bh, xh, Vh.chunkPrefabs, Vh.fixedPointPrefabsForChunk),
+                 kh = function(hh, bh, Bh, xh, Vh) {
+                   var kh, Oh;
+                   const {
+                     heightmapVals: vh,
+                     biomeInfos: Zh,
+                     caveHeightmapVals: Rh,
+                     chunkOres: nh,
+                     caveDecorations: oh,
+                     surface: Wh,
+ ... (87 more added lines; see GitHub link above)
```

#### 1006. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11239` → after: `L11590-L11597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11590-L11597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11590-L11597) · [Before (L11239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11239)

```diff
-             return uZ === CZ.c && (IZ.set(KZ.fillOut()), !0)
+             const Wh = [];
+             for (let bh = 0; bh < vh; bh++) {
+               const Bh = wx(kh.spawnerBlockLocations[bh].mobTypeDistribution, hh[Vh + lx + Oh + bh]);
+               if (void 0 === Bh) return null;
+               Wh.push(Bh)
+             }
+             const Th = FB(kh, hh[Vh + 1], hh[Vh + 2], Rh, nh);
+             xh.push(Bh.prefabAtPoint(Th, Rh, nh, hh[Vh + 5], oh, Wh)), Vh = Zh
```

#### 1007. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11251` → after: `L11637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11637) · [Before (L11251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11251)

```diff
-           constructor(ZZ, fZ, QZ, sZ, pZ, yZ, rZ, NZ, gZ, KZ) {
+           constructor(hh, bh, Bh, Vh, Oh, vh, Zh, Rh, nh, Th, Hh) {
```

#### 1008. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11253` → after: `L11639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11639) · [Before (L11253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11253)

```diff
-             if (this.IC = ZZ, this.hashChunkContents = gZ, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSe … [truncated]
+             if (this.KW = hh, this.hashChunkContents = nh, this.ub = Hh, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0 … [truncated]
```

#### 1009. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11255` → after: `L11641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11641) · [Before (L11255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11255)

```diff
-               Ka = new IZ.d("chunk columns", ZZ, 4e4)
+               Qx = new oh.b("chunk columns", hh, 4e4)
```

#### 1010. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11257-L11258` → after: `L11643-L11644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11643-L11644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11643-L11644) · [Before (L11257-L11258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11257-L11258)

```diff
-             this.chunkColumnInfos = Ka.partition(), this.cactusIds = new Set([fZ.Cactus.id, fZ["Fat Cactus"].id]), this.caveGenerator = new hZ(sZ, ZZ, fZ, null !== (vZ = null === rZ || void 0 === rZ ? void 0 : rZ.Fa.Ra) && void 0 !== vZ ? vZ : "Lava");
-             const AZ = new Vf(fZ, sZ, ZZ, null !== (uZ = null === rZ || void 0 === rZ ? void 0 : rZ.qs) && void 0 !== uZ ? uZ : [...kf, ...null !== (qZ = null === NZ || void 0 === NZ ? void 0 : NZ.Ls) && void 0 !== qZ ? qZ : []]),
+             this.chunkColumnInfos = Qx.partition(), this.cactusIds = new Set([bh.Cactus.id, bh["Fat Cactus"].id]), this.caveGenerator = new Kh(Vh, hh, bh, null !== (th = null === Zh || void 0 === Zh ? void 0 : Zh.mb.lb) && void 0 !== th ? th : "Lava");
+             const Qh = new Yb(bh, Vh, hh, null !== (fh = null === Zh || void 0 === Zh ? void 0 : Zh.eb) && void 0 !== fh ? fh : [...ib, ...null !== (Xh = null === Rh || void 0 === Rh ? void 0 : Rh.Eb) && void 0 !== Xh ? Xh : []]),
```

#### 1011. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11260` → after: `L11646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11646) · [Before (L11260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11260)

```diff
-                 IC: ZZ,
+                 KW: hh,
```

#### 1012. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11268-L11271` → after: `L11654-L11657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11654-L11657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11654-L11657) · [Before (L11268-L11271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11268-L11271)

```diff
-               SZ = null !== (zZ = null === rZ || void 0 === rZ ? void 0 : rZ.Ns) && void 0 !== zZ ? zZ : null,
-               LZ = null !== (oZ = null === NZ || void 0 === NZ ? void 0 : NZ.buildBiomes) && void 0 !== oZ ? oZ : null,
-               eZ = null !== SZ ? (0, ff.g)(SZ, WZ) : null !== LZ ? this.buildTerrainBiomes(LZ, WZ) : (0, ff.i)(WZ);
-             this.biomeSelector = new ff.e(this, AZ, sZ, ZZ, fZ, eZ), this.treeGenerator = new xQ(this, this.biomeSelector, ZZ, sZ, fZ), this.fixedPointPrefabTracker = new BZ.b(yZ, ZZ), this.prefabGenerator = new UQ({
+               ph = null !== (mh = null === Zh || void 0 === Zh ? void 0 : Zh.sb) && void 0 !== mh ? mh : null,
+               dh = null !== (wh = null === Rh || void 0 === Rh ? void 0 : Rh.buildBiomes) && void 0 !== wh ? wh : null,
+               Ih = null !== ph ? (0, bb.e)(ph, Lh) : null !== dh ? this.buildTerrainBiomes(dh, Lh) : (0, bb.g)(Lh);
+             this.biomeSelector = new bb.c(this, Qh, Vh, hh, bh, Ih), this.treeGenerator = new GB(this, this.biomeSelector, hh, Vh, bh), this.fixedPointPrefabTracker = new uh.e(vh, hh), this.prefabGenerator = new aB({
```

#### 1013. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11273` → after: `L11659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11659) · [Before (L11273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11273)

```diff
-               IC: ZZ,
+               KW: hh,
```

#### 1014. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11277` → after: `L11663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11663) · [Before (L11277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11277)

```diff
-                 [GZ.m.SURFACE]: {
+                 [kh.i.SURFACE]: {
```

#### 1015. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11279` → after: `L11665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11665) · [Before (L11279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11279)

```diff
-                     [GZ.j.MEDIUM]: {
+                     [kh.h.MEDIUM]: {
```

#### 1016. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11282` → after: `L11668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11668) · [Before (L11282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11282)

```diff
-                     [GZ.j.HIGH]: {
+                     [kh.h.HIGH]: {
```

#### 1017. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11285` → after: `L11671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11671) · [Before (L11285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11285)

```diff
-                     [GZ.j.VERY_HIGH]: {
+                     [kh.h.VERY_HIGH]: {
```

#### 1018. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11290` → after: `L11676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11676) · [Before (L11290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11290)

```diff
-                 [GZ.m.UNDERGROUND]: {
+                 [kh.i.UNDERGROUND]: {
```

#### 1019. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11292` → after: `L11678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11678) · [Before (L11292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11292)

```diff
-                     [GZ.j.MEDIUM]: {
+                     [kh.h.MEDIUM]: {
```

#### 1020. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11295-L11296` → after: `L11681-L11682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11681-L11682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11681-L11682) · [Before (L11295-L11296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11295-L11296)

```diff
-                     [GZ.j.HIGH]: null,
-                     [GZ.j.VERY_HIGH]: null
+                     [kh.h.HIGH]: null,
+                     [kh.h.VERY_HIGH]: null
```

#### 1021. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11301` → after: `L11687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11687) · [Before (L11301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11301)

```diff
-             }), this.noWaterHeightmapGenerator = new Qf.h((0, Qf.i)(sZ)), this.heightmapPerturb = new aZ.i([{
+             }), this.noWaterHeightmapGenerator = new rB.e((0, rB.f)(Vh)), this.heightmapPerturb = new xh.l([{
```

#### 1022. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11310` → after: `L11696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11696) · [Before (L11310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11310)

```diff
-             }], `${sZ}HeightmapPerturb`);
+             }], `${Vh}HeightmapPerturb`);
```

#### 1023. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11316-L11317` → after: `L11702-L11703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11702-L11703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11702-L11703) · [Before (L11316-L11317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11316-L11317)

```diff
-             this.waterBodyGenerator = new yf(this.biomeSelector, this.noWaterHeightmapGenerator, sZ, ZZ, MZ, this.needOutsideWaterDist, pZ, null === (nZ = null === rZ || void 0 === rZ ? void 0 : rZ.Oa) || void 0 === nZ || nZ), this.caveDecorationGenerator = new Hf(fZ, ZZ, sZ, nul … [truncated]
-               IC: ZZ,
+             this.waterBodyGenerator = new eb(this.biomeSelector, this.noWaterHeightmapGenerator, Vh, hh, Jh, this.needOutsideWaterDist, Oh, null === (lh = null === Zh || void 0 === Zh ? void 0 : Zh.Kb) || void 0 === lh || lh), this.caveDecorationGenerator = new mb(bh, hh, Vh, nul … [truncated]
+               KW: hh,
```

#### 1024. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11322` → after: `L11708-L11709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11708-L11709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11708-L11709) · [Before (L11322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11322)

```diff
-               heightmapGenerator: (ZZ, fZ) => new Qf.e(ZZ, fZ, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator)
+               heightmapGenerator: (hh, bh, Bh) => new rB.c(hh, bh, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator, Bh),
+               caveFreeCentre: (bh, Bh) => (0, Yx.c)(bh, Bh, hh, this.ub)
```

#### 1025. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11324-L11329` → after: `L11711-L11715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11711-L11715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11711-L11715) · [Before (L11324-L11329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11324-L11329)

```diff
-             const XZ = (0, CZ.W)((() => uf(this)), this.caveGenerator.nativeCaves, (() => wf(this)), (() => aQ(this)));
-             this.nativeColumnTerrain = null === XZ ? null : new Ga(XZ, this.terrainParts), this.nativePlacementLive = null !== (cZ = null === XZ || void 0 === XZ || null === (bZ = XZ.placement) || void 0 === bZ ? void 0 : bZ.live) && void 0 !== cZ ? cZ : null, this.chunkFiller.na … [truncated]
-               const fZ = (0, CZ._)();
-               if (!CZ.q || null === fZ || ! function(ZZ) {
-                   return void 0 !== ZZ.addFill && void 0 !== ZZ.fillColumn && void 0 !== ZZ.fillBase && void 0 !== ZZ.fillOut
-                 }(fZ)) return null;
+             const Sh = (0, Wh.Y)((() => Vx(this)), this.caveGenerator.nativeCaves, (() => sb(this)), (() => Eb(this)));
+             this.nativeColumnTerrain = null === Sh ? null : new bx(Sh, this.terrainParts), this.nativePlacementLive = null !== (ih = null === Sh || void 0 === Sh || null === (Yh = Sh.placement) || void 0 === Yh ? void 0 : Yh.live) && void 0 !== ih ? ih : null, this.chunkFiller.na … [truncated]
+               const xh = (0, Wh.$)(),
+                 Vh = null === xh || void 0 === xh ? void 0 : xh.fill;
+               if (!Wh.w || void 0 === Vh) return null;
```

#### 1026. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11331` → after: `L11717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11717) · [Before (L11331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11331)

```diff
-               return null === QZ ? null : new Na(fZ, QZ)
+               return null === kh ? null : new Kx(xh, Vh, kh, bh, Bh)
```

#### 1027. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11338` → after: `L11724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11724) · [Before (L11338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11338)

```diff
-               if (32 !== ZZ.IC || !Ff(QZ, jQ, ["fillChunk", "fillBaseJs", "addSurfaceBlocks"]) || 32 !== QZ.IC || QZ.biomeSelector !== fZ || !Ff(fZ, ff.e, ["getBiomeFromId"]) || fZ.anyStrata || !Ff(QZ.oreGenerator, Vf, ["addOresToChunk"]) || 32 !== QZ.oreGenerator.IC) return null … [truncated]
+               if (hh.KW !== pb || !Jb(Bh, PB, ["fillChunk", "fillBaseJs", "addSurfaceBlocks"]) || Bh.KW !== pb || Bh.biomeSelector !== bh || !Jb(bh, bb.c, ["getBiomeFromId"]) || !Jb(Bh.oreGenerator, Yb, ["addOresToChunk"]) || Bh.oreGenerator.KW !== pb) return null;
```

#### 1028. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11340` → after: `L11726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11726) · [Before (L11340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11340)

```diff
-               for (const KZ of fZ.Ns) {
+               for (const Th of bh.sb) {
```

#### 1029. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11366` → after: `L11753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11753) · [Before (L11366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11366)

```diff
-                     lg: fZ.spec,
+                     cv: bh.spec,
```

#### 1030. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11380-L11381` → after: `L11767-L11768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11767-L11768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11767-L11768) · [Before (L11380-L11381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11380-L11381)

```diff
-                   Ns: sZ,
-                   Fa: NZ,
+                   sb: Vh,
+                   mb: Rh,
```

#### 1031. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11385` → after: `L11772-L11773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11772-L11773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11772-L11773) · [Before (L11385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11385)

```diff
-                   grass: ya(CZ)
+                   grass: Ib(Wh),
+                   overlays: vx(Bh)
```

#### 1032. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11390` → after: `L11778-L11786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11778-L11786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11778-L11786) · [Before (L11390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11390)

```diff
-             }(this)))
+             }(this)), this.prefabGenerator, this.terrainParts.caveFreeCentre), this.nativeChunks = function(hh, bh, Bh, xh) {
+               var Vh, kh;
+               const Oh = null === (Vh = (0, Wh.$)()) || void 0 === Vh ? void 0 : Vh.chunk,
+                 vh = null !== (kh = null === hh || void 0 === hh ? void 0 : hh.placement) && void 0 !== kh ? kh : null;
+               return void 0 !== Oh && null !== hh && hh.hasSurface && null !== vh && (vh.stages & Wh.D) === Wh.D && null !== bh && bh.isWhole ? new ix(Oh, hh, bh, Bh, vh.live, xh) : null
+             }(Sh, this.chunkFiller.nativeFill, this.terrainParts, this.prefabGenerator)
+           }
+           setCaveFreeStarts(hh) {
+             this.ub = hh, this.mostRecentlyAccessedChunkColumn = null, this.chunkColumnInfos = Qx.partition()
```

#### 1033. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11396` → after: `L11794-L11797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11794-L11797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11794-L11797) · [Before (L11396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11396)

```diff
-               } = this.getChunkInternal(ZZ, fZ, QZ, aZ);
+               } = null !== (Vh = this.nativeChunk(bh, Bh, xh)) && void 0 !== Vh ? Vh : {
+                 blocks: hh.data,
+                 ...this.getChunkInternal(hh, bh, Bh, xh)
+               };
```

#### 1034. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11398` → after: `L11799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11799) · [Before (L11398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11398)

```diff
-                 hash: this.hashChunkContents(ZZ.data, JSON.stringify(sZ)),
+                 hash: this.hashChunkContents(kh, JSON.stringify(Oh)),
```

#### 1035. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11409` → after: `L11810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11810) · [Before (L11409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11409)

```diff
-             const QZ = this.IC,
+             const Bh = this.KW,
```

#### 1036. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11416-L11417` → after: `L11817-L11818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11817-L11818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11817-L11818) · [Before (L11416-L11417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11416-L11417)

```diff
-             const QZ = Math.floor(ZZ / this.IC) * this.IC,
-               aZ = Math.floor(fZ / this.IC) * this.IC,
+             const Bh = Math.floor(hh / this.KW) * this.KW,
+               xh = Math.floor(bh / this.KW) * this.KW,
```

#### 1037. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11427` → after: `L11828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11828) · [Before (L11427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11427)

```diff
-               Ya: gZ,
+               Xb: nh,
```

#### 1038. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11440` → after: `L11841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11841) · [Before (L11440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11440)

```diff
-                 return aZ.minX <= ZZ && ZZ <= aZ.maxX && aZ.minZ <= fZ && fZ <= aZ.maxZ && aZ.Da > gZ
+                 return xh.minX <= hh && hh <= xh.maxX && xh.minZ <= bh && bh <= xh.maxZ && xh.fb > nh
```

#### 1039. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11456` → after: `L11857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11857) · [Before (L11456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11456)

```diff
-               if ((null !== (sZ = aZ.get(GZ.key)) && void 0 !== sZ ? sZ : GZ) !== GZ) throw new Error(`A world-gen terrain built two biomes keyed "${GZ.key}"`);
+               if ((null !== (Vh = xh.get(kh.key)) && void 0 !== Vh ? Vh : kh) !== kh) throw new Error(`A world-gen terrain built two biomes keyed "${kh.key}"`);
```

#### 1040. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11466-L11467` → after: `L11867-L11868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11867-L11868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11867-L11868) · [Before (L11466-L11467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11466-L11467)

```diff
-               const ZZ = `${Math.floor(rZ.x/this.IC)}|${Math.floor(rZ.z/this.IC)}`,
-                 fZ = null !== (pZ = GZ.get(ZZ)) && void 0 !== pZ ? pZ : [];
+               const hh = `${Math.floor(Zh.x/this.KW)}|${Math.floor(Zh.z/this.KW)}`,
+                 bh = null !== (Oh = kh.get(hh)) && void 0 !== Oh ? Oh : [];
```

#### 1041. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11472-L11473` → after: `L11873-L11874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11873-L11874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11873-L11874) · [Before (L11472-L11473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11472-L11473)

```diff
-               const ZZ = Math.floor(rZ[0].x / this.IC) * this.IC,
-                 fZ = Math.floor(rZ[0].z / this.IC) * this.IC,
+               const hh = Math.floor(Zh[0].x / this.KW) * this.KW,
+                 bh = Math.floor(Zh[0].z / this.KW) * this.KW,
```

#### 1042. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11494` → after: `L11895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11895) · [Before (L11494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11494)

```diff
-                   Ha: NZ.prefab.name
+                   ob: Rh.prefab.name
```

#### 1043. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11501-L11512` → after: `L11905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11905) · [Before (L11501-L11512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11501-L11512)

```diff
-             const {
-               biomeInfos: sZ,
-               heightmapVals: GZ,
-               caveHeightmapVals: pZ,
-               treesForChunk: yZ,
-               chunkPrefabs: rZ,
-               chunkOres: NZ,
-               decodedFixedPointPrefabsForChunk: gZ,
-               caveDecorations: IZ,
-               surface: CZ
-             } = this.getInfoForChunkColumn(fZ, aZ);
-             return this.chunkFiller.fillChunk(ZZ, fZ, QZ, aZ, GZ, yZ, rZ, pZ, NZ, sZ, gZ, IZ, CZ)
+             return this.chunkFiller.fillChunk(hh, bh, Bh, xh, this.getInfoForChunkColumn(bh, xh))
```

#### 1044. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11523` → after: `L11916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11916) · [Before (L11523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11523)

```diff
-                 decodedFixedPointPrefabsForChunk: NZ,
+                 fixedPointPrefabsForChunk: Rh,
```

#### 1045. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11528-L11558` → after: `L11921-L11922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11921-L11922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11921-L11922) · [Before (L11528-L11558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11528-L11558)

```diff
-               KZ = null !== CZ && void 0 !== CZ && CZ.prefabs && null !== this.nativePlacementLive ? function(ZZ, fZ, QZ) {
-                 const aZ = [];
-                 let sZ = 0;
-                 for (; sZ < ZZ.length;) {
-                   if (sZ + Ia > ZZ.length) return null;
-                   const GZ = fZ.prefabs[ZZ[sZ]],
-                     pZ = ZZ[sZ + 6],
-                     yZ = ZZ[sZ + 7],
-                     rZ = sZ + Ia + pZ + yZ;
-                   if (void 0 === GZ || pZ !== GZ.chestLocations.length || yZ !== GZ.spawnerBlockLocations.length || rZ > ZZ.length) return null;
-                   const NZ = GZ.transformationsEnabled ? fZ.rotationValues[ZZ[sZ + 3]] : 0,
-                     gZ = !!GZ.transformationsEnabled && fZ.mirrorValues[ZZ[sZ + 4]];
-                   if (void 0 === NZ || void 0 === gZ) return null;
-                   const IZ = [];
-                   for (let fZ = 0; fZ < pZ; fZ++) {
-                     const QZ = ga(GZ.chestLocations[fZ].qualityDistribution, ZZ[sZ + Ia + fZ]);
- ... (15 more removed lines; see GitHub link above)
+               Th = null !== Wh && void 0 !== Wh && Wh.prefabs && null !== this.nativePlacementLive ? mx(Wh.prefabs, this.nativePlacementLive, this.prefabGenerator) : null,
+               Hh = null !== Th && void 0 !== Th ? Th : this.prefabGenerator.getPrefabsForChunk(hh, bh, nh, vh, oh, Zh, this.biomeSelector),
```

#### 1046. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11571` → after: `L11935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11935) · [Before (L11571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11571)

```diff
-             let qZ = null !== (QZ = null === CZ || void 0 === CZ ? void 0 : CZ.qs) && void 0 !== QZ ? QZ : null;
+             let fh = null !== (Bh = null === Wh || void 0 === Wh ? void 0 : Wh.eb) && void 0 !== Bh ? Bh : null;
```

#### 1047. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11573` → after: `L11937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11937) · [Before (L11573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11573)

```diff
-               qZ = yZ.biome(ZZ + Math.floor(this.IC / 2), fZ + Math.floor(this.IC / 2)).oreGenerator.getOreBlocksForChunk(ZZ, fZ)
+               fh = vh.biome(hh + Math.floor(this.KW / 2), bh + Math.floor(this.KW / 2)).oreGenerator.getOreBlocksForChunk(hh, bh)
```

#### 1048. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11575` → after: `L11939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11939) · [Before (L11575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11575)

```diff
-             const zZ = null !== (aZ = null === CZ || void 0 === CZ ? void 0 : CZ.ma) && void 0 !== aZ ? aZ : this.caveDecorationGenerator.getDecorationsForChunkColumn(ZZ, fZ, gZ, IZ),
+             const Xh = null !== (xh = null === Wh || void 0 === Wh ? void 0 : Wh.Cb) && void 0 !== xh ? xh : this.caveDecorationGenerator.getDecorationsForChunkColumn(hh, bh, nh, oh),
```

#### 1049. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11577` → after: `L11941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11941) · [Before (L11577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11577)

```diff
-               oZ = null !== (sZ = null === CZ || void 0 === CZ ? void 0 : CZ.surface) && void 0 !== sZ ? sZ : this.surfaceGenerator.getInfoForChunkColumn(ZZ, fZ, gZ, IZ, hZ, rZ),
+               mh = null !== (Vh = null === Wh || void 0 === Wh ? void 0 : Wh.surface) && void 0 !== Vh ? Vh : this.surfaceGenerator.getInfoForChunkColumn(hh, bh, nh, oh, Kh, Zh),
```

#### 1050. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11585` → after: `L11949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11949) · [Before (L11585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11585)

```diff
-                 decodedFixedPointPrefabsForChunk: NZ,
+                 fixedPointPrefabsForChunk: Rh,
```

#### 1051. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11593` → after: `L11957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11957) · [Before (L11593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11593)

```diff
-             return null !== (QZ = null === (sZ = this.nativeColumnTerrain) || void 0 === sZ ? void 0 : sZ.make(ZZ, fZ)) && void 0 !== QZ ? QZ : function(ZZ, fZ, QZ) {
+             return null !== (Bh = null === (Vh = this.nativeColumnTerrain) || void 0 === Vh ? void 0 : Vh.make(hh, bh)) && void 0 !== Bh ? Bh : function(hh, bh, Bh) {
```

#### 1052. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11597` → after: `L11961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11961) · [Before (L11597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11597)

```diff
-                   decodedFixedPointPrefabsForChunk: yZ
+                   fixedPointPrefabsForChunk: vh
```

#### 1053. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11599-L11600` → after: `L11963-L11964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11963-L11964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11963-L11964) · [Before (L11599-L11600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11599-L11600)

```diff
-                 rZ = ZZ.heightmapGenerator(sZ, pZ),
-                 NZ = aZ.r.create(ZZ.IC, [fZ, QZ], GZ.d.NumFields, rZ),
+                 Zh = hh.heightmapGenerator(Vh, Oh, hh.caveFreeCentre(bh, Bh)),
+                 Rh = xh.t.create(hh.KW, [bh, Bh], kh.d.NumFields, Zh),
```

#### 1054. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11606` → after: `L11970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11970) · [Before (L11606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11606)

```diff
-                 decodedFixedPointPrefabsForChunk: yZ,
+                 fixedPointPrefabsForChunk: vh,
```

#### 1055. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11615` → after: `L11979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11979) · [Before (L11615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11615)

```diff
-             return aZ.v.create(this.IC, [ZZ, fZ], this.biomeSelector)
+             return xh.w.create(this.KW, [hh, bh], this.biomeSelector)
```

#### 1056. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11619` → after: `L11983-L12157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11983-L12157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11983-L12157) · [Before (L11619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11619)

```diff
-       66892: (ZZ, fZ, QZ) => {
+       66966: (hh, bh, Bh) => {
+         Bh.d(bh, {
+           c: () => Oh,
+           f: () => vh
+         });
+         const xh = 50,
+           Vh = {
+             x: 0,
+             z: 0
+           };
+ 
+         function kh(hh) {
+           return 1e3 * Math.round((hh - 300) / 1e3) + 300
+         }
+ 
+         function Oh(hh, bh, Bh, xh) {
+ ... (159 more added lines; see GitHub link above)
```

#### 1057. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11623-L11624` → after: `L12162-L12163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12162-L12163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12162-L12163) · [Before (L11623-L11624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11623-L11624)

```diff
-           G: () => NZ,
-           J: () => GZ,
+           H: () => vh,
+           K: () => Zh,
```

#### 1058. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11628-L11632` → after: `L12167-L12171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12167-L12171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12167-L12171) · [Before (L11628-L11632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11628-L11632)

```diff
-           Q: () => LZ,
-           U: () => JZ,
-           W: () => WZ,
-           _: () => hZ,
-           b: () => oZ,
+           R: () => Oh,
+           S: () => ph,
+           T: () => Sh,
+           X: () => Qh,
+           Y: () => Ih,
```

#### 1059. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11636-L11638` → after: `L12175-L12179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12175-L12179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12175-L12179) · [Before (L11636-L11638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11636-L11638)

```diff
-           i: () => KZ,
-           m: () => aZ,
-           q: () => CZ,
+           g: () => th,
+           j: () => mh,
+           k: () => fh,
+           l: () => Kh,
+           p: () => Th,
```

#### 1060. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11640` → after: `L12181-L12182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12181-L12182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12181-L12182) · [Before (L11640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11640)

```diff
-           x: () => gZ
+           v: () => xh,
+           w: () => Wh
```

#### 1061. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11649` → after: `L12191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12191) · [Before (L11649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11649)

```diff
-           gZ = rZ,
+           nh = Zh | Rh,
```

#### 1062. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11654` → after: `L12195-L12200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12195-L12200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12195-L12200) · [Before (L11654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11654)

```diff
-           uZ = 2;
+           Hh = 2,
+           th = 4,
+           fh = 5,
+           Xh = 6,
+           Kh = 8,
+           mh = (1 << Kh) - 1;
```

#### 1063. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11675` → after: `L12221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12221) · [Before (L11675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11675)

```diff
-             return this.generation !== this.backend.generation && this.register(), this.id
+             return this.generation !== this.backend.generation.value && this.register(), this.id
```

#### 1064. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11678` → after: `L12224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12224) · [Before (L11678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11678)

```diff
-             const ZZ = this.backend.generation;
+             const hh = this.backend.generation.value;
```

#### 1065. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11694` → after: `L12240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12240) · [Before (L11694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11694)

```diff
-           const sZ = fZ.map(((fZ, QZ) => `${ZZ}${QZ}`)),
+           const Vh = bh.map(((bh, Bh) => `${hh}${Bh}`)),
```

#### 1066. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11731-L11732` → after: `L12277-L12281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12277-L12281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12277-L12281) · [Before (L11731-L11732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11731-L11732)

```diff
-           chunk(ZZ, fZ, QZ) {
-             return this.backend.terrainChunk(this.registration.idNow(), ZZ, fZ, QZ)
+           idNow() {
+             return this.registration.idNow()
+           }
+           chunk(hh, bh, Bh, xh) {
+             return this.backend.terrainChunk(this.registration.idNow(), hh, bh, Bh, xh)
```

#### 1067. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11734-L11735` → after: `L12283-L12284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12283-L12284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12283-L12284) · [Before (L11734-L11735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11734-L11735)

```diff
-           column(ZZ, fZ, QZ, aZ, sZ) {
-             return this.backend.terrainColumn(this.registration.idNow(), ZZ, fZ, QZ, aZ, sZ)
+           column(hh, bh, Bh, xh, Vh, kh) {
+             return this.backend.terrainColumn(this.registration.idNow(), hh, bh, Bh, xh, Vh, kh)
```

#### 1068. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11764` → after: `L12313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12313) · [Before (L11764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11764)

```diff
-       66880: (ZZ, fZ, QZ) => {
+       66848: (hh, bh, Bh) => {
```

#### 1069. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11766-L11769` → after: `L12315-L12317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12315-L12317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12315-L12317) · [Before (L11766-L11769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11766-L11769)

```diff
-           c: () => DZ,
-           f: () => SZ,
-           i: () => AZ,
-           j: () => WZ,
+           d: () => Dh,
+           h: () => Lh,
+           l: () => Yh,
```

#### 1070. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11771-L11773` → after: `L12319-L12321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12319-L12321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12319-L12321) · [Before (L11771-L11773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11771-L11773)

```diff
-           r: () => PZ,
-           v: () => XZ,
-           y: () => JZ,
+           q: () => Sh,
+           t: () => sh,
+           w: () => Jh,
```

#### 1071. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11775-L11776` → after: `L12323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12323) · [Before (L11775-L11776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11775-L11776)

```diff
-           D: () => bZ,
-           E: () => qZ,
+           C: () => wh,
```

#### 1072. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11779` → after: `L12327-L12328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12327-L12328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12327-L12328) · [Before (L11779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11779)

```diff
-           L: () => hZ
+           M: () => mh,
+           P: () => Kh
```

#### 1073. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11781` → after: `L12330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12330) · [Before (L11781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11781)

```diff
-         var aZ = QZ(66852),
+         var xh = Bh(66803),
```

#### 1074. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11794` → after: `L12343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12343) · [Before (L11794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11794)

```diff
-             const fZ = "function" == typeof ZZ ? ZZ : function(ZZ) {
+             const bh = "function" == typeof hh ? hh : function(hh) {
```

#### 1075. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12003-L12004` → after: `L12552-L12553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12552-L12553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12552-L12553) · [Before (L12003-L12004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12003-L12004)

```diff
-         var vZ = QZ(66884),
-           uZ = QZ(66892);
+         var Hh = Bh(66824),
+           th = Bh(66857);
```

#### 1076. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12033` → after: `L12582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12582) · [Before (L12033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12033)

```diff
-             lg: oZ(ZZ, GZ, pZ),
+             cv: mh(hh, kh, Oh),
```

#### 1077. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12063-L12064` → after: `L12612-L12613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12612-L12613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12612-L12613) · [Before (L12063-L12064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12063-L12064)

```diff
-             if (this.customOctaves = void 0, this._simplexes = [], this.native = void 0, this.seed = void 0, console.assert(void 0 !== fZ, "Seed must be defined"), this.customOctaves = ZZ, this.seed = fZ, this.native = (0, uZ.U)(fZ, ZZ), null === this.native)
-               for (let QZ = 0; QZ < ZZ.length; QZ++) this._simplexes.push(new KZ(`${fZ}${QZ}`))
+             if (this.customOctaves = void 0, this._simplexes = [], this.native = void 0, this.seed = void 0, console.assert(void 0 !== bh, "Seed must be defined"), this.customOctaves = hh, this.seed = bh, this.native = (0, th.X)(bh, hh), null === this.native)
+               for (let Bh = 0; Bh < hh.length; Bh++) this._simplexes.push(new Th(`${bh}${Bh}`))
```

#### 1078. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12092` → after: `L12641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12641) · [Before (L12092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12092)

```diff
-             if (this.native = (0, uZ.U)(QZ, ZZ, {
+             if (this.native = (0, th.X)(Bh, hh, {
```

#### 1079. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12097` → after: `L12646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12646) · [Before (L12097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12097)

```diff
-               for (let sZ = 0; sZ < ZZ.length; sZ++) this._simplexes.push(new KZ(`${QZ}${sZ}`))
+               for (let Vh = 0; Vh < hh.length; Vh++) this._simplexes.push(new Th(`${Bh}${Vh}`))
```

#### 1080. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12103` → after: `L12652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12652) · [Before (L12103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12103)

```diff
-               if (QZ - this.remainingAmplitudes[aZ] > this.threshold.high || QZ + this.remainingAmplitudes[aZ] < this.threshold.low) return vZ.b;
+               if (Bh - this.remainingAmplitudes[xh] > this.threshold.high || Bh + this.remainingAmplitudes[xh] < this.threshold.low) return Hh.c;
```

#### 1081. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12131` → after: `L12680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12680) · [Before (L12131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12131)

```diff
-             if (this.chunkBottomLeft = fZ, this.chunkTopRight = void 0, this.array = void 0, GZ.length !== ZZ * ZZ * QZ * aZ) throw new Error(`Int16FourDArray data holds ${GZ.length} values, not ${ZZ*ZZ*QZ*aZ}`);
+             if (this.chunkBottomLeft = bh, this.chunkTopRight = void 0, this.array = void 0, kh.length !== hh * hh * Bh * xh) throw new Error(`Int16FourDArray data holds ${kh.length} values, not ${hh*hh*Bh*xh}`);
```

#### 1082. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12262` → after: `L12811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12811) · [Before (L12262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12262)

```diff
-             if (void 0 === aZ) throw new Error(`Number not found for x=${ZZ}, z=${fZ}, thirdIndex=${QZ}`);
+             if (void 0 === xh) throw new Error(`Number not found for x=${hh}, z=${bh}, thirdIndex=${Bh}`);
```

#### 1083. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12317` → after: `L12866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12866) · [Before (L12317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12317)

```diff
-             if (void 0 === sZ) throw new Error(`Number not found for x=${ZZ}, z=${fZ}, thirdIndex=${QZ}, fourthIndex=${aZ}`);
+             if (void 0 === Vh) throw new Error(`Number not found for x=${hh}, z=${bh}, thirdIndex=${Bh}, fourthIndex=${xh}`);
```

#### 1084. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12354` → after: `L12903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12903) · [Before (L12354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12354)

```diff
-       66884: (ZZ, fZ, QZ) => {
+       66824: (hh, bh, Bh) => {
```

#### 1085. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12356-L12362` → after: `L12905-L12911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12905-L12911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12905-L12911) · [Before (L12356-L12362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12356-L12362)

```diff
-           b: () => rZ,
-           f: () => pZ,
-           j: () => NZ,
-           n: () => GZ,
-           p: () => yZ,
-           t: () => sZ,
-           u: () => aZ
+           c: () => Zh,
+           g: () => Oh,
+           k: () => Rh,
+           m: () => kh,
+           q: () => vh,
+           u: () => Vh,
+           w: () => xh
```

#### 1086. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12375` → after: `L12924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12924) · [Before (L12375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12375)

```diff
-       66898: (ZZ, fZ, QZ) => {
+       66926: (hh, bh, Bh) => {
```

#### 1087. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12380-L12382` → after: `L12929-L12931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12929-L12931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12929-L12931) · [Before (L12380-L12382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12380-L12382)

```diff
-           j: () => yZ,
-           m: () => pZ,
-           o: () => GZ
+           h: () => vh,
+           i: () => Oh,
+           m: () => kh
```

#### 1088. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12401` → after: `L12950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12950) · [Before (L12401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12401)

```diff
-       4004: (ZZ, fZ, QZ) => {
+       4618: (hh, bh, Bh) => {
```

#### 1089. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12405-L12406` → after: `L12953-L12955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12953-L12955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12953-L12955) · [Before (L12405-L12406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12405-L12406)

```diff
-           g: () => aZ,
-           k: () => yZ,
+           i: () => kh,
+           l: () => xh,
+           m: () => vh,
```

#### 1090. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12434` → after: `L12983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12983) · [Before (L12434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12434)

```diff
-             if (this.distribution = void 0, ZZ.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(ZZ)}`);
+             if (this.distribution = void 0, hh.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(hh)}`);
```

#### 1091. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12439` → after: `L12988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12988) · [Before (L12439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12439)

```diff
-               if (fZ.has(aZ)) throw new Error(`Values must be unique: ${JSON.stringify(ZZ)}`);
+               if (bh.has(xh)) throw new Error(`Values must be unique: ${JSON.stringify(hh)}`);
```

#### 1092. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12442` → after: `L12991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12991) · [Before (L12442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12442)

```diff
-               if (GZ <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(ZZ)}`);
+               if (kh <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(hh)}`);
```

#### 1093. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12467` → after: `L13016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13016) · [Before (L12467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12467)

```diff
-             if (this.offset = void 0, this.multiplier = void 0, ZZ > fZ) throw new Error(`Min must be less than or equal to Max, but Min=${ZZ} and Max=${fZ}`);
+             if (this.offset = void 0, this.multiplier = void 0, hh > bh) throw new Error(`Min must be less than or equal to Max, but Min=${hh} and Max=${bh}`);
```

#### 1094. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12477` → after: `L13026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13026) · [Before (L12477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12477)

```diff
-             if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new pZ(ZZ, fZ, QZ), !Number.isInteger(ZZ) || !Number.isInteger(fZ)) throw new Error(`Min and Max must be integers, but Min=${ZZ} and Max=${fZ}`)
+             if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new Oh(hh, bh, Bh), !Number.isInteger(hh) || !Number.isInteger(bh)) throw new Error(`Min and Max must be integers, but Min=${hh} and Max=${bh}`)
```

#### 1095. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12493` → after: `L13042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13042) · [Before (L12493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12493)

```diff
-       472: (ZZ, fZ, QZ) => {
+       419: (hh, bh, Bh) => {
```

#### 1096. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12497-L12498` → after: `L13046-L13048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13046-L13048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13046-L13048) · [Before (L12497-L12498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12497-L12498)

```diff
-           I: () => rZ,
-           O: () => IZ,
+           G: () => Zh,
+           K: () => Rh,
+           R: () => Wh,
```

#### 1097. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12506` → after: `L13056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13056) · [Before (L12506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12506)

```diff
-         var aZ = QZ(475);
+         var xh = Bh(423);
```

#### 1098. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12536` → after: `L13090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13090) · [Before (L12536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12536)

```diff
-         aZ.d, Number(atob("NQ==")), Number(atob("MTM="));
+         xh.c, Number(atob("NQ==")), Number(atob("MTM="));
```

#### 1099. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12544` → after: `L13098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13098) · [Before (L12544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12544)

```diff
-       475: (ZZ, fZ, QZ) => {
+       423: (hh, bh, Bh) => {
```

#### 1100. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12546` → after: `L13100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13100) · [Before (L12546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12546)

```diff
-           d: () => aZ
+           c: () => xh
```

#### 1101. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12548` → after: `L13102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13102) · [Before (L12548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12548)

```diff
-         const aZ = 898
+         const xh = 899
```

#### 1102. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12550` → after: `L13104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13104) · [Before (L12550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12550)

```diff
-       2174: ZZ => {
+       2185: hh => {
```

#### 1103. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12628` → after: `L13182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13182) · [Before (L12628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12628)

```diff
-             return fZ === 1 / 0 ? fZ : void 0 !== fZ ? Math.max(0, Math.ceil(fZ - QZ())) : 0
+             return bh === 1 / 0 ? bh : void 0 !== bh ? Math.max(0, Math.ceil(bh - Bh())) : 0
```

#### 1104. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12697` → after: `L13251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13251) · [Before (L12697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12697)

```diff
-       66858: ZZ => {
+       66807: hh => {
```

#### 1105. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12703` → after: `L13257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13257) · [Before (L12703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12703)

```diff
-       66864: ZZ => {
+       66813: hh => {
```

#### 1106. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12713` → after: `L13267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13267) · [Before (L12713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12713)

```diff
-       66967: ZZ => {
+       66896: hh => {
```

#### 1107. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12717` → after: `L13271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13271) · [Before (L12717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12717)

```diff
-             for (var pZ = sZ[GZ] = new Array(fZ), yZ = GZ < aZ / 2 ? GZ : GZ + 1, rZ = 1; rZ <= fZ; rZ++) {
+             for (var Oh = Vh[kh] = new Array(bh), vh = kh < xh / 2 ? kh : kh + 1, Zh = 1; Zh <= bh; Zh++) {
```

#### 1108. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12724-L12726` → after: `L13278-L13280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13278-L13280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13278-L13280) · [Before (L12724-L12726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12724-L12726)

```diff
-       66852: (ZZ, fZ, QZ) => {
-         var aZ = QZ(66858),
-           sZ = QZ(66864),
+       66803: (hh, bh, Bh) => {
+         var xh = Bh(66807),
+           Vh = Bh(66813),
```

#### 1109. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12871-L12874` → after: `L13425-L13428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13425-L13428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13425-L13428) · [Before (L12871-L12874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12871-L12874)

```diff
-       66941: (ZZ, fZ, QZ) => {
-         var aZ = QZ(66950).integer,
-           sZ = QZ(66958),
-           GZ = QZ(66963);
+       66868: (hh, bh, Bh) => {
+         var xh = Bh(66876).integer,
+           Vh = Bh(66885),
+           kh = Bh(66892);
```

#### 1110. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12938-L12941` → after: `L13492-L13495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13492-L13495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13492-L13495) · [Before (L12938-L12941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12938-L12941)

```diff
-       66973: (ZZ, fZ, QZ) => {
-         var aZ = QZ(66950).array,
-           sZ = QZ(66958),
-           GZ = QZ(66963);
+       66898: (hh, bh, Bh) => {
+         var xh = Bh(66876).array,
+           Vh = Bh(66885),
+           kh = Bh(66892);
```

#### 1111. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13024-L13025` → after: `L13578-L13579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13578-L13579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13578-L13579) · [Before (L13024-L13025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13024-L13025)

```diff
-       66963: (ZZ, fZ, QZ) => {
-         var aZ = QZ(66967);
+       66892: (hh, bh, Bh) => {
+         var xh = Bh(66896);
```

#### 1112. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13044-L13046` → after: `L13598-L13600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13598-L13600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13598-L13600) · [Before (L13044-L13046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13044-L13046)

```diff
-       66933: (ZZ, fZ, QZ) => {
-         var aZ = QZ(66941),
-           sZ = QZ(66973);
+       66860: (hh, bh, Bh) => {
+         var xh = Bh(66868),
+           Vh = Bh(66898);
```

#### 1113. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13067` → after: `L13621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13621) · [Before (L13067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13067)

```diff
-       66958: ZZ => {
+       66885: hh => {
```

#### 1114. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13081` → after: `L13635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13635) · [Before (L13081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13081)

```diff
-       66950: ZZ => {
+       66876: hh => {
```

#### 1115. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13107-L13108` → after: `L13661-L13662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13661-L13662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13661-L13662) · [Before (L13107-L13108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13107-L13108)

```diff
-       43789: (ZZ, fZ, QZ) => {
-         var aZ = QZ(43794);
+       43702: (hh, bh, Bh) => {
+         var xh = Bh(43708);
```

#### 1116. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13140` → after: `L13694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13694) · [Before (L13140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13140)

```diff
-       43794: (ZZ, fZ) => {
+       43708: (hh, bh) => {
```

#### 1117. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13194` → after: `L13748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13748) · [Before (L13194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13194)

```diff
-       744: ZZ => {
+       729: hh => {
```

#### 1118. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13199` → after: `L13753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13753) · [Before (L13199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13199)

```diff
-         fZ.keys = () => [], fZ.resolve = fZ, fZ.id = 744, ZZ.exports = fZ
+         bh.keys = () => [], bh.resolve = bh, bh.id = 729, hh.exports = bh
```

#### 1119. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13222-L13228` → after: `L13776-L13782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13776-L13782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13776-L13782) · [Before (L13222-L13228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13222-L13228)

```diff
-   }, QZ.f = {}, QZ.e = ZZ => Promise.all(Object.keys(QZ.f).reduce(((fZ, aZ) => (QZ.f[aZ](ZZ, fZ), fZ)), [])), QZ.u = ZZ => "static/js/vulf6." + (96 === ZZ ? "worldgenTables" : ZZ) + "." + {
-     96: "fd42d580",
-     100: "17fbcb60",
-     101: "6a9d96f2",
-     102: "4cb3cbe5",
-     103: "e56f6df6",
-     104: "15ba9b5b"
+   }, Bh.f = {}, Bh.e = hh => Promise.all(Object.keys(Bh.f).reduce(((bh, xh) => (Bh.f[xh](hh, bh), bh)), [])), Bh.u = hh => "static/js/vzkonn." + (97 === hh ? "worldgenTables" : hh) + "." + {
+     97: "4507afbc",
+     101: "c3da3d7a",
+     102: "e3702dc2",
+     103: "2740f996",
+     104: "fbff2b9c",
+     105: "15eaffaa"
```

#### 1120. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13235` → after: `L13789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13789) · [Before (L13235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13235)

```diff
-   }, QZ.j = 97, QZ.p = "/", (() => {
+   }, Bh.j = 98, Bh.p = "/", (() => {
```

#### 1121. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13270` → after: `L13824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13824) · [Before (L13270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13270)

```diff
-         97: 0
+         98: 0
```

#### 1122. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13305` → after: `L13859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13859) · [Before (L13305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13305)

```diff
-       QZ = fZ < 0 ? this.length + fZ : fZ;
+       Bh = bh < 0 ? this.length + bh : bh;
```

#### 1123. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13320-L13322` → after: `L13874-L13877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13874-L13877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13874-L13877) · [Before (L13320-L13322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13320-L13322)

```diff
-     OC: () => CZ,
-     FC: () => KZ,
-     xf: () => vZ,
+     EW: () => Wh,
+     uW: () => Th,
+     hT: () => Ab,
+     th: () => Hh,
```

#### 1124. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13325-L13365` → after: `L13880-L13929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13880-L13929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13880-L13929) · [Before (L13325-L13365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13325-L13365)

```diff
-     XQ: () => uZ,
-     RC: () => qZ,
-     mC: () => zZ,
-     lC: () => hZ,
-     xC: () => oZ,
-     wC: () => nZ,
-     jC: () => JZ,
-     BC: () => cZ,
-     ZK: () => bZ,
-     fK: () => AZ,
-     QK: () => WZ,
-     aK: () => SZ,
-     sK: () => LZ,
-     GK: () => eZ,
-     pK: () => MZ,
-     yK: () => XZ,
- ... (25 more removed lines; see GitHub link above)
+     MB: () => th,
+     bT: () => fh,
+     xT: () => Xh,
+     VT: () => Kh,
+     kT: () => mh,
+     OT: () => wh,
+     vT: () => lh,
+     ZT: () => Ch,
+     RT: () => ih,
+     nT: () => Yh,
+     oT: () => Qh,
+     WT: () => Lh,
+     tT: () => ph,
+     fT: () => dh,
+     XT: () => Ih,
+     KT: () => Jh,
+ ... (34 more added lines; see GitHub link above)
```

#### 1125. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13372` → after: `L13936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13936) · [Before (L13372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13372)

```diff
-   var NZ = QZ(66852),
+   var Rh = Bh(66803),
```

#### 1126. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13399` → after: `L13965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13965) · [Before (L13399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13399)

```diff
-       Ef.bqLr(ZZ, 0)
+       Gb.wlMA(hh, 0)
```

#### 1127. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13402` → after: `L13968-L13975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13968-L13975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13968-L13975) · [Before (L13402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13402)

```diff
-       const fZ = bf(ZZ, Ef.nsvk, Ef.EAEt),
+       this.__wbg_generation !== Hb && fb("EW");
+       const bh = gb(hh, Gb.ugqI, Gb.j0YP),
+         Bh = yb;
+       Gb.BoGZ(this.__wbg_ptr, bh, Bh)
+     }
+     tH(hh) {
+       this.__wbg_generation !== Hb && fb("EW");
+       const bh = gb(hh, Gb.ugqI, Gb.j0YP),
```

#### 1128. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13404` → after: `L13977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13977) · [Before (L13404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13404)

```diff
-       Ef.kjnH(this.__wbg_ptr, fZ, QZ)
+       Gb.fLOR(this.__wbg_ptr, bh, Bh)
```

#### 1129. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13407` → after: `L13980-L13981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13980-L13981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13980-L13981) · [Before (L13407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13407)

```diff
-       return Ef.D5eF(this.__wbg_ptr) >>> 0
+       this.__wbg_generation !== Hb && fb("EW");
+       return Gb.W1Ot(this.__wbg_ptr) >>> 0
```

#### 1130. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13410-L13411` → after: `L13984-L13985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13984-L13985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13984-L13985) · [Before (L13410-L13411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13410-L13411)

```diff
-       const ZZ = Ef.dCfK();
-       return this.__wbg_ptr = ZZ, Gf.register(this, this.__wbg_ptr, this), this
+       const hh = Gb.f6TD();
+       return this.__wbg_ptr = hh, this.__wbg_generation = Hb, Xb.register(this, this.__wbg_ptr, this), this
```

#### 1131. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13414` → after: `L13988-L13989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13988-L13989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13988-L13989) · [Before (L13414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13414)

```diff
-       return Ef.KsCF(this.__wbg_ptr) >>> 0
+       this.__wbg_generation !== Hb && fb("EW");
+       return Gb.AMPt(this.__wbg_ptr) >>> 0
```

#### 1132. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13417` → after: `L13992-L13993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13992-L13993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13992-L13993) · [Before (L13417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13417)

```diff
-       return Ef.ANRK(this.__wbg_ptr) >>> 0
+       this.__wbg_generation !== Hb && fb("EW");
+       return Gb.vK4D(this.__wbg_ptr) >>> 0
```

#### 1133. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13420` → after: `L13996-L13997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13996-L13997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13996-L13997) · [Before (L13420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13420)

```diff
-       return Ef.Ihsb(this.__wbg_ptr) >>> 0
+       this.__wbg_generation !== Hb && fb("EW");
+       return Gb.g0vf(this.__wbg_ptr) >>> 0
```

#### 1134. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13431` → after: `L14010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14010) · [Before (L13431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13431)

```diff
-       Ef.VpN8(ZZ, 0)
+       Gb.DLwn(hh, 0)
```

#### 1135. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13434` → after: `L14013-L14014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14013-L14014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14013-L14014) · [Before (L13434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13434)

```diff
-       return Ef.jJDx(this.__wbg_ptr, ZZ) >>> 0
+       this.__wbg_generation !== Hb && fb("uW");
+       return Gb.U7yL(this.__wbg_ptr, hh) >>> 0
```

#### 1136. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13437` → after: `L14017-L14018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14017-L14018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14017-L14018) · [Before (L13437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13437)

```diff
-       return Ef.Covc(this.__wbg_ptr, ZZ) >>> 0
+       this.__wbg_generation !== Hb && fb("uW");
+       return Gb.TVim(this.__wbg_ptr, hh) >>> 0
```

#### 1137. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13440` → after: `L14021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14021) · [Before (L13440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13440)

```diff
-       const fZ = Ef.hMvO(void 0 === (QZ = ZZ) || null === QZ ? Number.MAX_SAFE_INTEGER : ZZ >>> 0);
+       const bh = Gb.Bo28(void 0 === (Bh = hh) || null === Bh ? Number.MAX_SAFE_INTEGER : hh >>> 0);
```

#### 1138. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13442` → after: `L14023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14023) · [Before (L13442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13442)

```diff
-       return this.__wbg_ptr = fZ, pf.register(this, this.__wbg_ptr, this), this
+       return this.__wbg_ptr = bh, this.__wbg_generation = Hb, Kb.register(this, this.__wbg_ptr, this), this
```

#### 1139. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13445` → after: `L14026-L14027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14026-L14027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14026-L14027) · [Before (L13445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13445)

```diff
-       return Ef.zJ31(this.__wbg_ptr) >>> 0
+       this.__wbg_generation !== Hb && fb("uW");
+       return Gb.oI22(this.__wbg_ptr) >>> 0
```

#### 1140. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13448` → after: `L14030-L14031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14030-L14031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14030-L14031) · [Before (L13448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13448)

```diff
-       return Ef.b9q6(this.__wbg_ptr) >>> 0
+       this.__wbg_generation !== Hb && fb("uW");
+       return Gb.docD(this.__wbg_ptr) >>> 0
```

#### 1141. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13451` → after: `L14034-L14035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14034-L14035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14034-L14035) · [Before (L13451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13451)

```diff
-       return Ef.zxeV(this.__wbg_ptr, ZZ) >>> 0
+       this.__wbg_generation !== Hb && fb("uW");
+       return Gb.mskr(this.__wbg_ptr, hh) >>> 0
```

#### 1142. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13456` → after: `L14040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14040) · [Before (L13456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13456)

```diff
-     const QZ = bf(ZZ, Ef.nsvk, Ef.EAEt),
+     const Bh = gb(hh, Gb.ugqI, Gb.j0YP),
```

#### 1143. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13458` → after: `L14042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14042) · [Before (L13458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13458)

```diff
-       sZ = Ef.u4dp(QZ, aZ, fZ);
+       Vh = Gb.cIX9(Bh, xh, bh);
```

#### 1144. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13463` → after: `L14047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14047) · [Before (L13463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13463)

```diff
-     Ef.q7Ay()
+     Gb.KDRb()
```

#### 1145. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13467` → after: `L14051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14051) · [Before (L13467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13467)

```diff
-     return Ef.QGS9() >>> 0
+     return Gb.wkgk() >>> 0
```

#### 1146. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13471` → after: `L14055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14055) · [Before (L13471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13471)

```diff
-     return 0 !== Ef.lxtp(ZZ)
+     return 0 !== Gb.SwZZ(hh)
```

#### 1147. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13475` → after: `L14059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14059) · [Before (L13475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13475)

```diff
-     return 0 !== Ef.sWF1(ZZ)
+     return 0 !== Gb.tL7U(hh)
```

#### 1148. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13479` → after: `L14063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14063) · [Before (L13479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13479)

```diff
-     Ef.TQZT(ZZ)
+     Gb.bZrX(hh)
```

#### 1149. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13483` → after: `L14067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14067) · [Before (L13483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13483)

```diff
-     return Ef.wQQ6() >>> 0
+     return Gb.UcVJ() >>> 0
```

#### 1150. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13487` → after: `L14071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14071) · [Before (L13487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13487)

```diff
-     return Ef.oizF() >>> 0
+     return Gb.vl4I() >>> 0
```

#### 1151. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13491` → after: `L14075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14075) · [Before (L13491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13491)

```diff
-     return 0 !== Ef.CQz5()
+     return 0 !== Gb.xsbn()
```

#### 1152. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13495` → after: `L14079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14079) · [Before (L13495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13495)

```diff
-     return Ef.eVFr() >>> 0
+     return Gb.Q8sg() >>> 0
```

#### 1153. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13501` → after: `L14085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14085) · [Before (L13501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13501)

```diff
-       const QZ = Ef.SGgz();
+       const Bh = Gb.rzt0();
```

#### 1154. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13504` → after: `L14088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14088) · [Before (L13504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13504)

```diff
-       Ef.vKXq(ZZ, fZ, 1)
+       Gb.yNDZ(hh, bh, 1)
```

#### 1155. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13509` → after: `L14093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14093) · [Before (L13509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13509)

```diff
-     Ef.GPLN(yf(ZZ))
+     Gb.gN4M(mb(hh))
```

#### 1156. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13513` → after: `L14097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14097) · [Before (L13513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13513)

```diff
-     const fZ = of(ZZ, Ef.nsvk),
+     const bh = Sb(hh, Gb.ugqI),
```

#### 1157. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13515` → after: `L14099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14099) · [Before (L13515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13515)

```diff
-     return Ef.p72a(fZ, QZ) >>> 0
+     return Gb.r62p(bh, Bh) >>> 0
```

#### 1158. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13519` → after: `L14103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14103) · [Before (L13519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13519)

```diff
-     return Ef.J8Wy(ZZ, fZ, QZ) >>> 0
+     return Gb.Eiuw(hh, bh, Bh) >>> 0
```

#### 1159. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13523` → after: `L14107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14107) · [Before (L13523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13523)

```diff
-     return Ef.OGEf() >>> 0
+     return Gb.OwzP() >>> 0
```

#### 1160. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13527` → after: `L14111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14111) · [Before (L13527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13527)

```diff
-     return Ef.oLgk(ZZ, fZ, QZ, aZ, sZ) >>> 0
+     return Gb.g04b(hh, bh, Bh, xh, Vh) >>> 0
```

#### 1161. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13531` → after: `L14115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14115) · [Before (L13531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13531)

```diff
-     return Ef.Rj6k() >>> 0
+     return Gb.Vsgd() >>> 0
```

#### 1162. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13535` → after: `L14119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14119) · [Before (L13535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13535)

```diff
-     return Ef.EvJy() >>> 0
+     return Gb.R86i() >>> 0
```

#### 1163. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13538-L13539` → after: `L14122-L14123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14122-L14123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14122-L14123) · [Before (L13538-L13539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13538-L13539)

```diff
-   function EZ(ZZ) {
-     const fZ = Jf(ZZ, Ef.nsvk),
+   function ah(hh, bh, Bh, xh, Vh) {
+     const kh = ab(Vh, Gb.ugqI),
```

#### 1164. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13541` → after: `L14125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14125) · [Before (L13541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13541)

```diff
-     return Ef.CgwM(fZ, QZ) >>> 0
+     return Gb.oGgB(hh, bh, Bh, xh, kh, Oh) >>> 0
```

#### 1165. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13544-L13545` → after: `L14128-L14153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14128-L14153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14128-L14153) · [Before (L13544-L13545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13544-L13545)

```diff
-   function tZ(ZZ, fZ, QZ, aZ) {
-     return Ef.UL2t(ZZ, fZ, QZ, aZ) >>> 0
+   function Nh(hh, bh, Bh, xh, Vh, kh, Oh, vh) {
+     return Gb.rnDM(hh, bh, Bh, xh, Vh, kh, Oh, vh) >>> 0
+   }
+ 
+   function gh() {
+     return Gb.imJL() >>> 0
+   }
+ 
+   function Fh() {
+     return Gb.be8k() >>> 0
+   }
+ 
+   function sh(hh, bh) {
+     const Bh = Nb(hh, Gb.ugqI),
+       xh = yb,
+       Vh = Sb(bh, Gb.ugqI),
+ ... (10 more added lines; see GitHub link above)
```

#### 1166. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13548-L13549` → after: `L14156-L14163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14156-L14163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14156-L14163) · [Before (L13548-L13549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13548-L13549)

```diff
-   function iZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ, IZ, CZ) {
-     const KZ = of(aZ, Ef.nsvk),
+   function ch(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh, oh, Wh, Th, Hh, th, fh, Xh, Kh, mh, wh) {
+     const lh = Sb(xh, Gb.ugqI),
+       Ch = yb,
+       ih = Sb(Vh, Gb.ugqI),
+       Yh = yb,
+       Qh = Sb(kh, Gb.ugqI),
+       Lh = yb,
+       ph = Sb(Oh, Gb.ugqI),
```

#### 1167. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13551` → after: `L14165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14165) · [Before (L13551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13551)

```diff
-       uZ = of(sZ, Ef.nsvk),
+       Ih = ab(vh, Gb.ugqI),
```

#### 1168. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13553` → after: `L14167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14167) · [Before (L13553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13553)

```diff
-       zZ = of(GZ, Ef.nsvk),
+       Sh = Nb(Zh, Gb.ugqI),
```

#### 1169. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13555` → after: `L14169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14169) · [Before (L13555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13555)

```diff
-       oZ = of(pZ, Ef.nsvk),
+       Nh = ab(Rh, Gb.ugqI),
```

#### 1170. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13557` → after: `L14171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14171) · [Before (L13557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13557)

```diff
-       JZ = nf(yZ, Ef.nsvk),
+       Fh = ab(nh, Gb.ugqI),
```

#### 1171. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13559` → after: `L14173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14173) · [Before (L13559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13559)

```diff
-       bZ = Jf(rZ, Ef.nsvk),
+       qh = ab(oh, Gb.ugqI),
```

#### 1172. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13561` → after: `L14175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14175) · [Before (L13561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13561)

```diff
-       WZ = nf(NZ, Ef.nsvk),
+       ch = ab(Wh, Gb.ugqI),
```

#### 1173. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13563` → after: `L14177-L14187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14177-L14187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14177-L14187) · [Before (L13563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13563)

```diff
-       LZ = nf(gZ, Ef.nsvk),
+       jh = ab(Th, Gb.ugqI),
+       eh = yb,
+       Gh = ab(th, Gb.ugqI),
+       yh = yb;
+     return Gb.yUTx(hh, bh, Bh, lh, Ch, ih, Yh, Qh, Lh, ph, dh, Ih, Jh, Sh, ah, Nh, gh, Fh, sh, qh, zh, ch, Dh, jh, eh, Hh, Gh, yh, fh, Xh, Kh, mh, wh) >>> 0
+   }
+ 
+   function Dh(hh, bh, Bh) {
+     const xh = Sb(bh, Gb.ugqI),
+       Vh = yb,
+       kh = Sb(Bh, Gb.ugqI),
```

#### 1174. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13565` → after: `L14189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14189) · [Before (L13565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13565)

```diff
-     return Ef.IneA(ZZ, fZ, QZ, KZ, vZ, uZ, qZ, zZ, hZ, oZ, nZ, JZ, cZ, bZ, AZ, WZ, SZ, LZ, eZ, IZ, CZ) >>> 0
+     return Gb.PB1q(hh, xh, Vh, kh, Oh)
```

#### 1175. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13569` → after: `L14193-L14222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14193-L14222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14193-L14222) · [Before (L13569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13569)

```diff
-     return Ef.VEqE() >>> 0
+     return Gb.eFNp() >>> 0
+   }
+ 
+   function eh(hh, bh, Bh, xh, Vh) {
+     const kh = function(hh, bh) {
+         const Bh = bh(1 * hh.length, 1) >>> 0;
+         return pb().set(hh, Bh / 1), yb = hh.length, Bh
+       }(xh, Gb.ugqI),
+       Oh = yb,
+       vh = ab(Vh, Gb.ugqI),
+       Zh = yb;
+     return Gb.z6YP(hh, bh, Bh, kh, Oh, vh, Zh)
+   }
+ 
+   function Gh(hh, bh, Bh, xh, Vh) {
+     const kh = ab(hh, Gb.ugqI),
+ ... (14 more added lines; see GitHub link above)
```

#### 1176. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13573` → after: `L14226-L14254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14226-L14254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14226-L14254) · [Before (L13573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13573)

```diff
-     const QZ = Jf(ZZ, Ef.nsvk),
+     const Bh = Nb(hh, Gb.ugqI),
+       xh = yb,
+       Vh = Sb(bh, Gb.ugqI),
+       kh = yb;
+     return Gb.bHji(Bh, xh, Vh, kh) >>> 0
+   }
+ 
+   function rh(hh, bh, Bh, xh, Vh) {
+     return Gb.qLaA(hh, bh, Bh, xh, Vh) >>> 0
+   }
+ 
+   function Uh() {
+     return Gb.wfsf() >>> 0
+   }
+ 
+   function Ah(hh, bh, Bh, xh) {
+ ... (13 more added lines; see GitHub link above)
```

#### 1177. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13575` → after: `L14256-L14309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14256-L14309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14256-L14309) · [Before (L13575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13575)

```diff
-       sZ = of(fZ, Ef.nsvk),
+       Rh = ab(bh, Gb.ugqI),
+       nh = yb,
+       oh = Nb(Bh, Gb.ugqI),
+       Wh = yb,
+       Th = Nb(xh, Gb.ugqI),
+       Hh = yb,
+       th = Nb(Vh, Gb.ugqI),
+       fh = yb;
+     return Gb.JcYw(vh, Zh, Rh, nh, oh, Wh, Th, Hh, th, fh, kh, Oh) >>> 0
+   }
+ 
+   function Eh(hh, bh, Bh) {
+     return Gb.dmPR(hh, bh, Bh)
+   }
+ 
+   function uh() {
+ ... (38 more added lines; see GitHub link above)
```

#### 1178. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13577` → after: `L14311-L14429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14311-L14429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14311-L14429) · [Before (L13577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13577)

```diff
-     return Ef.zMWg(QZ, aZ, sZ, GZ) >>> 0
+     return Gb.mkug(vh, Zh, Rh, nh, Bh, oh, Wh, Th, Hh, th, fh, Xh, Kh) >>> 0
+   }
+ 
+   function xb() {
+     return Gb.WXHQ() >>> 0
+   }
+ 
+   function Vb() {
+     return Gb.BIUD() >>> 0
+   }
+ 
+   function kb(hh, bh, Bh, xh, Vh, kh) {
+     return Gb.w1z5(hh, bh, Bh, xh, Vh, kh) >>> 0
+   }
+ 
+   function Ob(hh, bh, Bh, xh, Vh, kh, Oh, vh) {
+ ... (103 more added lines; see GitHub link above)
```

#### 1179. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13580-L13581` → after: `L14432-L14433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14432-L14433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14432-L14433) · [Before (L13580-L13581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13580-L13581)

```diff
-   function UZ(ZZ, fZ, QZ, aZ, sZ) {
-     return Ef.eNGa(ZZ, fZ, QZ, aZ, sZ) >>> 0
+   function db(hh) {
+     return Ib[hh]
```

#### 1180. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13584-L13585` → after: `L14439-L14441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14439-L14441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14439-L14441) · [Before (L13584-L13585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13584-L13585)

```diff
-   function kZ() {
-     return Ef.quvB() >>> 0
+   function Sb(hh, bh) {
+     const Bh = bh(2 * hh.length, 2) >>> 0;
+     return (null !== Yb && 0 !== Yb.byteLength || (Yb = new Uint16Array(Gb.memory.buffer)), Yb).set(hh, Bh / 2), yb = hh.length, Bh
```

#### 1181. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13588-L13597` → after: `L14444-L14446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14444-L14446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14444-L14446) · [Before (L13588-L13597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13588-L13597)

```diff
-   function VZ(ZZ, fZ, QZ, aZ) {
-     const sZ = of(ZZ, Ef.nsvk),
-       GZ = tf,
-       pZ = nf(fZ, Ef.nsvk),
-       yZ = tf,
-       rZ = Jf(QZ, Ef.nsvk),
-       NZ = tf,
-       gZ = Jf(aZ, Ef.nsvk),
-       IZ = tf;
-     return Ef.pIz6(sZ, GZ, pZ, yZ, rZ, NZ, gZ, IZ) >>> 0
+   function ab(hh, bh) {
+     const Bh = bh(4 * hh.length, 4) >>> 0;
+     return (null !== Qb && 0 !== Qb.byteLength || (Qb = new Uint32Array(Gb.memory.buffer)), Qb).set(hh, Bh / 4), yb = hh.length, Bh
```

#### 1182. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13600-L13611` → after: `L14449-L14451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14449-L14451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14449-L14451) · [Before (L13600-L13611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13600-L13611)

```diff
-   function DZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-     const yZ = of(ZZ, Ef.nsvk),
-       rZ = tf,
-       NZ = nf(fZ, Ef.nsvk),
-       gZ = tf,
-       IZ = Jf(QZ, Ef.nsvk),
-       CZ = tf,
-       KZ = Jf(aZ, Ef.nsvk),
-       vZ = tf,
-       uZ = Jf(sZ, Ef.nsvk),
-       qZ = tf;
-     return Ef.mGwV(yZ, rZ, NZ, gZ, IZ, CZ, KZ, vZ, uZ, qZ, GZ, pZ) >>> 0
+   function Nb(hh, bh) {
+     const Bh = bh(8 * hh.length, 8) >>> 0;
+     return Cb().set(hh, Bh / 8), yb = hh.length, Bh
```

#### 1183. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13615` → after: `L14455-L14474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14455-L14474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14455-L14474) · [Before (L13615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13615)

```diff
-     return Ef.dtRw(ZZ, fZ, QZ)
+     if (void 0 === Bh) {
+       const Bh = Db.encode(hh),
+         xh = bh(Bh.length, 1) >>> 0;
+       return pb().subarray(xh, xh + Bh.length).set(Bh), yb = Bh.length, xh
+     }
+     let xh = hh.length,
+       Vh = bh(xh, 1) >>> 0;
+     const kh = pb();
+     let Oh = 0;
+     for (; Oh < xh; Oh++) {
+       const bh = hh.charCodeAt(Oh);
+       if (bh > 127) break;
+       kh[Vh + Oh] = bh
+     }
+     if (Oh !== xh) {
+       0 !== Oh && (hh = hh.slice(Oh)), Vh = Bh(Vh, xh, xh = Oh + 3 * hh.length, 1) >>> 0;
+ ... (4 more added lines; see GitHub link above)
```

#### 1184. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13618-L13619` → after: `L14478-L14482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14478-L14482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14478-L14482) · [Before (L13618-L13619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13618-L13619)

```diff
-   function OZ() {
-     Ef.nElm()
+   function sb(hh) {
+     const bh = db(hh);
+     return function(hh) {
+       hh < 1028 || (Ib[hh] = Jb, Jb = hh)
+     }(hh), bh
```

#### 1185. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13622-L13627` → after: `L14501-L14502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14501-L14502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14501-L14502) · [Before (L13622-L13627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13622-L13627)

```diff
-   function FZ(ZZ, fZ, QZ, aZ, sZ) {
-     const GZ = of(ZZ, Ef.nsvk),
-       pZ = tf,
-       yZ = Ef.CYsz(GZ, pZ, fZ, QZ, aZ, sZ);
-     let rZ;
-     return 0 !== yZ[0] && (rZ = rf(yZ[0], yZ[1]).slice(), Ef.vKXq(yZ[0], 8 * yZ[1], 8)), rZ
+   function Pb(hh, bh) {
+     return eb = hh, Gb = hh.exports, jb = bh, lb = null, Yb = null, Qb = null, Lb = null, Gb.dScf(), Gb
```

#### 1186. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13630-L13642` → after: `L14505-L14512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14505-L14512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14505-L14512) · [Before (L13630-L13642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13630-L13642)

```diff
-   function TZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-     try {
-       const yZ = of(ZZ, Ef.nsvk),
-         rZ = tf,
-         NZ = Ef.DzqK(yZ, rZ, fZ, QZ, aZ, sZ, GZ, function(ZZ) {
-           if (1 == Af) throw new Error("out of js stack");
-           return zf[--Af] = ZZ, Af
-         }(pZ));
-       let gZ;
-       return 0 !== NZ[0] && (gZ = rf(NZ[0], NZ[1]).slice(), Ef.vKXq(NZ[0], 8 * NZ[1], 8)), gZ
-     } finally {
-       zf[Af++] = void 0
-     }
+   function rb(hh) {
+     if (void 0 !== Gb) return Gb;
+     void 0 !== hh && (Object.getPrototypeOf(hh) === Object.prototype ? ({
+       module: hh
+     } = hh) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
+     const bh = Tb();
+     hh instanceof WebAssembly.Module || (hh = new WebAssembly.Module(hh));
+     return Pb(new WebAssembly.Instance(hh, bh), hh)
```

#### 1187. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13644-L13658` → after: `L14514-L14551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14514-L14551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14514-L14551) · [Before (L13644-L13658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13644-L13658)

```diff
- 
-   function RZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-     const yZ = Jf(ZZ, Ef.nsvk),
-       rZ = tf,
-       NZ = of(fZ, Ef.nsvk),
-       gZ = tf,
-       IZ = Jf(aZ, Ef.nsvk),
-       CZ = tf,
-       KZ = of(sZ, Ef.nsvk),
-       vZ = tf,
-       uZ = Jf(GZ, Ef.nsvk),
-       qZ = tf,
-       zZ = of(pZ, Ef.nsvk),
-       hZ = tf;
-     return Ef.cvug(yZ, rZ, NZ, gZ, QZ, IZ, CZ, KZ, vZ, uZ, qZ, zZ, hZ) >>> 0
+   async function Ub(hh) {
+     if (void 0 !== Gb) return Gb;
+     void 0 !== hh && (Object.getPrototypeOf(hh) === Object.prototype ? ({
+       module_or_path: hh
+     } = hh) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
+     const bh = Tb();
+     ("string" === typeof hh || "function" === typeof Request && hh instanceof Request || "function" === typeof URL && hh instanceof URL) && (hh = fetch(hh));
+     const {
+       instance: Bh,
+       module: xh
+     } = await async function(hh, bh) {
+       if ("function" === typeof Response && hh instanceof Response) {
+         if (!hh.ok) throw new Error(`failed to fetch Wasm: ${hh.status} ${hh.statusText} fetching '${hh.url}'`);
+         if ("function" === typeof WebAssembly.instantiateStreaming) try {
+           return await WebAssembly.instantiateStreaming(hh, bh)
+         } catch (Bh) {
+ ... (22 more added lines; see GitHub link above)
```

#### 1188. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13662` → after: `L14555-L14568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14555-L14568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14555-L14568) · [Before (L13662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13662)

```diff
-     return Ef.d8hM() >>> 0
+     Gb = void 0, eb = void 0, lb = null, Yb = null, Qb = null, Lb = null, Ib = new Array(1024).fill(void 0), Ib.push(void 0, null, !0, !1), Jb = Ib.length, Hb++, Xb = tb((hh => Gb.wlMA(hh, 1))), Kb = tb((hh => Gb.DLwn(hh, 1)))
+   }
+   class Mb extends Error {
+     retryable;
+     constructor(hh, bh, Bh) {
+       super(hh, Bh), this.retryable = bh
+     }
+   }
+   class Eb extends Mb {
+     linkAlive;
+     constructor(hh, bh) {
+       let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       super(hh, bh), this.linkAlive = Bh
+     }
```

#### 1189. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13666` → after: `L14589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14589) · [Before (L13666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13666)

```diff
-     return Ef.EDJ5() >>> 0
+     return "ready" === hB
```

#### 1190. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13669-L13670` → after: `L14592-L14593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14592-L14593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14592-L14593) · [Before (L13669-L13670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13669-L13670)

```diff
-   function xZ(ZZ, fZ, QZ, aZ) {
-     return Ef.Z9zh(ZZ, fZ, QZ, aZ) >>> 0
+   function TB() {
+     return hB
```

#### 1191. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13673-L13674` → after: `L14596-L14598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14596-L14598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14596-L14598) · [Before (L13673-L13674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13673-L13674)

```diff
-   function wZ(ZZ, fZ, QZ, aZ, sZ, GZ) {
-     return Ef.sLqN(ZZ, fZ, QZ, aZ, sZ, GZ) >>> 0
+   function HB() {
+     return null === bB ? "not failed" : `${bB}: ${(hh=BB)instanceof Error?`${hh.name}: ${hh.message}`:String(hh)}`;
+     var hh
```

#### 1192. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13678` → after: `L14602-L14603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14602-L14603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14602-L14603) · [Before (L13678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13678)

```diff
-     return Ef.LiJW() >>> 0
+     if (!WB()) throw new Error(`Bloxd wasm is not ready (${TB()}): check isBloxdWasmReady() first`);
+     return vB
```

#### 1193. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13682` → after: `L14607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14607) · [Before (L13682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13682)

```diff
-     return Ef.XiIz() >>> 0
+     return RB
```

#### 1194. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13686` → after: `L14611-L14614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14611-L14614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14611-L14614) · [Before (L13686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13686)

```diff
-     return Ef.MUtS() >>> 0
+     if (!kB || 0 === oB) return 0;
+     const hh = new Uint32Array(kB.buffer, oB, 1),
+       bh = hh[0] ?? 0;
+     return hh[0] = 0, bh
```

#### 1195. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13690` → after: `L14618-L14619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14618-L14619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14618-L14619) · [Before (L13690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13690)

```diff
-     return Ef.qZsn() >>> 0
+     if (!kB) throw new Error("Bloxd wasm has not been instantiated");
+     return kB
```

#### 1196. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13693-L13694` → after: `L14622-L14641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14622-L14641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14622-L14641) · [Before (L13693-L13694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13693-L13694)

```diff
-   function Qf(ZZ, fZ, QZ, aZ) {
-     return Ef.TMnN(ZZ, fZ, QZ, aZ) >>> 0
+   function mB(hh, bh) {
+     let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+     if (wB()) {
+       let Vh;
+       try {
+         Vh = hh()
+       } catch (xh) {
+         return CB(xh, function(hh) {
+           return hh instanceof ub ? "integrity" : hh instanceof Eb ? "timeout" : hh instanceof Mb ? "fetch" : "compile"
+         }(xh)), !1
+       }
+       try {
+         lB(Bh, bh, Vh, bh.initSync({
+           module: Vh
+         }))
+       } catch (xh) {
+ ... (4 more added lines; see GitHub link above)
```

#### 1197. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13698` → after: `L14645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14645) · [Before (L13698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13698)

```diff
-     return Ef.eQ2N() >>> 0
+     return "unloaded" === hB && (hB = "loading", !0)
```

#### 1198. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13701-L13722` → after: `L14648-L14661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14648-L14661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14648-L14661) · [Before (L13701-L13722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13701-L13722)

```diff
-   function sf() {
-     return {
-       __proto__: null,
-       RSIe: {
-         __proto__: null,
-         OFsA: function(ZZ, fZ) {
-           return yf(Error(If(ZZ, fZ)))
-         },
-         StRg: function(ZZ, fZ) {
-           throw new Error(If(ZZ, fZ))
-         },
-         AOs4: function(ZZ, fZ, QZ, aZ) {
-           return qf(ZZ).call(qf(fZ), QZ, aZ)
-         },
-         NQPL: function(ZZ) {
-           qf(ZZ).call()
- ... (6 more removed lines; see GitHub link above)
+   function lB(hh, bh, Bh, xh) {
+     ZB = hh, vB = bh, VB = Bh, kB = xh.memory;
+     const {
+       RT: Vh
+     } = bh;
+     oB = "function" === typeof Vh ? Vh() : 0, hB = "ready",
+       function() {
+         if (nB) return;
+         nB = !0;
+         const hh = console.error;
+         console.error = function() {
+           for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
+           const [Vh] = Bh;
+           "string" === typeof Vh && Vh.startsWith("panicked at") && (RB = Vh, XB()), hh.apply(console, Bh)
```

#### 1199. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13724-L13725` → after: `L14663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14663) · [Before (L13724-L13725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13724-L13725)

```diff
-       }
-     }
+       }()
```

#### 1200. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13737-L13740` → after: `L14666-L14670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14666-L14670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14666-L14670) · [Before (L13737-L13740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13737-L13740)

```diff
-   function yf(ZZ) {
-     hf === zf.length && zf.push(zf.length + 1);
-     const fZ = hf;
-     return hf = zf[fZ], zf[fZ] = ZZ, fZ
+   function CB(hh, bh) {
+     hB = "failed", bB = bh, BB = hh, xB = !1, console.error(`Bloxd wasm failed (${bh}):`, hh);
+     const Bh = [...OB];
+     OB.clear();
+     for (const xh of Bh) iB(xh)
```

#### 1201. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13743-L13744` → after: `L14673-L14678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14673-L14678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14673-L14678) · [Before (L13743-L13744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13743-L13744)

```diff
-   function rf(ZZ, fZ) {
-     return ZZ >>>= 0, gf().subarray(ZZ / 8, ZZ / 8 + fZ)
+   function iB(hh) {
+     try {
+       hh()
+     } catch (bh) {
+       console.error("A Bloxd wasm failure listener threw:", bh)
+     }
```

#### 1202. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13754-L13759` → after: `L14683-L14685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14683-L14685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14683-L14685) · [Before (L13754-L13759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13754-L13759)

```diff
-       ef += fZ, ef >= Lf && (Sf = new TextDecoder("utf-8", {
-         ignoreBOM: !0,
-         fatal: !0
-       }), Sf.decode(), ef = fZ);
-       return Sf.decode(uf().subarray(ZZ, ZZ + fZ))
-     }(ZZ >>> 0, fZ)
+       if (!WB()) throw new Error(`Bloxd wasm is not ready (${TB()}): check isBloxdWasmReady() first`);
+       if (vB !== hh) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${bh}`)
+     }(xh, "the workers' module's exports"), xh
```

#### 1203. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13761-L13763` → after: `L14687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14687) · [Before (L13761-L13763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13761-L13763)

```diff
-   let Cf = null;
-   let Kf = null;
-   let vf = null;
+   const QB = ["none", "idle", "now"];
```

#### 1204. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13766` → after: `L14690-L14724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14690-L14724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14690-L14724) · [Before (L13766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13766)

```diff
-     return null !== vf && 0 !== vf.byteLength || (vf = new Uint8Array(Ef.memory.buffer)), vf
+     const hh = () => tB();
+     return {
+       memoryBytes: () => KB().buffer.byteLength,
+       reserveUpFront: bh => hh().VT(bh),
+       reserveAhead: bh => hh().xT(bh),
+       setCeiling: bh => {
+         hh().kT(bh)
+       },
+       lowWater: () => QB[hh().bT()] ?? "none",
+       stats: () => function(hh) {
+         const bh = new Uint32Array(KB().buffer, hh, 17),
+           Bh = hh => bh[hh] ?? 0,
+           xh = hh => ({
+             upFront: Bh(hh),
+             ahead: Bh(hh + 1),
+             onDemandInFrame: Bh(hh + 2),
+ ... (19 more added lines; see GitHub link above)
```

#### 1205. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13769-L13770` → after: `L14727-L14728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14727-L14728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14727-L14728) · [Before (L13769-L13770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13769-L13770)

```diff
-   function qf(ZZ) {
-     return zf[ZZ]
+   function pB(hh, bh, Bh) {
+     return new hh(KB().buffer, bh, Bh)
```

#### 1206. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13772-L13774` → after: `L14730-L14760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14730-L14760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14730-L14760) · [Before (L13772-L13774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13772-L13774)

```diff
-   let zf = new Array(1024).fill(void 0);
-   zf.push(void 0, null, !0, !1);
-   let hf = zf.length;
+   class dB {
+     type;
+     ptr;
+     length;
+     currentView;
+     constructor(hh, bh, Bh) {
+       this.type = hh, this.ptr = bh, this.length = Bh, this.currentView = pB(hh, bh, Bh)
+     }
+     view() {
+       return this.currentView.length !== this.length && (this.currentView = pB(this.type, this.ptr, this.length)), this.currentView
+     }
+   }
+   var IB = Bh(66857),
+     JB = Bh(419);
+   const SB = {
+       searchRadius: 150,
+ ... (15 more added lines; see GitHub link above)
```

#### 1207. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13776-L13778` → after: `L14762-L14763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14762-L14763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14762-L14763) · [Before (L13776-L13778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13776-L13778)

```diff
-   function of(ZZ, fZ) {
-     const QZ = fZ(2 * ZZ.length, 2) >>> 0;
-     return (null !== Cf && 0 !== Cf.byteLength || (Cf = new Uint16Array(Ef.memory.buffer)), Cf).set(ZZ, QZ / 2), tf = ZZ.length, QZ
+   function gB(hh) {
+     return (0, JB.G)(hh) ? NB.Forest : aB.has(hh.key) ? NB.Open : NB.Other
```

#### 1208. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13781-L13783` → after: `L14768-L14780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14768-L14780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14768-L14780) · [Before (L13781-L13783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13781-L13783)

```diff
-   function nf(ZZ, fZ) {
-     const QZ = fZ(4 * ZZ.length, 4) >>> 0;
-     return (null !== Kf && 0 !== Kf.byteLength || (Kf = new Uint32Array(Ef.memory.buffer)), Kf).set(ZZ, QZ / 4), tf = ZZ.length, QZ
+   function qB(hh) {
+     const bh = Math.floor(hh / SB.sampleStep),
+       Bh = [];
+     for (let xh = -bh; xh <= bh; xh++)
+       for (let Vh = -bh; Vh <= bh; Vh++) {
+         const bh = Math.hypot(xh, Vh) * SB.sampleStep;
+         bh <= hh && Bh.push({
+           i: xh,
+           k: Vh,
+           cv: bh
+         })
+       }
+     return Bh.sort(((hh, bh) => hh.cv - bh.cv))
```

#### 1209. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13786-L13788` → after: `L14783-L14790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14783-L14790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14783-L14790) · [Before (L13786-L13788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13786-L13788)

```diff
-   function Jf(ZZ, fZ) {
-     const QZ = fZ(8 * ZZ.length, 8) >>> 0;
-     return gf().set(ZZ, QZ / 8), tf = ZZ.length, QZ
+   function zB(hh) {
+     return Int32Array.from(hh, (hh => {
+       let {
+         i: bh,
+         k: Bh
+       } = hh;
+       return bh * sB + Bh
+     }))
```

#### 1210. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13791-L13795` → after: `L14794-L14813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14794-L14813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14794-L14813) · [Before (L13791-L13795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13791-L13795)

```diff
-   function bf(ZZ, fZ, QZ) {
-     if (void 0 === QZ) {
-       const QZ = Mf.encode(ZZ),
-         aZ = fZ(QZ.length, 1) >>> 0;
-       return uf().subarray(aZ, aZ + QZ.length).set(QZ), tf = QZ.length, aZ
+   function DB() {
+     return cB ??= function() {
+       const hh = qB(SB.maxForestDist);
+       return {
+         search: qB(SB.searchRadius),
+         surroundings: zB(qB(SB.surroundingsRadius)),
+         build: zB(qB(SB.buildRadius)),
+         nearForest: zB(hh),
+         firstFarEnough: hh.findIndex((hh => {
+           let {
+             cv: bh
+           } = hh;
+           return bh >= SB.minForestDist
+         }))
+       }
+     }(), cB
+ ... (4 more added lines; see GitHub link above)
```

#### 1211. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13797-L13804` → after: `L14815-L14845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14815-L14845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14815-L14845) · [Before (L13797-L13804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13797-L13804)

```diff
-     let aZ = ZZ.length,
-       sZ = fZ(aZ, 1) >>> 0;
-     const GZ = uf();
-     let pZ = 0;
-     for (; pZ < aZ; pZ++) {
-       const fZ = ZZ.charCodeAt(pZ);
-       if (fZ > 127) break;
-       GZ[sZ + pZ] = fZ
+     isOpenBesideForest(hh, bh) {
+       const Bh = eB(hh, bh);
+       if (this.landAt(Bh) !== NB.Open) return !1;
+       const {
+         nearForest: xh,
+         firstFarEnough: Vh
+       } = this.offsets;
+       for (let kh = 0; kh < xh.length; kh++)
+         if (this.landAt(Bh + xh[kh]) === NB.Forest) return kh >= Vh;
+       return !1
+     }* hasEnoughOfBothSteps(hh, bh) {
+       const Bh = eB(hh, bh),
+         {
+           surroundings: xh
+         } = this.offsets;
+       let Vh = 0,
+ ... (15 more added lines; see GitHub link above)
```

#### 1212. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13806-L13809` → after: `L14847-L14848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14847-L14848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14847-L14848) · [Before (L13806-L13809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13806-L13809)

```diff
-     if (pZ !== aZ) {
-       0 !== pZ && (ZZ = ZZ.slice(pZ)), sZ = QZ(sZ, aZ, aZ = pZ + 3 * ZZ.length, 1) >>> 0;
-       const fZ = uf().subarray(sZ + pZ, sZ + aZ);
-       pZ += Mf.encodeInto(ZZ, fZ).written, sZ = QZ(sZ, aZ, pZ, 1) >>> 0
+     landAt(hh) {
+       return 255 === this.lands[hh] && (this.lands[hh] = gB(this.biomeAt(this.worldX(hh), this.worldZ(hh)))), this.lands[hh]
```

#### 1213. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13811-L13833` → after: `L14850-L14851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14850-L14851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14850-L14851) · [Before (L13811-L13833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13811-L13833)

```diff
-     return tf = pZ, sZ
-   }
-   let Af = 1024;
- 
-   function Wf(ZZ) {
-     const fZ = qf(ZZ);
-     return function(ZZ) {
-       ZZ < 1028 || (zf[ZZ] = hf, hf = ZZ)
-     }(ZZ), fZ
-   }
-   let Sf = new TextDecoder("utf-8", {
-     ignoreBOM: !0,
-     fatal: !0
-   });
-   Sf.decode();
-   const Lf = 2146435072;
- ... (7 more removed lines; see GitHub link above)
+     worldX(hh) {
+       return this.pointX + (Math.floor(hh / sB) - FB) * SB.sampleStep
```

#### 1214. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13835-L13836` → after: `L14853-L14856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14853-L14856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14853-L14856) · [Before (L13835-L13836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13835-L13836)

```diff
-   });
-   let Xf, df, Ef, tf = 0;
+     worldZ(hh) {
+       return this.pointZ + (hh % sB - FB) * SB.sampleStep
+     }
+   }
```

#### 1215. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13839` → after: `L14859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14859) · [Before (L13839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13839)

```diff
-     return df = ZZ, Ef = ZZ.exports, Xf = fZ, Nf = null, Cf = null, Kf = null, vf = null, Ef.GFY2(), Ef
+     return (hh + FB) * sB + bh + FB
```

#### 1216. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13842-L13849` → after: `L14862-L14900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14862-L14900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14862-L14900) · [Before (L13842-L13849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13842-L13849)

```diff
-   function Pf(ZZ) {
-     if (void 0 !== Ef) return Ef;
-     void 0 !== ZZ && (Object.getPrototypeOf(ZZ) === Object.prototype ? ({
-       module: ZZ
-     } = ZZ) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
-     const fZ = sf();
-     ZZ instanceof WebAssembly.Module || (ZZ = new WebAssembly.Module(ZZ));
-     return Hf(new WebAssembly.Instance(ZZ, fZ), ZZ)
+   function* GB(hh, bh, Bh) {
+     if (!(yield* function*(hh, bh, Bh) {
+         const xh = SB.searchRadius + SB.surroundingsRadius;
+         let Vh = !1,
+           kh = !1;
+         for (let Oh = -xh; Oh <= xh; Oh += 30) {
+           yield;
+           for (let vh = -xh; vh <= xh; vh += 30) {
+             const xh = gB(hh(bh + Oh, Bh + vh));
+             if (Vh ||= xh === NB.Forest, kh ||= xh === NB.Open, Vh && kh) return !0
+           }
+         }
+         return !1
+       }(hh, bh, Bh))) return null;
+     const xh = new jB(hh, bh, Bh);
+     return yield* function*(hh, bh) {
+ ... (23 more added lines; see GitHub link above)
```

#### 1217. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13851-L13876` → after: `L14902-L14927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14902-L14927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14902-L14927) · [Before (L13851-L13876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13851-L13876)

```diff
-   async function Uf(ZZ) {
-     if (void 0 !== Ef) return Ef;
-     void 0 !== ZZ && (Object.getPrototypeOf(ZZ) === Object.prototype ? ({
-       module_or_path: ZZ
-     } = ZZ) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
-     const fZ = sf();
-     ("string" === typeof ZZ || "function" === typeof Request && ZZ instanceof Request || "function" === typeof URL && ZZ instanceof URL) && (ZZ = fetch(ZZ));
-     const {
-       instance: QZ,
-       module: aZ
-     } = await async function(ZZ, fZ) {
-       if ("function" === typeof Response && ZZ instanceof Response) {
-         if (!ZZ.ok) throw new Error(`failed to fetch Wasm: ${ZZ.status} ${ZZ.statusText} fetching '${ZZ.url}'`);
-         if ("function" === typeof WebAssembly.instantiateStreaming) try {
-           return await WebAssembly.instantiateStreaming(ZZ, fZ)
-         } catch (QZ) {
- ... (10 more removed lines; see GitHub link above)
+   var yB = function(hh) {
+     return hh[hh.Water = 1] = "Water", hh[hh.CaveOpening = 2] = "CaveOpening", hh[hh.Occupied = 4] = "Occupied", hh
+   }(yB || {});
+   class PB {
+     constructor(hh, bh, xh, Vh, kh, Oh, vh, Zh, Rh) {
+       var nh, oh, Wh;
+       let Th = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : {
+         bB: !1
+       };
+       this.defaultGenerator = void 0, this.layerEntries = void 0;
+       const {
+         bB: Hh
+       } = Th, th = null !== (nh = null === vh || void 0 === vh ? void 0 : vh.ub) && void 0 !== nh ? nh : null, {
+         WorldGenerator: fh
+       } = Bh(66975), Xh = function(hh, bh, Bh) {
+         if (null === hh) return null;
+ ... (10 more added lines; see GitHub link above)
```

#### 1218. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13878-L13885` → after: `L14929-L15008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14929-L15008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14929-L15008) · [Before (L13878-L13885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13878-L13885)

```diff
-         const aZ = await ZZ.arrayBuffer();
-         return await WebAssembly.instantiate(aZ, fZ)
-       } {
-         const QZ = await WebAssembly.instantiate(ZZ, fZ);
-         return QZ instanceof WebAssembly.Instance ? {
-           instance: QZ,
-           module: ZZ
-         } : QZ
+         const kh = Vh(),
+           Oh = function(hh, bh) {
+             if (!bh.parseOptions) {
+               if (null !== hh.Mb) throw new Error(`Custom world-gen terrain "${hh.name}" takes no options`);
+               return null
+             }
+             let Bh = null;
+             if (null !== hh.Mb) try {
+               Bh = JSON.parse(hh.Mb)
+             } catch (xh) {
+               throw new Error(`Custom world-gen terrain "${hh.name}" has invalid optionsJson: ${String(xh)}`, {
+                 cause: xh
+               })
+             }
+             return bh.parseOptions(Bh)
+           }(xh, kh);
+ ... (64 more added lines; see GitHub link above)
```

#### 1219. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13895-L13900` → after: `L15011-L15015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15011-L15015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15011-L15015) · [Before (L13895-L13900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13895-L13900)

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

#### 1220. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13921-L13922` → after: `L15019-L15030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15019-L15030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15019-L15030) · [Before (L13921-L13922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13921-L13922)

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

#### 1221. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13925-L13926` → after: `L15033-L15045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15033-L15045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15033-L15045) · [Before (L13925-L13926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13925-L13926)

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

#### 1222. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13929-L13931` → after: `L15048-L15050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15048-L15050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15048-L15050) · [Before (L13929-L13931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13929-L13931)

```diff
-   function aQ() {
-     return null === Of ? "not failed" : `${Of}: ${(ZZ=Ff)instanceof Error?`${ZZ.name}: ${ZZ.message}`:String(ZZ)}`;
-     var ZZ
+   function AB(hh, bh, Bh) {
+     const xh = `${hh}|${bh}`;
+     if (void 0 === (0, JB.E)(xh, Bh)) throw new Error(`Custom world-gen cave decoration "${hh}" is missing directional variant "${xh}" required for wall/ceiling anchoring`)
```

#### 1223. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13934-L13936` → after: `L15053-L15054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15053-L15054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15053-L15054) · [Before (L13934-L13936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13934-L13936)

```diff
-   function sQ() {
-     if (!fQ()) throw new Error(`Bloxd wasm is not ready (${QQ()}): check isBloxdWasmReady() first`);
-     return xf
+   function MB(hh, bh, Bh) {
+     if (hh < 0 || hh > 1) throw new Error(`Custom world-gen cave decoration "${bh}" ${Bh} must be in [0, 1], got ${hh}`)
```

#### 1224. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13939-L13940` → after: `L15057-L15065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15057-L15065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15057-L15065) · [Before (L13939-L13940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13939-L13940)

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

#### 1225. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13943-L13947` → after: `L15068-L15073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15068-L15073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15068-L15073) · [Before (L13943-L13947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13943-L13947)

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

#### 1226. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13949-L13952` → after: `L15075-L15109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15075-L15109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15075-L15109) · [Before (L13949-L13952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13949-L13952)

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

#### 1227. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13956-L13965` → after: `L15114-L15119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15114-L15119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15114-L15119) · [Before (L13956-L13965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13956-L13965)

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

#### 1228. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13967-L13969` → after: `L15121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15121) · [Before (L13967-L13969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13967-L13969)

```diff
-         gQ(QZ, fZ, sZ, fZ.initSync({
-           module: sZ
-         }))
+         return bh()
```

#### 1229. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13971` → after: `L15123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15123) · [Before (L13971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13971)

```diff
-         IQ(aZ, "instantiate")
+         throw hh(Bh), Bh
```

#### 1230. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13977-L13978` → after: `L15128-L15187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15128-L15187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15128-L15187) · [Before (L13977-L13978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13977-L13978)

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

#### 1231. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13982-L13984` → after: `L15191-L15192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15191-L15192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15191-L15192) · [Before (L13982-L13984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13982-L13984)

```diff
-     wf = ZZ, xf = fZ, Rf = QZ, mf = aZ.memory;
-     const {
-       ZK: sZ
+     let {
+       wasmView: Vh
```

#### 1232. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13986-L13996` → after: `L15194-L15209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15194-L15209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15194-L15209) · [Before (L13986-L13996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13986-L13996)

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

#### 1233. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14000-L14003` → after: `L15213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15213) · [Before (L14000-L14003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14000-L14003)

```diff
-     Yf = "failed", Of = fZ, Ff = ZZ, Tf = !1, console.error(`Bloxd wasm failed (${fZ}):`, ZZ);
-     const QZ = [...lf];
-     lf.clear();
-     for (const aZ of QZ) CQ(aZ)
+     hh.f(bh.multiplier, bh.offset)
```

#### 1234. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14007-L14018` → after: `L15217-L15235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15217-L15235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15217-L15235) · [Before (L14007-L14018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14007-L14018)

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

#### 1235. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14020` → after: `L15237-L15239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15237-L15239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15237-L15239) · [Before (L14020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14020)

```diff
-   const vQ = ["none", "idle", "now"];
+   const Zx = new Float64Array(0),
+     Rx = new Uint16Array(0);
+   const nx = new WeakMap;
```

#### 1236. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14022-L14029` → after: `L15241-L15269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15241-L15269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15241-L15269) · [Before (L14022-L14029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14022-L14029)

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

#### 1237. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14031-L14052` → after: `L15271-L15307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15271-L15307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15271-L15307) · [Before (L14031-L14052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14031-L14052)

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

#### 1238. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14054-L14086` → after: `L15309-L15346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15309-L15346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15309-L15346) · [Before (L14054-L14086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14054-L14086)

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

#### 1239. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14088-L14092` → after: `L15348-L15411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15348-L15411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15348-L15411) · [Before (L14088-L14092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14088-L14092)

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

#### 1240. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14094-L14100` → after: `L15413-L15436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15413-L15436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15413-L15436) · [Before (L14094-L14100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14094-L14100)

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

#### 1241. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14102-L14106` → after: `L15438-L15462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15438-L15462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15438-L15462) · [Before (L14102-L14106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14102-L14106)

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

#### 1242. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14108-L14124` → after: `L15464-L15472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15464-L15472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15464-L15472) · [Before (L14108-L14124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14108-L14124)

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

#### 1243. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14126-L14141` → after: `L15474-L15477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15474-L15477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15474-L15477) · [Before (L14126-L14141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14126-L14141)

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

#### 1244. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14143-L14151` → after: `L15479-L15526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15479-L15526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15479-L15526) · [Before (L14143-L14151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14143-L14151)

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

#### 1245. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14153-L14160` → after: `L15528-L15532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15528-L15532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15528-L15532) · [Before (L14153-L14160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14153-L14160)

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

#### 1246. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14164-L14190` → after: `L15536-L15538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15536-L15538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15536-L15538) · [Before (L14164-L14190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14164-L14190)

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

#### 1247. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14193-L14195` → after: `L15541-L15549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15541-L15549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15541-L15549) · [Before (L14193-L14195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14193-L14195)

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

#### 1248. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14199-L14218` → after: `L15553-L15554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15553-L15554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15553-L15554) · [Before (L14199-L14218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14199-L14218)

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

#### 1249. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14224-L14227` → after: `L15560-L15563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15560-L15563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15560-L15563) · [Before (L14224-L14227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14224-L14227)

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

#### 1250. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14232-L14235` → after: `L15568-L15571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15568-L15571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15568-L15571) · [Before (L14232-L14235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14232-L14235)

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

#### 1251. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14239-L14242` → after: `L15575-L15578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15575-L15578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15575-L15578) · [Before (L14239-L14242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14239-L14242)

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

#### 1252. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14246` → after: `L15582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15582) · [Before (L14246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14246)

```diff
-       Ss: null
+       Mb: null
```

#### 1253. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14249` → after: `L15585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15585) · [Before (L14249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14249)

```diff
-     [SQ]: () => QZ(66868).d
+     [tx]: () => Bh(66815).d
```

#### 1254. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14273` → after: `L15609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15609) · [Before (L14273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14273)

```diff
-       if (!VQ.includes(fZ)) throw new Error(`Invalid port offset "${ZZ}". Must be one of: ${VQ.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
+       if (!dx.includes(bh)) throw new Error(`Invalid port offset "${hh}". Must be one of: ${dx.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
```

#### 1255. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14351` → after: `L15687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15687) · [Before (L14351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14351)

```diff
-     const fZ = PQ() ? FQ : TQ;
+     const bh = Qx() ? ax : Nx;
```

#### 1256. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14698-L14981` → after: `L16034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16034) · [Before (L14698-L14981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14698-L14981)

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

#### 1257. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14983-L14986` → after: `L16036-L16039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16036-L16039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16036-L16039) · [Before (L14983-L14986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14983-L14986)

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

#### 1258. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14988-L14990` → after: `L16041-L16043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16041-L16043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16041-L16043) · [Before (L14988-L14990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14988-L14990)

```diff
-       addOctaves: (fZ, QZ, aZ) => {
-         const [sZ, GZ] = za(fZ);
-         return hZ((() => ZZ.zK(sZ, GZ, Float64Array.from(QZ), Float64Array.from(aZ))))
+       webSocketRateLimit: {
+         code: 4068,
+         text: "We have received too many requests.\nPlease try rejoining."
```

#### 1259. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14992-L14994` → after: `L16045-L16048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16045-L16048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16045-L16048) · [Before (L14992-L14994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14992-L14994)

```diff
-       addThreshold: (fZ, QZ, aZ, sZ, GZ, pZ) => {
-         const [yZ, rZ] = za(fZ);
-         return hZ((() => ZZ.hK(yZ, rZ, Float64Array.from(QZ), Float64Array.from(aZ), Float64Array.from(sZ), GZ, pZ)))
+       kickedBeforeJoinFinished: {
+         code: 4069,
+         text: "You were kicked from the game.",
+         canReconnect: !1
```

#### 1260. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14996-L15003` → after: `L16050-L16053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16050-L16053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16050-L16053) · [Before (L14996-L15003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14996-L15003)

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

#### 1261. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15005-L15008` → after: `L16055-L16058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16055-L16058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16055-L16058) · [Before (L15005-L15008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15005-L15008)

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

#### 1262. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15010-L15025` → after: `L16060-L16063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16060-L16063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16060-L16063) · [Before (L15010-L15025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15010-L15025)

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

#### 1263. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15027-L15029` → after: `L16065-L16068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16065-L16068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16065-L16068) · [Before (L15027-L15029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15027-L15029)

```diff
-       addCaves: fZ => {
-         const QZ = qa(fZ);
-         return hZ((() => ZZ.aK(QZ)))
+       serverUpdating: {
+         code: 4073,
+         text: "Bloxd is updating.",
+         canReconnect: !0
```

#### 1264. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15031-L15033` → after: `L16070-L16073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16070-L16073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16070-L16073) · [Before (L15031-L15033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15031-L15033)

```diff
-       cavesChunk: (fZ, QZ, aZ, sZ) => {
-         const GZ = hZ((() => (pZ().heights.view().set(sZ), ZZ.sK(fZ, QZ, aZ))));
-         return yZ(GZ, fZ) ? pZ().chunk.view().slice() : null
+       wasmClientNotAllowed: {
+         code: 4074,
+         text: "This server can't run this version of Bloxd yet. Please try again later.",
+         canReconnect: !1
```

#### 1265. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15035-L15042` → after: `L16075-L16078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16075-L16078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16075-L16078) · [Before (L15035-L15042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15035-L15042)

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

#### 1266. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15044-L15121` → after: `L16080-L16083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16080-L16083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16080-L16083) · [Before (L15044-L15121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15044-L15121)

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

#### 1267. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15123-L15131` → after: `L16085-L16088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16085-L16088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16085-L16088) · [Before (L15123-L15131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15123-L15131)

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

#### 1268. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15133-L15141` → after: `L16090-L16093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16090-L16093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16090-L16093) · [Before (L15133-L15141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15133-L15141)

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

#### 1269. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15143-L15185` → after: `L16095-L16098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16095-L16098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16095-L16098) · [Before (L15143-L15185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15143-L15185)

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

#### 1270. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15187-L15198` → after: `L16100-L16103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16100-L16103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16100-L16103) · [Before (L15187-L15198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15187-L15198)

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

#### 1271. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15200-L15201` → after: `L16105-L16116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16105-L16116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16105-L16116) · [Before (L15200-L15201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15200-L15201)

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

#### 1272. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15204-L15205` → after: `L16119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16119) · [Before (L15204-L15205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15204-L15205)

```diff
-     const fZ = new Uint16Array(ZZ.length);
-     return ha(ZZ, fZ, 0), fZ
+     return hh - Math.floor(hh / 6)
```

#### 1273. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15208-L15212` → after: `L16122-L16124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16122-L16124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16122-L16124) · [Before (L15208-L15212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15208-L15212)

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

#### 1274. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15214-L15216` → after: `L16126-L16129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16126-L16129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16126-L16129) · [Before (L15214-L15216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15214-L15216)

```diff
-     return ZZ.forEach(((ZZ, fZ) => {
-       sZ = ha(ZZ, QZ, sZ), aZ[fZ] = ZZ.length
-     })), [QZ, aZ]
+     for (let kh = -xh; kh <= xh; kh++)
+       for (let Oh = -xh; Oh <= xh; Oh++)
+         for (let vh = -xh; vh <= xh; vh++) ex(hh, bh, kh, Bh && 1 === Math.abs(Oh) ? 0 : Oh, vh) && Vh++;
+     return Vh
```

#### 1275. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15219-L15221` → after: `L16132-L16134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16132-L16134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16132-L16134) · [Before (L15219-L15221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15219-L15221)

```diff
-   function ha(ZZ, fZ, QZ) {
-     for (let aZ = 0; aZ < ZZ.length; aZ++) fZ[QZ + aZ] = ZZ.charCodeAt(aZ);
-     return QZ + ZZ.length
+   function ex(hh, bh, Bh, xh, Vh) {
+     const kh = Bh * Bh + Vh * Vh;
+     return hh === bh ? kh + xh * xh <= hh * hh : hh > bh ? Math.abs(xh) <= bh && kh + xh * xh <= hh * hh : kh <= hh * hh && kh + xh * xh <= bh * bh
```

#### 1276. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15231` → after: `L16152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16152) · [Before (L15231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15231)

```diff
-     const ZZ = Promise.all([QZ.e(101), QZ.e(103), QZ.e(102), QZ.e(104), QZ.e(100), QZ.e(96)]).then((() => QZ(68820))).then((ZZ => {
+     const hh = Promise.all([Bh.e(102), Bh.e(104), Bh.e(103), Bh.e(105), Bh.e(101), Bh.e(97)]).then((() => Bh(68774))).then((hh => {
```

#### 1277. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15281` → after: `L16202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16202) · [Before (L15281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15281)

```diff
-               reason: `its memory stats trapped (${String(fZ)})`,
+               reason: `its memory stats trapped (${String(bh)})`,
```

#### 1278. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15288-L15289` → after: `L16209-L16214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16209-L16214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16209-L16214) · [Before (L15288-L15289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15288-L15289)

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

#### 1279. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15291` → after: `L16216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16216) · [Before (L15291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15291)

```diff
-                 return String.fromCharCode(...new Uint8Array(yQ().buffer, ZZ.lK(), 32))
+                 return String.fromCharCode(...new Uint8Array(KB().buffer, hh.fH(), 32))
```

#### 1280. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15304` → after: `L16229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16229) · [Before (L15304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15304)

```diff
-               yZ = IZ.IC, vZ = new Uint16Array(yZ * yZ * yZ),
+               vh = oh.KW, Hh = new Uint16Array(vh * vh * vh),
```

#### 1281. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15313` → after: `L16238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16238) · [Before (L15313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15313)

```diff
-                           reason: `the memory ceiling was not set (${String(aZ)})`
+                           reason: `the memory ceiling was not set (${String(xh)})`
```

#### 1282. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15317` → after: `L16242-L16245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16242-L16245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16242-L16245) · [Before (L15317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15317)

```diff
-                         CZ = ua(pZ(), zZ)
+                         Wh = ox(Oh(), {
+                           wasmView: pB,
+                           WasmBufferView: dB
+                         }, Xh)
```

#### 1283. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15321` → after: `L16249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16249) · [Before (L15321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15321)

```diff
-                           reason: `world-gen noise did not start (${String(aZ)})`
+                           reason: `world-gen noise did not start (${String(xh)})`
```

#### 1284. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15325` → after: `L16253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16253) · [Before (L15325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15325)

```diff
-                         NZ = new(KQ().OC)
+                         Rh = new(YB().EW)
```

#### 1285. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15329` → after: `L16257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16257) · [Before (L15329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15329)

```diff
-                           reason: `GeneratedChunkEncoder did not start (${String(aZ)})`
+                           reason: `GeneratedChunkEncoder did not start (${String(xh)})`
```

#### 1286. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15339` → after: `L16267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16267) · [Before (L15339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15339)

```diff
-                           reason: `${sa} (${String(fZ)})`
+                           reason: `${Px} (${String(bh)})`
```

#### 1287. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15344` → after: `L16272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16272) · [Before (L15344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15344)

```diff
-                       reason: `wasm did not start (${aQ()})`
+                       reason: `wasm did not start (${HB()})`
```

#### 1288. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15348` → after: `L16276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16276) · [Before (L15348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15348)

```diff
-                     reason: `chunk size ${yZ} is not the encoder's 32`
+                     reason: `chunk size ${vh} is not the encoder's 32`
```

#### 1289. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15361-L15362` → after: `L16289-L16290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16289-L16290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16289-L16290) · [Before (L15361-L15362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15361-L15362)

```diff
-                 KZ = (0, qQ.cb)(CZ, (() => new oQ(yZ, fZ.blockMetadata, fZ.itemMetadata, ZZ.ta, !1, ZZ.ia, ZZ.Pa, aZ, oZ, {
-                   es: ZZ.es
+                 Th = (0, IB.cb)(Wh, (() => new PB(vh, bh.blockMetadata, bh.itemMetadata, hh.Rb, !1, hh.nb, hh.Wb, xh, mh, {
+                   bB: hh.bB
```

#### 1290. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15379` → after: `L16307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16307) · [Before (L15379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15379)

```diff
-                   trap: null !== (rZ = qZ) && void 0 !== rZ ? rZ : zZ(new Error("no encoder"))
+                   trap: null !== (Zh = fh) && void 0 !== Zh ? Zh : Xh(new Error("no encoder"))
```

#### 1291. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15394` → after: `L16322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16322) · [Before (L15394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15394)

```diff
-                     const QZ = ZZ.xK(),
+                     const Bh = hh.XH(),
```

#### 1292. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15396` → after: `L16324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16324) · [Before (L15396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15396)

```diff
-                       sZ = fZ.byteLength >= aZ ? fZ : new ArrayBuffer(aZ),
+                       Vh = bh.byteLength >= xh ? bh : new ArrayBuffer(xh),
```

#### 1293. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15399` → after: `L16327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16327) · [Before (L15399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15399)

```diff
-                     return pZ.set(new Uint8Array(GZ, ZZ.lK(), iQ)), pZ.set(new Uint8Array(GZ, ZZ.wK(), QZ), iQ), {
+                     return Oh.set(new Uint8Array(kh, hh.fH(), ix)), Oh.set(new Uint8Array(kh, hh.mH(), Bh), ix), {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79)

#### 1. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L1-L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L1-L2) · [Before (L1-L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L1-L2)

```diff
- export const id = 98;
- export const ids = [98];
+ export const id = 99;
+ export const ids = [99];
```

#### 2. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L4)

```diff
-   55979: (ZZ, fZ, QZ) => {
+   56100: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L12) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L12)

```diff
-     const aZ = new(QZ(42108).d)(new URL(QZ.p + QZ.u(97), QZ.b), {
+     const xh = new(Bh(42054).b)(new URL(Bh.p + Bh.u(98), Bh.b), {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/yesNoDebug.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/yesNoDebug.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446)

#### 1. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L1-L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/yesNoDebug.js#L1-L2) · [Before (L1-L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/yesNoDebug.js#L1-L2)

```diff
- export const id = 99;
- export const ids = [99];
+ export const id = 100;
+ export const ids = [100];
```

#### 2. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/yesNoDebug.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/yesNoDebug.js#L4)

```diff
-   8166: (ZZ, fZ, QZ) => {
+   8176: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/yesNoDebug.js#L9) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/yesNoDebug.js#L9)

```diff
-       sZ = QZ(8169),
+       Vh = Bh(8185),
```

#### 4. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/yesNoDebug.js#L22) · [Before (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/yesNoDebug.js#L22)

```diff
-       return 0 === ZZ.count ? "reqs=0" : `reqs=${ZZ.count} top=${ZZ.topBusy?"busy":"ready"}`
+       return 0 === hh.count ? "reqs=0" : `reqs=${hh.count} top=${hh.topBusy?"busy":"ready"}`
```

#### 5. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/yesNoDebug.js#L29) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/yesNoDebug.js#L29)

```diff
-       return QZ ? `${fZ}.${QZ}` : fZ
+       return Bh ? `${bh}.${Bh}` : bh
```

#### 6. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/yesNoDebug.js#L45) · [Before (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/yesNoDebug.js#L45)

```diff
-         textEntry: (0, sZ.d)(ZZ.target) || uZ(ZZ.target),
+         textEntry: (0, Vh.c)(hh.target) || th(hh.target),
```

#### 7. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/yesNoDebug.js#L64) · [Before (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/yesNoDebug.js#L64)

```diff
-               fZ < rZ && (fZ += 1, ZZ.log(fZ === rZ ? `${QZ} (last line this page)` : QZ))
+               bh < Zh && (bh += 1, hh.log(bh === Zh ? `${Bh} (last line this page)` : Bh))
```

#### 8. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/yesNoDebug.js#L68) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/yesNoDebug.js#L68)

```diff
-               return fZ.count !== QZ && (CZ(`requests ${QZ}->${fZ.count}`), fZ.count > QZ && (sZ = !1), 0 === fZ.count && (aZ = ZZ.now()), QZ = fZ.count), fZ
+               return bh.count !== Bh && (Wh(`requests ${Bh}->${bh.count}`), bh.count > Bh && (Vh = !1), 0 === bh.count && (xh = hh.now()), Bh = bh.count), bh
```

#### 9. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/yesNoDebug.js#L75) · [Before (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/yesNoDebug.js#L75)

```diff
-               return fZ > 0 && ZZ.push(`+${fZ} in a text field`), ZZ.length > 0 ? ZZ.join(",") : "none"
+               return bh > 0 && hh.push(`+${bh} in a text field`), hh.length > 0 ? hh.join(",") : "none"
```

#### 10. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/yesNoDebug.js#L97) · [Before (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/yesNoDebug.js#L97)

```diff
-                 hZ = fZ.textEntry ? `${fZ.code} in a text field` : `${fZ.code} key=${fZ.key}`,
+                 Kh = bh.textEntry ? `${bh.code} in a text field` : `${bh.code} key=${bh.key}`,
```

#### 11. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L100` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/yesNoDebug.js#L100) · [Before (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/yesNoDebug.js#L100)

```diff
-                 CZ(`down ${hZ}${fZ.textEntry?"":` mods=${gZ(fZ)}`} held=${oZ}${fZ.repeat?" repeat":""} trusted=${fZ.trusted?1:0} target=${fZ.target} active=${zZ} locked=${rZ?1:0} focused=${qZ?1:0} ${IZ(pZ)} window=${aZ.reachedWindow?1:0} prevented=${aZ.prevented?1:0}`)
+                 Wh(`down ${Kh}${bh.textEntry?"":` mods=${nh(bh)}`} held=${mh}${bh.repeat?" repeat":""} trusted=${bh.trusted?1:0} target=${bh.target} active=${Xh} locked=${Zh?1:0} focused=${fh?1:0} ${oh(Oh)} window=${xh.reachedWindow?1:0} prevented=${xh.prevented?1:0}`)
```

#### 12. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L103` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/yesNoDebug.js#L103) · [Before (L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/yesNoDebug.js#L103)

```diff
-                 CZ(`after ${fZ.code} reqs ${pZ.count}->${ZZ.count}${ZZ.count>0?" top="+(ZZ.topBusy?"busy":"ready"):""}`)
+                 Wh(`after ${bh.code} reqs ${Oh.count}->${hh.count}${hh.count>0?" top="+(hh.topBusy?"busy":"ready"):""}`)
```

#### 13. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L110-L111` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L110-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/yesNoDebug.js#L110-L111) · [Before (L110-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/yesNoDebug.js#L110-L111)

```diff
-                 sZ = QZ ? ` after=${Math.round(ZZ.now()-QZ.at)}ms repeats=${QZ.repeats}` : " (down unheard)";
-               CZ(`up ${aZ}${sZ} mods=${gZ(fZ)} held=${uZ()}`)
+                 Vh = Bh ? ` after=${Math.round(hh.now()-Bh.at)}ms repeats=${Bh.repeats}` : " (down unheard)";
+               Wh(`up ${xh}${Vh} mods=${nh(bh)} held=${th()}`)
```

#### 14. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/yesNoDebug.js#L114) · [Before (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/yesNoDebug.js#L114)

```diff
-               vZ() && CZ(`publish ${fZ} held=${uZ()} ${IZ(ZZ.requests())}`)
+               Hh() && Wh(`publish ${bh} held=${th()} ${oh(hh.requests())}`)
```

#### 15. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L117` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/yesNoDebug.js#L117) · [Before (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/yesNoDebug.js#L117)

```diff
-               CZ(`press on request held=${uZ()} ${IZ(KZ())}`)
+               Wh(`press on request held=${th()} ${oh(Th())}`)
```

#### 16. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L120-L122` → after: `L120-L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L120-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/yesNoDebug.js#L120-L122) · [Before (L120-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/yesNoDebug.js#L120-L122)

```diff
-               GZ.size > 0 && vZ() && CZ(`blur held=${uZ()}`), GZ.clear()
-             },
-             oC: () => {
+               kh.size > 0 && Hh() && Wh(`blur held=${th()}`), kh.clear()
+             },
+             pW: () => {
```

#### 17. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/yesNoDebug.js#L128) · [Before (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/yesNoDebug.js#L128)

```diff
-             (0, GZ.i)("yesno", ZZ)
+             (0, kh.h)("yesno", hh)
```

#### 18. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/yesNoDebug.js#L177) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/yesNoDebug.js#L177)

```diff
-       for (const GZ of ["XKeyPressed", "YKeyPressed"]) aZ.l.subscribe(GZ, (() => {
+       for (const kh of ["XKeyPressed", "YKeyPressed"]) xh.i.subscribe(kh, (() => {
```

#### 19. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L181` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/yesNoDebug.js#L181) · [Before (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/yesNoDebug.js#L181)

```diff
-         QZ.oC()
+         Bh.pW()
```

#### 20. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L185` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/yesNoDebug.js#L185) · [Before (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/yesNoDebug.js#L185)

```diff
-   8169: (ZZ, fZ, QZ) => {
+   8185: (hh, bh, Bh) => {
```

#### 21. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/yesNoDebug.js#L188) · [Before (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/yesNoDebug.js#L188)

```diff
-       d: () => pZ,
+       c: () => Oh,
```

#### 22. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L191-L192` → after: `L191-L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L191-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/yesNoDebug.js#L191-L192) · [Before (L191-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/yesNoDebug.js#L191-L192)

```diff
-     var aZ = QZ(4543),
-       sZ = QZ(4548);
+     var xh = Bh(4835),
+       Vh = Bh(4843);
```

#### 23. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L203` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/yesNoDebug.js#L203) · [Before (L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/yesNoDebug.js#L203)

```diff
-           sZ !== fZ && (fZ = sZ, ZZ(aZ.l.UiCapture, aZ.B.Keyboard, 0, 0, sZ ? aZ.B.Keyboard : 0))
+           Vh !== bh && (bh = Vh, hh(xh.j.UiCapture, xh.z.Keyboard, 0, 0, Vh ? xh.z.Keyboard : 0))
```

#### 24. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L227` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/yesNoDebug.js#L227) · [Before (L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/yesNoDebug.js#L227)

```diff
-       rZ.set(aZ, (null !== (QZ = rZ.get(aZ)) && void 0 !== QZ ? QZ : 0) & ~ZZ | fZ & ZZ);
+       Zh.set(xh, (null !== (Bh = Zh.get(xh)) && void 0 !== Bh ? Bh : 0) & ~hh | bh & hh);
```

#### 25. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L230` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/yesNoDebug.js#L230) · [Before (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/yesNoDebug.js#L230)

```diff
-       return (0, sZ.u)(ZZ, GZ & ZZ)
+       return (0, Vh.E)(hh, kh & hh)
```

## `bloxd.io` · `bundles/bloxd.io/main.css` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/main.css` (1396 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1)

#### 1. `bundles/bloxd.io/main.css` (Changed code · before: `L3176-L3177` → after: `L3176-L3177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R3176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L3176-L3177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L3176-L3177) · [Before (L3176-L3177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L3176-L3177)

```diff
-   --buttonTextColour: #191202;
-   --buttonTextBorderColour: transparent
+   --buttonTextColour: #fff;
+   --buttonTextBorderColour: #2e3a66
```

#### 2. `bundles/bloxd.io/main.css` (Changed code · before: `L3188-L3189` → after: `L3193-L3194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R3193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L3193-L3194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L3193-L3194) · [Before (L3188-L3189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L3188-L3189)

```diff
-   --buttonTextColour: #ecedf0;
-   --buttonTextBorderColour: transparent
+   --buttonTextColour: #fff;
+   --buttonTextBorderColour: #2e3a66
```

#### 3. `bundles/bloxd.io/main.css` (Changed code · before: `L3196-L3197` → after: `L3201-L3202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R3201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L3201-L3202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L3201-L3202) · [Before (L3196-L3197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L3196-L3197)

```diff
-   --buttonTextColour: #eaf2fd;
-   --buttonTextBorderColour: transparent
+   --buttonTextColour: #fff;
+   --buttonTextBorderColour: #2e3a66
```

#### 4. `bundles/bloxd.io/main.css` (Changed code · before: `L3204-L3205` → after: `L3209-L3210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R3209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L3209-L3210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L3209-L3210) · [Before (L3204-L3205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L3204-L3205)

```diff
-   --buttonTextColour: #050d18;
-   --buttonTextBorderColour: transparent
+   --buttonTextColour: #fff;
+   --buttonTextBorderColour: #2e3a66
```

#### 5. `bundles/bloxd.io/main.css` (Changed code · before: `L3212-L3213` → after: `L3217-L3218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R3217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L3217-L3218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L3217-L3218) · [Before (L3212-L3213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L3212-L3213)

```diff
-   --buttonTextColour: #f5ebfb;
-   --buttonTextBorderColour: transparent
+   --buttonTextColour: #fff;
+   --buttonTextBorderColour: #2e3a66
```

#### 6. `bundles/bloxd.io/main.css` (Changed code · before: `L3220-L3221` → after: `L3225-L3226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R3225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L3225-L3226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L3225-L3226) · [Before (L3220-L3221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L3220-L3221)

```diff
-   --buttonTextColour: #03150b;
-   --buttonTextBorderColour: transparent
+   --buttonTextColour: #fff;
+   --buttonTextBorderColour: #2e3a66
```

#### 7. `bundles/bloxd.io/main.css` (Changed code · before: `L3228-L3229` → after: `L3233-L3234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R3233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L3233-L3234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L3233-L3234) · [Before (L3228-L3229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L3228-L3229)

```diff
-   --buttonTextColour: #170505;
-   --buttonTextBorderColour: transparent
+   --buttonTextColour: #fff;
+   --buttonTextBorderColour: #2e3a66
```

#### 8. `bundles/bloxd.io/main.css` (Changed code · before: `L3237` → after: `L3242-L3243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R3242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L3242-L3243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L3242-L3243) · [Before (L3237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L3237)

```diff
-   --buttonTextColour: #d2d2d2
+   --buttonTextColour: #d2d2d2;
+   --buttonTextBorderColour: transparent
```

#### 9. `bundles/bloxd.io/main.css` (Changed code · before: `L3245` → after: `L3251-L3252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R3251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L3251-L3252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L3251-L3252) · [Before (L3245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L3245)

```diff
-     --buttonTextColour: #170505;
+     --buttonTextColour: #fff;
+     --buttonTextBorderColour: #2e3a66;
```

#### 10. `bundles/bloxd.io/main.css` (Changed code · before: `L3255` → after: `L3262-L3263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R3262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L3262-L3263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L3262-L3263) · [Before (L3255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L3255)

```diff
-   --buttonTextColour: #170505;
+   --buttonTextColour: #fff;
+   --buttonTextBorderColour: #2e3a66;
```

#### 11. `bundles/bloxd.io/main.css` (Changed code · before: `L3264` → after: `L3272-L3273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R3272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L3272-L3273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L3272-L3273) · [Before (L3264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L3264)

```diff
-   --buttonTextColour: #170505;
+   --buttonTextColour: #fff;
+   --buttonTextBorderColour: #2e3a66;
```

#### 12. `bundles/bloxd.io/main.css` (Changed code · before: `L3273` → after: `L3282-L3283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R3282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L3282-L3283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L3282-L3283) · [Before (L3273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L3273)

```diff
-   --buttonTextColour: #170505;
+   --buttonTextColour: #fff;
+   --buttonTextBorderColour: #2e3a66;
```

#### 13. `bundles/bloxd.io/main.css` (Changed code · before: `L4579` → after: `L4595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R4595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L4595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L4595) · [Before (L4579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L4579)

```diff
-   top: calc(var(--InGameHeaderRowsHeight, 2.5rem) + .5rem);
+   top: calc(var(--InGameHeaderRowsHeight, 2.5rem) + .5rem + var(--inventory-ad-height, 0px));
```

#### 14. `bundles/bloxd.io/main.css` (Changed code · before: `L4587` → after: `L4603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R4603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L4603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L4603) · [Before (L4587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L4587)

```diff
- .TopRightElements:has(.TopRightIcons.Column) .TopRightAlerts>.NotificationToasts {
+ .TopRightElements:has(.TopRightIcons.Column) .TopRightAlerts>.NotificationToasts-inGame {
```

#### 15. `bundles/bloxd.io/main.css` (Changed code · before: `L4591` → after: `L4607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R4607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L4607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L4607) · [Before (L4591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L4591)

```diff
- .TopRightElements:has(.TopRightIcons.Column) .TopRightAlerts>.NotificationToasts .NotificationToast {
+ .TopRightElements:has(.TopRightIcons.Column) .TopRightAlerts>.NotificationToasts-inGame .NotificationToast {
```

#### 16. `bundles/bloxd.io/main.css` (Changed code · before: `L4595` → after: `L4611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R4611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L4611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L4611) · [Before (L4595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L4595)

```diff
- .TopRightElements:has(.TopRightIcons.Column) .TopRightAlerts>.NotificationToasts .NotificationToast:not(.NotificationToastMessage) {
+ .TopRightElements:has(.TopRightIcons.Column) .TopRightAlerts>.NotificationToasts-inGame .NotificationToast:not(.NotificationToastMessage) {
```

#### 17. `bundles/bloxd.io/main.css` (Changed code · before: `L5847-L5848` → after: `L5863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R5863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L5863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L5863) · [Before (L5847-L5848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L5847-L5848)

```diff
- .UiRequests {
-   align-items: flex-end;
+ .DirectMessagePopup {
```

#### 18. `bundles/bloxd.io/main.css` (Changed code · before: `L5851-L5853` → after: `L5866-L5868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R5866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L5866-L5868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L5866-L5868) · [Before (L5851-L5853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L5851-L5853)

```diff
-   gap: .5rem;
-   pointer-events: auto;
-   z-index: 1
+   gap: .8rem;
+   text-align: left;
+   width: min(34rem, 100vw - 4rem)
```

#### 19. `bundles/bloxd.io/main.css` (Changed code · before: `L5856-L5859` → after: `L5871-L5876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R5871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L5871-L5876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L5871-L5876) · [Before (L5856-L5859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L5856-L5859)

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

#### 20. `bundles/bloxd.io/main.css` (Changed code · before: `L5861-L5863` → after: `L5878-L5882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R5878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L5878-L5882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L5878-L5882) · [Before (L5861-L5863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L5861-L5863)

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

#### 21. `bundles/bloxd.io/main.css` (Changed code · before: `L5865-L5866` → after: `L5884-L5886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R5884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L5884-L5886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L5884-L5886) · [Before (L5865-L5866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L5865-L5866)

```diff
-   .UiRequests .UiRequestText .TextFromServerEntityName {
-     white-space: normal
+ @media(hover:hover) {
+   .DirectMessagePopup .DirectMessagePopupHeader .ProfilePreview:hover {
+     background-color: transparent
```

#### 22. `bundles/bloxd.io/main.css` (Changed code · before: `L5870-L5873` → after: `L5890-L5891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R5890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L5890-L5891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L5890-L5891) · [Before (L5870-L5873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L5870-L5873)

```diff
- .UiRequests .UiRequestContainer.UiRequestContainer-exit {
-   opacity: 1;
-   pointer-events: none;
-   transform: translateX(0)
+ .DirectMessagePopup .DirectMessagePopupHeader .ProfilePreview.pad-focused {
+   background-color: transparent
```

#### 23. `bundles/bloxd.io/main.css` (Changed code · before: `L5876-L5880` → after: `L5894-L5897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R5894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L5894-L5897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L5894-L5897) · [Before (L5876-L5880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L5876-L5880)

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

#### 24. `bundles/bloxd.io/main.css` (Changed code · before: `L5883-L5885` → after: `L5900-L5903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R5900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L5900-L5903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L5900-L5903) · [Before (L5883-L5885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L5883-L5885)

```diff
- .UiRequests .UiRequestContainer.RewardedAdUiRequestContainer {
-   animation: shake 3s infinite;
-   animation-delay: 6s
+ .DirectMessagePopup .DirectMessagePopupHeader .DirectMessagePopupFallbackName {
+   overflow-x: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 25. `bundles/bloxd.io/main.css` (Changed code · before: `L5888-L5890` → after: `L5906-L5908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R5906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L5906-L5908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L5906-L5908) · [Before (L5888-L5890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L5888-L5890)

```diff
- .UiRequests .UiRequestContainer.RewardedAdUiRequestContainer .UiRequest .UiRequestInner {
-   --boxEdgeColour: #ffb914;
-   isolation: isolate
+ .DirectMessagePopup .DirectMessagePopupActions {
+   display: flex;
+   gap: .5rem
```

#### 26. `bundles/bloxd.io/main.css` (Changed code · before: `L5893-L5901` → after: `L5911-L5912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R5911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L5911-L5912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L5911-L5912) · [Before (L5893-L5901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L5893-L5901)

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

#### 27. `bundles/bloxd.io/main.css` (Changed code · before: `L5904-L5907` → after: `L5915-L5920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R5915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L5915-L5920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L5915-L5920) · [Before (L5904-L5907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L5904-L5907)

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

#### 28. `bundles/bloxd.io/main.css` (Changed code · before: `L5909-L5911` → after: `L5922-L5929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R5922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L5922-L5929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L5922-L5929) · [Before (L5909-L5911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L5909-L5911)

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

#### 29. `bundles/bloxd.io/main.css` (Changed code · before: `L5913-L5915` → after: `L5931-L5941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R5931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L5931-L5941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L5931-L5941) · [Before (L5913-L5915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L5913-L5915)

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

#### 30. `bundles/bloxd.io/main.css` (Changed code · before: `L5918-L5923` → after: `L5944-L5946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R5944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L5944-L5946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L5944-L5946) · [Before (L5918-L5923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L5918-L5923)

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

#### 31. `bundles/bloxd.io/main.css` (Changed code · before: `L5926-L5933` → after: `L5949-L5950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R5949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L5949-L5950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L5949-L5950) · [Before (L5926-L5933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L5926-L5933)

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

#### 32. `bundles/bloxd.io/main.css` (Changed code · before: `L5936-L5947` → after: `L5953-L5955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R5953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L5953-L5955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L5953-L5955) · [Before (L5936-L5947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L5936-L5947)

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

#### 33. `bundles/bloxd.io/main.css` (Changed code · before: `L5950-L5951` → after: `L5958-L5960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R5958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L5958-L5960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L5958-L5960) · [Before (L5950-L5951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L5950-L5951)

```diff
- .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestOverlay.UiRequestOverlayDefault {
-   background-color: transparent
+ .DirectMessagePopup .DirectMessagePopupMessages .DirectMessagePopupEmpty {
+   color: #adadad;
+   margin: auto
```

#### 34. `bundles/bloxd.io/main.css` (Changed code · before: `L5954-L5956` → after: `L5963-L5965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R5963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L5963-L5965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L5963-L5965) · [Before (L5954-L5956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L5954-L5956)

```diff
- .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestOverlay.UiRequestOverlayLoading {
-   background-color: rgba(46, 58, 102, .9);
-   font-size: 2rem
+ .DirectMessagePopup .DirectMessagePopupMessages .DirectMessagePopupLoadOlder {
+   align-self: center;
+   flex-shrink: 0
```

#### 35. `bundles/bloxd.io/main.css` (Changed code · before: `L5959-L5960` → after: `L5968-L5973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R5968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L5968-L5973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L5968-L5973) · [Before (L5959-L5960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L5959-L5960)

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

#### 36. `bundles/bloxd.io/main.css` (Changed code · before: `L5963-L5965` → after: `L5976-L5978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R5976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L5976-L5978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L5976-L5978) · [Before (L5963-L5965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L5963-L5965)

```diff
- .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestOverlay.UiRequestOverlaySuccess .UiRequestSuccessOverlayIcon {
-   font-size: 2rem;
-   position: relative
+ .DirectMessagePopup .DirectMessagePopupMessages .DirectMessagePopupMessageLabel {
+   color: #adadad;
+   font-size: .75em
```

#### 37. `bundles/bloxd.io/main.css` (Changed code · before: `L5968-L5970` → after: `L5981-L5983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R5981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L5981-L5983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L5981-L5983) · [Before (L5968-L5970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L5968-L5970)

```diff
- .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestOverlay.UiRequestOverlaySuccess .UiRequestSuccessOverlayText {
-   font-size: 1.3rem;
-   font-weight: 700
+ .DirectMessagePopup .DirectMessagePopupMessages .DirectMessagePopupMessageMine {
+   align-self: flex-end;
+   background: #2e80ee
```

#### 38. `bundles/bloxd.io/main.css` (Changed code · before: `L5973-L5979` → after: `L5986-L5988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R5986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L5986-L5988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L5986-L5988) · [Before (L5973-L5979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L5973-L5979)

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

#### 39. `bundles/bloxd.io/main.css` (Changed code · before: `L5982-L5983` → after: `L5991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R5991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L5991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L5991) · [Before (L5982-L5983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L5982-L5983)

```diff
- .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestRight {
-   align-items: stretch;
+ .DirectMessagePopup .DirectMessagePopupComposer {
```

#### 40. `bundles/bloxd.io/main.css` (Changed code · before: `L5989-L5993` → after: `L5996-L6003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R5996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L5996-L6003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L5996-L6003) · [Before (L5989-L5993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L5989-L5993)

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

#### 41. `bundles/bloxd.io/main.css` (Changed code · before: `L5996-L6000` → after: `L6006-L6013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R6006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L6006-L6013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L6006-L6013) · [Before (L5996-L6000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L5996-L6000)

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

#### 42. `bundles/bloxd.io/main.css` (Changed code · before: `L6003-L6006` → after: `L6016-L6017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R6016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L6016-L6017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L6016-L6017) · [Before (L6003-L6006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L6003-L6006)

```diff
- .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestRight .UiRequestButtonList .UiRequestButton {
-   flex-grow: 1;
-   font-size: 1rem;
-   font-weight: 700
+ .DirectMessagePopup .DirectMessagePopupError {
+   color: #f39898
```

#### 43. `bundles/bloxd.io/main.css` (Changed code · before: `L6009-L6010` → after: `L6020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R6020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L6020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L6020) · [Before (L6009-L6010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L6009-L6010)

```diff
- .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestRight .UiRequestButtonList .UiRequestButton .ButtonBody {
-   align-items: center;
+ .DirectMessagePopup .DirectMessagePopupReport {
```

#### 44. `bundles/bloxd.io/main.css` (Changed code · before: `L6012-L6013` → after: `L6022-L6023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R6022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L6022-L6023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L6022-L6023) · [Before (L6012-L6013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L6012-L6013)

```diff
-   gap: 1rem;
-   justify-content: center
+   flex-direction: column;
+   gap: .6rem
```

#### 45. `bundles/bloxd.io/main.css` (Changed code · before: `L6016-L6017` → after: `L6026-L6029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R6026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L6026-L6029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L6026-L6029) · [Before (L6016-L6017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L6016-L6017)

```diff
- .UiRequests .UiRequestContainer .UiRequest .UiRequestInner .UiRequestRight .UiRequestButtonList .UiRequestButton .KeyboardButtonRepresentation {
-   font-size: .8rem
+ .DirectMessagePopup .DirectMessagePopupReport .DirectMessagePopupReportPolicies {
+   display: flex;
+   flex-direction: column;
+   gap: .3rem
```

#### 46. `bundles/bloxd.io/main.css` (Changed code · before: `L6020-L6023` → after: `L6032-L6039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R6032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L6032-L6039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L6032-L6039) · [Before (L6020-L6023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L6020-L6023)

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

#### 47. `bundles/bloxd.io/main.css` (Changed code · before: `L6025-L6027` → after: `L6041-L6044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R6041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L6041-L6044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/main.css#L6041-L6044) · [Before (L6025-L6027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/main.css#L6025-L6027)

```diff
-   25% {
-     transform: translateX(-50%) rotate(-4deg)
-   }
+ .DirectMessagePopup .DirectMessagePopupReport .DirectMessagePopupReportPolicies .DirectMessagePopupReportPolicy.Selected,
+ .DirectMessagePopup .DirectMessagePopupReport .DirectMessagePopupReportPolicies .DirectMessagePopupReportPolicy:hover {
+   background: rgba(57, 73, 128, .6)
+ }
```
