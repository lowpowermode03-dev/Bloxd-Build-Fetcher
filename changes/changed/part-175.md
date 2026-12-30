# Changed — Bundle Modifications Report (Part 175 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `175 / 182` (**244** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 174](part-174.md) · [Part 176 →](part-176.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (787 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed)

#### 278. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9869-L9870` → after: `L8830-L8841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8830-L8841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8830-L8841) · [Before (L9869-L9870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9869-L9870)

```diff
-               },
-               persisted: !0
+                 let km = um.floraGenerator;
+                 if (um.hasScatteredLakes && this.isBesideLake(Vm, Dm, Qm) && (this.random.reseed(`${Vm}|${Dm}|${this.seed}oasisShore`), this.random.next() < .85 && (cm.push(Am, tm, Zm), km = this.biomeSelector.baseBiome.floraGenerator)), !Pm.isInCave(Vm, tm, Dm, am) && !mx.c.isWi … [truncated]
+                   for (let Qm = tm + 1; Qm <= tm + um.maxFloraHeight; Qm += this.vy) ym.startY = Qm, km.addBiomeFloraToColumn(ym, mm, xm, Vm, Qm, Dm, tm)
+               }
+             return {
+               minTerrainHeight: em,
+               maxTerrainHeight: Fm,
+               hasWater: bm,
+               water: new Int32Array(Ym),
+               banks: new Int32Array(cm),
+               flora: new Int32Array(ym.blocks),
+               lilyPads: new Int32Array(Km)
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9873-L9880` → after: `L8844-L8976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8844-L8976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8844-L8976) · [Before (L9873-L9880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9873-L9880)

```diff
-           jsChestStr() {
-             const hh = `${this.seed}|${this.x}|${this.y}|${this.z}`,
-               bh = new Rh.l(`${hh}|lootChestIds`),
-               Bh = Mh(Eh, 21, (hh => Uint8Array.from({
-                 length: hh
-               }, (() => Math.floor(256 * bh.next()))))),
-               xh = this.lootChestInventoryDistribution.sample(new Rh.l(`${hh}|lootChest`), Bh);
-             return (0, Zh.A)(xh)
+           static hasFloraAt(mm, xm, Qm, am) {
+             let {
+               flora: Xm
+             } = mm;
+             for (let Om = 0; Om < Xm.length; Om += 4)
+               if (Xm[Om] === xm && Xm[Om + 2] === Qm && am.has(Xm[Om + 3])) return !0;
+             return !1
+           }
+           isInsideWater(mm, xm, Qm) {
+             return Qm.getOrGenerate(mm + 1, xm, Om.d.WaterHeight) !== nm.m && Qm.getOrGenerate(mm - 1, xm, Om.d.WaterHeight) !== nm.m && Qm.getOrGenerate(mm, xm + 1, Om.d.WaterHeight) !== nm.m && Qm.getOrGenerate(mm, xm - 1, Om.d.WaterHeight) !== nm.m
+           }
+           isBesideLake(mm, xm, Qm) {
+             return this.isLakeWater(mm + 1, xm, Qm) || this.isLakeWater(mm - 1, xm, Qm) || this.isLakeWater(mm, xm + 1, Qm) || this.isLakeWater(mm, xm - 1, Qm)
+           }
+           isLakeWater(mm, xm, Qm) {
+             return Qm.getOrGenerate(mm, xm, Om.d.WaterHeight) !== nm.m && 1 === Qm.getOrGenerate(mm, xm, Om.d.IsLake)
+ ... (117 more added lines; see GitHub link above)
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9883-L9898` → after: `L8979-L9003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8979-L9003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8979-L9003) · [Before (L9883-L9898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9883-L9898)

```diff
-         class aB {
-           constructor(hh) {
-             this.seed = void 0, this.KW = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.nativeLoot … [truncated]
-             const {
-               seed: bh,
-               KW: Bh,
-               blockMetadata: xh,
-               itemMetadata: Oh,
-               prefabSize: vh,
-               typeSettings: Zh
-             } = hh;
-             aB.BLOCK_ID_MAPPINGS || (aB.BLOCK_ID_MAPPINGS = new rh(xh)), vB || (vB = new Lh(Oh)), this.seed = bh, this.KW = Bh, this.nativeLoot = Wh.A ? (0, Wh.T)((() => function(hh) {
-               const bh = VB();
-               return null === bh ? null : {
-                 seed: hh,
-                 ...bh
+ 
+         function Ix(mm) {
+           const {
+             biomeSelector: xm,
+             surfaceGenerator: Qm,
+             caveDecorationGenerator: am,
+             chunkFiller: Xm
+           } = mm, Om = Xm.oreGenerator;
+           if (mm.vy !== rx || !Gx(xm, Qx.d, ["getBiomeFromId"]) || !Gx(Qm, Tx, ["getInfoForChunkColumn", "isInsideWater", "isBesideLake", "isLakeWater"]) || Qm.vy !== rx || Qm.biomeSelector !== xm || "string" !== typeof Qm.seed || Om.seed !== Qm.seed || am.seed !== Qm.seed) retur … [truncated]
+           const nm = function(mm) {
+               if (!Gx(mm, ox, ["getOreBlocksForChunk"]) || mm.vy !== rx) return null;
+               const xm = [];
+               for (const Qm of mm.xQ) {
+                 const mm = Ux(Qm.pointGenerator),
+                   am = hx([Qm.radius, Qm.Ax, Qm.Zx, Qm.OQ]);
+                 if (null === mm || null === am) return null;
+ ... (9 more added lines; see GitHub link above)
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9900-L9924` → after: `L9005-L9039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9005) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9005-L9039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9005-L9039) · [Before (L9900-L9924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9900-L9924)

```diff
-             }(bh))) : null, this.invisibleSolidBlockId = xh["Invisible Solid"].id, this.emptySpawnerBlockId = xh["Empty Spawner Block"].id, this.chestToLootChestBlockId = new Yh.b({
-               [xh.Chest.id]: xh["Loot Chest"].id,
-               [xh["Chest|meta|rot2"].id]: xh["Loot Chest|meta|rot2"].id,
-               [xh["Chest|meta|rot3"].id]: xh["Loot Chest|meta|rot3"].id,
-               [xh["Chest|meta|rot4"].id]: xh["Loot Chest|meta|rot4"].id
-             }, "number");
-             const Rh = {};
-             for (const Vh of kh.m) Rh[Vh] = xh[`${Vh} Spawner Block`].id;
-             this.mobTypeToSpawnerBlockId = Rh, this.defaultSpawnerBlockId = this.mobTypeToSpawnerBlockId[aB.DEFAULT_MOB_TYPE], this.prefabRadius = Math.ceil(vh / 2);
-             const nh = {};
-             for (const kh in Zh) {
-               const hh = Number(kh);
-               nh[hh] = {};
-               const {
-                 densitySettings: xh
-               } = Zh[hh];
- ... (9 more removed lines; see GitHub link above)
+               return xm
+             }(Om),
+             gm = function(mm, xm) {
+               if (!Gx(mm, tx, ["getDecorationsForChunkColumn", "collectClusterPlacements", "scatterClusterCells"]) || mm.vy !== rx) return null;
+               const Qm = Ux(mm.pointsGen),
+                 am = (0, xx.c)(mm.maxHalfBox),
+                 {
+                   numCaveTypes: Xm,
+                   caveTypeToBlockId: Om
+                 } = xm.caveMetadataForChunkCache;
+               if (null === Qm || null === am || 16 !== Xm) return null;
+               const nm = [];
+               for (const Ym of mm.configs) {
+                 const mm = Nx(Ym);
+                 if (null === mm) return null;
+                 nm.push(mm)
+ ... (19 more added lines; see GitHub link above)
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9927` → after: `L9049-L9059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9049-L9059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9049-L9059) · [Before (L9927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9927)

```diff
-             this.prefabCentrePointGeneratorPerDensityPerType = nh
+             of xm.zx) {
+             const mm = Fm.wastelandTables(),
+               xm = null === mm ? Km(Fm.floraGenerator) : (0, Zx.m)(mm),
+               Qm = (0, xx.c)(Fm.maxFloraHeight);
+             if (Fm.oreGenerator !== Om || -1 === xm || null === xm || null === Qm) return null;
+             em.push({
+               topwaterBlock: fx(Fm.topwaterBlockType),
+               hasScatteredLakes: Boolean(Fm.hasScatteredLakes),
+               maxFloraHeight: Qm,
+               flora: xm
+             })
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9929-L9933` → after: `L9061-L9068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9061-L9068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9061-L9068) · [Before (L9929-L9933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9929-L9933)

```diff
-           static isWithinPrefabClearing(hh, bh, Bh) {
-             for (const xh of Bh) {
-               if ((hh - xh.centreX) ** 2 + (bh - xh.centreZ) ** 2 < xh.prefab.clearingRadiusSquared) return !0
-             }
-             return !1
+           return {
+             seed: Qm.seed,
+             xQ: nm,
+             hx: gm,
+             floras: cm,
+             zx: em,
+             baseFlora: ym,
+             lilyPadId: fx(Qm.lilyPadId)
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9935-L9936` → after: `L9070-L9075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9070-L9075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9070-L9075) · [Before (L9935-L9936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9935-L9936)

```diff
-           prefabRandomAt(hh, bh) {
-             return new Rh.l(`${hh}|${bh}|${this.seed}|prefabGenerator`)
+         }
+         var Ex = Qm(66655);
+         let Bx = null;
+         class px {
+           constructor(mm, xm, Qm, Om, nm, gm, Ym, cm) {
+             this.biomeSelector = mm, this.noWaterHeightmapGenerator = xm, this.hydrology = Qm, this.lakeRadiusNoiseModifier = Om, this.seed = nm, this.needOutsideWaterDist = Ym, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, thi … [truncated]
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9938-L9959` → after: `L9077-L9093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9077-L9093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9077-L9093) · [Before (L9938-L9959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9938-L9959)

```diff
-           getLootPrefabCentres(hh, bh, Bh, xh, Vh) {
-             const kh = [];
-             for (const Oh in this.prefabCentrePointGeneratorPerDensityPerType) {
-               const vh = Number(Oh),
-                 Zh = this.prefabCentrePointGeneratorPerDensityPerType[vh];
-               for (const Oh in Zh) {
-                 const Rh = Number(Oh),
-                   nh = Zh[Rh];
-                 if (null === nh) continue;
-                 const oh = nh.gridSize;
-                 for (let Oh = Math.floor(hh / oh); Oh <= Math.floor((Bh - 1) / oh); Oh++)
-                   for (let Zh = Math.floor(bh / oh); Zh <= Math.floor((xh - 1) / oh); Zh++)
-                     for (const [oh, Wh] of nh.getCell(Oh, Zh).points) {
-                       if (oh < hh || oh >= Bh || Wh < bh || Wh >= xh) continue;
-                       const Oh = Vh.generate(oh, Wh)[0].biome.getRandomPrefab(this.prefabRandomAt(oh, Wh), vh, Rh);
-                       null !== Oh && Oh.chestLocations.length > 0 && kh.push({
- ... (6 more removed lines; see GitHub link above)
+           getWaterGenInfo(mm, xm, Qm) {
+             const Xm = this.maxRadius + Qm,
+               Om = Xm * Xm;
+             let nm, gm = null,
+               Ym = 0,
+               cm = 0,
+               Km = 1e4;
+             for (const ym of this.pointGenerator.getPointsAroundPoint(mm, xm)) {
+               if ((0, am.K)(ym, mm, xm) > Om) continue;
+               const Qm = this.getLakeAtOrigin(ym);
+               if (null === Qm) continue;
+               void 0 === nm && (nm = this.lakeRadiusNoiseModifier.getOctaves(mm, xm) + this.lakeRadiusNoiseAmplitude);
+               const Xm = (0, am.I)(Qm.origin, mm, xm),
+                 em = nm * (Qm.radius / this.maxRadius),
+                 Fm = Qm.radius - em,
+                 bm = Xm - Fm;
+ ... (1 more added lines; see GitHub link above)
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9961-L10009` → after: `L9095-L9101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9095-L9101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9095-L9101) · [Before (L9961-L10009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9961-L10009)

```diff
-             return kh
-           }
-           getPrefabsForChunk(hh, bh, Bh, xh, Vh, Oh, vh) {
-             const Zh = [],
-               Rh = this.KW >> 1,
-               nh = hh - this.prefabRadius,
-               oh = hh + this.KW + this.prefabRadius,
-               Wh = bh - this.prefabRadius,
-               Th = bh + this.KW + this.prefabRadius;
-             for (const Hh in this.prefabCentrePointGeneratorPerDensityPerType) {
-               const th = Number(Hh),
-                 fh = this.prefabCentrePointGeneratorPerDensityPerType[th];
-               for (const Hh in fh) {
-                 const Xh = Number(Hh),
-                   Kh = fh[Xh];
-                 if (null === Kh) continue;
- ... (33 more removed lines; see GitHub link above)
+             return null === gm ? null : {
+               distFromWater: Ym,
+               waterRadius: cm,
+               waterHeight: gm.waterHeight,
+               waterbedHeight: gm.bedHeight,
+               isLake: !0,
+               needOutsideWaterDist: this.needOutsideWaterDist
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10013-L10039` → after: `L9104-L9127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9104-L9127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9104-L9127) · [Before (L10013-L10039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10013-L10039)

```diff
-           prefabAtPoint(hh, bh, Bh, xh, Vh, kh) {
-             const Oh = hh.prefab,
-               vh = new Qh.c;
-             for (let nh = 0; nh < Oh.chestLocations.length; nh++) {
-               const bh = Oh.chestLocations[nh],
-                 Bh = qB(hh, bh.localX, bh.localZ),
-                 kh = zB(hh, bh.localX, bh.localZ),
-                 Zh = xh + bh.localY;
-               vh.set(Bh, Zh, kh, Vh[nh])
-             }
-             const Zh = new Qh.c;
-             for (let nh = 0; nh < Oh.spawnerBlockLocations.length; nh++) {
-               const bh = Oh.spawnerBlockLocations[nh],
-                 Bh = qB(hh, bh.localX, bh.localZ),
-                 Vh = zB(hh, bh.localX, bh.localZ),
-                 vh = xh + bh.localY,
- ... (11 more removed lines; see GitHub link above)
+           getLakeAtOrigin(mm) {
+             const xm = this.lakes.get(mm[0], mm[1]);
+             if (!(0, Ym.F)(xm)) return xm.lake;
+             const Qm = this.buildLake(mm);
+             return this.lakes.set(mm[0], mm[1], {
+               lake: Qm
+             }), Qm
+           }
+           buildLake(mm) {
+             const xm = this.biomeSelector.generate(mm[0], mm[1]);
+             if (!xm[0].biome.hasScatteredLakes) return null;
+             const {
+               minRadius: Qm,
+               maxRadius: am,
+               minGapFromHydrologyWater: Xm
+             } = this, Om = new cm.h(`${mm[0]}|${mm[1]}${this.seed}oasisLake`), nm = this.hydrology.getHydrologyWaterGenInfo(mm[0], mm[1]), gm = Math.floor(nm.distFromWater - nm.waterRadius - Xm);
+ ... (8 more added lines; see GitHub link above)
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10042-L10052` → after: `L9130-L9133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9130-L9133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9130-L9133) · [Before (L10042-L10052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10042-L10052)

```diff
-           static footprintRelief(hh, bh, Bh, xh, Vh) {
-             let Oh = 1 / 0,
-               vh = -1 / 0;
-             const Zh = Bh >> 1,
-               Rh = xh >> 1;
-             for (let nh = -Zh; nh <= Zh; nh += Math.max(1, Zh))
-               for (let Bh = -Rh; Bh <= Rh; Bh += Math.max(1, Rh)) {
-                 const xh = Vh.getOrGenerate(hh + nh, bh + Bh, kh.d.GroundHeight);
-                 Oh = Math.min(Oh, xh), vh = Math.max(vh, xh)
-               }
-             return vh - Oh
+         }
+         class lx {
+           constructor() {
+             this.hasLake = !1, this.lakeCreationHasBeenAttempted = !1, this.lakeWaterHeight = 0, this.lakeRadius = 0, this.lakeBedHeight = 0
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10054-L10064` → after: `L9135-L9171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9135-L9171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9135-L9171) · [Before (L10054-L10064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10054-L10064)

```diff
-           getPrefabGroundingInfo(hh, bh, Bh, xh, Vh) {
-             const kh = hh.prefab,
-               Oh = hh.centreX,
-               vh = hh.centreZ,
-               Zh = [];
-             if ("centre" === kh.groundingPoints) Zh.push([Oh, vh]);
-             else
-               for (const oh of kh.groundingPoints) {
-                 const bh = qB(hh, oh.localX, oh.localZ),
-                   Bh = zB(hh, oh.localX, oh.localZ);
-                 Zh.push([bh, Bh])
+         }
+         let Mx = null;
+         class ix {
+           constructor(mm, xm, Qm, Xm, Om, nm, gm, Ym) {
+             this.biomeSelector = mm, this.noWaterHeightmapGenerator = xm, this.needOutsideWaterBodyDist = nm, this.ox = Ym, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
+               width: 23,
+               atFlux: 800
+             }, this.lakeSettings = {
+               minRadius: 15,
+               maxRadius: 60,
+               maxRadiusAtFlux: 1700,
+               noLakeFluxCutoff: 50
+             }, this.widthOffset = 2, this.seed = void 0, this.lakeRadiusNoiseModifier = void 0, this.lakeRadiusNoiseAmplitude = void 0, this.lastReadInfo = {
+               cellX: NaN,
+               cellZ: NaN,
+               info: null
+ ... (21 more added lines; see GitHub link above)
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10066-L10075` → after: `L9173-L9175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9173-L9175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9173-L9175) · [Before (L10066-L10075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10066-L10075)

```diff
-             let Rh;
-             const nh = kh.undergroundYInterval;
-             if (null !== nh) {
-               const {
-                 tb: hh,
-                 fb: Bh
-               } = nh;
-               Rh = this.getCaveGroundingInfoFromGroundingPoints(Zh, kh.groundingRadius, bh, hh, Bh, xh)
-             } else Rh = this.getSurfaceGroundingInfoFromGroundingPoints(Zh, kh.groundingRadius, Bh, xh, Vh);
-             return Rh.anchorY += kh.yOffset, Rh
+               of mm)
+               if (am.hasScatteredLakes) return !0;
+             return this.biomeSelector.regionMayHaveScatteredLakes(xm, Qm)
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10077-L10103` → after: `L9177-L9179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9177-L9179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9177-L9179) · [Before (L10077-L10103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10077-L10103)

```diff
-           getSurfaceGroundingInfoFromGroundingPoints(hh, bh, Bh, xh, Vh) {
-             let vh = 1e4;
-             for (const Zh of hh) {
-               const hh = Zh[0],
-                 Rh = Zh[1];
-               for (let Zh = hh - bh; Zh < hh + bh; Zh++)
-                 for (let hh = Rh - bh; hh < Rh + bh; hh++) {
-                   if (Bh.getOrGenerate(Zh, hh, kh.d.WaterHeight) !== Oh.u) return {
-                     anchorY: -1e4,
-                     isOnSolidGround: !1
-                   };
-                   const bh = Bh.getOrGenerate(Zh, hh, kh.d.GroundHeight);
-                   if (Kh.isInCave(Zh, bh, hh, xh)) return {
-                     anchorY: -1e4,
-                     isOnSolidGround: !1
-                   };
- ... (11 more removed lines; see GitHub link above)
+           getDistToScatteredLakeEdge(mm, xm, Qm) {
+             const am = this.scatteredLakes.getWaterGenInfo(mm, xm, Qm);
+             return null === am ? 1e4 : Wx(am)
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10105-L10111` → after: `L9181-L9204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9181-L9204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9181-L9204) · [Before (L10105-L10111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10105-L10111)

```diff
-           getCaveGroundingInfoFromGroundingPoints(hh, bh, Bh, xh, Vh, kh) {
-             const Oh = [];
-             for (const Zh of hh) {
-               const hh = Zh[0],
-                 Bh = Zh[1];
-               for (let xh = hh - bh; xh < hh + bh; xh++)
-                 for (let hh = Bh - bh; hh < Bh + bh; hh++) ob(xh, hh, kh, !1, Oh)
+           getHydrologyWaterGenInfo(mm, xm) {
+             const Qm = [mm, xm],
+               Xm = this.getWaterInfo(mm, xm, !0);
+             let Om = 1e4,
+               nm = 0,
+               gm = 0,
+               Ym = 0,
+               cm = 0,
+               Km = 0,
+               ym = 0;
+             if (Xm.downhill) {
+               const {
+                 Ig: mm,
+                 fracAlong: xm,
+                 lineSegmentLength: em
+               } = (0, am.v)(Qm, Xm.origin, Xm.downhill.origin);
+ ... (8 more added lines; see GitHub link above)
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10113-L10115` → after: `L9206-L9223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9206-L9223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9206-L9223) · [Before (L10113-L10115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10113-L10115)

```diff
- 
-             function vh(hh, bh) {
-               return Math.floor(Bh.next() * (bh - hh + 1)) + hh
+             for (const em of Xm.uphills) {
+               const {
+                 Ig: mm,
+                 fracAlong: xm,
+                 lineSegmentLength: Fm
+               } = (0, am.v)(Qm, em.origin, Xm.origin), bm = Math.floor(mm);
+               let Vm = em.incomingFlux;
+               Vm += xm * em.selfFlux;
+               const Dm = Math.min(1, Vm / this.maxRiverSettings.atFlux),
+                 um = Math.max(1, Math.ceil(Dm * this.maxRiverSettings.width)),
+                 Pm = bm - um / 2;
+               if (Pm < Om)
+                 if (Om = Pm, nm = bm, Ym = Dm, gm = um, Km = em.originNoWaterHeight + -3, Xm.lakeInfo.hasLake) {
+                   ym = Xm.lakeInfo.lakeWaterHeight;
+                   const mm = Fm - Xm.lakeInfo.lakeRadius,
+                     Qm = Fm * xm;
+ ... (2 more added lines; see GitHub link above)
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10117-L10124` → after: `L9225-L9243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9225-L9243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9225-L9243) · [Before (L10117-L10124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10117-L10124)

```diff
-             if (0 === Oh.length) return {
-               anchorY: vh(xh, Vh),
-               isOnSolidGround: !0
-             };
-             if (function(hh, bh, Bh) {
-                 for (let xh = 0; xh < hh.length; xh++) {
-                   const Vh = hh[xh];
-                   (Vh.floorY < bh || Vh.floorY > Bh) && (hh.splice(xh, 1), xh--)
+             if (1e4 !== Om) {
+               let Qm = 1e4,
+                 em = 0;
+               if (Xm.lakeInfo.hasLake) {
+                 const Om = Xm.lakeInfo;
+                 let nm = this.lakeRadiusNoiseModifier.getOctaves(mm, xm);
+                 nm += this.lakeRadiusNoiseAmplitude;
+                 nm *= Om.lakeRadius / this.lakeSettings.maxRadius, em = Om.lakeRadius - nm, Qm = (0, am.I)(Xm.origin, mm, xm) - em
+               }
+               const Fm = Math.floor(ym + (Km - ym) * (1 - cm)),
+                 bm = Fm - (Math.ceil(10 * Ym) + 2);
+               if (Om < Qm) {
+                 return {
+                   distFromWater: nm,
+                   waterRadius: (gm + this.widthOffset) / 2,
+                   waterHeight: Fm,
+ ... (3 more added lines; see GitHub link above)
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10126-L10132` → after: `L9245-L9256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9245-L9256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9245-L9256) · [Before (L10126-L10132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10126-L10132)

```diff
-               }(Oh, xh, Vh), 0 === Oh.length) return {
-               anchorY: -1e4,
-               isOnSolidGround: !1
-             };
-             return {
-               anchorY: Oh[vh(0, Oh.length - 1)].floorY,
-               isOnSolidGround: !0
+               } {
+                 const Qm = (0, am.I)(Xm.origin, mm, xm),
+                   Om = Xm.lakeInfo;
+                 return {
+                   distFromWater: Qm,
+                   waterRadius: em,
+                   waterHeight: Om.lakeWaterHeight,
+                   waterbedHeight: Om.lakeBedHeight,
+                   isLake: !0,
+                   needOutsideWaterDist: this.needOutsideWaterBodyDist
+                 }
+               }
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10135-L10136` → after: `L9260-L9268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9260-L9268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9260-L9268) · [Before (L10135-L10136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10135-L10136)

```diff
-           specialBlockIds() {
-             return [this.invisibleSolidBlockId, this.emptySpawnerBlockId, this.defaultSpawnerBlockId, ...this.chestToLootChestBlockId.entries().flat()]
+           getWaterInfo(mm, xm, Qm) {
+             const am = Math.floor(mm / this.gridSize),
+               Xm = Math.floor(xm / this.gridSize),
+               Om = this.getCellInfo(am, Xm);
+             if (Om.uphills || this.fillInUphillInfo(am, Xm, Om), Om.downhill || Om.lakeInfo.lakeCreationHasBeenAttempted || (this.fillInLakeInfo(Om), Om.lakeInfo.lakeCreationHasBeenAttempted = !0), Qm && Om.downhill) {
+               const mm = this.getWaterInfo(Om.downhill.origin[0], Om.downhill.origin[1], !1);
+               Om.downhill.lakeInfo = mm.lakeInfo
+             }
+             return Om
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10138-L10139` → after: `L9270-L9315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9270-L9315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9270-L9315) · [Before (L10138-L10139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10138-L10139)

```diff
-           isLootChest(hh) {
-             return void 0 !== this.chestToLootChestBlockId.reverseGet(hh)
+           getCellInfo(mm, xm) {
+             if (mm === this.lastReadInfo.cellX && xm === this.lastReadInfo.cellZ) return this.lastReadInfo.info;
+             const Qm = this.waterBodyInfos.get(mm, xm);
+             if (!(0, Ym.F)(Qm)) return this.lastReadInfo.cellX = mm, this.lastReadInfo.cellZ = xm, this.lastReadInfo.info = Qm, Qm;
+             const am = this.getCellOrigin(mm, xm),
+               Xm = this.biomeSelector.generate(am[0], am[1]),
+               Om = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(am[0], am[1], Xm),
+               nm = {
+                 origin: am,
+                 originNoWaterHeight: Om,
+                 downhill: this.getDownhillFromCell(mm, xm, Om),
+                 uphills: null,
+                 incomingFlux: null,
+                 selfFlux: this.getRainfall(am[0], am[1]),
+                 lakeInfo: new lx
+               };
+ ... (30 more added lines; see GitHub link above)
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10141-L10142` → after: `L9317-L9337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9317-L9337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9317-L9337) · [Before (L10141-L10142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10141-L10142)

```diff
-           lootChestData(hh, bh, Bh, xh) {
-             return new SB(0, this.seed, hh, bh, Bh, xh, this.nativeLoot).generate()
+           getDownhillFromCell(mm, xm, Qm) {
+             const am = {
+               cell: [0, 0],
+               origin: null,
+               originNoWaterHeight: 0,
+               lakeInfo: new lx
+             };
+             let Xm = -1;
+             for (let Om = -1; Om <= 1; Om++)
+               for (let nm = -1; nm <= 1; nm++) {
+                 const gm = mm + Om,
+                   Ym = xm + nm,
+                   cm = Math.abs(Om) + Math.abs(nm);
+                 if (2 === cm || 0 === cm) continue;
+                 const Km = this.getCellOrigin(gm, Ym),
+                   ym = this.biomeSelector.generate(Km[0], Km[1]),
+ ... (5 more added lines; see GitHub link above)
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10144-L10156` → after: `L9339-L9343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9339-L9343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9339-L9343) · [Before (L10144-L10156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10144-L10156)

```diff
-           getBlockFromPrefabAtPoint(hh, bh, Bh, xh, Vh, kh) {
-             var Oh, vh;
-             let Zh = this.getPrefabBlock(hh, bh, Bh, xh, Vh);
-             if (0 === Zh) return Zh;
-             var Rh;
-             if (Zh === this.emptySpawnerBlockId && (Zh = null !== (Rh = xh.spawnerBlockLocationToBlockId.get(hh, bh, Bh)) && void 0 !== Rh ? Rh : this.defaultSpawnerBlockId), Zh < 0) return Zh;
-             if (Zh = null !== (Oh = null === (vh = xh.blockIdMapping) || void 0 === vh ? void 0 : vh[Zh]) && void 0 !== Oh ? Oh : Zh, this.isLootChest(Zh)) {
-               var nh;
-               const Vh = null !== (nh = xh.chestLocationToQuality.get(hh, bh, Bh)) && void 0 !== nh ? nh : aB.DEFAULT_CHEST_QUALITY,
-                 Oh = new SB(Zh, this.seed, hh, bh, Bh, Vh, this.nativeLoot);
-               kh.set(hh, bh, Bh, Oh)
-             }
-             return Zh
+           getCellOrigin(mm, xm) {
+             const Qm = mm * this.gridSize + this.gridSize / 2,
+               am = xm * this.gridSize + this.gridSize / 2,
+               Xm = new cm.h(`${mm}${xm}${this.seed}riverCell`);
+             return [Qm + Math.floor(Xm.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset), am + Math.floor(Xm.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset)]
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10158-L10170` → after: `L9345-L9354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9345-L9354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9345-L9354) · [Before (L10158-L10170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10158-L10170)

```diff
-           getPrefabBlock(hh, bh, Bh, xh, Vh) {
-             const kh = xh.prefab,
-               Oh = bh - xh.anchorY;
-             if (Oh < 0 || Oh >= kh.dimensionY) return 0;
-             const vh = function(hh, bh, Bh) {
-                 if (hh.shouldSwapXZ) return gB(hh, Bh);
-                 return NB(hh, bh)
-               }(xh, hh, Bh),
-               Zh = function(hh, bh, Bh) {
-                 if (hh.shouldSwapXZ) return NB(hh, bh);
-                 return gB(hh, Bh)
-               }(xh, hh, Bh);
-             return vh < 0 || vh >= kh.dimensionX || Zh < 0 || Zh >= kh.dimensionZ ? 0 : Vh.get(vh, Oh, Zh)
+           fillInLakeInfo(mm) {
+             const xm = mm.lakeInfo,
+               Qm = mm.incomingFlux + mm.selfFlux;
+             if (Qm < this.lakeSettings.noLakeFluxCutoff) return;
+             xm.hasLake = !0;
+             const am = Qm / this.lakeSettings.maxRadiusAtFlux,
+               Xm = this.lakeSettings.minRadius + Math.ceil(am * (this.lakeSettings.maxRadius - this.lakeSettings.minRadius));
+             xm.lakeRadius = Xm, xm.lakeWaterHeight = Math.floor(mm.originNoWaterHeight - 7);
+             const Om = 4 + .35 * Xm;
+             xm.lakeBedHeight = Math.floor(xm.lakeWaterHeight - Om)
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10172-L10208` → after: `L9356-L9357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9356-L9357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9356-L9357) · [Before (L10172-L10208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10172-L10208)

```diff
-           getDecodedPrefabSchematic(hh) {
-             const bh = aB.DECODED_PREFAB_SCHEMATIC_CACHE.get(hh.schematic);
-             if (void 0 !== bh) return bh;
-             const {
-               dimensionX: Bh,
-               dimensionY: xh,
-               dimensionZ: Vh
-             } = hh, kh = Ah()(new Int32Array(Bh * xh * Vh), [Bh, xh, Vh]), Oh = new Qh.c;
-             for (const vh of hh.chestLocations) Oh.set(vh.localX, vh.localY, vh.localZ, !0);
-             const Rh = new Qh.c;
-             for (const vh of hh.spawnerBlockLocations) Rh.set(vh.localX, vh.localY, vh.localZ, !0);
-             for (let nh = 0; nh < Bh; nh += Zh.z)
-               for (let bh = 0; bh < xh; bh += Zh.z)
-                 for (let oh = 0; oh < Vh; oh += Zh.z) {
-                   const Wh = Ah()(new Uint16Array(Zh.z * Zh.z * Zh.z), [Zh.z, Zh.z, Zh.z]),
-                     Th = hh.schematic.getRLEChunk((0, Zh.R)(nh), (0, Zh.R)(bh), (0, Zh.R)(oh));
- ... (21 more removed lines; see GitHub link above)
+           getRainfall(mm, xm) {
+             return 100
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10212-L10214` → after: `L9361-L9366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9361-L9366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9361-L9366) · [Before (L10212-L10214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10212-L10214)

```diff
-         function NB(hh, bh) {
-           let Bh = bh - hh.anchorX;
-           return null !== hh.xRotationOffset && (Bh = hh.xRotationOffset - Bh), Bh
+         function Wx(mm) {
+           let {
+             distFromWater: xm,
+             waterRadius: Qm
+           } = mm;
+           return xm - Qm
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10217-L10219` → after: `L9369-L9377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9369-L9377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9369-L9377) · [Before (L10217-L10219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10217-L10219)

```diff
-         function gB(hh, bh) {
-           let Bh = bh - hh.anchorZ;
-           return null !== hh.zRotationOffset && (Bh = hh.zRotationOffset - Bh), Bh
+         function jx(mm) {
+           return {
+             distFromWater: 1e4,
+             waterRadius: 0,
+             waterHeight: 0,
+             waterbedHeight: 0,
+             isLake: !1,
+             needOutsideWaterDist: mm
+           }
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10222-L10239` → after: `L9381-L9395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9381-L9395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9381-L9395) · [Before (L10222-L10239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10222-L10239)

```diff
-         function FB(hh, bh, Bh, xh, Vh) {
-           let kh = null,
-             Oh = null,
-             vh = Vh;
-           switch (xh) {
-             case 0:
-               break;
-             case 90:
-               kh = hh.dimensionX - 1, vh = !vh;
-               break;
-             case 180:
-               kh = hh.dimensionX - 1, Oh = hh.dimensionZ - 1;
-               break;
-             case 270:
-               Oh = hh.dimensionZ - 1, vh = !vh;
-               break;
- ... (2 more removed lines; see GitHub link above)
+         function zx(mm) {
+           var xm;
+           return null === mm ? null : null !== (xm = (0, xx.c)(mm)) && void 0 !== xm ? xm : void 0
+         }
+ 
+         function Lx(mm) {
+           if (!Gx(mm, cm.f, ["sample"])) return null;
+           const xm = mm.distribution;
+           if (!Array.isArray(xm) || 0 === xm.length) return null;
+           const Qm = [],
+             am = [];
+           for (const Xm of xm) {
+             const mm = (0, xx.c)(Xm.cumulativeProbability);
+             if (null === mm) return null;
+             Qm.push(mm), am.push(Xm.value)
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10242-L10249` → after: `L9398-L9401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9398-L9401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9398-L9401) · [Before (L10242-L10249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10242-L10249)

```diff
-             centreX: bh,
-             centreZ: Bh,
-             anchorX: bh - (hh.dimensionX >> 1),
-             anchorZ: Bh - (hh.dimensionZ >> 1),
-             prefab: hh,
-             xRotationOffset: kh,
-             zRotationOffset: Oh,
-             shouldSwapXZ: vh
+             spec: {
+               cumulative: Qm
+             },
+             values: am
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10254-L10263` → after: `L9406-L9417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9406-L9417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9406-L9417) · [Before (L10254-L10263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10254-L10263)

```diff
-           const {
-             prefab: Bh
-           } = hh, xh = Bh.dimensionX - 1, Vh = Bh.dimensionZ - 1, kh = qB(hh, 0, 0), Oh = qB(hh, xh, Vh), vh = zB(hh, 0, 0), Zh = zB(hh, xh, Vh);
-           return {
-             minX: Math.min(kh, Oh),
-             maxX: Math.max(kh, Oh),
-             tb: bh,
-             fb: bh + Bh.dimensionY - 1,
-             minZ: Math.min(vh, Zh),
-             maxZ: Math.max(vh, Zh)
+           if (!Array.isArray(mm)) return null;
+           const Qm = [];
+           for (const am of mm) {
+             const mm = (0, xx.c)(am.localX),
+               Xm = (0, xx.c)(am.localY),
+               Om = (0, xx.c)(am.localZ),
+               nm = Lx(am[xm]);
+             if (null === mm || null === Xm || null === Om || null === nm) return null;
+             Qm.push({
+               local: [mm, Xm, Om],
+               Ig: nm.spec
+             })
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10267-L10271` → after: `L9422-L9440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9422-L9440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9422-L9440) · [Before (L10267-L10271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10267-L10271)

```diff
-         function qB(hh, bh, Bh) {
-           return function(hh, bh) {
-             null !== hh.xRotationOffset && (bh = hh.xRotationOffset - bh);
-             return bh + hh.anchorX
-           }(hh, hh.shouldSwapXZ ? Bh : bh)
+         function Rx(mm, xm) {
+           if (null === mm) return null;
+           if ("object" !== typeof mm || void 0 === mm) return;
+           const {
+             density: Qm,
+             distribution: am
+           } = mm, Xm = (0, xx.c)(Qm), Om = Lx(am);
+           if (null === Xm || null === Om) return;
+           const nm = [];
+           for (const gm of Om.values) {
+             const mm = null === gm ? -1 : xm(gm);
+             if (-2 === mm) return;
+             nm.push(mm)
+           }
+           return {
+             density: Xm,
+ ... (3 more added lines; see GitHub link above)
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10274-L10298` → after: `L9443-L9470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9443-L9470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9443-L9470) · [Before (L10274-L10298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10274-L10298)

```diff
-         function zB(hh, bh, Bh) {
-           return function(hh, bh) {
-             null !== hh.zRotationOffset && (bh = hh.zRotationOffset - bh);
-             return bh + hh.anchorZ
-           }(hh, hh.shouldSwapXZ ? bh : Bh)
-         }
-         aB.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, aB.BLOCK_ID_MAPPINGS = void 0, aB.DEFAULT_MOB_TYPE = "Draugr Zombie", aB.DEFAULT_CHEST_QUALITY = Zh.i.COMMON;
-         var cB = function(hh) {
-             return hh[hh.STANDARD = 0] = "STANDARD", hh[hh.FRILLED = 1] = "FRILLED", hh[hh.TALL = 2] = "TALL", hh[hh.FLAT = 3] = "FLAT", hh[hh.DROOPY = 4] = "DROOPY", hh
-           }(cB || {}),
-           DB = function(hh) {
-             return hh[hh.TOP = 0] = "TOP", hh[hh.UPPER_MIDDLE = 1] = "UPPER_MIDDLE", hh[hh.MIDDLE = 2] = "MIDDLE", hh[hh.LOWER_MIDDLE = 3] = "LOWER_MIDDLE", hh[hh.BOTTOM = 4] = "BOTTOM", hh
-           }(DB || {}),
-           jB = function(hh) {
-             return hh[hh.CIRCLE = 0] = "CIRCLE", hh[hh.DIAMOND = 1] = "DIAMOND", hh
-           }(jB || {}),
- ... (9 more removed lines; see GitHub link above)
+         function Hx(mm) {
+           var xm, Qm, am;
+           const {
+             biomeSelector: nm,
+             treeGenerator: gm,
+             prefabGenerator: cm
+           } = mm, Km = cm, ym = gm;
+           if (32 !== mm.vy || 32 !== Km.vy || !Gx(mm, Ta, ["getDistToLakeEdge"]) || !Gx(mm.waterBodyGenerator, ix, ["getDistToScatteredLakeEdge"]) || !Gx(cm, hQ, ["getPrefabsForChunk", "prefabRandomAt", "getPrefabGroundingInfo", "getSurfaceGroundingInfoFromGroundingPoints", "getC … [truncated]
+           const Fm = Km.seed,
+             bm = (0, xx.c)(Km.prefabRadius),
+             Vm = Lx(nQ),
+             Dm = Lx(gQ);
+           if (null === bm || null === Vm || null === Dm || !Vm.values.every((mm => qx.includes(mm))) || !Dm.values.every((mm => "boolean" === typeof mm))) return null;
+           const um = [],
+             Pm = Km.prefabCentrePointGeneratorPerDensityPerType;
+           for (const Xm in Pm) {
+ ... (12 more added lines; see GitHub link above)
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10300-L10305` → after: `L9472-L9521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9472-L9521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9472-L9521) · [Before (L10300-L10305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10300-L10305)

```diff
-           static initCanopyGenerationSchemaByFunction(hh, bh) {
-             const Bh = new xh.h(2 * hh + 1, [-hh, -hh]);
-             for (let xh = -hh; xh <= hh; xh++)
-               for (let Vh = -hh; Vh <= hh; Vh++) {
-                 const hh = bh(xh, Vh);
-                 Bh.set(xh, Vh, hh)
+           const tm = [],
+             Jm = [],
+             Am = mm => {
+               let xm = tm.indexOf(mm);
+               if (-1 === xm) {
+                 const Qm = "object" === typeof mm && null !== mm ? function(mm) {
+                   const xm = [(0, xx.c)(mm.dimensionX), (0, xx.c)(mm.dimensionY), (0, xx.c)(mm.dimensionZ)],
+                     Qm = (0, xx.c)(mm.groundingRadius),
+                     am = (0, xx.c)(mm.yOffset),
+                     Xm = (0, xx.c)(mm.clearingRadiusSquared);
+                   if (xm.includes(null) || null === Qm || null === am || null === Xm) return null;
+                   const Om = "centre" === mm.groundingPoints,
+                     nm = [];
+                   if (!Om) {
+                     if (!Array.isArray(mm.groundingPoints)) return null;
+                     for (const xm of mm.groundingPoints) {
+ ... (34 more added lines; see GitHub link above)
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10307-L10375` → after: `L9523-L9539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9523-L9539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9523-L9539) · [Before (L10307-L10375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10307-L10375)

```diff
-             return Bh
-           }
-           constructor(hh, bh, Bh, xh, kh) {
-             this.KW = Bh, this.seed = xh, this.blockMetadata = kh, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
-             const Oh = 1 / 30;
-             if (this.treeInfos = {
-                 [Zh.w.Maple]: {
-                   trunkBlockId: kh["Maple Log"].id,
-                   trunkBaseId: kh["Maple Log|TreeBase|Maple"].id,
-                   canopyLeavesId: kh["Maple Leaves|TreeCanopy"].id,
-                   canopyLeavesWithDropId: kh["Fruity Maple Leaves"].id,
-                   canopyType: cB.STANDARD,
-                   vineProbability: Oh
-                 },
-                 [Zh.w.Pine]: {
-                   trunkBlockId: kh["Pine Log"].id,
- ... (53 more removed lines; see GitHub link above)
+               return xm
+             };
+           let Zm = !0;
+           const km = Gx(gm, WQ, ["getTreesForChunk", "getRandTreeInfo"]) && ym.seed === Fm ? function(mm) {
+               const xm = mm.variableDensitySettings;
+               if (!Gx(mm, Xm.d, [...dx, "isPoint", "poissonCell", "backendPoints"]) || mm.useJitteredGrid || !mm.useIsPoint || null === xm || "string" !== typeof mm.seed) return null;
+               const Qm = (0, xx.c)(mm.gridSize),
+                 am = (0, xx.c)(mm.minDist),
+                 Om = (0, xx.c)(mm.gridSize - (mm.customCellGap || mm.minDist)),
+                 nm = (0, xx.c)(xm.min),
+                 gm = (0, xx.c)(xm.max);
+               return null === Qm || null === am || null === Om || null === nm || null === gm ? null : {
+                 cells: {
+                   seed: mm.seed,
+                   gridSize: Qm,
+                   minDistance: am,
+ ... (1 more added lines; see GitHub link above)
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10377-L10382` → after: `L9541-L9563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9541-L9563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9541-L9563) · [Before (L10377-L10382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10377-L10382)

```diff
-                 [Zh.w.AutumnMaple]: {
-                   trunkBlockId: kh["Maple Log"].id,
-                   trunkBaseId: kh["Maple Log|TreeBase|Maple"].id,
-                   canopyLeavesId: kh["Autumn Maple Leaves|TreeCanopy"].id,
-                   canopyLeavesWithDropId: null,
-                   canopyType: cB.STANDARD,
+                 min: nm,
+                 max: gm
+               }
+             }(ym.treePointGen) : null,
+             om = (0, xx.c)(ym.maxTreeRadius);
+           null !== km && null !== om || (Zm = !1);
+           const Sm = null !== (xm = null === km || void 0 === km ? void 0 : km.max) && void 0 !== xm ? xm : 0,
+             Tm = function(mm) {
+               const xm = (0, xx.c)(mm.minTreeHeight),
+                 Qm = (0, xx.c)(mm.maxTreeHeight);
+               if (null === xm || null === Qm || "object" !== typeof mm.treeInfos || null === mm.treeInfos) return null;
+               const am = {};
+               for (const Xm of Object.keys(mm.treeInfos)) {
+                 const Om = mm.treeInfos[Xm],
+                   nm = Number(Xm);
+                 if (void 0 === Om || !Number.isInteger(nm) || nm < 0 || nm > 255) return null;
+ ... (7 more added lines; see GitHub link above)
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10491-L10506` → after: `L9566-L9598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9566-L9598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9566-L9598) · [Before (L10491-L10506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10491-L10506)

```diff
-               },
-               [cB.FLAT]: {
-                 canopyBottomOffset: 0,
-                 canopyTopOffset: 1,
-                 radius: 3,
-                 canopyLevelToGenerationSchema: {
-                   [DB.TOP]: GB.initCanopyGenerationSchemaByShape(2.2, 2.5, 3, jB.CIRCLE),
-                   [DB.UPPER_MIDDLE]: GB.initCanopyGenerationSchemaByFunction(3, ((hh, bh) => {
-                     if (Math.sqrt(hh * hh + bh * bh) > 3.2) return eB.NEVER;
-                     const Bh = Math.abs(hh),
-                       xh = Math.abs(bh);
-                     return 1 === Bh && 3 === xh || 3 === Bh && 1 === xh ? eB.SOMETIMES : eB.ALWAYS
-                   })),
-                   [DB.MIDDLE]: null,
-                   [DB.LOWER_MIDDLE]: null,
-                   [DB.BOTTOM]: null
+               }
+               return am
+             }(ym);
+           null === Tm && (Zm = !1);
+           const rm = [];
+           for (const {
+               biome: Xm
+             }
+             of nm.zx) {
+             const xm = (0, Zx.f)(Xm);
+             if (Xm.getRandomPrefab !== Ex.h.prototype.getRandomPrefab || Xm.hasPrefabs !== Ex.h.prototype.hasPrefabs || !xm && Xm.allowsPrefab !== Ex.h.prototype.allowsPrefab) return null;
+             let Qm = null;
+             if (Xm.canPlaceSurfacePrefab !== Ex.h.prototype.canPlaceSurfacePrefab) {
+               const xm = Xm;
+               if (Qm = (0, xx.c)(xm.maxPrefabDistFromLakeEdge), !(Xm instanceof Ex.C) || Xm.canPlaceSurfacePrefab !== Ex.C.prototype.canPlaceSurfacePrefab || xm.worldGenerator !== mm || null === Qm) return null
+             }
+ ... (17 more added lines; see GitHub link above)
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10509-L10522` → after: `L9631-L9821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9631-L9821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9631-L9821) · [Before (L10509-L10522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10509-L10522)

```diff
-               [cB.DROOPY]: {
-                 canopyBottomOffset: -2,
-                 canopyTopOffset: 1,
-                 radius: 2,
-                 canopyLevelToGenerationSchema: {
-                   [DB.TOP]: GB.initCanopyGenerationSchemaByShape(2, 2, 2, jB.CIRCLE),
-                   [DB.UPPER_MIDDLE]: GB.initCanopyGenerationSchemaByShape(2.2, 2.8, 2, jB.CIRCLE),
-                   [DB.MIDDLE]: null,
-                   [DB.LOWER_MIDDLE]: GB.initCanopyGenerationSchemaByFunction(2, ((hh, bh) => 2 === Math.abs(hh) && 2 === Math.abs(bh) ? eB.SOMETIMES : eB.ALWAYS)),
-                   [DB.BOTTOM]: GB.initCanopyGenerationSchemaByFunction(2, ((hh, bh) => {
-                     const Bh = Math.abs(hh),
-                       xh = Math.abs(bh);
-                     return 2 === Bh && 2 === xh || 0 === Bh && 1 === xh || 1 === Bh && 0 === xh ? eB.ALWAYS : eB.NEVER
-                   }))
+               treeMin: null !== (am = null === km || void 0 === km ? void 0 : km.min) && void 0 !== am ? am : 0,
+               treeMax: Sm,
+               maxTreeRadius: null !== om && void 0 !== om ? om : 0,
+               treeInfos: mQ(Tm),
+               fallenLogType: Ym.m.FallenLog
+             },
+             sm = {
+               prefabs: tm,
+               rotationValues: Vm.values,
+               mirrorValues: Dm.values
+             };
+           return !rm.some((mm => {
+             let {
+               treeMinDist: xm
+             } = mm;
+             return null !== xm
+ ... (175 more added lines; see GitHub link above)
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10539` → after: `L9826-L9829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9826-L9829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9826-L9829) · [Before (L10539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10539)

```diff
-           getTreesForChunk(hh, bh, Bh, xh, Vh, vh, nh) {
+         }
+         class eQ {
+           constructor(mm) {
+             this.itemCategoryDistributions = void 0, this.shouldEnchantDistribution = void 0, this.enchantmentTier = void 0;
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10541-L10563` → after: `L9831-L9874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9831-L9874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9831-L9874) · [Before (L10541-L10563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10541-L10563)

```diff
-             for (let Wh = hh - this.maxTreeRadius; Wh < hh + this.KW + this.maxTreeRadius; Wh++)
-               for (let hh = bh - this.maxTreeRadius; hh < bh + this.KW + this.maxTreeRadius; hh++) {
-                 if (!this.treePointGen.isPoint(Wh, hh)) continue;
-                 const bh = xh.biome(Wh, hh);
-                 if (null !== bh.treeMinDist) {
-                   if (bh.getTotalTreeChance() <= 0 && console.error("Biome", bh, "has 0 total tree chance"), Bh.getOrGenerate(Wh, hh, kh.d.WaterHeight) !== Oh.u) continue;
-                   const xh = Bh.getOrGenerate(Wh, hh, kh.d.GroundHeight);
-                   if (Kh.isInCave(Wh, xh, hh, Vh)) continue;
-                   if (aB.isWithinPrefabClearing(Wh, hh, vh)) continue;
-                   if (uh.e.isNearFixedPointPrefab(Wh, hh, nh)) continue;
-                   const Th = new Rh.l(`${Wh}${hh}${this.seed}treeHeight`),
-                     Hh = GB.getTreeTypeFromBiome(bh, Th);
-                   let {
-                     height: th,
-                     vineDir: fh
-                   } = this.getRandTreeInfo(Th, Hh);
- ... (7 more removed lines; see GitHub link above)
+             for (const am of mm.itemCategories) {
+               const mm = new cm.k(am.minItems, am.maxItems + 1),
+                 Xm = [];
+               for (const xm of am.items) {
+                 var Qm;
+                 const mm = xm.amount ? new cm.k(xm.amount.min, xm.amount.max + 1) : null,
+                   am = null !== (Qm = xm.itemAttributesDistribution) && void 0 !== Qm ? Qm : null;
+                 Xm.push({
+                   weight: xm.frequency,
+                   value: {
+                     name: xm.name,
+                     amountDistribution: mm,
+                     attributesDistribution: am
+                   }
+                 })
+               }
+ ... (28 more added lines; see GitHub link above)
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10588-L10593` → after: `L9882-L9885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9882-L9885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9882-L9885) · [Before (L10588-L10593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10588-L10593)

```diff
-           static getTreeTypeFromBiome(hh, bh) {
-             const Bh = Math.floor(bh.next() * hh.getTotalTreeChance());
-             let xh = 0,
-               Vh = 0;
-             for (; xh <= Bh;) xh += hh.treeChances[Vh].chance, Vh++;
-             return hh.treeChances[Vh - 1].treeType
+           getEnchantmentAttributesForItem(mm, xm, Qm) {
+             if (!this.shouldEnchantDistribution.sample(mm)) return null;
+             const am = YQ.getPossibleEnchantmentsForItem(Qm);
+             return 0 === am.length ? null : YQ.chooseRandomEnchantmentAttributes(mm, this.enchantmentTier, am, xm())
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10595-L10603` → after: `L9887-L10103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9887-L10103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9887-L10103) · [Before (L10595-L10603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10595-L10603)

```diff
-           addTreesToChunk(hh, bh, Bh, xh, Vh) {
-             for (const kh of Vh) {
-               const Vh = new Rh.l(`${kh.treeX}|${kh.treeZ}|${kh.trunkBase}|tree`);
-               if (kh.treeType === Zh.w.Dead || kh.treeType === Zh.w.FallenLog) {
-                 this.addDeadTreeToChunk(hh, bh, Bh, xh, kh, Vh);
-                 continue
-               }
-               const Oh = this.addTreeCanopyToChunk(hh, bh, Bh, xh, kh, Vh);
-               this.addTreeTrunkToChunk(hh, bh, Bh, xh, kh, Oh)
+         }
+ 
+         function FQ(mm, xm) {
+           let Qm = 0;
+           for (const Om of mm) Qm += Om.frequency;
+           const am = xm / Qm,
+             Xm = [];
+           for (const Om of mm) Xm.push({
+             ...Om,
+             frequency: Om.frequency * am
+           });
+           return Xm
+         }
+         var bQ = function(mm) {
+           return mm.WOOD = "Wood", mm.STONE = "Stone", mm.IRON = "Iron", mm.GOLD = "Gold", mm.DIAMOND = "Diamond", mm
+         }(bQ || {});
+ ... (201 more added lines; see GitHub link above)
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10605-L10620` → after: `L10105-L10110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10105-L10110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10105-L10110) · [Before (L10605-L10620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10605-L10620)

```diff
-           }
-           addDeadTreeToChunk(hh, bh, Bh, xh, Vh, kh) {
-             const Oh = this.deadWoodIds[Math.floor(kh.next() * this.deadWoodIds.length)],
-               {
-                 treeX: vh,
-                 treeZ: Rh,
-                 trunkBase: nh,
-                 height: oh
-               } = Vh,
-               Wh = (Vh, kh, vh) => {
-                 Vh >= bh && Vh < bh + this.KW && kh >= Bh && kh < Bh + this.KW && vh >= xh && vh < xh + this.KW && hh.set(Vh - bh, kh - Bh, vh - xh, Oh)
-               };
-             if (Vh.treeType === Zh.w.FallenLog) {
-               if (oh <= 1) return void Wh(vh, nh, Rh);
-               for (let hh = -1; hh < oh - 1; hh++) Wh(0 === Vh.vineDir ? vh + hh : vh, nh, 0 === Vh.vineDir ? Rh : Rh + hh);
-               return
+           }, {
+             name: "Maple Log",
+             frequency: 1,
+             amount: {
+               min: 10,
+               max: 20
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10622-L10630` → after: `L10112-L10117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10112-L10117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10112-L10117) · [Before (L10622-L10630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10622-L10630)

```diff
-             for (let Zh = nh; Zh < nh + oh; Zh++) Wh(vh, Zh, Rh);
-             const Th = oh <= 3 ? 1 : 1 + Math.floor(3 * kh.next()),
-               Hh = nh + (oh >> 1);
-             for (let Zh = 0; Zh < Th; Zh++) {
-               const hh = Hh + Math.floor(kh.next() * (nh + oh - Hh)),
-                 bh = Math.floor(4 * kh.next()),
-                 Bh = 0 === bh ? 1 : 1 === bh ? -1 : 0,
-                 xh = 2 === bh ? 1 : 3 === bh ? -1 : 0;
-               Wh(vh + Bh, hh, Rh + xh), kh.next() < .5 && Wh(vh + 2 * Bh, hh + (kh.next() < .6 ? 1 : 0), Rh + 2 * xh)
+           }, {
+             name: "Bricks",
+             frequency: .5,
+             amount: {
+               min: 15,
+               max: 40
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10632-L10667` → after: `L10119-L10124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10119-L10124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10119-L10124) · [Before (L10632-L10667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10632-L10667)

```diff
-             kh.next() < .35 && Wh(vh, nh + oh, Rh)
-           }
-           addTreeCanopyToChunk(hh, bh, Bh, xh, Vh, kh) {
-             const Oh = Vh.treeX,
-               vh = Vh.treeZ,
-               Zh = Vh.trunkBase,
-               Rh = Zh + Vh.height - 1,
-               nh = this.treeInfos[Vh.treeType],
-               oh = this.canopyInfos[nh.canopyType],
-               Wh = Zh + Vh.height + oh.canopyBottomOffset,
-               Th = Zh + Vh.height + oh.canopyTopOffset,
-               Hh = Math.max(Wh, Bh),
-               th = Math.min(Th, Bh + this.KW - 1);
-             if (th < Hh) return Wh;
-             const fh = Math.max(Oh - oh.radius, bh),
-               Xh = Math.min(Oh + oh.radius, bh + this.KW - 1);
- ... (20 more removed lines; see GitHub link above)
+           }, {
+             name: "Chalk",
+             frequency: .5,
+             amount: {
+               min: 15,
+               max: 40
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10669-L10686` → after: `L10126-L10147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10126-L10147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10126-L10147) · [Before (L10669-L10686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10669-L10686)

```diff
-           }
-           addFrilledCanopyToChunk(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh, oh, Wh, Th, Hh, th, fh, Xh) {
-             const Kh = Xh.next() < .7;
-             for (let mh = Oh; mh <= vh; mh++) {
-               const Oh = mh - Vh;
-               for (let Vh = Th; Vh <= Hh; Vh++) {
-                 const vh = th - Vh;
-                 let Th;
-                 if (0 === vh) Th = DB.TOP;
-                 else if (2 === vh) {
-                   if (!Kh) continue;
-                   Th = DB.LOWER_MIDDLE
-                 } else Th = 4 === vh ? DB.BOTTOM : DB.UPPER_MIDDLE;
-                 const Hh = fh[Th];
-                 for (let th = Zh; th <= Rh; th++) {
-                   const vh = th - kh;
- ... (2 more removed lines; see GitHub link above)
+           }], mm)
+         }
+ 
+         function oQ(mm) {
+           const xm = [
+               ["White Concrete", "Orange Concrete", "Magenta Concrete", "Light Blue Concrete", "Yellow Concrete", "Lime Concrete", "Pink Concrete", "Gray Concrete", "Light Gray Concrete", "Cyan Concrete", "Purple Concrete", "Blue Concrete", "Brown Concrete", "Green Concrete", "Re … [truncated]
+               ["Green Glass", "White Glass", "Light Gray Glass", "Gray Glass", "Black Glass", "Brown Glass", "Red Glass", "Orange Glass", "Yellow Glass", "Lime Glass", "Cyan Glass", "Light Blue Glass", "Blue Glass", "Purple Glass", "Magenta Glass", "Pink Glass"],
+               ["Patterned Green Glass", "Patterned White Glass", "Patterned Light Gray Glass", "Patterned Gray Glass", "Patterned Black Glass", "Patterned Brown Glass", "Patterned Red Glass", "Patterned Orange Glass", "Patterned Yellow Glass", "Patterned Lime Glass", "Patterned C … [truncated]
+               ["White Baked Clay", "Orange Baked Clay", "Magenta Baked Clay", "Light Blue Baked Clay", "Yellow Baked Clay", "Lime Baked Clay", "Pink Baked Clay", "Gray Baked Clay", "Light Gray Baked Clay", "Cyan Baked Clay", "Purple Baked Clay", "Blue Baked Clay", "Brown Baked Cl … [truncated]
+               ["White Ceramic", "Orange Ceramic", "Magenta Ceramic", "Light Blue Ceramic", "Yellow Ceramic", "Lime Ceramic", "Pink Ceramic", "Gray Ceramic", "Light Gray Ceramic", "Cyan Ceramic", "Purple Ceramic", "Blue Ceramic", "Brown Ceramic", "Green Ceramic", "Red Ceramic", "B … [truncated]
+               ["Stone Bricks", "Engraved Stone", "Mossy Stone Bricks", "Cracked Stone Bricks", "Mossy Messy Stone", "Compressed Messy Stone", "Extra Compressed Messy Stone", "Smooth Sandstone", "Engraved Sandstone", "Marked Sandstone", "Sandstone Bricks", "Smooth Red Sandstone",  … [truncated]
+               ["White Chalk", "Orange Chalk", "Magenta Chalk", "Light Blue Chalk", "Yellow Chalk", "Lime Chalk", "Pink Chalk", "Gray Chalk", "Light Gray Chalk", "Cyan Chalk", "Purple Chalk", "Blue Chalk", "Brown Chalk", "Green Chalk", "Red Chalk", "Black Chalk"]
+             ],
+             Qm = [];
+           for (const Om of xm) {
+             const mm = [];
+ ... (6 more added lines; see GitHub link above)
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10688` → after: `L10149-L10150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10149-L10150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10149-L10150) · [Before (L10688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10688)

```diff
-             }
+             });
+             Qm.push(...FQ(mm, 1))
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10690-L10701` → after: `L10152-L10159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10152-L10159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10152-L10159) · [Before (L10690-L10701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10690-L10701)

```diff
-           addTallOrDroopyCanopyToChunk(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh, oh, Wh, Th, Hh, th, fh, Xh) {
-             for (let Kh = Oh; Kh <= vh; Kh++) {
-               const Oh = Kh - Vh;
-               for (let Vh = Th; Vh <= Hh; Vh++) {
-                 let vh;
-                 vh = Vh === th ? DB.TOP : Vh === th - 1 ? DB.UPPER_MIDDLE : Vh === th - 2 ? DB.LOWER_MIDDLE : DB.BOTTOM;
-                 const Th = fh[vh];
-                 for (let Hh = Zh; Hh <= Rh; Hh++) {
-                   const vh = Hh - kh;
-                   this.applyCanopyGenerationSchema(hh, bh, Bh, xh, Kh, Vh, Hh, nh, oh, Wh, Oh, vh, Th, Xh)
-                 }
-               }
+           const am = ["Super Compressed Messy Stone", "Hyper Compressed Messy Stone", "Ultra Compressed Messy Stone"],
+             Xm = [];
+           for (const Om of am) Xm.push({
+             name: Om,
+             frequency: 1,
+             amount: {
+               min: 1,
+               max: 1
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10703-L10714` → after: `L10161-L10192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10161-L10192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10161-L10192) · [Before (L10703-L10714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10703-L10714)

```diff
-           }
-           addFlatCanopyToChunk(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh, oh, Wh, Th, Hh, th, fh, Xh) {
-             for (let Kh = Oh; Kh <= vh; Kh++) {
-               const Oh = Kh - Vh;
-               for (let Vh = Th; Vh <= Hh; Vh++) {
-                 let vh;
-                 Vh === th ? vh = DB.TOP : Vh === th - 1 && (vh = DB.UPPER_MIDDLE);
-                 const Th = fh[vh];
-                 for (let Hh = Zh; Hh <= Rh; Hh++) {
-                   const vh = Hh - kh;
-                   this.applyCanopyGenerationSchema(hh, bh, Bh, xh, Kh, Vh, Hh, nh, oh, Wh, Oh, vh, Th, Xh)
-                 }
+           });
+           return [...FQ(Qm, .999 * mm), ...FQ(Xm, .001 * mm)]
+         }
+ 
+         function SQ(mm, xm) {
+           return FQ([{
+             name: `${mm} Pickaxe`,
+             frequency: 1,
+             amount: null
+           }, {
+             name: `${mm} Axe`,
+             frequency: .9,
+             amount: null
+           }, {
+             name: `${mm} Spade`,
+             frequency: .7,
+ ... (16 more added lines; see GitHub link above)
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10717-L10767` → after: `L10204-L10205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10204-L10205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10204-L10205) · [Before (L10717-L10767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10717-L10767)

```diff
-           }
-           applyCanopyGenerationSchema(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh, oh, Wh, Th) {
-             if (kh <= vh && 0 === nh && 0 === oh) return;
-             let Hh;
-             const th = Wh.get(nh, oh);
-             if (th === eB.ALWAYS) Hh = Zh;
-             else {
-               if (th === eB.NEVER) return;
-               if (th !== eB.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${th}`);
-               if (!(Th.next() < .8)) return;
-               Hh = Zh
-             }
-             null !== Rh && Th.next() < 1 / 15 && (Hh = Rh), hh.set(Vh - bh, kh - Bh, Oh - xh, Hh)
-           }
-           addTreeTrunkToChunk(hh, bh, Bh, xh, Vh, kh) {
-             const Oh = bh + this.KW,
- ... (35 more removed lines; see GitHub link above)
+           });
+           return Qm.push(...FQ(Xm, xm)), FQ(Qm, mm)
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10769-L10780` → after: `L10207-L10227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10207-L10227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10207-L10227) · [Before (L10769-L10780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10769-L10780)

```diff
-         class yB {
-           constructor(hh, bh, Bh, xh) {
-             this.treeBlocks = hh, this.startX = bh, this.startY = Bh, this.startZ = xh
-           }
-           set(hh, bh, Bh, xh) {
-             this.treeBlocks.push({
-               x: hh + this.startX,
-               y: bh + this.startY,
-               z: Bh + this.startZ,
-               id: xh
-             })
-           }
+ 
+         function rQ(mm, xm) {
+           return FQ([{
+             name: `${mm} Sword`,
+             frequency: .75,
+             amount: null
+           }, {
+             name: `${mm} Bow`,
+             frequency: .6,
+             amount: null
+           }, {
+             name: `${mm} Crossbow`,
+             frequency: .15,
+             amount: null
+           }, ...TQ(1, {
+             [bQ.WOOD]: .05,
+ ... (5 more added lines; see GitHub link above)
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10782-L10840` → after: `L10229-L10428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10229-L10428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10229-L10428) · [Before (L10782-L10840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10782-L10840)

```diff
-         class PB {
-           constructor(hh, bh, Bh, xh, kh, Oh, vh, Zh) {
-             this.prefabGenerator = xh, this.seed = void 0, this.KW = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.nativeFill = null, this.bedrockId = void 0, … [truncated]
-           }
-           fillChunk(hh, bh, Bh, xh, Vh) {
-             var kh, vh;
-             if (Bh + this.KW <= Oh.w.bedrockLevel) return {
-               specialBlocks: []
-             };
-             const Zh = null !== (kh = null === (vh = this.nativeFill) || void 0 === vh ? void 0 : vh.fill(hh, bh, Bh, xh, Vh)) && void 0 !== kh ? kh : "none";
-             if ("object" === typeof Zh) return {
-               specialBlocks: Zh
-             };
-             "none" === Zh && this.fillBaseJs(hh, bh, Bh, xh, Vh);
-             const Rh = new Qh.c;
-             this.fillPrefabsJs(hh, bh, Bh, xh, Vh.chunkPrefabs, Rh), this.fillOverlaysJs(hh, bh, Bh, xh, Vh), this.fillFixedPointPrefabsJs(hh, bh, Bh, xh, Vh.fixedPointPrefabsForChunk);
- ... (43 more removed lines; see GitHub link above)
+ 
+         function dQ(mm, xm) {
+           if (mm === bQ.STONE) throw new Error(`${mm} armour is not supported`);
+           const Qm = [{
+               name: `${mm} Helmet`,
+               frequency: 1,
+               amount: null
+             }, {
+               name: `${mm} Chestplate`,
+               frequency: 1,
+               amount: null
+             }, {
+               name: `${mm} Gauntlets`,
+               frequency: 1,
+               amount: null
+             }, {
+ ... (184 more added lines; see GitHub link above)
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10842-L10861` → after: `L10430-L10469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10430-L10469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10430-L10469) · [Before (L10842-L10861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10842-L10861)

```diff
-             const th = Wh.banks;
-             for (let kh = 0; kh < th.length; kh += 3) {
-               const bh = th[kh],
-                 xh = th[kh + 1] - Bh,
-                 Vh = th[kh + 2];
-               for (let Bh = Math.max(xh - 4, 0); Bh < Math.min(xh, this.KW); Bh++) hh.set(bh, Bh, Vh, this.dirtId);
-               xh >= 0 && xh < this.KW && hh.set(bh, xh, Vh, this.grassBlockId)
-             }
-             if (Hh - 4 >= Bh) {
-               const Vh = this.biomeSelector.anyStrata;
-               for (let Oh = bh; Oh < bh + this.KW; Oh++)
-                 for (let Zh = xh; Zh < xh + this.KW; Zh++) {
-                   const Rh = nh.stoneTypeIds.get(Oh, Zh),
-                     oh = vh.get(Oh, Zh, kh.d.GroundHeight),
-                     Wh = Math.min(oh - 4, Bh + this.KW),
-                     Th = Vh ? this.biomeSelector.getBiomeFromId(nh.biomeIds.get(Oh, Zh)) : null,
- ... (4 more removed lines; see GitHub link above)
+               }, tQ]
+             }, {
+               minItems: 1,
+               maxItems: 1,
+               items: (GQ = 1, FQ([{
+                 name: "Caught Mob Spirit_Golem Default",
+                 frequency: 1,
+                 amount: null,
+                 itemAttributesDistribution: new yQ("Spirit Golem")
+               }, {
+                 name: "Caught Mob Spirit_Wolf Default",
+                 frequency: 1,
+                 amount: null,
+                 itemAttributesDistribution: new yQ("Spirit Wolf")
+               }, {
+                 name: "Caught Mob Spirit_Bear Default",
+ ... (24 more added lines; see GitHub link above)
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10863-L10881` → after: `L10471-L10476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10471-L10476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10471-L10476) · [Before (L10863-L10881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10863-L10881)

```diff
-                 }
-             }
-             if (Hh - 4 >= Bh && this.oreGenerator.addOresToChunk(hh, bh, Bh, xh, 4, vh, Rh), Hh >= Bh && (Kh.addCavesToChunk(hh, bh, Bh, xh, vh, Zh), mb.addCaveDecorationsToChunk(hh, bh, Bh, xh, this.KW, oh)), Oh.w.bedrockLevel >= Bh && Oh.w.bedrockLevel < Bh + this.KW)
-               for (let kh = bh; kh < bh + this.KW; kh++)
-                 for (let Vh = xh; Vh < xh + this.KW; Vh++) hh.set(kh - bh, Oh.w.bedrockLevel - Bh, Vh - xh, this.bedrockId);
-             this.addSurfaceBlocks(hh, Bh, Wh.flora)
-           }
-           fillPrefabsJs(hh, bh, Bh, xh, Vh, kh) {
-             for (const Oh of Vh) {
-               const Vh = Oh.worldBox,
-                 vh = Math.min(bh + this.KW - 1, Vh.maxX),
-                 Zh = Math.min(Bh + this.KW - 1, Vh.fb),
-                 Rh = Math.min(xh + this.KW - 1, Vh.maxZ),
-                 nh = this.prefabGenerator.getDecodedPrefabSchematic(Oh.prefab);
-               for (let oh = Math.max(bh, Vh.minX); oh <= vh; oh++)
-                 for (let vh = Math.max(Bh, Vh.tb); vh <= Zh; vh++)
- ... (3 more removed lines; see GitHub link above)
+                 }, {
+                   name: "Fireball",
+                   frequency: 1,
+                   amount: {
+                     min: 4,
+                     max: 9
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10883-L10931` → after: `L10478-L10483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10478-L10483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10478-L10483) · [Before (L10883-L10931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10883-L10931)

```diff
-             }
-           }
-           fillOverlaysJs(hh, bh, Bh, Vh, vh) {
-             const {
-               heightmapVals: Zh,
-               treesForChunk: nh,
-               biomeInfos: oh,
-               surface: Wh
-             } = vh, Th = Wh.minTerrainHeight, Hh = Wh.maxTerrainHeight, th = Wh.hasWater;
-             Hh + this.treeGenerator.maxTreeHeight >= Bh && this.treeGenerator.addTreesToChunk(hh, bh, Bh, Vh, nh);
-             const fh = Wh.water;
-             for (let xh = 0; xh < fh.length; xh += 5) {
-               const bh = fh[xh],
-                 Vh = fh[xh + 1],
-                 kh = fh[xh + 2] - Bh,
-                 Oh = fh[xh + 3] - Bh;
- ... (33 more removed lines; see GitHub link above)
+                 }, {
+                   name: "Iceball",
+                   frequency: 1,
+                   amount: {
+                     min: 4,
+                     max: 9
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10933-L11005` → after: `L10485-L10497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10485-L10497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10485-L10497) · [Before (L10933-L11005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10933-L11005)

```diff
-             }
-           }
-           addSurfaceBlocks(hh, bh, Bh) {
-             for (let xh = 0; xh < Bh.length; xh += 4) {
-               const Vh = Bh[xh + 1] - bh;
-               Vh >= 0 && Vh < this.KW && hh.set(Bh[xh], Vh, Bh[xh + 2], Bh[xh + 3])
-             }
-           }
-         }
-         var rB = Bh(66953);
-         class UB {
-           constructor(hh) {
-             this.closest = hh
-           }
-           biome(hh, bh) {
-             return this.closest.getOrGenerate(hh, bh)[0].biome
- ... (57 more removed lines; see GitHub link above)
+                 }, {
+                   name: "Bouncy Bomb",
+                   frequency: 1,
+                   amount: {
+                     min: 4,
+                     max: 9
+                   }
+                 }], mm)
+               }(1)
+             }]
+           })
+         };
+         var GQ;
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11007-L11044` → after: `L10499-L10500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10499-L10500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10499-L10500) · [Before (L11007-L11044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11007-L11044)

```diff
-           constructor(hh, bh) {
-             this.native = hh, this.parts = bh
-           }
-           make(hh, bh) {
-             const {
-               parts: Bh
-             } = this, Vh = Bh.fixedPointPrefabTracker.fixedPointPrefabsForChunk(hh, bh);
-             if (Vh.length > Wh.v) return null;
-             const Oh = Bh.caveFreeCentre(hh, bh),
-               vh = this.native.chunk(hh, bh, Vh, Oh);
-             if (null === vh) return null;
-             const Zh = vh.heightmap.slice(),
-               Rh = new xh.h(Bh.KW, [hh, bh], vh.biomeIds.slice()),
-               nh = new xh.h(Bh.KW, [hh, bh], vh.stoneIds.slice()),
-               oh = null === vh.mb ? null : vh.mb.slice(),
-               Th = (this.native.hasSurface ? Wh.H : 0) | (null === this.native.placement ? 0 : Wh.D & this.native.placement.stages),
- ... (22 more removed lines; see GitHub link above)
+           constructor(mm, xm, Qm, am, Xm, Om, nm) {
+             this.lootChestBlockId = mm, this.seed = xm, this.x = Qm, this.y = am, this.z = Xm, this.chestQuality = Om, this.nativeLoot = nm, this.lootChestInventoryDistribution = void 0, this.lootChestInventoryDistribution = sQ[Om]
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11046-L11067` → after: `L10502-L10514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10502-L10514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10502-L10514) · [Before (L11046-L11067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11046-L11067)

```diff
-         }
- 
-         function Bx(hh) {
-           for (const bh in hh)
-             if (null === (0, hb.e)(hh[bh])) return null;
-           return hh
-         }
- 
-         function xx(hh, bh) {
-           if (null === bh && hh.carveGround !== qb.d.prototype.carveGround) return null;
-           let Bh = null;
-           if (null !== bh) {
-             const xh = (0, Cb.g)(hh, bh);
-             Bh = null === xh ? null : {
-               kind: "wasteland",
-               tables: xh
- ... (6 more removed lines; see GitHub link above)
+           getBlockId() {
+             return this.lootChestBlockId
+           }
+           generate() {
+             var mm, xm;
+             return {
+               data: {
+                 persisted: {
+                   chestStr: null !== (mm = null === (xm = this.nativeLoot) || void 0 === xm ? void 0 : xm.chest(this.x, this.y, this.z, this.chestQuality)) && void 0 !== mm ? mm : this.jsChestStr(),
+                   lootQuality: this.chestQuality
+                 }
+               },
+               persisted: !0
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11082-L11090` → after: `L10517-L10524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10517-L10524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10517-L10524) · [Before (L11082-L11090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11082-L11090)

```diff
-           const xh = (0, hb.e)(hh.offsettedHeight),
-             Vh = (0, hb.e)(hh.minDistanceFromOrigin),
-             kh = (0, hb.e)(hh.waterKept);
-           return null === Bh || null === xh || null === Vh || null === kh ? null : {
-             height: Bh,
-             offsettedHeight: xh,
-             hasScatteredLakes: Boolean(hh.hasScatteredLakes),
-             minDistanceFromOrigin: Vh,
-             waterKept: kh
+           jsChestStr() {
+             const mm = `${this.seed}|${this.x}|${this.y}|${this.z}`,
+               xm = new cm.h(`${mm}|lootChestIds`),
+               Qm = Rm(Hm, 21, (mm => Uint8Array.from({
+                 length: mm
+               }, (() => Math.floor(256 * xm.next()))))),
+               am = this.lootChestInventoryDistribution.sample(new cm.h(`${mm}|lootChest`), Qm);
+             return (0, Ym.x)(am)
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11093-L11106` → after: `L10527-L10529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10527-L10529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10527-L10529) · [Before (L11093-L11106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11093-L11106)

```diff
- 
-         function Vx(hh) {
-           const {
-             biomeSelector: bh,
-             noWaterHeightmapGenerator: Bh,
-             waterBodyGenerator: xh
-           } = hh;
-           if (32 !== hh.KW || bh.constructor !== bb.c || 32 !== bh.KW || Bh.getNoWaterHeightmapVal !== rB.e.prototype.getNoWaterHeightmapVal || "string" !== typeof bh.seed) return null;
-           const Vh = [],
-             kh = [],
-             Oh = [];
-           let vh = null;
-           const Zh = bh.sb;
-           for (let Kh = 0; Kh < Zh.length; Kh++) {
+         class hQ {
+           constructor(mm) {
+             this.seed = void 0, this.vy = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.nativeLoot … [truncated]
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11108-L11167` → after: `L10531-L10541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10531-L10541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10531-L10541) · [Before (L11108-L11167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11108-L11167)

```diff
-               biome: hh,
-               altBiome: Bh,
-               Db: xh,
-               stoneFrequencies: Rh
-             } = Zh[Kh];
-             let nh = Vh.indexOf(hh);
-             if (-1 === nh) {
-               const bh = hh.wastelandTables(),
-                 Bh = xx(hh, bh);
-               if (null === Bh) return null;
-               if (null !== bh) {
-                 if (null !== vh && vh !== bh.shared) return null;
-                 vh = bh.shared
-               }
-               nh = Vh.length, Vh.push(hh), kh.push(Bh)
-             }
- ... (44 more removed lines; see GitHub link above)
+               seed: xm,
+               vy: Qm,
+               blockMetadata: am,
+               itemMetadata: nm,
+               prefabSize: gm,
+               typeSettings: Ym
+             } = mm;
+             hQ.BLOCK_ID_MAPPINGS || (hQ.BLOCK_ID_MAPPINGS = new zm(am)), YQ || (YQ = new Tm(nm)), this.seed = xm, this.vy = Qm, this.nativeLoot = em.B ? (0, em.ab)((() => function(mm) {
+               const xm = OQ();
+               return null === xm ? null : {
+                 seed: mm,
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11176-L11187` → after: `L10544-L10556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10544-L10556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10544-L10556) · [Before (L11176-L11187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11176-L11187)

```diff
-             }(xh),
-             th = function(hh) {
-               const bh = (0, hb.m)(hh.pointGenerator),
-                 Bh = (0, hb.i)(hh.lakeRadiusNoiseModifier),
-                 xh = Bx({
-                   minRadius: hh.minRadius,
-                   maxRadius: hh.maxRadius,
-                   minGapFromHydrologyWater: hh.minGapFromHydrologyWater,
-                   needOutsideWaterDist: hh.needOutsideWaterDist,
-                   lakeRadiusNoiseAmplitude: hh.lakeRadiusNoiseAmplitude
-                 });
-               if (hh.constructor !== cb || null === bh || null === Bh || "string" !== typeof hh.seed || null === xh) return null;
+             }(xm))) : null, this.invisibleSolidBlockId = am["Invisible Solid"].id, this.emptySpawnerBlockId = am["Empty Spawner Block"].id, this.chestToLootChestBlockId = new om.e({
+               [am.Chest.id]: am["Loot Chest"].id,
+               [am["Chest|meta|rot2"].id]: am["Loot Chest|meta|rot2"].id,
+               [am["Chest|meta|rot3"].id]: am["Loot Chest|meta|rot3"].id,
+               [am["Chest|meta|rot4"].id]: am["Loot Chest|meta|rot4"].id
+             }, "number");
+             const cm = {};
+             for (const Xm of Om.l) cm[Xm] = am[`${Xm} Spawner Block`].id;
+             this.mobTypeToSpawnerBlockId = cm, this.defaultSpawnerBlockId = this.mobTypeToSpawnerBlockId[hQ.DEFAULT_MOB_TYPE], this.prefabRadius = Math.ceil(gm / 2);
+             const Km = {};
+             for (const Om in Ym) {
+               const mm = Number(Om);
+               Km[mm] = {};
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11189-L11197` → after: `L10558-L10568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10558-L10568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10558-L10568) · [Before (L11189-L11197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11189-L11197)

```diff
-                 lakeRadiusNoiseAmplitude: Vh,
-                 ...kh
-               } = xh;
-               return {
-                 seed: hh.seed,
-                 points: bh,
-                 ...kh,
-                 lakeRadiusNoise: Bh,
-                 lakeRadiusNoiseAmplitude: Vh
+                 densitySettings: am
+               } = Ym[mm];
+               for (const Om in am) {
+                 const nm = Number(Om),
+                   gm = am[nm];
+                 let Ym = null;
+                 if (null !== gm) {
+                   const am = Math.ceil(400 / gm.minDistanceBetweenPrefabs);
+                   Ym = new Xm.d(`prefab|${mm}|${nm}`, gm.minDistanceBetweenPrefabs, !1, !0, xm, am, Qm, null, !0)
+                 }
+                 Km[mm][nm] = Ym
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11199-L11215` → after: `L10570-L10571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10570-L10571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10570-L10571) · [Before (L11199-L11215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11199-L11215)

```diff
-             }(xh.scatteredLakes),
-             fh = (0, hb.e)(bh.biomesTotalFrequency),
-             Xh = (0, hb.e)(bh.biomeOffsetBound);
-           return null === nh || null === oh || null === Wh || null === Th || null === Hh || null === th || null === fh || null === Xh || null !== vh && null === Rh ? null : {
-             seed: bh.seed,
-             sb: kh,
-             entries: Oh,
-             biomesTotalFrequency: fh,
-             biomePoints: nh,
-             biomeOffset: oh,
-             biomeOffsetBound: Xh,
-             globalOffset: Wh,
-             perturb: Th,
-             Kb: Boolean(xh.Kb),
-             water: Hh,
-             scatteredLakes: th,
- ... (1 more removed lines; see GitHub link above)
+             }
+             this.prefabCentrePointGeneratorPerDensityPerType = Km
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11217-L11231` → after: `L10573-L10582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10573-L10582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10573-L10582) · [Before (L11217-L11231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11217-L11231)

```diff
-         }
-         const kx = ["Vines|meta|rot4", "Vines", "Vines|meta|rot2", "Vines|meta|rot3"],
-           Ox = ["addTreesToChunk", "addDeadTreeToChunk", "addTreeCanopyToChunk", "addTreeTrunkToChunk", "addStandardCanopyToChunk", "addFrilledCanopyToChunk", "addTallOrDroopyCanopyToChunk", "addFlatCanopyToChunk", "applyCanopyGenerationSchema"];
- 
-         function vx(hh) {
-           const {
-             seed: bh,
-             spanWaterId: Bh,
-             stillWaterId: xh,
-             sandId: Vh,
-             clayId: kh,
-             chalkId: Oh
-           } = hh, vh = function(hh) {
-             const bh = hh;
-             if (!Jb(hh, GB, Ox) || bh.KW !== pb || !Array.isArray(bh.deadWoodIds)) return null;
+           static isWithinPrefabClearing(mm, xm, Qm) {
+             for (const am of Qm) {
+               if ((mm - am.centreX) ** 2 + (xm - am.centreZ) ** 2 < am.prefab.clearingRadiusSquared) return !0
+             }
+             return !1
+           }
+           prefabRandomAt(mm, xm) {
+             return new cm.h(`${mm}|${xm}|${this.seed}|prefabGenerator`)
+           }
+           getLootPrefabCentres(mm, xm, Qm, am, Xm) {
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11233-L11251` → after: `L10584-L10652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10584-L10652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10584-L10652) · [Before (L11233-L11251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11233-L11251)

```diff
-             for (let Oh = 0; Oh < 5; Oh++) {
-               const hh = bh.canopyInfos[Oh];
-               if (void 0 === hh) return null;
-               const {
-                 canopyBottomOffset: Vh,
-                 canopyTopOffset: kh,
-                 radius: vh,
-                 canopyLevelToGenerationSchema: Zh
-               } = hh;
-               if (![vh, Vh, kh].every(Number.isInteger)) return null;
-               const Rh = [];
-               for (let bh = 0; bh < 5; bh++) {
-                 var xh;
-                 const hh = null !== (xh = Zh[bh]) && void 0 !== xh ? xh : null,
-                   Bh = [];
-                 if (null !== hh)
- ... (3 more removed lines; see GitHub link above)
+             for (const nm in this.prefabCentrePointGeneratorPerDensityPerType) {
+               const gm = Number(nm),
+                 Ym = this.prefabCentrePointGeneratorPerDensityPerType[gm];
+               for (const nm in Ym) {
+                 const cm = Number(nm),
+                   Km = Ym[cm];
+                 if (null === Km) continue;
+                 const ym = Km.gridSize;
+                 for (let nm = Math.floor(mm / ym); nm <= Math.floor((Qm - 1) / ym); nm++)
+                   for (let Ym = Math.floor(xm / ym); Ym <= Math.floor((am - 1) / ym); Ym++)
+                     for (const [ym, em] of Km.getCell(nm, Ym).points) {
+                       if (ym < mm || ym >= Qm || em < xm || em >= am) continue;
+                       const nm = Xm.generate(ym, em)[0].biome.getRandomPrefab(this.prefabRandomAt(ym, em), gm, cm);
+                       null !== nm && nm.chestLocations.length > 0 && Om.push({
+                         x: ym,
+                         z: em,
+ ... (53 more added lines; see GitHub link above)
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11260-L11277` → after: `L10655-L10665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10655-L10665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10655-L10665) · [Before (L11260-L11277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11260-L11277)

```diff
-             const Vh = [];
-             for (const Oh of Object.keys(bh.treeInfos)) {
-               const {
-                 trunkBlockId: hh,
-                 trunkBaseId: xh,
-                 canopyLeavesId: kh,
-                 canopyLeavesWithDropId: vh,
-                 canopyType: Zh
-               } = bh.treeInfos[Oh], Rh = Number(Oh);
-               if (!Number.isInteger(Rh) || Rh < 0 || Rh > 255 || !Bh[Zh] || void 0 === vh) return null;
-               for (; Vh.length <= Rh;) Vh.push(null);
-               Vh[Rh] = {
-                 trunk: Ib(hh),
-                 trunkBase: Ib(xh),
-                 leaves: Ib(kh),
-                 leavesWithDrop: null === vh ? null : Ib(vh),
- ... (2 more removed lines; see GitHub link above)
+             return Ym
+           }
+           prefabAtPoint(mm, xm, Qm, am, Xm, Om) {
+             const nm = mm.prefab,
+               gm = new Sm.b;
+             for (let Km = 0; Km < nm.chestLocations.length; Km++) {
+               const xm = nm.chestLocations[Km],
+                 Qm = EQ(mm, xm.localX, xm.localZ),
+                 Om = BQ(mm, xm.localX, xm.localZ),
+                 Ym = am + xm.localY;
+               gm.set(Qm, Ym, Om, Xm[Km])
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11279-L11283` → after: `L10667-L10674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10667-L10674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10667-L10674) · [Before (L11279-L11283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11279-L11283)

```diff
-             const kh = [];
-             for (const Oh of kx) {
-               const hh = bh.blockMetadata[Oh];
-               if (void 0 === hh || null === hh) return null;
-               kh.push(Ib(hh.id))
+             const Ym = new Sm.b;
+             for (let Km = 0; Km < nm.spawnerBlockLocations.length; Km++) {
+               const xm = nm.spawnerBlockLocations[Km],
+                 Qm = EQ(mm, xm.localX, xm.localZ),
+                 Xm = BQ(mm, xm.localX, xm.localZ),
+                 gm = am + xm.localY,
+                 cm = this.mobTypeToSpawnerBlockId[Om[Km]];
+               Ym.set(Qm, gm, Xm, cm)
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11285-L11292` → after: `L10676-L10683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10676-L10683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10676-L10683) · [Before (L11285-L11292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11285-L11292)

```diff
-             return {
-               maxHeight: hh.maxTreeHeight,
-               types: Vh,
-               canopies: Bh,
-               dead: Zh.w.Dead,
-               fallenLog: Zh.w.FallenLog,
-               deadWoods: bh.deadWoodIds.map(Ib),
-               vines: kh
+             let cm = null;
+             return (0 !== xm || Qm) && (cm = hQ.BLOCK_ID_MAPPINGS.getBlockIdMapping(xm, Qm)), {
+               ...mm,
+               anchorY: am,
+               chestLocationToQuality: gm,
+               spawnerBlockLocationToBlockId: Ym,
+               blockIdMapping: cm,
+               worldBox: IQ(mm, am)
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11357-L11362` → after: `L10686-L10694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10686-L10694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10686-L10694) · [Before (L11357-L11362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11357-L11362)

```diff
-           lookIndex(hh, bh) {
-             if (null === this.shared) {
-               const hh = Uint16Array.from(this.prefabGenerator.specialBlockIds());
-               this.shared = {
-                 special: hh,
-                 looks: Tx(this.backend, hh)
+           static footprintRelief(mm, xm, Qm, am, Xm) {
+             let nm = 1 / 0,
+               gm = -1 / 0;
+             const Ym = Qm >> 1,
+               cm = am >> 1;
+             for (let Km = -Ym; Km <= Ym; Km += Math.max(1, Ym))
+               for (let Qm = -cm; Qm <= cm; Qm += Math.max(1, cm)) {
+                 const am = Xm.getOrGenerate(mm + Km, xm + Qm, Om.d.GroundHeight);
+                 nm = Math.min(nm, am), gm = Math.max(gm, am)
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11364-L11381` → after: `L10696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10696) · [Before (L11364-L11381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11364-L11381)

```diff
-             }
-             const {
-               shared: Bh
-             } = this;
-             let xh = Bh.looks.get(hh);
-             void 0 === xh && (xh = new Map, Bh.looks.set(hh, xh));
-             let Vh = xh.get(bh);
-             if (void 0 === Vh) {
-               const {
-                 backend: kh,
-                 methods: Oh
-               } = this, vh = bh === ox ? nx : Bh.special, Zh = bh === ox || null === bh ? nx : bh;
-               Vh = new Wh.c(kh, (() => {
-                 const bh = Rx(kh, Oh, hh);
-                 return -1 === bh ? -1 : Oh.addLook(bh, vh, Zh)
-               })), xh.set(bh, Vh)
- ... (2 more removed lines; see GitHub link above)
+             return gm - nm
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11383-L11386` → after: `L10698-L10712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10698-L10712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10698-L10712) · [Before (L11383-L11386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11383-L11386)

```diff
-           columnValues(hh, bh, Bh, xh) {
-             const Vh = [],
-               kh = (Bh, xh, Vh, kh) => Bh < hh + pb && xh >= hh && Vh < bh + pb && kh >= bh;
-             for (const vh of Bh) {
+           getPrefabGroundingInfo(mm, xm, Qm, am, Xm) {
+             const Om = mm.prefab,
+               nm = mm.centreX,
+               gm = mm.centreZ,
+               Ym = [];
+             if ("centre" === Om.groundingPoints) Ym.push([nm, gm]);
+             else
+               for (const ym of Om.groundingPoints) {
+                 const xm = EQ(mm, ym.localX, ym.localZ),
+                   Qm = BQ(mm, ym.localX, ym.localZ);
+                 Ym.push([xm, Qm])
+               }
+             let cm;
+             const Km = Om.undergroundYInterval;
+             if (null !== Km) {
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11388-L11392` → after: `L10714-L10715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10714-L10715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10714-L10715) · [Before (L11388-L11392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11388-L11392)

```diff
-                 prefab: hh,
-                 worldBox: bh,
-                 blockIdMapping: Bh,
-                 chestLocationToQuality: xh,
-                 spawnerBlockLocationToBlockId: Oh
+                 Ax: mm,
+                 Zx: Qm
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11394-L11450` → after: `L10717-L10719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10717-L10719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10717-L10719) · [Before (L11394-L11450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11394-L11450)

```diff
-               if (!kh(bh.minX, bh.maxX, bh.minZ, bh.maxZ)) continue;
-               const {
-                 x: Zh,
-                 y: Rh,
-                 z: nh
-               } = hh.schematic.dimensions, oh = this.lookIndex(hh.schematic, Bh);
-               if (-1 === oh || Zh !== hh.dimensionX || Rh !== hh.dimensionY || nh !== hh.dimensionZ) return null;
-               const Wh = (vh.shouldSwapXZ ? 1 : 0) | (null === vh.xRotationOffset ? 0 : 2) | (null === vh.zRotationOffset ? 0 : 4);
-               Vh.push(oh, bh.minX, bh.tb, bh.minZ, Wh, xh.getNumItems(), Oh.getNumItems()), xh.forEachUnordered(((hh, bh, Bh, xh) => {
-                 Vh.push(hh, bh, Bh, xh)
-               }));
-               let Th = !1;
-               if (Oh.forEachUnordered(((hh, bh, xh, kh) => {
-                   var Oh;
-                   const vh = null !== (Oh = null === Bh || void 0 === Bh ? void 0 : Bh[kh]) && void 0 !== Oh ? Oh : kh;
-                   Th ||= this.prefabGenerator.isLootChest(vh), Vh.push(hh, bh, xh, vh)
- ... (41 more removed lines; see GitHub link above)
+               cm = this.getCaveGroundingInfoFromGroundingPoints(Ym, Om.groundingRadius, xm, mm, Qm, am)
+             } else cm = this.getSurfaceGroundingInfoFromGroundingPoints(Ym, Om.groundingRadius, Qm, am, Xm);
+             return cm.anchorY += Om.yOffset, cm
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11452-L11459` → after: `L10721-L10747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10721-L10747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10721-L10747) · [Before (L11452-L11459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11452-L11459)

```diff
-           const [kh, Oh, vh, Zh, Rh] = xh;
-           return {
-             snowy: !0,
-             snow: kh,
-             stone: Oh,
-             grass: vh,
-             rockyDirt: Zh,
-             dirt: Rh
+           getSurfaceGroundingInfoFromGroundingPoints(mm, xm, Qm, am, Xm) {
+             let gm = 1e4;
+             for (const Ym of mm) {
+               const mm = Ym[0],
+                 cm = Ym[1];
+               for (let Ym = mm - xm; Ym < mm + xm; Ym++)
+                 for (let mm = cm - xm; mm < cm + xm; mm++) {
+                   if (Qm.getOrGenerate(Ym, mm, Om.d.WaterHeight) !== nm.m) return {
+                     anchorY: -1e4,
+                     isOnSolidGround: !1
+                   };
+                   const xm = Qm.getOrGenerate(Ym, mm, Om.d.GroundHeight);
+                   if (Pm.isInCave(Ym, xm, mm, am)) return {
+                     anchorY: -1e4,
+                     isOnSolidGround: !1
+                   };
+ ... (11 more added lines; see GitHub link above)
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11461` → after: `L10749-L10756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10749-L10756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10749-L10756) · [Before (L11461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11461)

```diff
-         }
+           getCaveGroundingInfoFromGroundingPoints(mm, xm, Qm, am, Xm, Om) {
+             const nm = [];
+             for (const Ym of mm) {
+               const mm = Ym[0],
+                 Qm = Ym[1];
+               for (let am = mm - xm; am < mm + xm; am++)
+                 for (let mm = Qm - xm; mm < Qm + xm; mm++) yx(am, mm, Om, !1, nm)
+             }
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11463-L11468` → after: `L10758-L10777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10758-L10777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10758-L10777) · [Before (L11463-L11468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11463-L11468)

```diff
-         function Xx(hh, bh, Bh) {
-           return (0 | hh) === hh && (0 | bh) === bh && (0 | Bh) === Bh
-         }
-         class Kx {
-           constructor(hh, bh, Bh, xh, Vh) {
-             this.methods = bh, this.tables = Bh, this.prefabGenerator = xh, this.caveFreeCentre = Vh, this.registration = void 0, this.prefabs = void 0, this.isWasteland = void 0, this.prefabs = null === Bh.spec.overlays ? null : new Hx(hh, bh, xh), this.isWasteland = Bh.spec.sb. … [truncated]
+             function gm(mm, xm) {
+               return Math.floor(Qm.next() * (xm - mm + 1)) + mm
+             }
+             if (0 === nm.length) return {
+               anchorY: gm(am, Xm),
+               isOnSolidGround: !0
+             };
+             if (function(mm, xm, Qm) {
+                 for (let am = 0; am < mm.length; am++) {
+                   const Xm = mm[am];
+                   (Xm.floorY < xm || Xm.floorY > Qm) && (mm.splice(am, 1), am--)
+                 }
+               }(nm, am, Xm), 0 === nm.length) return {
+               anchorY: -1e4,
+               isOnSolidGround: !1
+             };
+ ... (4 more added lines; see GitHub link above)
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11470-L11471` → after: `L10779-L10780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10779-L10780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10779-L10780) · [Before (L11470-L11471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11470-L11471)

```diff
-           idNow() {
-             return this.registration.idNow()
+           specialBlockIds() {
+             return [this.invisibleSolidBlockId, this.emptySpawnerBlockId, this.defaultSpawnerBlockId, ...this.chestToLootChestBlockId.entries().flat()]
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11473-L11474` → after: `L10782-L10783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10782-L10783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10782-L10783) · [Before (L11473-L11474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11473-L11474)

```diff
-           get isWhole() {
-             return null !== this.prefabs
+           isLootChest(mm) {
+             return void 0 !== this.chestToLootChestBlockId.reverseGet(mm)
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11476` → after: `L10785-L10788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10785-L10788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10785-L10788) · [Before (L11476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11476)

```diff
-           prefabValues(hh, bh, Bh, xh) {
+           lootChestData(mm, xm, Qm, am) {
+             return new fQ(0, this.seed, mm, xm, Qm, am, this.nativeLoot).generate()
+           }
+           getBlockFromPrefabAtPoint(mm, xm, Qm, am, Xm, Om) {
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11478` → after: `L10790-L10800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10790-L10800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10790-L10800) · [Before (L11478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11478)

```diff
-             return null !== (Vh = null === (kh = this.prefabs) || void 0 === kh ? void 0 : kh.columnValues(hh, bh, Bh, xh)) && void 0 !== Vh ? Vh : null
+             let Ym = this.getPrefabBlock(mm, xm, Qm, am, Xm);
+             if (0 === Ym) return Ym;
+             var cm;
+             if (Ym === this.emptySpawnerBlockId && (Ym = null !== (cm = am.spawnerBlockLocationToBlockId.get(mm, xm, Qm)) && void 0 !== cm ? cm : this.defaultSpawnerBlockId), Ym < 0) return Ym;
+             if (Ym = null !== (nm = null === (gm = am.blockIdMapping) || void 0 === gm ? void 0 : gm[Ym]) && void 0 !== nm ? nm : Ym, this.isLootChest(Ym)) {
+               var Km;
+               const Xm = null !== (Km = am.chestLocationToQuality.get(mm, xm, Qm)) && void 0 !== Km ? Km : hQ.DEFAULT_CHEST_QUALITY,
+                 nm = new fQ(Ym, this.seed, mm, xm, Qm, Xm, this.nativeLoot);
+               Om.set(mm, xm, Qm, nm)
+             }
+             return Ym
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11480-L11481` → after: `L10802-L10814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10802-L10814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10802-L10814) · [Before (L11480-L11481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11480-L11481)

```diff
-           out() {
-             return this.methods.fillOut()
+           getPrefabBlock(mm, xm, Qm, am, Xm) {
+             const Om = am.prefab,
+               nm = xm - am.anchorY;
+             if (nm < 0 || nm >= Om.dimensionY) return 0;
+             const gm = function(mm, xm, Qm) {
+                 if (mm.shouldSwapXZ) return NQ(mm, Qm);
+                 return UQ(mm, xm)
+               }(am, mm, Qm),
+               Ym = function(mm, xm, Qm) {
+                 if (mm.shouldSwapXZ) return UQ(mm, xm);
+                 return NQ(mm, Qm)
+               }(am, mm, Qm);
+             return gm < 0 || gm >= Om.dimensionX || Ym < 0 || Ym >= Om.dimensionZ ? 0 : Xm.get(gm, nm, Ym)
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11483-L11486` → after: `L10816-L10818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10816-L10818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10816-L10818) · [Before (L11483-L11486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11483-L11486)

```diff
-           fill(hh, bh, Bh, xh, Vh) {
-             var kh;
-             const Oh = hh.data;
-             if (this.isWasteland || !(Oh instanceof Uint16Array) || 32768 !== Oh.length || 0 !== hh.offset || 1024 !== hh.stride[0] || 32 !== hh.stride[1] || 1 !== hh.stride[2] || !Xx(bh, Bh, xh)) return "none";
+           getDecodedPrefabSchematic(mm) {
+             const xm = hQ.DECODED_PREFAB_SCHEMATIC_CACHE.get(mm.schematic);
+             if (void 0 !== xm) return xm;
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11488-L11551` → after: `L10820-L10852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10820-L10852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10820-L10852) · [Before (L11488-L11551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11488-L11551)

```diff
-               methods: vh
-             } = this, Zh = this.registration.idNow(), Rh = this.caveFreeCentre(bh, xh);
-             let nh = vh.fillChunk(Zh, bh, Bh, xh, Rh);
-             if (nh === Wh.t) {
-               const hh = this.prefabValues(bh, xh, Vh.chunkPrefabs, Vh.fixedPointPrefabsForChunk),
-                 kh = function(hh, bh, Bh, xh, Vh) {
-                   var kh, Oh;
-                   const {
-                     heightmapVals: vh,
-                     biomeInfos: Zh,
-                     caveHeightmapVals: Rh,
-                     chunkOres: nh,
-                     caveDecorations: oh,
-                     surface: Wh,
-                     treesForChunk: Th
-                   } = xh;
- ... (48 more removed lines; see GitHub link above)
+               dimensionX: Qm,
+               dimensionY: am,
+               dimensionZ: Xm
+             } = mm, Om = Cm()(new Int32Array(Qm * am * Xm), [Qm, am, Xm]), nm = new Sm.b;
+             for (const gm of mm.chestLocations) nm.set(gm.localX, gm.localY, gm.localZ, !0);
+             const cm = new Sm.b;
+             for (const gm of mm.spawnerBlockLocations) cm.set(gm.localX, gm.localY, gm.localZ, !0);
+             for (let Km = 0; Km < Qm; Km += Ym.t)
+               for (let xm = 0; xm < am; xm += Ym.t)
+                 for (let ym = 0; ym < Xm; ym += Ym.t) {
+                   const em = Cm()(new Uint16Array(Ym.t * Ym.t * Ym.t), [Ym.t, Ym.t, Ym.t]),
+                     Fm = mm.schematic.getRLEChunk((0, Ym.M)(Km), (0, Ym.M)(xm), (0, Ym.M)(ym));
+                   gm.decode(Fm, em.data);
+                   const bm = Math.min(Ym.t, Qm - Km),
+                     Vm = Math.min(Ym.t, am - xm),
+                     Dm = Math.min(Ym.t, Xm - ym);
+ ... (17 more added lines; see GitHub link above)
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11553-L11554` → after: `L10854-L10883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10854-L10883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10854-L10883) · [Before (L11553-L11554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11553-L11554)

```diff
-           specialBlocksOf(hh) {
-             return hh === Wh.g ? [] : (hh & Wh.j) === Wh.p ? this.lootChests(hh >> Wh.l) : null
+         }
+ 
+         function UQ(mm, xm) {
+           let Qm = xm - mm.anchorX;
+           return null !== mm.xRotationOffset && (Qm = mm.xRotationOffset - Qm), Qm
+         }
+ 
+         function NQ(mm, xm) {
+           let Qm = xm - mm.anchorZ;
+           return null !== mm.zRotationOffset && (Qm = mm.zRotationOffset - Qm), Qm
+         }
+ 
+         function wQ(mm, xm, Qm, am, Xm) {
+           let Om = null,
+             nm = null,
+             gm = Xm;
+ ... (14 more added lines; see GitHub link above)
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11556-L11567` → after: `L10885-L10893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10885-L10893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10885-L10893) · [Before (L11556-L11567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11556-L11567)

```diff
-           lootChests(hh) {
-             if (0 === hh) return [];
-             const bh = this.methods.fillChests(hh).slice();
-             return Array.from({
-               length: hh
-             }, ((hh, Bh) => {
-               const [xh, Vh, kh, Oh] = bh.subarray(4 * Bh);
-               return {
-                 pos: [xh, Vh, kh],
-                 ...this.prefabGenerator.lootChestData(xh, Vh, kh, Oh)
-               }
-             }))
+           return {
+             centreX: xm,
+             centreZ: Qm,
+             anchorX: xm - (mm.dimensionX >> 1),
+             anchorZ: Qm - (mm.dimensionZ >> 1),
+             prefab: mm,
+             xRotationOffset: Om,
+             zRotationOffset: nm,
+             shouldSwapXZ: gm
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11571-L11597` → after: `L10897-L10907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10897-L10907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10897-L10907) · [Before (L11571-L11597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11571-L11597)

```diff
-         function mx(hh, bh, Bh) {
-           const xh = [];
-           let Vh = 0;
-           for (; Vh < hh.length;) {
-             if (Vh + lx > hh.length) return null;
-             const kh = bh.prefabs[hh[Vh]],
-               Oh = hh[Vh + 6],
-               vh = hh[Vh + 7],
-               Zh = Vh + lx + Oh + vh;
-             if (void 0 === kh || Oh !== kh.chestLocations.length || vh !== kh.spawnerBlockLocations.length || Zh > hh.length) return null;
-             const Rh = kh.transformationsEnabled ? bh.rotationValues[hh[Vh + 3]] : 0,
-               nh = !!kh.transformationsEnabled && bh.mirrorValues[hh[Vh + 4]];
-             if (void 0 === Rh || void 0 === nh) return null;
-             const oh = [];
-             for (let bh = 0; bh < Oh; bh++) {
-               const Bh = wx(kh.chestLocations[bh].qualityDistribution, hh[Vh + lx + bh]);
- ... (11 more removed lines; see GitHub link above)
+         function IQ(mm, xm) {
+           const {
+             prefab: Qm
+           } = mm, am = Qm.dimensionX - 1, Xm = Qm.dimensionZ - 1, Om = EQ(mm, 0, 0), nm = EQ(mm, am, Xm), gm = BQ(mm, 0, 0), Ym = BQ(mm, am, Xm);
+           return {
+             minX: Math.min(Om, nm),
+             maxX: Math.max(Om, nm),
+             Ax: xm,
+             Zx: xm + Qm.dimensionY - 1,
+             minZ: Math.min(gm, Ym),
+             maxZ: Math.max(gm, Ym)
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11602-L11604` → after: `L10911-L10922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10911-L10922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10911-L10922) · [Before (L11602-L11604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11602-L11604)

```diff
-         function wx(hh, bh) {
-           var Bh;
-           return null === (Bh = hh.distribution[bh]) || void 0 === Bh ? void 0 : Bh.value
+         function EQ(mm, xm, Qm) {
+           return function(mm, xm) {
+             null !== mm.xRotationOffset && (xm = mm.xRotationOffset - xm);
+             return xm + mm.anchorX
+           }(mm, mm.shouldSwapXZ ? Qm : xm)
+         }
+ 
+         function BQ(mm, xm, Qm) {
+           return function(mm, xm) {
+             null !== mm.zRotationOffset && (xm = mm.zRotationOffset - xm);
+             return xm + mm.anchorZ
+           }(mm, mm.shouldSwapXZ ? xm : Qm)
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11606-L11607` → after: `L10924-L10936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10924-L10936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10924-L10936) · [Before (L11606-L11607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11606-L11607)

```diff
-         const lx = 8,
-           Cx = 6;
+         hQ.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, hQ.BLOCK_ID_MAPPINGS = void 0, hQ.DEFAULT_MOB_TYPE = "Draugr Zombie", hQ.DEFAULT_CHEST_QUALITY = Ym.c.COMMON;
+         var pQ = function(mm) {
+             return mm[mm.STANDARD = 0] = "STANDARD", mm[mm.FRILLED = 1] = "FRILLED", mm[mm.TALL = 2] = "TALL", mm[mm.FLAT = 3] = "FLAT", mm[mm.DROOPY = 4] = "DROOPY", mm
+           }(pQ || {}),
+           lQ = function(mm) {
+             return mm[mm.TOP = 0] = "TOP", mm[mm.UPPER_MIDDLE = 1] = "UPPER_MIDDLE", mm[mm.MIDDLE = 2] = "MIDDLE", mm[mm.LOWER_MIDDLE = 3] = "LOWER_MIDDLE", mm[mm.BOTTOM = 4] = "BOTTOM", mm
+           }(lQ || {}),
+           MQ = function(mm) {
+             return mm[mm.CIRCLE = 0] = "CIRCLE", mm[mm.DIAMOND = 1] = "DIAMOND", mm
+           }(MQ || {}),
+           iQ = function(mm) {
+             return mm[mm.ALWAYS = 0] = "ALWAYS", mm[mm.SOMETIMES = 1] = "SOMETIMES", mm[mm.NEVER = 2] = "NEVER", mm
+           }(iQ || {});
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11609-L11610` → after: `L10938-L10942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10938-L10942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10938-L10942) · [Before (L11609-L11610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11609-L11610)

```diff
-           constructor(hh, bh, Bh, xh, Vh, kh) {
-             this.methods = hh, this.terrain = bh, this.fill = Bh, this.parts = xh, this.live = Vh, this.prefabGenerator = kh
+           static initCanopyGenerationSchemaByShape(mm, xm, Qm, am) {
+             return this.initCanopyGenerationSchemaByFunction(Qm, ((Qm, Xm) => {
+               const Om = am === MQ.CIRCLE ? Math.sqrt(Qm * Qm + Xm * Xm) : Math.max(Math.abs(Qm - Xm), Math.abs(Qm + Xm));
+               return Om < mm ? iQ.ALWAYS : Om < xm ? iQ.SOMETIMES : iQ.NEVER
+             }))
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11612-L11631` → after: `L10944-L10951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10944-L10951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10944-L10951) · [Before (L11612-L11631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11612-L11631)

```diff
-           make(hh, bh, Bh) {
-             if (!Xx(hh, bh, Bh)) return null;
-             const {
-               methods: xh,
-               parts: Vh
-             } = this, kh = Vh.fixedPointPrefabTracker.fixedPointPrefabsForChunk(hh, Bh);
-             if (kh.length > Wh.v) return null;
-             const Oh = this.fill.idNow();
-             let vh = xh.makeChunk(this.terrain.idNow(), Oh, hh, bh, Bh, kh, Vh.caveFreeCentre(hh, Bh));
-             if (vh === Wh.f) {
-               const Vh = mx(xh.chunkPrefabs(), this.live, this.prefabGenerator),
-                 Zh = null === Vh ? null : this.fill.prefabValues(hh, Bh, Vh, kh);
-               if (null === Zh) return null;
-               vh = xh.finishChunk(Oh, hh, bh, Bh, Zh)
-             }
-             const Zh = this.fill.specialBlocksOf(vh);
- ... (4 more removed lines; see GitHub link above)
+           static initCanopyGenerationSchemaByFunction(mm, xm) {
+             const Qm = new am.f(2 * mm + 1, [-mm, -mm]);
+             for (let am = -mm; am <= mm; am++)
+               for (let Xm = -mm; Xm <= mm; Xm++) {
+                 const mm = xm(am, Xm);
+                 Qm.set(am, Xm, mm)
+               }
+             return Qm
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11633-L11651` → after: `L10953-L11109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10953-L11109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10953-L11109) · [Before (L11633-L11651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11633-L11651)

```diff
-         }
-         var Yx = Bh(66966);
-         let Qx = null;
-         class Lx {
-           constructor(hh, bh, Bh, Vh, Oh, vh, Zh, Rh, nh, Th, Hh) {
-             var th, fh, Xh, mh, wh, lh, Ch, ih, Yh;
-             if (this.KW = hh, this.hashChunkContents = nh, this.ub = Hh, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0 … [truncated]
-               const hh = Oh ? 1750 : 125;
-               Qx = new oh.b("chunk columns", hh, 4e4)
-             }
-             this.chunkColumnInfos = Qx.partition(), this.cactusIds = new Set([bh.Cactus.id, bh["Fat Cactus"].id]), this.caveGenerator = new Kh(Vh, hh, bh, null !== (th = null === Zh || void 0 === Zh ? void 0 : Zh.mb.lb) && void 0 !== th ? th : "Lava");
-             const Qh = new Yb(bh, Vh, hh, null !== (fh = null === Zh || void 0 === Zh ? void 0 : Zh.eb) && void 0 !== fh ? fh : [...ib, ...null !== (Xh = null === Rh || void 0 === Rh ? void 0 : Rh.Eb) && void 0 !== Xh ? Xh : []]),
-               Lh = {
-                 KW: hh,
-                 blockMetadata: bh,
-                 worldGenerator: this,
- ... (3 more removed lines; see GitHub link above)
+           constructor(mm, xm, Qm, am, Om) {
+             this.vy = Qm, this.seed = am, this.blockMetadata = Om, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
+             const nm = 1 / 30;
+             if (this.treeInfos = {
+                 [Ym.m.Maple]: {
+                   trunkBlockId: Om["Maple Log"].id,
+                   trunkBaseId: Om["Maple Log|TreeBase|Maple"].id,
+                   canopyLeavesId: Om["Maple Leaves|TreeCanopy"].id,
+                   canopyLeavesWithDropId: Om["Fruity Maple Leaves"].id,
+                   canopyType: pQ.STANDARD,
+                   vineProbability: nm
+                 },
+                 [Ym.m.Pine]: {
+                   trunkBlockId: Om["Pine Log"].id,
+                   trunkBaseId: Om["Pine Log|TreeBase|Pine"].id,
+                   canopyLeavesId: Om["Pine Leaves|TreeCanopy"].id,
+ ... (141 more added lines; see GitHub link above)
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11654-L11683` → after: `L11112-L11150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11112-L11150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11112-L11150) · [Before (L11654-L11683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11654-L11683)

```diff
-               ph = null !== (mh = null === Zh || void 0 === Zh ? void 0 : Zh.sb) && void 0 !== mh ? mh : null,
-               dh = null !== (wh = null === Rh || void 0 === Rh ? void 0 : Rh.buildBiomes) && void 0 !== wh ? wh : null,
-               Ih = null !== ph ? (0, bb.e)(ph, Lh) : null !== dh ? this.buildTerrainBiomes(dh, Lh) : (0, bb.g)(Lh);
-             this.biomeSelector = new bb.c(this, Qh, Vh, hh, bh, Ih), this.treeGenerator = new GB(this, this.biomeSelector, hh, Vh, bh), this.fixedPointPrefabTracker = new uh.e(vh, hh), this.prefabGenerator = new aB({
-               seed: Vh,
-               KW: hh,
-               blockMetadata: bh,
-               itemMetadata: Bh,
-               typeSettings: {
-                 [kh.i.SURFACE]: {
-                   densitySettings: {
-                     [kh.h.MEDIUM]: {
-                       minDistanceBetweenPrefabs: 100
-                     },
-                     [kh.h.HIGH]: {
-                       minDistanceBetweenPrefabs: 50
- ... (14 more removed lines; see GitHub link above)
+               [pQ.FRILLED]: {
+                 canopyBottomOffset: -3,
+                 canopyTopOffset: 1,
+                 radius: 2,
+                 canopyLevelToGenerationSchema: {
+                   [lQ.TOP]: WQ.initCanopyGenerationSchemaByShape(.1, .1, 2, MQ.CIRCLE),
+                   [lQ.UPPER_MIDDLE]: WQ.initCanopyGenerationSchemaByShape(2, 2, 2, MQ.DIAMOND),
+                   [lQ.MIDDLE]: null,
+                   [lQ.LOWER_MIDDLE]: WQ.initCanopyGenerationSchemaByShape(3, 3, 2, MQ.DIAMOND),
+                   [lQ.BOTTOM]: WQ.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, MQ.CIRCLE)
+                 }
+               },
+               [pQ.TALL]: {
+                 canopyBottomOffset: -1,
+                 canopyTopOffset: 2,
+                 radius: 2,
+ ... (23 more added lines; see GitHub link above)
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11686-L11699` → after: `L11153-L11167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11153-L11167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11153-L11167) · [Before (L11686-L11699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11686-L11699)

```diff
-               prefabSize: this.prefabSize
-             }), this.noWaterHeightmapGenerator = new rB.e((0, rB.f)(Vh)), this.heightmapPerturb = new xh.l([{
-               amplitude: 1,
-               frequency: 1 / 14
-             }, {
-               amplitude: 5,
-               frequency: 1 / 65
-             }, {
-               amplitude: 20,
-               frequency: .004
-             }], `${Vh}HeightmapPerturb`);
-             let Jh = 0;
-             for (const {
-                 amplitude: xh
+               [pQ.DROOPY]: {
+                 canopyBottomOffset: -2,
+                 canopyTopOffset: 1,
+                 radius: 2,
+                 canopyLevelToGenerationSchema: {
+                   [lQ.TOP]: WQ.initCanopyGenerationSchemaByShape(2, 2, 2, MQ.CIRCLE),
+                   [lQ.UPPER_MIDDLE]: WQ.initCanopyGenerationSchemaByShape(2.2, 2.8, 2, MQ.CIRCLE),
+                   [lQ.MIDDLE]: null,
+                   [lQ.LOWER_MIDDLE]: WQ.initCanopyGenerationSchemaByFunction(2, ((mm, xm) => 2 === Math.abs(mm) && 2 === Math.abs(xm) ? iQ.SOMETIMES : iQ.ALWAYS)),
+                   [lQ.BOTTOM]: WQ.initCanopyGenerationSchemaByFunction(2, ((mm, xm) => {
+                     const Qm = Math.abs(mm),
+                       am = Math.abs(xm);
+                     return 2 === Qm && 2 === am || 0 === Qm && 1 === am || 1 === Qm && 0 === am ? iQ.ALWAYS : iQ.NEVER
+                   }))
+                 }
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11711-L11858` → after: `L11170-L11172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11170-L11172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11170-L11172) · [Before (L11711-L11858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11711-L11858)

```diff
-             const Sh = (0, Wh.Y)((() => Vx(this)), this.caveGenerator.nativeCaves, (() => sb(this)), (() => Eb(this)));
-             this.nativeColumnTerrain = null === Sh ? null : new bx(Sh, this.terrainParts), this.nativePlacementLive = null !== (ih = null === Sh || void 0 === Sh || null === (Yh = Sh.placement) || void 0 === Yh ? void 0 : Yh.live) && void 0 !== ih ? ih : null, this.chunkFiller.na … [truncated]
-               const xh = (0, Wh.$)(),
-                 Vh = null === xh || void 0 === xh ? void 0 : xh.fill;
-               if (!Wh.w || void 0 === Vh) return null;
-               const kh = hh();
-               return null === kh ? null : new Kx(xh, Vh, kh, bh, Bh)
-             }((() => function(hh) {
-               const {
-                 biomeSelector: bh,
-                 chunkFiller: Bh,
-                 caveGenerator: xh
-               } = hh;
-               if (hh.KW !== pb || !Jb(Bh, PB, ["fillChunk", "fillBaseJs", "addSurfaceBlocks"]) || Bh.KW !== pb || Bh.biomeSelector !== bh || !Jb(bh, bb.c, ["getBiomeFromId"]) || !Jb(Bh.oreGenerator, Yb, ["addOresToChunk"]) || Bh.oreGenerator.KW !== pb) return null;
-               const Vh = [];
-               for (const Th of bh.sb) {
- ... (132 more removed lines; see GitHub link above)
+             for (const Xm in this.canopyInfos) {
+               const mm = this.canopyInfos[Xm];
+               if (mm.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${mm.radius} for canopy type "${Xm}" is larger than tree radius ${this.maxTreeRadius}`)
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11860` → after: `L11174-L11181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11174-L11181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11174-L11181) · [Before (L11860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11860)

```diff
-             return [...Bh]
+             let gm = 1e5,
+               cm = 0;
+             for (const Xm of mm.biomeSelector.zx) Xm.biome.treeMinDist && (gm = Math.min(gm, Xm.biome.treeMinDist), cm = Math.max(cm, Xm.biome.treeMinDist));
+             this.treePointGen = new Xm.d("tree", 6, !0, !1, am, 300, Qm, {
+               func: mm => xm.getBiome(mm[0], mm[1]).biome.treeMinDist || cm,
+               min: gm,
+               max: cm
+             }, !1, 2)
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11862-L11870` → after: `L11183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11183) · [Before (L11862-L11870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11862-L11870)

```diff
-           getPrefabLootChests(hh, bh, Bh, xh, Vh) {
-             const kh = new Map;
-             for (const Zh of this.prefabGenerator.getLootPrefabCentres(hh, bh, Bh, xh, this.biomeSelector)) {
-               var Oh;
-               if (void 0 !== Vh && Zh.prefab.name !== Vh) continue;
-               const hh = `${Math.floor(Zh.x/this.KW)}|${Math.floor(Zh.z/this.KW)}`,
-                 bh = null !== (Oh = kh.get(hh)) && void 0 !== Oh ? Oh : [];
-               bh.push(Zh), kh.set(hh, bh)
-             }
+           getTreesForChunk(mm, xm, Qm, am, Xm, gm, Km) {
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11872-L11888` → after: `L11185-L11208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11185-L11208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11185-L11208) · [Before (L11872-L11888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11872-L11888)

```diff
-             for (const Zh of kh.values()) {
-               const hh = Math.floor(Zh[0].x / this.KW) * this.KW,
-                 bh = Math.floor(Zh[0].z / this.KW) * this.KW,
-                 {
-                   mainBiomes: Bh,
-                   nearestFixedPrefabInfoForChunk: xh,
-                   heightmapVals: Vh,
-                   caveHeightmapVals: kh
-                 } = this.getColumnTerrain(hh, bh),
-                 Oh = this.prefabGenerator.getPrefabsForChunk(hh, bh, Vh, Bh, kh, xh, this.biomeSelector);
-               for (const Rh of Oh) {
-                 if (!Zh.some((hh => hh.x === Rh.centreX && hh.z === Rh.centreZ && hh.prefab === Rh.prefab))) continue;
-                 const hh = null !== Rh.prefab.undergroundYInterval;
-                 for (const {
-                     x: bh,
-                     y: Bh,
- ... (1 more removed lines; see GitHub link above)
+             for (let em = mm - this.maxTreeRadius; em < mm + this.vy + this.maxTreeRadius; em++)
+               for (let mm = xm - this.maxTreeRadius; mm < xm + this.vy + this.maxTreeRadius; mm++) {
+                 if (!this.treePointGen.isPoint(em, mm)) continue;
+                 const xm = am.biome(em, mm);
+                 if (null !== xm.treeMinDist) {
+                   if (xm.getTotalTreeChance() <= 0 && console.error("Biome", xm, "has 0 total tree chance"), Qm.getOrGenerate(em, mm, Om.d.WaterHeight) !== nm.m) continue;
+                   const am = Qm.getOrGenerate(em, mm, Om.d.GroundHeight);
+                   if (Pm.isInCave(em, am, mm, Xm)) continue;
+                   if (hQ.isWithinPrefabClearing(em, mm, gm)) continue;
+                   if (mx.c.isNearFixedPointPrefab(em, mm, Km)) continue;
+                   const Fm = new cm.h(`${em}${mm}${this.seed}treeHeight`),
+                     bm = WQ.getTreeTypeFromBiome(xm, Fm);
+                   let {
+                     height: Vm,
+                     vineDir: Dm
+                   } = this.getRandTreeInfo(Fm, bm);
+ ... (8 more added lines; see GitHub link above)
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11890-L11896` → after: `L11210-L11218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11210-L11218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11210-L11218) · [Before (L11890-L11896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11890-L11896)

```diff
-                   of Rh.chestLocationToQuality.entries()) vh.push({
-                   x: bh,
-                   y: Bh,
-                   z: xh,
-                   underground: hh,
-                   ob: Rh.prefab.name
-                 })
+                   ym.push({
+                     treeX: em,
+                     treeZ: mm,
+                     trunkBase: am + 1,
+                     height: Vm,
+                     vineDir: Dm,
+                     treeType: bm
+                   })
+                 }
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11901-L11902` → after: `L11222-L11230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11222-L11230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11222-L11230) · [Before (L11901-L11902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11901-L11902)

```diff
-           nativeChunk(hh, bh, Bh) {
-             return null === this.nativeChunks || void 0 !== this.chunkColumnInfos.get(hh, Bh) ? null : this.nativeChunks.make(hh, bh, Bh)
+           getRandTreeInfo(mm, xm) {
+             var Qm, am;
+             const Xm = this.treeInfos[xm],
+               Om = null !== (Qm = Xm.minHeight) && void 0 !== Qm ? Qm : this.minTreeHeight,
+               nm = null !== (am = Xm.maxHeight) && void 0 !== am ? am : this.maxTreeHeight;
+             return {
+               height: Math.floor(mm.next() * (nm - Om)) + Om,
+               vineDir: mm.next() < Xm.vineProbability ? Math.floor(4 * mm.next()) : -1
+             }
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11904-L11905` → after: `L11232-L11248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11232-L11248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11232-L11248) · [Before (L11904-L11905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11904-L11905)

```diff
-           getChunkInternal(hh, bh, Bh, xh) {
-             return this.chunkFiller.fillChunk(hh, bh, Bh, xh, this.getInfoForChunkColumn(bh, xh))
+           static getTreeTypeFromBiome(mm, xm) {
+             const Qm = Math.floor(xm.next() * mm.getTotalTreeChance());
+             let am = 0,
+               Xm = 0;
+             for (; am <= Qm;) am += mm.treeChances[Xm].chance, Xm++;
+             return mm.treeChances[Xm - 1].treeType
+           }
+           addTreesToChunk(mm, xm, Qm, am, Xm) {
+             for (const Om of Xm) {
+               const Xm = new cm.h(`${Om.treeX}|${Om.treeZ}|${Om.trunkBase}|tree`);
+               if (Om.treeType === Ym.m.Dead || Om.treeType === Ym.m.FallenLog) {
+                 this.addDeadTreeToChunk(mm, xm, Qm, am, Om, Xm);
+                 continue
+               }
+               const nm = this.addTreeCanopyToChunk(mm, xm, Qm, am, Om, Xm);
+               this.addTreeTrunkToChunk(mm, xm, Qm, am, Om, nm)
+ ... (1 more added lines; see GitHub link above)
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11907-L11912` → after: `L11250-L11251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11250-L11251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11250-L11251) · [Before (L11907-L11912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11907-L11912)

```diff
-           getInfoForChunkColumn(hh, bh) {
-             var Bh, xh, Vh;
-             if (this.mostRecentlyAccessedChunkColumn && this.mostRecentlyAccessedChunkColumnPos[0] === hh && this.mostRecentlyAccessedChunkColumnPos[1] === bh) return this.mostRecentlyAccessedChunkColumn;
-             const kh = this.chunkColumnInfos.get(hh, bh);
-             if (kh) return this.mostRecentlyAccessedChunkColumnPos[0] = hh, this.mostRecentlyAccessedChunkColumnPos[1] = bh, this.mostRecentlyAccessedChunkColumn = kh, kh;
-             const Oh = this.getColumnTerrain(hh, bh),
+           addDeadTreeToChunk(mm, xm, Qm, am, Xm, Om) {
+             const nm = this.deadWoodIds[Math.floor(Om.next() * this.deadWoodIds.length)],
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11914-L11919` → after: `L11253-L11256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11253-L11256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11253-L11256) · [Before (L11914-L11919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11914-L11919)

```diff
-                 mainBiomes: vh,
-                 nearestFixedPrefabInfoForChunk: Zh,
-                 fixedPointPrefabsForChunk: Rh,
-                 heightmapVals: nh,
-                 caveHeightmapVals: oh,
-                 native: Wh
+                 treeX: gm,
+                 treeZ: cm,
+                 trunkBase: Km,
+                 height: ym
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11921-L11951` → after: `L11258-L11259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11258-L11259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11258-L11259) · [Before (L11921-L11951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11921-L11951)

```diff
-               Th = null !== Wh && void 0 !== Wh && Wh.prefabs && null !== this.nativePlacementLive ? mx(Wh.prefabs, this.nativePlacementLive, this.prefabGenerator) : null,
-               Hh = null !== Th && void 0 !== Th ? Th : this.prefabGenerator.getPrefabsForChunk(hh, bh, nh, vh, oh, Zh, this.biomeSelector),
-               th = null !== Wh && void 0 !== Wh && Wh.trees ? function(hh) {
-                 const bh = [];
-                 for (let Bh = 0; Bh + Cx <= hh.length; Bh += Cx) bh.push({
-                   treeX: hh[Bh],
-                   treeZ: hh[Bh + 1],
-                   trunkBase: hh[Bh + 2],
-                   height: hh[Bh + 3],
-                   vineDir: hh[Bh + 4],
-                   treeType: hh[Bh + 5]
-                 });
-                 return bh
-               }(Wh.trees) : this.treeGenerator.getTreesForChunk(hh, bh, nh, vh, oh, Hh, Zh);
-             let fh = null !== (Bh = null === Wh || void 0 === Wh ? void 0 : Wh.eb) && void 0 !== Bh ? Bh : null;
-             if (null === fh) {
- ... (15 more removed lines; see GitHub link above)
+               em = (Xm, Om, gm) => {
+                 Xm >= xm && Xm < xm + this.vy && Om >= Qm && Om < Qm + this.vy && gm >= am && gm < am + this.vy && mm.set(Xm - xm, Om - Qm, gm - am, nm)
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11953` → after: `L11261-L11276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11261-L11276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11261-L11276) · [Before (L11953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11953)

```diff
-             return this.mostRecentlyAccessedChunkColumnPos[0] = hh, this.mostRecentlyAccessedChunkColumnPos[1] = bh, this.mostRecentlyAccessedChunkColumn = wh, this.chunkColumnInfos.set(hh, bh, wh), wh
+             if (Xm.treeType === Ym.m.FallenLog) {
+               if (ym <= 1) return void em(gm, Km, cm);
+               for (let mm = -1; mm < ym - 1; mm++) em(0 === Xm.vineDir ? gm + mm : gm, Km, 0 === Xm.vineDir ? cm : cm + mm);
+               return
+             }
+             for (let Ym = Km; Ym < Km + ym; Ym++) em(gm, Ym, cm);
+             const Fm = ym <= 3 ? 1 : 1 + Math.floor(3 * Om.next()),
+               bm = Km + (ym >> 1);
+             for (let Ym = 0; Ym < Fm; Ym++) {
+               const mm = bm + Math.floor(Om.next() * (Km + ym - bm)),
+                 xm = Math.floor(4 * Om.next()),
+                 Qm = 0 === xm ? 1 : 1 === xm ? -1 : 0,
+                 am = 2 === xm ? 1 : 3 === xm ? -1 : 0;
+               em(gm + Qm, mm, cm + am), Om.next() < .5 && em(gm + 2 * Qm, mm + (Om.next() < .6 ? 1 : 0), cm + 2 * am)
+             }
+             Om.next() < .35 && em(gm, Km + ym, cm)
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11955-L11974` → after: `L11278-L11310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11278-L11310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11278-L11310) · [Before (L11955-L11974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11955-L11974)

```diff
-           getColumnTerrain(hh, bh) {
-             var Bh, Vh;
-             return null !== (Bh = null === (Vh = this.nativeColumnTerrain) || void 0 === Vh ? void 0 : Vh.make(hh, bh)) && void 0 !== Bh ? Bh : function(hh, bh, Bh) {
-               const Vh = hh.closestBiomesForChunk(bh, Bh),
-                 {
-                   nearestFixedPrefabInfoForChunk: Oh,
-                   fixedPointPrefabsForChunk: vh
-                 } = hh.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(bh, Bh),
-                 Zh = hh.heightmapGenerator(Vh, Oh, hh.caveFreeCentre(bh, Bh)),
-                 Rh = xh.t.create(hh.KW, [bh, Bh], kh.d.NumFields, Zh),
-                 nh = hh.caveGenerator.getCaveHeightmapVals(bh, Bh, Rh),
-                 oh = new UB(Vh);
-               return {
-                 mainBiomes: oh,
-                 nearestFixedPrefabInfoForChunk: Oh,
-                 fixedPointPrefabsForChunk: vh,
- ... (4 more removed lines; see GitHub link above)
+           addTreeCanopyToChunk(mm, xm, Qm, am, Xm, Om) {
+             const nm = Xm.treeX,
+               gm = Xm.treeZ,
+               Ym = Xm.trunkBase,
+               cm = Ym + Xm.height - 1,
+               Km = this.treeInfos[Xm.treeType],
+               ym = this.canopyInfos[Km.canopyType],
+               em = Ym + Xm.height + ym.canopyBottomOffset,
+               Fm = Ym + Xm.height + ym.canopyTopOffset,
+               bm = Math.max(em, Qm),
+               Vm = Math.min(Fm, Qm + this.vy - 1);
+             if (Vm < bm) return em;
+             const Dm = Math.max(nm - ym.radius, xm),
+               um = Math.min(nm + ym.radius, xm + this.vy - 1);
+             if (Dm > um) return em;
+             const Pm = Math.max(gm - ym.radius, am),
+ ... (17 more added lines; see GitHub link above)
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11976` → after: `L11312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11312) · [Before (L11976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11976)

```diff
-             }(this.terrainParts, hh, bh)
+             }
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11978-L11979` → after: `L11314-L11332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11314-L11332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11314-L11332) · [Before (L11978-L11979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11978-L11979)

```diff
-           getClosestBiomesForChunk(hh, bh) {
-             return xh.w.create(this.KW, [hh, bh], this.biomeSelector)
+           addFrilledCanopyToChunk(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, em, Fm, bm, Vm, Dm, um) {
+             const Pm = um.next() < .7;
+             for (let tm = nm; tm <= gm; tm++) {
+               const nm = tm - Xm;
+               for (let Xm = Fm; Xm <= bm; Xm++) {
+                 const gm = Vm - Xm;
+                 let Fm;
+                 if (0 === gm) Fm = lQ.TOP;
+                 else if (2 === gm) {
+                   if (!Pm) continue;
+                   Fm = lQ.LOWER_MIDDLE
+                 } else Fm = 4 === gm ? lQ.BOTTOM : lQ.UPPER_MIDDLE;
+                 const bm = Dm[Fm];
+                 for (let Vm = Ym; Vm <= cm; Vm++) {
+                   const gm = Vm - Om;
+                   this.applyCanopyGenerationSchema(mm, xm, Qm, am, tm, Xm, Vm, Km, ym, em, nm, gm, bm, um)
+ ... (3 more added lines; see GitHub link above)
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11981-L12009` → after: `L11334-L11346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11334-L11346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11334-L11346) · [Before (L11981-L12009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11981-L12009)

```diff
-         }
-       },
-       66966: (hh, bh, Bh) => {
-         Bh.d(bh, {
-           c: () => Oh,
-           f: () => vh
-         });
-         const xh = 50,
-           Vh = {
-             x: 0,
-             z: 0
-           };
- 
-         function kh(hh) {
-           return 1e3 * Math.round((hh - 300) / 1e3) + 300
-         }
- ... (13 more removed lines; see GitHub link above)
+           addTallOrDroopyCanopyToChunk(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, em, Fm, bm, Vm, Dm, um) {
+             for (let Pm = nm; Pm <= gm; Pm++) {
+               const nm = Pm - Xm;
+               for (let Xm = Fm; Xm <= bm; Xm++) {
+                 let gm;
+                 gm = Xm === Vm ? lQ.TOP : Xm === Vm - 1 ? lQ.UPPER_MIDDLE : Xm === Vm - 2 ? lQ.LOWER_MIDDLE : lQ.BOTTOM;
+                 const Fm = Dm[gm];
+                 for (let bm = Ym; bm <= cm; bm++) {
+                   const gm = bm - Om;
+                   this.applyCanopyGenerationSchema(mm, xm, Qm, am, Pm, Xm, bm, Km, ym, em, nm, gm, Fm, um)
+                 }
+               }
+             }
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12011-L12015` → after: `L11348-L11360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11348-L11360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11348-L11360) · [Before (L12011-L12015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12011-L12015)

```diff
-           let Rh = Vh,
-             nh = Zh;
-           for (const Vh of xh) {
-             const hh = Math.max(Math.abs(Vh.x - Oh), Math.abs(Vh.z - vh));
-             hh < nh && (Rh = Vh, nh = hh)
+           addFlatCanopyToChunk(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, em, Fm, bm, Vm, Dm, um) {
+             for (let Pm = nm; Pm <= gm; Pm++) {
+               const nm = Pm - Xm;
+               for (let Xm = Fm; Xm <= bm; Xm++) {
+                 let gm;
+                 Xm === Vm ? gm = lQ.TOP : Xm === Vm - 1 && (gm = lQ.UPPER_MIDDLE);
+                 const Fm = Dm[gm];
+                 for (let bm = Ym; bm <= cm; bm++) {
+                   const gm = bm - Om;
+                   this.applyCanopyGenerationSchema(mm, xm, Qm, am, Pm, Xm, bm, Km, ym, em, nm, gm, Fm, um)
+                 }
+               }
+             }
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12017-L12047` → after: `L11362-L11373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11362-L11373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11362-L11373) · [Before (L12017-L12047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12017-L12047)

```diff
-           return Rh
-         }
- 
-         function vh(hh, bh, Bh) {
-           return null !== hh && Math.abs(bh - hh.x) < xh && Math.abs(Bh - hh.z) < xh
-         }
-       },
-       66830: (hh, bh, Bh) => {
-         Bh.d(bh, {
-           e: () => kh,
-           i: () => Oh,
-           m: () => vh
-         });
-         var xh = Bh(66839),
-           Vh = Bh(66848);
- 
- ... (15 more removed lines; see GitHub link above)
+           applyCanopyGenerationSchema(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, em, Fm) {
+             if (Om <= gm && 0 === Km && 0 === ym) return;
+             let bm;
+             const Vm = em.get(Km, ym);
+             if (Vm === iQ.ALWAYS) bm = Ym;
+             else {
+               if (Vm === iQ.NEVER) return;
+               if (Vm !== iQ.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${Vm}`);
+               if (!(Fm.next() < .8)) return;
+               bm = Ym
+             }
+             null !== cm && Fm.next() < 1 / 15 && (bm = cm), mm.set(Xm - xm, Om - Qm, nm - am, bm)
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12049-L12052` → after: `L11375-L11401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11375-L11401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11375-L11401) · [Before (L12049-L12052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12049-L12052)

```diff
-           return {
-             seeds: bh,
-             amplitudes: Bh,
-             frequencies: xh
+           addTreeTrunkToChunk(mm, xm, Qm, am, Xm, Om) {
+             const nm = xm + this.vy,
+               gm = Qm + this.vy,
+               Ym = am + this.vy,
+               cm = Xm.treeX,
+               Km = Xm.trunkBase,
+               ym = Xm.treeZ,
+               em = this.treeInfos[Xm.treeType],
+               Fm = xm <= cm && cm < nm && am <= ym && ym < Ym,
+               bm = Qm <= Km && Km < gm,
+               Vm = Math.max(Km + 1, Qm),
+               Dm = Math.min(Km + Xm.height, gm) - 1;
+             if (Om = Math.min(Om, gm), Fm) {
+               bm && mm.set(cm - xm, Km - Qm, ym - am, em.trunkBaseId);
+               for (let Xm = Vm; Xm <= Dm; Xm++) mm.set(cm - xm, Xm - Qm, ym - am, em.trunkBlockId)
+             }
+ ... (11 more added lines; see GitHub link above)
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12054-L12065` → after: `L11403-L11410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11403-L11410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11403-L11410) · [Before (L12054-L12065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12054-L12065)

```diff
-         }
- 
-         function vh(hh) {
-           if (hh.constructor !== xh.d || hh.useJitteredGrid || null !== hh.variableDensitySettings || !hh.useKthClosestPoint || "string" !== typeof hh.seed) return null;
-           const bh = kh(hh.gridSize - (hh.customCellGap || hh.minDist)),
-             Bh = kh(hh.gridSize),
-             Vh = kh(hh.minDist);
-           return null === bh || null === Bh || null === Vh ? null : {
-             seed: hh.seed,
-             gridSize: Bh,
-             minDistance: Vh,
-             shapeSize: bh
+           getAllBlocksForTree(mm) {
+             const xm = this.vy >> 1,
+               Qm = mm.treeX - xm,
+               am = mm.trunkBase,
+               Xm = mm.treeZ - xm,
+               Om = [],
+               nm = new jQ(Om, Qm, am, Xm);
+             return this.addTreesToChunk(nm, Qm, am, Xm, [mm]), Om
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12068-L12096` → after: `L11413-L11415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11413-L11415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11413-L11415) · [Before (L12068-L12096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12068-L12096)

```diff
-       },
-       66826: (hh, bh, Bh) => {
-         Bh.d(bh, {
-           b: () => Oh,
-           d: () => Rh,
-           g: () => oh,
-           i: () => Wh,
-           k: () => Th
-         });
-         var xh = Bh(66830);
-         const Vh = ["dustFlats", "scorchedMesa", "shatteredHighlands", "ruinFields", "saltFlats", "survivorGrove"],
-           kh = ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange Baked Clay", "B … [truncated]
-           Oh = ["deadBush", "rock", "rubble", "dryCactus", "bone", "grass", "tallGrass"],
-           vh = 65535;
- 
-         function Zh(hh) {
- ... (13 more removed lines; see GitHub link above)
+         class jQ {
+           constructor(mm, xm, Qm, am) {
+             this.treeBlocks = mm, this.startX = xm, this.startY = Qm, this.startZ = am
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12098-L12133` → after: `L11417-L11423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11417-L11423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11417-L11423) · [Before (L12098-L12133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12098-L12133)

```diff
-           return bh
-         }
- 
-         function oh(hh, bh) {
-           const Bh = Vh.indexOf(bh.look),
-             kh = nh(bh.heights),
-             {
-               lowsoilBlockType: Oh,
-               strataDepth: vh
-             } = hh,
-             Rh = (0, xh.e)(bh.canyonCut),
-             oh = (0, xh.e)(bh.outcropChance);
-           return -1 !== Bh && null !== kh && null !== Rh && null !== oh && Zh(Oh) && Zh(vh) ? {
-             look: Bh,
-             heights: kh,
-             canyonCut: Rh,
- ... (20 more removed lines; see GitHub link above)
+           set(mm, xm, Qm, am) {
+             this.treeBlocks.push({
+               x: mm + this.startX,
+               y: xm + this.startY,
+               z: Qm + this.startZ,
+               id: am
+             })
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12136-L12153` → after: `L11426-L11428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11426-L11428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11426-L11428) · [Before (L12136-L12153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12136-L12153)

```diff
- 
-         function Th(hh, bh) {
-           const Bh = nh([hh.globalHeight, hh.canyon, hh.canyonWarp, hh.canyonMask, hh.patch, hh.fine]),
-             Vh = kh.map((hh => {
-               var Bh;
-               return null === (Bh = bh[hh]) || void 0 === Bh ? void 0 : Bh.id
-             }));
-           if (null === (0, xh.e)(hh.salt) || null === Bh || !Vh.every(Zh)) return null;
-           const [Oh, vh, Rh, oh, Wh, Th] = Bh;
-           return {
-             salt: 0 | hh.salt,
-             globalHeight: Oh,
-             canyon: vh,
-             canyonWarp: Rh,
-             canyonMask: oh,
-             patch: Wh,
- ... (2 more removed lines; see GitHub link above)
+         class qQ {
+           constructor(mm, xm, Qm, am, Om, nm, gm, Ym) {
+             this.prefabGenerator = am, this.seed = void 0, this.vy = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.nativeFill = null, this.bedrockId = void 0, … [truncated]
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12155-L12209` → after: `L11430-L11583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11430-L11583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11430-L11583) · [Before (L12155-L12209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12155-L12209)

```diff
-         }
-       },
-       66857: (hh, bh, Bh) => {
-         Bh.d(bh, {
-           $: () => Ch,
-           A: () => oh,
-           D: () => nh,
-           H: () => vh,
-           K: () => Zh,
-           M: () => Rh,
-           O: () => kh,
-           P: () => Vh,
-           R: () => Oh,
-           S: () => ph,
-           T: () => Sh,
-           X: () => Qh,
- ... (39 more removed lines; see GitHub link above)
+           fillChunk(mm, xm, Qm, am, Xm) {
+             var Om, gm;
+             if (Qm + this.vy <= nm.p.bedrockLevel) return {
+               specialBlocks: []
+             };
+             const Ym = null !== (Om = null === (gm = this.nativeFill) || void 0 === gm ? void 0 : gm.fill(mm, xm, Qm, am, Xm)) && void 0 !== Om ? Om : "none";
+             if ("object" === typeof Ym) return {
+               specialBlocks: Ym
+             };
+             "none" === Ym && this.fillBaseJs(mm, xm, Qm, am, Xm);
+             const cm = new Sm.b;
+             this.fillPrefabsJs(mm, xm, Qm, am, Xm.chunkPrefabs, cm), this.fillOverlaysJs(mm, xm, Qm, am, Xm), this.fillFixedPointPrefabsJs(mm, xm, Qm, am, Xm.fixedPointPrefabsForChunk);
+             const Km = [];
+             for (const nm of cm) {
+               const Xm = nm.val;
+               if (mm.get(nm.x - xm, nm.y - Qm, nm.z - am) !== Xm.getBlockId()) continue;
+ ... (138 more added lines; see GitHub link above)
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12212-L12215` → after: `L11586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11586) · [Before (L12212-L12215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12212-L12215)

```diff
- 
-         function Ch() {
-           return wh
-         }
+         var zQ = Qm(66686);
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12217-L12218` → after: `L11588-L11589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11588-L11589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11588-L11589) · [Before (L12217-L12218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12217-L12218)

```diff
-           constructor(hh, bh) {
-             this.backend = hh, this.add = bh, this.id = 0, this.generation = 0, this.register()
+           constructor(mm) {
+             this.closest = mm
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12220-L12221` → after: `L11591-L11592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11591-L11592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11591-L11592) · [Before (L12220-L12221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12220-L12221)

```diff
-           idNow() {
-             return this.generation !== this.backend.generation.value && this.register(), this.id
+           biome(mm, xm) {
+             return this.closest.getOrGenerate(mm, xm)[0].biome
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12223-L12225` → after: `L11594-L11598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11594-L11598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11594-L11598) · [Before (L12223-L12225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12223-L12225)

```diff
-           register() {
-             const hh = this.backend.generation.value;
-             this.id = this.add(), this.generation = hh
+           biomeId(mm, xm) {
+             return this.closest.getOrGenerate(mm, xm)[0].biomeId
+           }
+           stoneTypeId(mm, xm) {
+             return this.closest.getOrGenerate(mm, xm)[0].biomeModifiers.stoneTypeId
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12230` → after: `L11603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11603) · [Before (L12230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12230)

```diff
-             this.backend = hh, this.registration = void 0, this.registration = new ih(hh, (() => void 0 === Vh ? hh.addOctaves(bh, Bh, xh) : hh.addThreshold(bh, Bh, xh, Vh.remaining, Vh.low, Vh.high)))
+             this.native = mm, this.chunkX = xm, this.chunkZ = Qm, this.fixed = am, this.caveFree = Xm, this.columns = []
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12232-L12233` → after: `L11605-L11612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11605-L11612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11605-L11612) · [Before (L12232-L12233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12232-L12233)

```diff
-           getOctaves(hh, bh) {
-             return this.backend.octaves(this.registration.idNow(), hh, bh)
+           get(mm, xm) {
+             const Qm = this.columns[mm] ??= [];
+             let am = Qm[xm];
+             if (void 0 === am) {
+               const Xm = this.native.column(this.chunkX, this.chunkZ, mm, xm, this.fixed, this.caveFree);
+               am = null === Xm ? null : Float64Array.from(Xm), Qm[xm] = am
+             }
+             return am
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12236-L12254` → after: `L11615-L11616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11615-L11616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11615-L11616) · [Before (L12236-L12254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12236-L12254)

```diff
- 
-         function Qh(hh, bh, Bh) {
-           const xh = wh;
-           if (null === xh) return null;
-           const Vh = bh.map(((bh, Bh) => `${hh}${Bh}`)),
-             kh = bh.map((hh => {
-               let {
-                 amplitude: bh
-               } = hh;
-               return bh
-             })),
-             Oh = bh.map((hh => {
-               let {
-                 frequency: bh
-               } = hh;
-               return bh
- ... (3 more removed lines; see GitHub link above)
+         const RQ = Om.d.NumFields,
+           HQ = Om.d.NumFields + 1;
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12257-L12263` → after: `L11619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11619) · [Before (L12257-L12263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12257-L12263)

```diff
-             this.backend = hh, this.registration = void 0, this.registration = new ih(hh, (() => hh.addCaves(bh)))
-           }
-           idNow() {
-             return this.registration.idNow()
-           }
-           chunk(hh, bh, Bh) {
-             return this.backend.cavesChunk(this.registration.idNow(), hh, bh, Bh)
+             this.outer = mm, this.makeJs = xm, this.js = null
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12265-L12266` → after: `L11621-L11624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11621-L11624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11621-L11624) · [Before (L12265-L12266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12265-L12266)

```diff
-           column(hh, bh, Bh, xh) {
-             return this.backend.cavesColumn(this.registration.idNow(), hh, bh, Bh, xh)
+           generateAndSet(mm, xm, Qm) {
+             const am = this.outer.get(mm, xm);
+             if (null === am) return this.js ??= this.makeJs(), void this.js.generateAndSet(mm, xm, Qm);
+             Qm.set(mm, xm, Om.d.GroundHeight, am[Om.d.GroundHeight]), Qm.set(mm, xm, Om.d.WaterHeight, am[Om.d.WaterHeight]), Qm.set(mm, xm, Om.d.CavesAllowedBelowY, am[Om.d.CavesAllowedBelowY]), Qm.set(mm, xm, Om.d.IsLake, am[Om.d.IsLake])
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12274-L12275` → after: `L11628-L11629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11628-L11629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11628-L11629) · [Before (L12274-L12275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12274-L12275)

```diff
-           constructor(hh, bh, Bh, xh, Vh) {
-             this.backend = hh, this.registration = void 0, this.hasSurface = void 0, this.placement = void 0, this.hasSurface = null !== xh, this.placement = Vh, this.registration = new ih(hh, (() => hh.addTerrain(bh, null === Bh ? null : Bh.idNow(), xh, null === Vh ? null : Vh.s … [truncated]
+           constructor(mm, xm, Qm, am, Xm, Om, nm, gm) {
+             this.biomeSelector = mm, this.chunkX = xm, this.chunkZ = Qm, this.vy = am, this.biomeIds = Xm, this.stoneIds = Om, this.outer = nm, this.js = gm
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12277-L12278` → after: `L11631-L11632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11631-L11632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11631-L11632) · [Before (L12277-L12278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12277-L12278)

```diff
-           idNow() {
-             return this.registration.idNow()
+           inner(mm, xm) {
+             return mm >= this.chunkX && mm < this.chunkX + this.vy && xm >= this.chunkZ && xm < this.chunkZ + this.vy
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12280-L12281` → after: `L11634-L11637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11634-L11637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11634-L11637) · [Before (L12280-L12281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12280-L12281)

```diff
-           chunk(hh, bh, Bh, xh) {
-             return this.backend.terrainChunk(this.registration.idNow(), hh, bh, Bh, xh)
+           biome(mm, xm) {
+             if (this.inner(mm, xm)) return this.biomeSelector.getBiomeFromId(this.biomeIds.get(mm, xm));
+             const Qm = this.outer.get(mm, xm);
+             return null === Qm ? this.js.getOrGenerate(mm, xm)[0].biome : this.biomeSelector.getBiomeFromId(Qm[RQ])
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12283-L12284` → after: `L11639-L11642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11639-L11642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11639-L11642) · [Before (L12283-L12284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12283-L12284)

```diff
-           column(hh, bh, Bh, xh, Vh, kh) {
-             return this.backend.terrainColumn(this.registration.idNow(), hh, bh, Bh, xh, Vh, kh)
+           biomeId(mm, xm) {
+             if (this.inner(mm, xm)) return this.biomeIds.get(mm, xm);
+             const Qm = this.outer.get(mm, xm);
+             return null === Qm ? this.js.getOrGenerate(mm, xm)[0].biomeId : Qm[RQ]
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12286-L12287` → after: `L11644-L11647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11644-L11647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11644-L11647) · [Before (L12286-L12287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12286-L12287)

```diff
-           surface(hh, bh, Bh) {
-             return this.backend.terrainSurface(this.registration.idNow(), hh, bh, Bh)
+           stoneTypeId(mm, xm) {
+             if (this.inner(mm, xm)) return this.stoneIds.get(mm, xm);
+             const Qm = this.outer.get(mm, xm);
+             return null === Qm ? this.js.getOrGenerate(mm, xm)[0].biomeModifiers.stoneTypeId : Qm[HQ]
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12299` → after: `L11652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11652) · [Before (L12299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12299)

```diff
-             this.backend = hh, this.registration = void 0, this.registration = new ih(hh, (() => hh.addLoot(bh)))
+             this.native = mm, this.parts = xm
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12301-L12302` → after: `L11654-L11859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11654-L11859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11654-L11859) · [Before (L12301-L12302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12301-L12302)

```diff
-           chest(hh, bh, Bh, xh) {
-             return this.backend.lootChest(this.registration.idNow(), hh, bh, Bh, xh)
+           make(mm, xm) {
+             const {
+               parts: Qm
+             } = this, Xm = Qm.fixedPointPrefabTracker.fixedPointPrefabsForChunk(mm, xm);
+             if (Xm.length > em.u) return null;
+             const nm = Qm.caveFreeCentre(mm, xm),
+               gm = this.native.chunk(mm, xm, Xm, nm);
+             if (null === gm) return null;
+             const Ym = gm.heightmap.slice(),
+               cm = new am.f(Qm.vy, [mm, xm], gm.biomeIds.slice()),
+               Km = new am.f(Qm.vy, [mm, xm], gm.stoneIds.slice()),
+               ym = null === gm.Sx ? null : gm.Sx.slice(),
+               Fm = (this.native.hasSurface ? em.H : 0) | (null === this.native.placement ? 0 : em.E & this.native.placement.stages),
+               bm = null !== ym && 0 !== Fm ? this.native.surface(mm, xm, Fm) : null,
+               {
+                 nearestFixedPrefabInfoForChunk: Vm,
+ ... (190 more added lines; see GitHub link above)
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12307-L12374` → after: `L11866-L11895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11866-L11895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11866-L11895) · [Before (L12307-L12374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12307-L12374)

```diff
-           const bh = wh;
-           if (null === bh) return null;
-           const Bh = hh();
-           return null === Bh ? null : new Jh(bh, Bh)
-         }
-       },
-       66848: (hh, bh, Bh) => {
-         Bh.d(bh, {
-           d: () => Dh,
-           h: () => Lh,
-           l: () => Yh,
-           n: () => Qh,
-           q: () => Sh,
-           t: () => sh,
-           w: () => Jh,
-           A: () => lh,
- ... (52 more removed lines; see GitHub link above)
+           const {
+             seed: xm,
+             spanWaterId: Qm,
+             stillWaterId: am,
+             sandId: Xm,
+             clayId: Om,
+             chalkId: nm
+           } = mm, gm = function(mm) {
+             const xm = mm;
+             if (!Gx(mm, WQ, ga) || xm.vy !== rx || !Array.isArray(xm.deadWoodIds)) return null;
+             const Qm = [];
+             for (let nm = 0; nm < 5; nm++) {
+               const mm = xm.canopyInfos[nm];
+               if (void 0 === mm) return null;
+               const {
+                 canopyBottomOffset: Xm,
+ ... (14 more added lines; see GitHub link above)
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12376-L12447` → after: `L11897-L11902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11897-L11902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11897-L11902) · [Before (L12376-L12447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12376-L12447)

```diff
-               return bh
-             }(bh), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
-             for (let Bh = 0; Bh < 512; Bh++) this.perm[Bh] = this.p[255 & Bh], this.permMod12[Bh] = this.perm[Bh] % 12
-           }
-           noise2D(hh, bh) {
-             const Bh = this.permMod12,
-               xh = this.perm;
-             let Vh = 0,
-               vh = 0,
-               Zh = 0;
-             const Rh = (hh + bh) * kh,
-               nh = Math.floor(hh + Rh),
-               Wh = Math.floor(bh + Rh),
-               Th = (nh + Wh) * Oh,
-               Hh = hh - (nh - Th),
-               th = bh - (Wh - Th);
- ... (56 more removed lines; see GitHub link above)
+               Qm.push({
+                 bottomOffset: Xm,
+                 topOffset: Om,
+                 radius: gm,
+                 levels: cm
+               })
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12449-L12453` → after: `L11904-L11921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11904-L11921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11904-L11921) · [Before (L12449-L12453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12449-L12453)

```diff
-             let ch = .6 - Lh * Lh - ph * ph - dh * dh;
-             if (ch < 0) Oh = 0;
-             else {
-               const hh = 3 * xh[Fh + wh + Vh[sh + lh + Vh[qh + Ch]]];
-               ch *= ch, Oh = ch * ch * (oh[hh] * Lh + oh[hh + 1] * ph + oh[hh + 2] * dh)
+             const Xm = [];
+             for (const nm of Object.keys(xm.treeInfos)) {
+               const {
+                 trunkBlockId: mm,
+                 trunkBaseId: am,
+                 canopyLeavesId: Om,
+                 canopyLeavesWithDropId: gm,
+                 canopyType: Ym
+               } = xm.treeInfos[nm], cm = Number(nm);
+               if (!Number.isInteger(cm) || cm < 0 || cm > 255 || !Qm[Ym] || void 0 === gm) return null;
+               for (; Xm.length <= cm;) Xm.push(null);
+               Xm[cm] = {
+                 trunk: sx(mm),
+                 trunkBase: sx(am),
+                 leaves: sx(Om),
+                 leavesWithDrop: null === gm ? null : sx(gm),
+ ... (2 more added lines; see GitHub link above)
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12455-L12459` → after: `L11923-L11927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11923-L11927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11923-L11927) · [Before (L12455-L12459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12455-L12459)

```diff
-             let Dh = .6 - Ih * Ih - Jh * Jh - Sh * Sh;
-             if (Dh < 0) Rh = 0;
-             else {
-               const hh = 3 * xh[Fh + ih + Vh[sh + Yh + Vh[qh + Qh]]];
-               Dh *= Dh, Rh = Dh * Dh * (oh[hh] * Ih + oh[hh + 1] * Jh + oh[hh + 2] * Sh)
+             const Om = [];
+             for (const nm of na) {
+               const mm = xm.blockMetadata[nm];
+               if (void 0 === mm || null === mm) return null;
+               Om.push(sx(mm.id))
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12461-L12465` → after: `L11929-L11936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11929-L11936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11929-L11936) · [Before (L12461-L12465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12461-L12465)

```diff
-             let jh = .6 - ah * ah - Nh * Nh - gh * gh;
-             if (jh < 0) nh = 0;
-             else {
-               const hh = 3 * xh[Fh + 1 + Vh[sh + 1 + Vh[qh + 1]]];
-               jh *= jh, nh = jh * jh * (oh[hh] * ah + oh[hh + 1] * Nh + oh[hh + 2] * gh)
+             return {
+               maxHeight: mm.maxTreeHeight,
+               types: Xm,
+               canopies: Qm,
+               dead: Ym.m.Dead,
+               fallenLog: Ym.m.FallenLog,
+               deadWoods: xm.deadWoodIds.map(sx),
+               vines: Om
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12467` → after: `L11938-L11999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11938-L11999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11938-L11999) · [Before (L12467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12467)

```diff
-             return 32 * (kh + Oh + Rh + nh)
+           }(mm.treeGenerator), cm = Ux(mm.riverbedFeatureGenerator);
+           return null !== gm && null !== cm && Gx(mm, qQ, ["fillOverlaysJs", "fillPrefabsJs", "fillFixedPointPrefabsJs"]) && Gx(mm.prefabGenerator, hQ, ["getBlockFromPrefabAtPoint", "getPrefabBlock", "getDecodedPrefabSchematic"]) && "string" === typeof xm && (0 | am) === am ? {
+             trees: gm,
+             seed: xm,
+             riverbed: cm,
+             spanWater: sx(Qm),
+             stillWater: am,
+             sand: sx(Xm),
+             clay: sx(Om),
+             chalk: sx(nm)
+           } : null
+         }
+         const va = new WeakMap;
+ 
+         function ca(mm, xm, Qm) {
+           let am = va.get(mm);
+ ... (46 more added lines; see GitHub link above)
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12469-L12523` → after: `L12001-L12007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12001-L12007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12001-L12007) · [Before (L12469-L12523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12469-L12523)

```diff
-           noise4D(hh, bh, Bh, xh) {
-             const Vh = this.perm;
-             let kh, Oh, vh, Zh, oh;
-             const Th = (hh + bh + Bh + xh) * Rh,
-               Hh = Math.floor(hh + Th),
-               th = Math.floor(bh + Th),
-               fh = Math.floor(Bh + Th),
-               Xh = Math.floor(xh + Th),
-               Kh = (Hh + th + fh + Xh) * nh,
-               mh = hh - (Hh - Kh),
-               wh = bh - (th - Kh),
-               lh = Bh - (fh - Kh),
-               Ch = xh - (Xh - Kh);
-             let ih = 0,
-               Yh = 0,
-               Qh = 0,
- ... (39 more removed lines; see GitHub link above)
+           lookIndex(mm, xm) {
+             if (null === this.shared) {
+               const mm = Uint16Array.from(this.prefabGenerator.specialBlockIds());
+               this.shared = {
+                 special: mm,
+                 looks: Fa(this.backend, mm)
+               }
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12525-L12529` → after: `L12009-L12023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12009-L12023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12009-L12023) · [Before (L12525-L12529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12525-L12529)

```diff
-             let Zb = .6 - ch * ch - Dh * Dh - jh * jh - eh * eh;
-             if (Zb < 0) Oh = 0;
-             else {
-               const hh = Vh[xb + ph + Vh[Vb + dh + Vh[kb + Ih + Vh[Ob + Jh]]]] % 32 * 4;
-               Zb *= Zb, Oh = Zb * Zb * (Wh[hh] * ch + Wh[hh + 1] * Dh + Wh[hh + 2] * jh + Wh[hh + 3] * eh)
+             const {
+               shared: Qm
+             } = this;
+             let am = Qm.looks.get(mm);
+             void 0 === am && (am = new Map, Qm.looks.set(mm, am));
+             let Xm = am.get(xm);
+             if (void 0 === Xm) {
+               const {
+                 backend: Om,
+                 methods: nm
+               } = this, gm = xm === ya ? Ka : Qm.special, Ym = xm === ya || null === xm ? Ka : xm;
+               Xm = new em.b(Om, (() => {
+                 const xm = ca(Om, nm, mm);
+                 return -1 === xm ? -1 : nm.addLook(xm, gm, Ym)
+               })), am.set(xm, Xm)
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12531-L12535` → after: `L12025-L12054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12025-L12054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12025-L12054) · [Before (L12531-L12535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12531-L12535)

```diff
-             let Rb = .6 - Gh * Gh - yh * yh - Ph * Ph - rh * rh;
-             if (Rb < 0) vh = 0;
-             else {
-               const hh = Vh[xb + Sh + Vh[Vb + ah + Vh[kb + Nh + Vh[Ob + gh]]]] % 32 * 4;
-               Rb *= Rb, vh = Rb * Rb * (Wh[hh] * Gh + Wh[hh + 1] * yh + Wh[hh + 2] * Ph + Wh[hh + 3] * rh)
+             return Xm.idNow()
+           }
+           columnValues(mm, xm, Qm, am) {
+             const Xm = [],
+               Om = (Qm, am, Xm, Om) => Qm < mm + rx && am >= mm && Xm < xm + rx && Om >= xm;
+             for (const gm of Qm) {
+               const {
+                 prefab: mm,
+                 worldBox: xm,
+                 blockIdMapping: Qm,
+                 chestLocationToQuality: am,
+                 spawnerBlockLocationToBlockId: nm
+               } = gm;
+               if (!Om(xm.minX, xm.maxX, xm.minZ, xm.maxZ)) continue;
+               const {
+                 x: Ym,
+ ... (14 more added lines; see GitHub link above)
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12537-L12541` → after: `L12056-L12068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12056-L12068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12056-L12068) · [Before (L12537-L12541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12537-L12541)

```diff
-             let nb = .6 - Uh * Uh - Ah * Ah - Mh * Mh - Eh * Eh;
-             if (nb < 0) Zh = 0;
-             else {
-               const hh = Vh[xb + Fh + Vh[Vb + sh + Vh[kb + qh + Vh[Ob + zh]]]] % 32 * 4;
-               nb *= nb, Zh = nb * nb * (Wh[hh] * Uh + Wh[hh + 1] * Ah + Wh[hh + 2] * Mh + Wh[hh + 3] * Eh)
+             for (const {
+                 schematic: gm,
+                 bottomLeftX: Ym,
+                 bottomLeftZ: cm,
+                 floorY: Km,
+                 topRightX: ym,
+                 topRightZ: em
+               }
+               of am) {
+               if (!Om(Ym, ym, cm, em)) continue;
+               const mm = this.lookIndex(gm, ya);
+               if (-1 === mm) return null;
+               Xm.push(mm, Ym, Km, cm, 8, 0, 0)
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12543-L12547` → after: `L12070-L12191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12070-L12191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12070-L12191) · [Before (L12543-L12547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12543-L12547)

```diff
-             let ob = .6 - uh * uh - hb * hb - bb * bb - Bb * Bb;
-             if (ob < 0) oh = 0;
-             else {
-               const hh = Vh[xb + 1 + Vh[Vb + 1 + Vh[kb + 1 + Vh[Ob + 1]]]] % 32 * 4;
-               ob *= ob, oh = ob * ob * (Wh[hh] * uh + Wh[hh + 1] * hb + Wh[hh + 2] * bb + Wh[hh + 3] * Bb)
+             const nm = Int32Array.from(Xm);
+             return nm.every(((mm, xm) => mm === Xm[xm])) ? nm : null
+           }
+         }
+         const Va = ["getTopsoilBlock", "getLowsoilBlockType", "getDryBedBlock", "getStrataBlock"];
+ 
+         function Da(mm) {
+           if (!(mm instanceof Ex.h)) return null;
+           if ((0, Zx.f)(mm)) return {
+             wasteland: !0
+           };
+           const xm = Ex.h.prototype;
+           if (Va.every((Qm => mm[Qm] === xm[Qm]))) return {
+             snowy: !1,
+             topsoil: sx(mm.topsoilBlockType),
+             lowsoil: sx(mm.lowsoilBlockType)
+ ... (106 more added lines; see GitHub link above)
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12549` → after: `L12193-L12211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12193-L12211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12193-L12211) · [Before (L12549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12549)

```diff
-             return 27 * (kh + Oh + vh + Zh + oh)
+             if (Km === em.g) return [];
+             const ym = Km === em.l ? "base" : null !== (Om = this.specialBlocksOf(Km)) && void 0 !== Om ? Om : "none";
+             return "none" !== ym && nm.set(gm.fillOut()), ym
+           }
+           specialBlocksOf(mm) {
+             return mm === em.g ? [] : (mm & em.i) === em.r ? this.lootChests(mm >> em.o) : null
+           }
+           lootChests(mm) {
+             if (0 === mm) return [];
+             const xm = this.methods.fillChests(mm).slice();
+             return Array.from({
+               length: mm
+             }, ((mm, Qm) => {
+               const [am, Xm, Om, nm] = xm.subarray(4 * Qm);
+               return {
+                 pos: [am, Xm, Om],
+ ... (3 more added lines; see GitHub link above)
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12578-L12584` → after: `L12216-L12241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12216-L12241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12216-L12241) · [Before (L12578-L12584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12578-L12584)

```diff
-           const xh = Xh(bh, Bh),
-             Vh = ((hh[0] - bh[0]) * (Bh[0] - bh[0]) + (hh[1] - bh[1]) * (Bh[1] - bh[1])) / xh;
-           let kh, Oh, vh;
-           return Vh < 0 ? (kh = bh[0], Oh = bh[1], vh = 0) : Vh > 1 ? (kh = Bh[0], Oh = Bh[1], vh = 1) : (kh = bh[0] + Vh * (Bh[0] - bh[0]), Oh = bh[1] + Vh * (Bh[1] - bh[1]), vh = Vh), {
-             cv: mh(hh, kh, Oh),
-             fracAlong: vh,
-             lineSegmentLength: Math.sqrt(xh)
+           const am = [];
+           let Xm = 0;
+           for (; Xm < mm.length;) {
+             if (Xm + Aa > mm.length) return null;
+             const Om = xm.prefabs[mm[Xm]],
+               nm = mm[Xm + 6],
+               gm = mm[Xm + 7],
+               Ym = Xm + Aa + nm + gm;
+             if (void 0 === Om || nm !== Om.chestLocations.length || gm !== Om.spawnerBlockLocations.length || Ym > mm.length) return null;
+             const cm = Om.transformationsEnabled ? xm.rotationValues[mm[Xm + 3]] : 0,
+               Km = !!Om.transformationsEnabled && xm.mirrorValues[mm[Xm + 4]];
+             if (void 0 === cm || void 0 === Km) return null;
+             const ym = [];
+             for (let xm = 0; xm < nm; xm++) {
+               const Qm = Ja(Om.chestLocations[xm].qualityDistribution, mm[Xm + Aa + xm]);
+               if (void 0 === Qm) return null;
+ ... (10 more added lines; see GitHub link above)
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12588-L12591` → after: `L12246-L12248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12246-L12248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12246-L12248) · [Before (L12588-L12591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12588-L12591)

```diff
-         function lh(hh, bh, Bh) {
-           const xh = Xh(bh, Bh),
-             Vh = ((hh[0] - bh[0]) * (Bh[0] - bh[0]) + (hh[1] - bh[1]) * (Bh[1] - bh[1])) / xh;
-           return mh(hh, bh[0] + Vh * (Bh[0] - bh[0]), bh[1] + Vh * (Bh[1] - bh[1]))
+         function Ja(mm, xm) {
+           var Qm;
+           return null === (Qm = mm.distribution[xm]) || void 0 === Qm ? void 0 : Qm.value
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12593-L12598` → after: `L12250-L12254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12250-L12254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12250-L12254) · [Before (L12593-L12598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12593-L12598)

```diff
- 
-         function Ch(hh) {
-           if (Math.abs(hh[0]) < 1e-4) hh[0] = 0, hh[1] = 1;
-           else {
-             const bh = Math.sqrt(hh[0] * hh[0] + hh[1] * hh[1]);
-             hh[0] = hh[0] / bh, hh[1] = hh[1] / bh
+         const Aa = 8,
+           Za = 6;
+         class ka {
+           constructor(mm, xm, Qm, am, Xm, Om) {
+             this.methods = mm, this.terrain = xm, this.fill = Qm, this.parts = am, this.live = Xm, this.prefabGenerator = Om
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12600-L12605` → after: `L12256-L12269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12256-L12269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12256-L12269) · [Before (L12600-L12605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12600-L12605)

```diff
-         }
- 
-         function ih(hh) {
-           let bh = 0;
-           for (const {
-               amplitude: Bh
+           make(mm, xm, Qm) {
+             if (!ua(mm, xm, Qm)) return null;
+             const {
+               methods: am,
+               parts: Xm
+             } = this, Om = Xm.fixedPointPrefabTracker.fixedPointPrefabsForChunk(mm, Qm);
+             if (Om.length > em.u) return null;
+             const nm = this.fill.idNow();
+             let gm = am.makeChunk(this.terrain.idNow(), nm, mm, xm, Qm, Om, Xm.caveFreeCentre(mm, Qm));
+             if (gm === em.e) {
+               const Xm = ta(am.chunkPrefabs(), this.live, this.prefabGenerator),
+                 Ym = null === Xm ? null : this.fill.prefabValues(mm, Qm, Xm, Om);
+               if (null === Ym) return null;
+               gm = am.finishChunk(nm, mm, xm, Qm, Ym)
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12607-L12608` → after: `L12271-L12276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12271-L12276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12271-L12276) · [Before (L12607-L12608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12607-L12608)

```diff
-             of hh.customOctaves) bh += Bh;
-           return bh
+             const Ym = this.fill.specialBlocksOf(gm);
+             return null === Ym ? null : {
+               blocks: this.fill.out(),
+               specialBlocks: Ym
+             }
+           }
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12611-L12616` → after: `L12281-L12341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12281-L12341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12281-L12341) · [Before (L12611-L12616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12611-L12616)

```diff
-           constructor(hh, bh) {
-             if (this.customOctaves = void 0, this._simplexes = [], this.native = void 0, this.seed = void 0, console.assert(void 0 !== bh, "Seed must be defined"), this.customOctaves = hh, this.seed = bh, this.native = (0, th.X)(bh, hh), null === this.native)
-               for (let Bh = 0; Bh < hh.length; Bh++) this._simplexes.push(new Th(`${bh}${Bh}`))
-           }
-           maxMagnitude() {
-             let hh = 1;
+           constructor(mm, xm, Qm, Xm, nm, gm, Ym, cm, Km, Fm, bm) {
+             var Vm, Dm, um, tm, Jm, Am, Zm, km, om;
+             if (this.vy = mm, this.hashChunkContents = Km, this.KQ = bm, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0 … [truncated]
+               const mm = nm ? 1750 : 125;
+               Sa = new ym.c("chunk columns", mm, 4e4)
+             }
+             this.chunkColumnInfos = Sa.partition(), this.cactusIds = new Set([xm.Cactus.id, xm["Fat Cactus"].id]), this.caveGenerator = new Pm(Xm, mm, xm, null !== (Vm = null === Ym || void 0 === Ym ? void 0 : Ym.Sx.Gx) && void 0 !== Vm ? Vm : "Lava");
+             const Sm = new ox(xm, Xm, mm, null !== (Dm = null === Ym || void 0 === Ym ? void 0 : Ym.xQ) && void 0 !== Dm ? Dm : [...kx, ...null !== (um = null === cm || void 0 === cm ? void 0 : cm.cQ) && void 0 !== um ? um : []]),
+               Tm = {
+                 vy: mm,
+                 blockMetadata: xm,
+                 worldGenerator: this,
+                 seed: Xm,
+                 biomeOpts: {
+                   oreGenerator: Sm
+                 }
+ ... (45 more added lines; see GitHub link above)
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12620-L12633` → after: `L12345-L12427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12345-L12427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12345-L12427) · [Before (L12620-L12633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12620-L12633)

```diff
-               of this.customOctaves) hh += Math.abs(bh);
-             return hh
-           }
-           getOctaves(hh, bh) {
-             if (null !== this.native) return this.native.getOctaves(hh, bh);
-             let Bh = 0;
-             for (let xh = 0; xh < this.customOctaves.length; xh++) {
-               const {
-                 amplitude: Vh,
-                 frequency: kh
-               } = this.customOctaves[xh];
-               Bh += this._simplexes[xh].noise2D(hh * kh, bh * kh) * Vh
-             }
-             return Bh
+               of this.heightmapPerturb.customOctaves) Gm += am;
+             this.waterBodyGenerator = new ix(this.biomeSelector, this.noWaterHeightmapGenerator, Xm, mm, Gm, this.needOutsideWaterDist, nm, null === (Am = null === Ym || void 0 === Ym ? void 0 : Ym.ox) || void 0 === Am || Am), this.caveDecorationGenerator = new tx(xm, mm, Xm, nul … [truncated]
+               vy: mm,
+               biomeSelector: this.biomeSelector,
+               caveGenerator: this.caveGenerator,
+               fixedPointPrefabTracker: this.fixedPointPrefabTracker,
+               closestBiomesForChunk: (mm, xm) => this.getClosestBiomesForChunk(mm, xm),
+               heightmapGenerator: (mm, xm, Qm) => new zQ.d(mm, xm, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator, Qm),
+               caveFreeCentre: (xm, Qm) => (0, oa.c)(xm, Qm, mm, this.KQ)
+             };
+             const fm = (0, em.ib)((() => Oa(this)), this.caveGenerator.nativeCaves, (() => Ix(this)), (() => Hx(this)));
+             this.nativeColumnTerrain = null === fm ? null : new Qa(fm, this.terrainParts), this.nativePlacementLive = null !== (km = null === fm || void 0 === fm || null === (om = fm.placement) || void 0 === om ? void 0 : om.live) && void 0 !== km ? km : null, this.chunkFiller.na … [truncated]
+               const am = (0, em.mb)(),
+                 Xm = null === am || void 0 === am ? void 0 : am.fill;
+               if (!em.y || void 0 === Xm) return null;
+               const Om = mm();
+ ... (67 more added lines; see GitHub link above)
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12635-L12646` → after: `L12429-L12430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12429-L12430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12429-L12430) · [Before (L12635-L12646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12635-L12646)

```diff
-         }
-         class Qh {
-           constructor(hh, bh, Bh) {
-             this.customOctaves = void 0, this._simplexes = [], this.remainingAmplitudes = void 0, this.threshold = void 0, this.native = void 0, console.assert(void 0 !== Bh, "Seed must be defined"), this.customOctaves = hh, this.threshold = bh, this.remainingAmplitudes = new Arr … [truncated]
-             let xh = 0;
-             for (let Vh = this.remainingAmplitudes.length - 1; Vh >= 0; Vh--) xh += this.customOctaves[Vh].amplitude, this.remainingAmplitudes[Vh] = xh;
-             if (this.native = (0, th.X)(Bh, hh, {
-                 remaining: this.remainingAmplitudes,
-                 low: bh.low,
-                 high: bh.high
-               }), null === this.native)
-               for (let Vh = 0; Vh < hh.length; Vh++) this._simplexes.push(new Th(`${Bh}${Vh}`))
+           setCaveFreeStarts(mm) {
+             this.KQ = mm, this.mostRecentlyAccessedChunkColumn = null, this.chunkColumnInfos = Sa.partition()
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12648-L12652` → after: `L12432-L12434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12432-L12434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12432-L12434) · [Before (L12648-L12652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12648-L12652)

```diff
-           getOctaves(hh, bh) {
-             if (null !== this.native) return this.native.getOctaves(hh, bh);
-             let Bh = 0;
-             for (let xh = 0; xh < this.customOctaves.length; xh++) {
-               if (Bh - this.remainingAmplitudes[xh] > this.threshold.high || Bh + this.remainingAmplitudes[xh] < this.threshold.low) return Hh.c;
+           getChunk(mm, xm, Qm, am) {
+             try {
+               var Xm;
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12654-L12657` → after: `L12436-L12447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12436-L12447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12436-L12447) · [Before (L12654-L12657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12654-L12657)

```diff
-                 amplitude: Vh,
-                 frequency: kh
-               } = this.customOctaves[xh];
-               Bh += this._simplexes[xh].noise2D(hh * kh, bh * kh) * Vh
+                 blocks: Om,
+                 specialBlocks: nm
+               } = null !== (Xm = this.nativeChunk(xm, Qm, am)) && void 0 !== Xm ? Xm : {
+                 blocks: mm.data,
+                 ...this.getChunkInternal(mm, xm, Qm, am)
+               };
+               return {
+                 hash: this.hashChunkContents(Om, JSON.stringify(nm)),
+                 specialBlocks: nm
+               }
+             } catch (Om) {
+               return console.log(Om.stack), void console.error(Om.stack)
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12673-L12711` → after: `L12450-L12451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12450-L12451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12450-L12451) · [Before (L12673-L12711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12673-L12711)

```diff
-           int16DataAt(hh, bh) {
-             return this.chunkBottomLeft[0] === hh && this.chunkBottomLeft[1] === bh ? this.array.data : null
-           }
-         }
-         class ph {
-           constructor(hh, bh, Bh, xh) {
-             let kh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Int16Array(hh * hh * Bh * xh);
-             if (this.chunkBottomLeft = bh, this.chunkTopRight = void 0, this.array = void 0, kh.length !== hh * hh * Bh * xh) throw new Error(`Int16FourDArray data holds ${kh.length} values, not ${hh*hh*Bh*xh}`);
-             this.chunkTopRight = [this.chunkBottomLeft[0] + hh - 1, this.chunkBottomLeft[1] + hh - 1], this.array = Vh()(kh, [hh, hh, Bh, xh])
-           }
-           isInBounds(hh, bh) {
-             return hh >= this.chunkBottomLeft[0] && hh <= this.chunkTopRight[0] && bh >= this.chunkBottomLeft[1] && bh <= this.chunkTopRight[1]
-           }
-           set(hh, bh, Bh, xh, Vh) {
-             this.array.set(hh - this.chunkBottomLeft[0], bh - this.chunkBottomLeft[1], Bh, xh, Vh)
-           }
- ... (23 more removed lines; see GitHub link above)
+           getDistToLakeEdge(mm, xm, Qm) {
+             return this.waterBodyGenerator.getDistToScatteredLakeEdge(mm, xm, Qm)
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12713-L12714` → after: `L12453-L12458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12453-L12458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12453-L12458) · [Before (L12713-L12714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12713-L12714)

```diff
-           get(hh, bh, Bh) {
-             return this.array.get(hh - this.chunkBottomLeft[0], bh - this.chunkBottomLeft[1], Bh)
+           getOresForChunkColumn(mm, xm) {
+             const Qm = this.vy,
+               am = Math.floor(mm / Qm) * Qm,
+               Xm = Math.floor(xm / Qm) * Qm,
+               Om = Math.floor(Qm / 2);
+             return this.getClosestBiomesForChunk(am, Xm).getOrGenerate(am + Om, Xm + Om)[0].biome.oreGenerator.getOreBlocksForChunk(am, Xm)
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12716-L12717` → after: `L12460-L12487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12460-L12487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12460-L12487) · [Before (L12716-L12717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12716-L12717)

```diff
-           int16DataAt(hh, bh) {
-             return this.chunkBottomLeft[0] === hh && this.chunkBottomLeft[1] === bh ? this.array.data : null
+           getGroundColumn(mm, xm) {
+             const Qm = Math.floor(mm / this.vy) * this.vy,
+               am = Math.floor(xm / this.vy) * this.vy,
+               {
+                 heightmapVals: Xm,
+                 caveHeightmapVals: nm,
+                 treesForChunk: gm,
+                 chunkPrefabs: Ym,
+                 surface: cm
+               } = this.getInfoForChunkColumn(Qm, am),
+               Km = Xm.get(mm, xm, Om.d.GroundHeight);
+             return {
+               kx: Km,
+               hasWater: Xm.get(mm, xm, Om.d.WaterHeight) > Km,
+               hasCaveOpening: Pm.isInCave(mm, Km, xm, nm),
+               isOccupied: gm.some((Qm => {
+ ... (12 more added lines; see GitHub link above)
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12719-L12726` → after: `L12489-L12504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12489-L12504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12489-L12504) · [Before (L12719-L12726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12719-L12726)

```diff
-         }
-         class Ih {
-           constructor(hh, bh) {
-             let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             this.chunkBottomLeft = bh, this.needOutsideChunkDist = Bh, this.chunkTopRight = void 0, this.array = void 0;
-             const xh = hh + 2 * Bh,
-               kh = new Array(xh * xh);
-             this.chunkTopRight = [this.chunkBottomLeft[0] + hh - 1, this.chunkBottomLeft[1] + hh - 1], this.array = Vh()(kh, [xh, xh])
+           buildTerrainBiomes(mm, xm) {
+             const Qm = mm({
+               ...xm,
+               biomeAt: (mm, xm) => this.biomeSelector.getBiome(mm, xm).biome
+             });
+             if (0 === Qm.length) throw new Error("A world-gen terrain must build at least one biome");
+             const am = new Map;
+             for (const {
+                 biome: Om
+               }
+               of Qm) {
+               var Xm;
+               if ((null !== (Xm = am.get(Om.key)) && void 0 !== Xm ? Xm : Om) !== Om) throw new Error(`A world-gen terrain built two biomes keyed "${Om.key}"`);
+               am.set(Om.key, Om)
+             }
+             return [...Qm]
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12728-L12729` → after: `L12506-L12543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12506-L12543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12506-L12543) · [Before (L12728-L12729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12728-L12729)

```diff
-           isInBounds(hh, bh) {
-             return hh >= this.chunkBottomLeft[0] && hh <= this.chunkTopRight[0] && bh >= this.chunkBottomLeft[1] && bh <= this.chunkTopRight[1]
+           getPrefabLootChests(mm, xm, Qm, am, Xm) {
+             const Om = new Map;
+             for (const Ym of this.prefabGenerator.getLootPrefabCentres(mm, xm, Qm, am, this.biomeSelector)) {
+               var nm;
+               if (void 0 !== Xm && Ym.prefab.name !== Xm) continue;
+               const mm = `${Math.floor(Ym.x/this.vy)}|${Math.floor(Ym.z/this.vy)}`,
+                 xm = null !== (nm = Om.get(mm)) && void 0 !== nm ? nm : [];
+               xm.push(Ym), Om.set(mm, xm)
+             }
+             const gm = [];
+             for (const Ym of Om.values()) {
+               const mm = Math.floor(Ym[0].x / this.vy) * this.vy,
+                 xm = Math.floor(Ym[0].z / this.vy) * this.vy,
+                 {
+                   mainBiomes: Qm,
+                   nearestFixedPrefabInfoForChunk: am,
+ ... (22 more added lines; see GitHub link above)
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12731-L12732` → after: `L12545-L12546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12545-L12546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12545-L12546) · [Before (L12731-L12732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12731-L12732)

```diff
-           set(hh, bh, Bh) {
-             this.array.set(hh - this.chunkBottomLeft[0] + this.needOutsideChunkDist, bh - this.chunkBottomLeft[1] + this.needOutsideChunkDist, Bh)
+           nativeChunk(mm, xm, Qm) {
+             return null === this.nativeChunks || void 0 !== this.chunkColumnInfos.get(mm, Qm) ? null : this.nativeChunks.make(mm, xm, Qm)
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12734-L12735` → after: `L12548-L12549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12548-L12549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12548-L12549) · [Before (L12734-L12735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12734-L12735)

```diff
-           get(hh, bh) {
-             return this.array.get(hh - this.chunkBottomLeft[0] + this.needOutsideChunkDist, bh - this.chunkBottomLeft[1] + this.needOutsideChunkDist)
+           getChunkInternal(mm, xm, Qm, am) {
+             return this.chunkFiller.fillChunk(mm, xm, Qm, am, this.getInfoForChunkColumn(xm, am))
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12737-L12740` → after: `L12551-L12597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12551-L12597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12551-L12597) · [Before (L12737-L12740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12737-L12740)

```diff
-         }
-         class Jh {
-           constructor(hh, bh) {
-             this.innerContiguousArray = hh, this.generator = bh, this.outerSparseArray = []
+           getInfoForChunkColumn(mm, xm) {
+             var Qm, am, Xm;
+             if (this.mostRecentlyAccessedChunkColumn && this.mostRecentlyAccessedChunkColumnPos[0] === mm && this.mostRecentlyAccessedChunkColumnPos[1] === xm) return this.mostRecentlyAccessedChunkColumn;
+             const Om = this.chunkColumnInfos.get(mm, xm);
+             if (Om) return this.mostRecentlyAccessedChunkColumnPos[0] = mm, this.mostRecentlyAccessedChunkColumnPos[1] = xm, this.mostRecentlyAccessedChunkColumn = Om, Om;
+             const nm = this.getColumnTerrain(mm, xm),
+               {
+                 mainBiomes: gm,
+                 nearestFixedPrefabInfoForChunk: Ym,
+                 fixedPointPrefabsForChunk: cm,
+                 heightmapVals: Km,
+                 caveHeightmapVals: ym,
+                 native: em
+               } = nm,
+               Fm = null !== em && void 0 !== em && em.prefabs && null !== this.nativePlacementLive ? ta(em.prefabs, this.nativePlacementLive, this.prefabGenerator) : null,
+               bm = null !== Fm && void 0 !== Fm ? Fm : this.prefabGenerator.getPrefabsForChunk(mm, xm, Km, gm, ym, Ym, this.biomeSelector),
+ ... (31 more added lines; see GitHub link above)
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12742-L12747` → after: `L12599-L12618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12599-L12618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12599-L12618) · [Before (L12742-L12747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12742-L12747)

```diff
-           static create(hh, bh, Bh) {
-             const xh = new Ih(hh, bh);
-             for (let Vh = bh[0]; Vh < bh[0] + hh; Vh++)
-               for (let kh = bh[1]; kh < bh[1] + hh; kh++) {
-                 const hh = Bh.generate(Vh, kh);
-                 xh.set(Vh, kh, hh)
+           getColumnTerrain(mm, xm) {
+             var Qm, Xm;
+             return null !== (Qm = null === (Xm = this.nativeColumnTerrain) || void 0 === Xm ? void 0 : Xm.make(mm, xm)) && void 0 !== Qm ? Qm : function(mm, xm, Qm) {
+               const Xm = mm.closestBiomesForChunk(xm, Qm),
+                 {
+                   nearestFixedPrefabInfoForChunk: nm,
+                   fixedPointPrefabsForChunk: gm
+                 } = mm.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(xm, Qm),
+                 Ym = mm.heightmapGenerator(Xm, nm, mm.caveFreeCentre(xm, Qm)),
+                 cm = am.r.create(mm.vy, [xm, Qm], Om.d.NumFields, Ym),
+                 Km = mm.caveGenerator.getCaveHeightmapVals(xm, Qm, cm),
+                 ym = new LQ(Xm);
+               return {
+                 mainBiomes: ym,
+                 nearestFixedPrefabInfoForChunk: nm,
+                 fixedPointPrefabsForChunk: gm,
+ ... (4 more added lines; see GitHub link above)
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12749` → after: `L12620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12620) · [Before (L12749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12749)

```diff
-             return new Jh(xh, Bh)
+             }(this.terrainParts, mm, xm)
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12751-L12755` → after: `L12622-L12623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12622-L12623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12622-L12623) · [Before (L12751-L12755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12751-L12755)

```diff
-           getOrGenerate(hh, bh) {
-             var Bh;
-             if (this.innerContiguousArray.isInBounds(hh, bh)) return this.innerContiguousArray.get(hh, bh);
-             let xh = null === (Bh = this.outerSparseArray[hh]) || void 0 === Bh ? void 0 : Bh[bh];
-             return void 0 !== xh || (xh = this.generator.generate(hh, bh), this.outerSparseArray[hh] || (this.outerSparseArray[hh] = []), this.outerSparseArray[hh][bh] = xh), xh
+           getClosestBiomesForChunk(mm, xm) {
+             return am.s.create(this.vy, [mm, xm], this.biomeSelector)
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12758-L12760` → after: `L12626-L12653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12626-L12653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12626-L12653) · [Before (L12758-L12760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12758-L12760)

```diff
-         class Sh {
-           constructor(hh) {
-             this.generator = hh, this.cache = new Map
+       },
+       66701: (mm, xm, Qm) => {
+         Qm.d(xm, {
+           c: () => nm,
+           g: () => gm
+         });
+         const am = 50,
+           Xm = {
+             x: 0,
+             z: 0
+           };
+ 
+         function Om(mm) {
+           return 1e3 * Math.round((mm - 300) / 1e3) + 300
+         }
+ 
+ ... (12 more added lines; see GitHub link above)
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12762-L12769` → after: `L12655-L12659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12655-L12659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12655-L12659) · [Before (L12762-L12769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12762-L12769)

```diff
-           getOrGenerate(hh, bh) {
-             let Bh = this.cache.get(hh);
-             if (void 0 !== Bh) {
-               const hh = Bh.get(bh);
-               if (void 0 !== hh) return hh
-             } else Bh = new Map, this.cache.set(hh, Bh);
-             const xh = this.generator.generate(hh, bh);
-             return Bh.set(bh, xh), xh
+           let cm = Xm,
+             Km = Ym;
+           for (const Xm of am) {
+             const mm = Math.max(Math.abs(Xm.x - nm), Math.abs(Xm.z - gm));
+             mm < Km && (cm = Xm, Km = mm)
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12772-L12783` → after: `L12663-L12691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12663-L12691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12663-L12691) · [Before (L12772-L12783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12772-L12783)

```diff
-         class ah {
-           constructor() {
-             this.columns = [], this.lastX = NaN, this.lastZ = NaN, this.lastColumn = void 0
-           }
-           get(hh, bh) {
-             if (hh !== this.lastX || bh !== this.lastZ) {
-               var Bh;
-               const xh = null === (Bh = this.columns[hh]) || void 0 === Bh ? void 0 : Bh[bh];
-               if (void 0 === xh) return;
-               this.keep(hh, bh, xh)
-             }
-             return this.lastColumn
+ 
+         function gm(mm, xm, Qm) {
+           return null !== mm && Math.abs(xm - mm.x) < am && Math.abs(Qm - mm.z) < am
+         }
+       },
+       66593: (mm, xm, Qm) => {
+         Qm.d(xm, {
+           c: () => Om,
+           f: () => nm,
+           i: () => gm
+         });
+         var am = Qm(66596),
+           Xm = Qm(66600);
+ 
+         function Om(mm) {
+           return "number" === typeof mm ? mm : null
+ ... (13 more added lines; see GitHub link above)
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12785-L12786` → after: `L12693-L12696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12693-L12696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12693-L12696) · [Before (L12785-L12786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12785-L12786)

```diff
-           getOrCreate(hh, bh) {
-             return hh === this.lastX && bh === this.lastZ || this.keep(hh, bh, (this.columns[hh] ??= [])[bh] ??= []), this.lastColumn
+           return {
+             seeds: xm,
+             amplitudes: Qm,
+             frequencies: am
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12788-L12789` → after: `L12698-L12709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12698-L12709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12698-L12709) · [Before (L12788-L12789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12788-L12789)

```diff
-           keep(hh, bh, Bh) {
-             this.lastX = hh, this.lastZ = bh, this.lastColumn = Bh
+         }
+ 
+         function gm(mm) {
+           if (mm.constructor !== am.d || mm.useJitteredGrid || null !== mm.variableDensitySettings || !mm.useKthClosestPoint || "string" !== typeof mm.seed) return null;
+           const xm = Om(mm.gridSize - (mm.customCellGap || mm.minDist)),
+             Qm = Om(mm.gridSize),
+             Xm = Om(mm.minDist);
+           return null === xm || null === Qm || null === Xm ? null : {
+             seed: mm.seed,
+             gridSize: Qm,
+             minDistance: Xm,
+             shapeSize: xm
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12792-L12794` → after: `L12712-L12740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12712-L12740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12712-L12740) · [Before (L12792-L12794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12792-L12794)

```diff
-         class Nh {
-           constructor() {
-             this.columns = new ah
+       },
+       66585: (mm, xm, Qm) => {
+         Qm.d(xm, {
+           d: () => nm,
+           f: () => cm,
+           j: () => ym,
+           m: () => em,
+           o: () => Fm
+         });
+         var am = Qm(66593);
+         const Xm = ["dustFlats", "scorchedMesa", "shatteredHighlands", "ruinFields", "saltFlats", "survivorGrove"],
+           Om = ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange Baked Clay", "B … [truncated]
+           nm = ["deadBush", "rock", "rubble", "dryCactus", "bone", "grass", "tallGrass"],
+           gm = 65535;
+ 
+         function Ym(mm) {
+ ... (13 more added lines; see GitHub link above)
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12796` → after: `L12742-L12770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12742-L12770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12742-L12770) · [Before (L12796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12796)

```diff
-           get(hh, bh, Bh) {
+           return xm
+         }
+ 
+         function ym(mm, xm) {
+           const Qm = Xm.indexOf(xm.look),
+             Om = Km(xm.heights),
+             {
+               lowsoilBlockType: nm,
+               strataDepth: gm
+             } = mm,
+             cm = (0, am.c)(xm.canyonCut),
+             ym = (0, am.c)(xm.outcropChance);
+           return -1 !== Qm && null !== Om && null !== cm && null !== ym && Ym(nm) && Ym(gm) ? {
+             look: Qm,
+             heights: Om,
+             canyonCut: cm,
+ ... (13 more added lines; see GitHub link above)
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12798-L12801` → after: `L12772-L12777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12772-L12777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12772-L12777) · [Before (L12798-L12801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12798-L12801)

```diff
-             return null === (xh = this.columns.get(hh, bh)) || void 0 === xh ? void 0 : xh[Bh]
-           }
-           set(hh, bh, Bh, xh) {
-             this.columns.getOrCreate(hh, bh)[Bh] = xh
+             return null !== (xm = Qm[mm]) && void 0 !== xm ? xm : 0
+           }));
+           return [xm, Xm, ...Om].map(am.c).includes(null) ? null : {
+             salt: 0 | xm,
+             chances: Om,
+             outcropChance: Xm
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12804-L12812` → after: `L12780-L12797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12780-L12797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12780-L12797) · [Before (L12804-L12812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12804-L12812)

```diff
-         class gh {
-           constructor(hh, bh) {
-             this.outerSparseArray = hh, this.innerContiguousArray = bh
-           }
-           get(hh, bh, Bh) {
-             if (this.innerContiguousArray.isInBounds(hh, bh)) return this.innerContiguousArray.get(hh, bh, Bh);
-             const xh = this.outerSparseArray.get(hh, bh, Bh);
-             if (void 0 === xh) throw new Error(`Number not found for x=${hh}, z=${bh}, thirdIndex=${Bh}`);
-             return xh
+ 
+         function Fm(mm, xm) {
+           const Qm = Km([mm.globalHeight, mm.canyon, mm.canyonWarp, mm.canyonMask, mm.patch, mm.fine]),
+             Xm = Om.map((mm => {
+               var Qm;
+               return null === (Qm = xm[mm]) || void 0 === Qm ? void 0 : Qm.id
+             }));
+           if (null === (0, am.c)(mm.salt) || null === Qm || !Xm.every(Ym)) return null;
+           const [nm, gm, cm, ym, em, Fm] = Qm;
+           return {
+             salt: 0 | mm.salt,
+             globalHeight: nm,
+             canyon: gm,
+             canyonWarp: cm,
+             canyonMask: ym,
+             patch: em,
+ ... (2 more added lines; see GitHub link above)
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12814-L12815` → after: `L12799-L12853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12799-L12853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12799-L12853) · [Before (L12814-L12815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12814-L12815)

```diff
-           int16DataAt(hh, bh) {
-             return this.innerContiguousArray.int16DataAt(hh, bh)
+         }
+       },
+       66604: (mm, xm, Qm) => {
+         Qm.d(xm, {
+           $: () => rm,
+           B: () => ym,
+           E: () => Km,
+           H: () => gm,
+           J: () => Ym,
+           N: () => cm,
+           Q: () => Om,
+           U: () => Xm,
+           Y: () => nm,
+           ab: () => fm,
+           b: () => km,
+           e: () => um,
+ ... (39 more added lines; see GitHub link above)
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12818-L12820` → after: `L12856-L12859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12856-L12859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12856-L12859) · [Before (L12818-L12820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12818-L12820)

```diff
-         const Fh = new class {
-           get(hh, bh, Bh) {}
-         };
+ 
+         function Zm() {
+           return Jm
+         }
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12823-L12832` → after: `L12862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12862) · [Before (L12823-L12832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12823-L12832)

```diff
-             this.innerContiguousArray = hh, this.generator = bh, this.outerSparseArray = new Nh
-           }
-           static create(hh, bh, Bh, xh) {
-             const Vh = new dh(hh, bh, Bh);
-             for (let kh = bh[0]; kh < bh[0] + hh; kh++)
-               for (let Bh = bh[1]; Bh < bh[1] + hh; Bh++) xh.generateAndSet(kh, Bh, Vh);
-             return new sh(Vh, xh)
-           }
-           static fromInner(hh, bh, Bh, xh, Vh) {
-             return new sh(new dh(bh, Bh, xh, hh), Vh)
+             this.backend = mm, this.add = xm, this.id = 0, this.generation = 0, this.register()
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12834-L12840` → after: `L12864-L12865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12864-L12865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12864-L12865) · [Before (L12834-L12840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12834-L12840)

```diff
-           getOrGenerate(hh, bh, Bh) {
-             if (this.innerContiguousArray.isInBounds(hh, bh)) return this.innerContiguousArray.get(hh, bh, Bh);
-             {
-               const xh = this.outerSparseArray.get(hh, bh, Bh);
-               if (void 0 !== xh) return xh
-             }
-             return this.generator.generateAndSet(hh, bh, this.outerSparseArray), this.outerSparseArray.get(hh, bh, Bh)
+           idNow() {
+             return this.generation !== this.backend.generation.value && this.register(), this.id
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12842-L12843` → after: `L12867-L12869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12867-L12869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12867-L12869) · [Before (L12842-L12843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12842-L12843)

```diff
-           viewJustInnerChunk() {
-             return new gh(Fh, this.innerContiguousArray)
+           register() {
+             const mm = this.backend.generation.value;
+             this.id = this.add(), this.generation = mm
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12847-L12852` → after: `L12873-L12874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12873-L12874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12873-L12874) · [Before (L12847-L12852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12847-L12852)

```diff
-           constructor() {
-             this.columns = new ah
-           }
-           get(hh, bh, Bh, xh) {
-             var Vh, kh;
-             return null === (Vh = this.columns.get(hh, bh)) || void 0 === Vh || null === (kh = Vh[Bh]) || void 0 === kh ? void 0 : kh[xh]
+           constructor(mm, xm, Qm, am, Xm) {
+             this.backend = mm, this.registration = void 0, this.registration = new km(mm, (() => void 0 === Xm ? mm.addOctaves(xm, Qm, am) : mm.addThreshold(xm, Qm, am, Xm.remaining, Xm.low, Xm.high)))
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12854-L12856` → after: `L12876-L12877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12876-L12877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12876-L12877) · [Before (L12854-L12856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12854-L12856)

```diff
-           set(hh, bh, Bh, xh, Vh) {
-             const kh = this.columns.getOrCreate(hh, bh);
-             kh[Bh] || (kh[Bh] = []), kh[Bh][xh] = Vh
+           getOctaves(mm, xm) {
+             return this.backend.octaves(this.registration.idNow(), mm, xm)
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12861` → after: `L12901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12901) · [Before (L12861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12861)

```diff
-             this.outerSparseArray = hh, this.innerContiguousArray = bh
+             this.backend = mm, this.registration = void 0, this.registration = new km(mm, (() => mm.addCaves(xm)))
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12863-L12867` → after: `L12903-L12904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12903-L12904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12903-L12904) · [Before (L12863-L12867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12863-L12867)

```diff
-           get(hh, bh, Bh, xh) {
-             if (this.innerContiguousArray.isInBounds(hh, bh)) return this.innerContiguousArray.get(hh, bh, Bh, xh);
-             const Vh = this.outerSparseArray.get(hh, bh, Bh, xh);
-             if (void 0 === Vh) throw new Error(`Number not found for x=${hh}, z=${bh}, thirdIndex=${Bh}, fourthIndex=${xh}`);
-             return Vh
+           idNow() {
+             return this.registration.idNow()
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12869-L12870` → after: `L12906-L12910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12906-L12910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12906-L12910) · [Before (L12869-L12870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12869-L12870)

```diff
-           int16DataAt(hh, bh) {
-             return this.innerContiguousArray.int16DataAt(hh, bh)
+           chunk(mm, xm, Qm) {
+             return this.backend.cavesChunk(this.registration.idNow(), mm, xm, Qm)
+           }
+           column(mm, xm, Qm, am) {
+             return this.backend.cavesColumn(this.registration.idNow(), mm, xm, Qm, am)
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12873-L12875` → after: `L12913-L12916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12913-L12916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12913-L12916) · [Before (L12873-L12875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12873-L12875)

```diff
-         const ch = new class {
-           get(hh, bh, Bh, xh) {}
-         };
+ 
+         function rm(mm) {
+           return null === Jm ? null : new Tm(Jm, mm)
+         }
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12877-L12878` → after: `L12918-L12919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12918-L12919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12918-L12919) · [Before (L12877-L12878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12877-L12878)

```diff
-           constructor(hh, bh) {
-             this.innerContiguousArray = hh, this.generator = bh, this.outerSparseArray = new qh
+           constructor(mm, xm, Qm, am, Xm) {
+             this.backend = mm, this.registration = void 0, this.hasSurface = void 0, this.placement = void 0, this.hasSurface = null !== am, this.placement = Xm, this.registration = new km(mm, (() => mm.addTerrain(xm, null === Qm ? null : Qm.idNow(), am, null === Xm ? null : Xm.s … [truncated]
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12880-L12884` → after: `L12921-L12922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12921-L12922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12921-L12922) · [Before (L12880-L12884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12880-L12884)

```diff
-           static create(hh, bh, Bh, xh, Vh) {
-             const kh = new ph(hh, bh, Bh, xh);
-             for (let Oh = bh[0]; Oh < bh[0] + hh; Oh++)
-               for (let Bh = bh[1]; Bh < bh[1] + hh; Bh++) Vh.generateAndSet(Oh, Bh, kh);
-             return new Dh(kh, Vh)
+           idNow() {
+             return this.registration.idNow()
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12886-L12888` → after: `L12924-L12925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12924-L12925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12924-L12925) · [Before (L12886-L12888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12886-L12888)

```diff
-           static fromInner(hh, bh, Bh, xh, Vh, kh) {
-             const Oh = new ph(bh, Bh, xh, Vh, hh);
-             return new Dh(Oh, kh)
+           chunk(mm, xm, Qm, am) {
+             return this.backend.terrainChunk(this.registration.idNow(), mm, xm, Qm, am)
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12890-L12896` → after: `L12927-L12928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12927-L12928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12927-L12928) · [Before (L12890-L12896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12890-L12896)

```diff
-           getOrGenerate(hh, bh, Bh, xh) {
-             if (this.innerContiguousArray.isInBounds(hh, bh)) return this.innerContiguousArray.get(hh, bh, Bh, xh);
-             {
-               const Vh = this.outerSparseArray.get(hh, bh, Bh, xh);
-               if (void 0 !== Vh) return Vh
-             }
-             return this.generator.generateAndSet(hh, bh, this.outerSparseArray), this.outerSparseArray.get(hh, bh, Bh, xh)
+           column(mm, xm, Qm, am, Xm, Om) {
+             return this.backend.terrainColumn(this.registration.idNow(), mm, xm, Qm, am, Xm, Om)
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12898-L12899` → after: `L12930-L12931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12930-L12931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12930-L12931) · [Before (L12898-L12899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12898-L12899)

```diff
-           viewJustInnerChunk() {
-             return new zh(ch, this.innerContiguousArray)
+           surface(mm, xm, Qm) {
+             return this.backend.terrainSurface(this.registration.idNow(), mm, xm, Qm)
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12902-L12958` → after: `L12934-L12940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12934-L12940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12934-L12940) · [Before (L12902-L12958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12902-L12958)

```diff
-       },
-       66824: (hh, bh, Bh) => {
-         Bh.d(bh, {
-           c: () => Zh,
-           g: () => Oh,
-           k: () => Rh,
-           m: () => kh,
-           q: () => vh,
-           u: () => Vh,
-           w: () => xh
-         });
-         const xh = {
-             seaLevel: 0,
-             bedrockLevel: -100
-           },
-           Vh = -1e4,
- ... (41 more removed lines; see GitHub link above)
+ 
+         function sm(mm, xm, Qm, am) {
+           const Xm = Jm;
+           if (null === Xm) return null;
+           const Om = mm();
+           return null === Om ? null : new dm(Xm, Om, xm, null === xm ? null : Qm(), null === xm ? null : am())
+         }
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12960-L12966` → after: `L12942-L12943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12942-L12943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12942-L12943) · [Before (L12960-L12966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12960-L12966)

```diff
-           constructor(hh) {
-             this.a = void 0, this.reseed(hh)
-           }
-           reseed(hh) {
-             let bh = 2166136261;
-             for (let Bh = 0; Bh < hh.length; Bh++) bh = Math.imul(bh ^ hh.charCodeAt(Bh), 16777619);
-             this.a = bh
+           constructor(mm, xm) {
+             this.backend = mm, this.registration = void 0, this.registration = new km(mm, (() => mm.addLoot(xm)))
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12968-L12970` → after: `L12945-L12946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12945-L12946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12945-L12946) · [Before (L12968-L12970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12968-L12970)

```diff
-           next() {
-             let hh = this.a += 1831565813;
-             return hh = Math.imul(hh ^ hh >>> 15, 1 | hh), hh ^= hh + Math.imul(hh ^ hh >>> 7, 61 | hh), ((hh ^ hh >>> 14) >>> 0) / 4294967296
+           chest(mm, xm, Qm, am) {
+             return this.backend.lootChest(this.registration.idNow(), mm, xm, Qm, am)
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12974-L12979` → after: `L12950-L12954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12950-L12954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12950-L12954) · [Before (L12974-L12979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12974-L12979)

```diff
-         function Vh(hh, bh) {
-           for (let Bh = 0; Bh < hh.length; Bh++) {
-             const xh = Bh + Math.floor(bh.next() * (hh.length - Bh));
-             [hh[Bh], hh[xh]] = [hh[xh], hh[Bh]]
-           }
-           return hh
+         function fm(mm) {
+           const xm = Jm;
+           if (null === xm) return null;
+           const Qm = mm();
+           return null === Qm ? null : new Gm(xm, Qm)
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12981-L13002` → after: `L12956-L13009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12956-L13009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12956-L13009) · [Before (L12981-L13002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12981-L13002)

```diff
-         class kh {
-           constructor(hh) {
-             if (this.distribution = void 0, hh.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(hh)}`);
-             const bh = new Set;
-             let Bh = 0;
-             for (const Vh of hh) {
-               const xh = Vh.value;
-               if (bh.has(xh)) throw new Error(`Values must be unique: ${JSON.stringify(hh)}`);
-               bh.add(xh);
-               const kh = Vh.weight;
-               if (kh <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(hh)}`);
-               Bh += kh
-             }
-             let xh = 0;
-             this.distribution = hh.map((hh => {
-               let {
- ... (6 more removed lines; see GitHub link above)
+       },
+       66600: (mm, xm, Qm) => {
+         Qm.d(xm, {
+           b: () => lm,
+           f: () => Tm,
+           g: () => om,
+           j: () => Sm,
+           n: () => fm,
+           r: () => Im,
+           s: () => Gm,
+           u: () => Am,
+           v: () => Jm,
+           y: () => km,
+           C: () => Dm,
+           E: () => Zm,
+           I: () => tm,
+ ... (38 more added lines; see GitHub link above)
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13004` → after: `L13011-L13022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13011-L13022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13011-L13022) · [Before (L13004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13004)

```diff
-             }))
+             }(mm);
+             this.p = function(mm) {
+               const xm = new Uint8Array(256);
+               for (let Qm = 0; Qm < 256; Qm++) xm[Qm] = Qm;
+               for (let Qm = 0; Qm < 255; Qm++) {
+                 const am = Qm + ~~(mm() * (256 - Qm)),
+                   Xm = xm[Qm];
+                 xm[Qm] = xm[am], xm[am] = Xm
+               }
+               return xm
+             }(xm), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
+             for (let Qm = 0; Qm < 512; Qm++) this.perm[Qm] = this.p[255 & Qm], this.permMod12[Qm] = this.perm[Qm] % 12
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13006-L13010` → after: `L13024-L13059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13024-L13059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13024-L13059) · [Before (L13006-L13010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13006-L13010)

```diff
-           sample(hh) {
-             const bh = hh.next();
-             for (const Bh of this.distribution)
-               if (bh < Bh.cumulativeProbability) return Bh.value;
-             return this.distribution[this.distribution.length - 1].value
+           noise2D(mm, xm) {
+             const Qm = this.permMod12,
+               am = this.perm;
+             let Xm = 0,
+               gm = 0,
+               Ym = 0;
+             const cm = (mm + xm) * Om,
+               Km = Math.floor(mm + cm),
+               em = Math.floor(xm + cm),
+               Fm = (Km + em) * nm,
+               bm = mm - (Km - Fm),
+               Vm = xm - (em - Fm);
+             let Dm, um;
+             bm > Vm ? (Dm = 1, um = 0) : (Dm = 0, um = 1);
+             const Pm = bm - Dm + nm,
+               tm = Vm - um + nm,
+ ... (20 more added lines; see GitHub link above)
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13012-L13017` → after: `L13061-L13111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13061-L13111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13061-L13111) · [Before (L13012-L13017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13012-L13017)

```diff
-         }
-         class Oh {
-           constructor(hh, bh) {
-             let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-             if (this.offset = void 0, this.multiplier = void 0, hh > bh) throw new Error(`Min must be less than or equal to Max, but Min=${hh} and Max=${bh}`);
-             Bh ? (this.multiplier = hh - bh, this.offset = bh) : (this.multiplier = bh - hh, this.offset = hh)
+           noise3D(mm, xm, Qm) {
+             const am = this.permMod12,
+               Xm = this.perm;
+             let Om, nm, cm, Km;
+             const em = (mm + xm + Qm) * gm,
+               Fm = Math.floor(mm + em),
+               bm = Math.floor(xm + em),
+               Vm = Math.floor(Qm + em),
+               Dm = (Fm + bm + Vm) * Ym,
+               um = mm - (Fm - Dm),
+               Pm = xm - (bm - Dm),
+               tm = Qm - (Vm - Dm);
+             let Jm, Am, Zm, km, om, Sm;
+             um >= Pm ? Pm >= tm ? (Jm = 1, Am = 0, Zm = 0, km = 1, om = 1, Sm = 0) : um >= tm ? (Jm = 1, Am = 0, Zm = 0, km = 1, om = 0, Sm = 1) : (Jm = 0, Am = 0, Zm = 1, km = 1, om = 0, Sm = 1) : Pm < tm ? (Jm = 0, Am = 0, Zm = 1, km = 0, om = 1, Sm = 1) : um < tm ? (Jm = 0, Am … [truncated]
+             const Tm = um - Jm + Ym,
+               rm = Pm - Am + Ym,
+ ... (35 more added lines; see GitHub link above)
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13019-L13020` → after: `L13113-L13193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13113-L13193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13113-L13193) · [Before (L13019-L13020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13019-L13020)

```diff
-           sample(hh) {
-             return hh.next() * this.multiplier + this.offset
+           noise4D(mm, xm, Qm, am) {
+             const Xm = this.perm;
+             let Om, nm, gm, Ym, ym;
+             const Fm = (mm + xm + Qm + am) * cm,
+               bm = Math.floor(mm + Fm),
+               Vm = Math.floor(xm + Fm),
+               Dm = Math.floor(Qm + Fm),
+               um = Math.floor(am + Fm),
+               Pm = (bm + Vm + Dm + um) * Km,
+               tm = mm - (bm - Pm),
+               Jm = xm - (Vm - Pm),
+               Am = Qm - (Dm - Pm),
+               Zm = am - (um - Pm);
+             let km = 0,
+               om = 0,
+               Sm = 0,
+ ... (65 more added lines; see GitHub link above)
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13023-L13031` → after: `L13202-L13206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13202-L13206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13202-L13206) · [Before (L13023-L13031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13023-L13031)

```diff
-         class vh {
-           constructor(hh, bh) {
-             let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-             if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new Oh(hh, bh, Bh), !Number.isInteger(hh) || !Number.isInteger(bh)) throw new Error(`Min and Max must be integers, but Min=${hh} and Max=${bh}`)
-           }
-           sample(hh) {
-             const bh = this.uniformRealDistribution.sample(hh);
-             return Math.floor(bh)
-           }
+ 
+         function um(mm, xm) {
+           const Qm = mm[0] - xm[0],
+             am = mm[1] - xm[1];
+           return Qm * Qm + am * am
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13033-L13039` → after: `L13208-L13212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13208-L13212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13208-L13212) · [Before (L13033-L13039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13033-L13039)

```diff
-         class Zh {
-           constructor(hh) {
-             this.probability = hh
-           }
-           sample(hh) {
-             return hh.next() < this.probability
-           }
+ 
+         function Pm(mm, xm, Qm) {
+           const am = mm[0] - xm,
+             Xm = mm[1] - Qm;
+           return am * am + Xm * Xm
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13068-L13069` → after: `L13215-L13218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13215-L13218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13215-L13218) · [Before (L13068-L13069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13068-L13069)

```diff
-         function Zh(hh) {
-           return Boolean(hh.treeMinDist && hh.treeMinDist <= 10 && !hh.spectralTreeChance && !hh.pineTreeChance && !hh.jungleTreeChance && !hh.autumnMapleTreeChance)
+         function tm(mm, xm, Qm) {
+           const am = mm[0] - xm,
+             Xm = mm[1] - Qm;
+           return Math.sqrt(am * am + Xm * Xm)
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13072-L13073` → after: `L13221-L13229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13221-L13229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13221-L13229) · [Before (L13072-L13073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13072-L13073)

```diff
-         function Rh(hh) {
-           return void 0 === hh || null === hh
+         function Jm(mm, xm, Qm) {
+           const am = um(xm, Qm),
+             Xm = ((mm[0] - xm[0]) * (Qm[0] - xm[0]) + (mm[1] - xm[1]) * (Qm[1] - xm[1])) / am;
+           let Om, nm, gm;
+           return Xm < 0 ? (Om = xm[0], nm = xm[1], gm = 0) : Xm > 1 ? (Om = Qm[0], nm = Qm[1], gm = 1) : (Om = xm[0] + Xm * (Qm[0] - xm[0]), nm = xm[1] + Xm * (Qm[1] - xm[1]), gm = Xm), {
+             Ig: tm(mm, Om, nm),
+             fracAlong: gm,
+             lineSegmentLength: Math.sqrt(am)
+           }
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13078-L13079` → after: `L13232-L13235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13232-L13235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13232-L13235) · [Before (L13078-L13079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13078-L13079)

```diff
-         function Wh(hh) {
-           return hh >> oh
+         function Am(mm, xm, Qm) {
+           const am = um(xm, Qm),
+             Xm = ((mm[0] - xm[0]) * (Qm[0] - xm[0]) + (mm[1] - xm[1]) * (Qm[1] - xm[1])) / am;
+           return tm(mm, xm[0] + Xm * (Qm[0] - xm[0]), xm[1] + Xm * (Qm[1] - xm[1]))
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13083` → after: `L13239-L13243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13239-L13243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13239-L13243) · [Before (L13083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13083)

```diff
-           return hh << oh
+           if (Math.abs(mm[0]) < 1e-4) mm[0] = 0, mm[1] = 1;
+           else {
+             const xm = Math.sqrt(mm[0] * mm[0] + mm[1] * mm[1]);
+             mm[0] = mm[0] / xm, mm[1] = mm[1] / xm
+           }
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13087` → after: `L13247-L13252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13247-L13252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13247-L13252) · [Before (L13087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13087)

```diff
-           return JSON.stringify(hh)
+           let xm = 0;
+           for (const {
+               amplitude: Qm
+             }
+             of mm.customOctaves) xm += Qm;
+           return xm
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13089-L13095` → after: `L13254-L13278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13254-L13278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13254-L13278) · [Before (L13089-L13095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13089-L13095)

```diff
-         Hh(new Array(Vh).fill(null));
-         xh.c, Number(atob("NQ==")), Number(atob("MTM="));
- 
-         function th(hh, bh) {
-           if ("Air" === hh) return 0;
-           const Bh = bh[hh];
-           return null === Bh || void 0 === Bh ? void 0 : Bh.id
+         class om {
+           constructor(mm, xm) {
+             if (this.customOctaves = void 0, this._simplexes = [], this.native = void 0, this.seed = void 0, console.assert(void 0 !== xm, "Seed must be defined"), this.customOctaves = mm, this.seed = xm, this.native = (0, Vm.eb)(xm, mm), null === this.native)
+               for (let Qm = 0; Qm < mm.length; Qm++) this._simplexes.push(new Fm(`${xm}${Qm}`))
+           }
+           maxMagnitude() {
+             let mm = 1;
+             for (const {
+                 amplitude: xm
+               }
+               of this.customOctaves) mm += Math.abs(xm);
+             return mm
+           }
+           getOctaves(mm, xm) {
+             if (null !== this.native) return this.native.getOctaves(mm, xm);
+             let Qm = 0;
+ ... (9 more added lines; see GitHub link above)
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13109-L13123` → after: `L13281-L13301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13281-L13301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13281-L13301) · [Before (L13109-L13123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13109-L13123)

```diff
-           constructor() {
-             let {
-               max: hh = 1 / 0,
-               ttl: bh,
-               updateAgeOnGet: Bh = !1,
-               checkAgeOnGet: Vh = !1,
-               noUpdateTTL: kh = !1,
-               dispose: Oh,
-               noDisposeOnSet: vh = !1
-             } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-             if (this.expirations = Object.create(null), this.data = new Map, this.expirationMap = new Map, void 0 !== bh && !xh(bh)) throw new TypeError("ttl must be positive integer or Infinity if set");
-             if (!xh(hh)) throw new TypeError("max must be positive integer or Infinity");
-             if (this.ttl = bh, this.max = hh, this.updateAgeOnGet = !!Bh, this.checkAgeOnGet = !!Vh, this.noUpdateTTL = !!kh, this.noDisposeOnSet = !!vh, void 0 !== Oh) {
-               if ("function" !== typeof Oh) throw new TypeError("dispose must be function if set");
-               this.dispose = Oh
+           constructor(mm, xm, Qm) {
+             this.customOctaves = void 0, this._simplexes = [], this.remainingAmplitudes = void 0, this.threshold = void 0, this.native = void 0, console.assert(void 0 !== Qm, "Seed must be defined"), this.customOctaves = mm, this.threshold = xm, this.remainingAmplitudes = new Arr … [truncated]
+             let am = 0;
+             for (let Xm = this.remainingAmplitudes.length - 1; Xm >= 0; Xm--) am += this.customOctaves[Xm].amplitude, this.remainingAmplitudes[Xm] = am;
+             if (this.native = (0, Vm.eb)(Qm, mm, {
+                 remaining: this.remainingAmplitudes,
+                 low: xm.low,
+                 high: xm.high
+               }), null === this.native)
+               for (let Xm = 0; Xm < mm.length; Xm++) this._simplexes.push(new Fm(`${Qm}${Xm}`))
+           }
+           getOctaves(mm, xm) {
+             if (null !== this.native) return this.native.getOctaves(mm, xm);
+             let Qm = 0;
+             for (let am = 0; am < this.customOctaves.length; am++) {
+               if (Qm - this.remainingAmplitudes[am] > this.threshold.high || Qm + this.remainingAmplitudes[am] < this.threshold.low) return bm.e;
+ ... (5 more added lines; see GitHub link above)
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13125` → after: `L13303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13303) · [Before (L13125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13125)

```diff
-             this.timer = void 0, this.timerExpiration = void 0
+             return Qm
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13127-L13137` → after: `L13305-L13309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13305-L13309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13305-L13309) · [Before (L13127-L13137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13127-L13137)

```diff
-           setTimer(hh, bh) {
-             if (this.timerExpiration < hh) return;
-             this.timer && clearTimeout(this.timer);
-             const xh = setTimeout((() => {
-               this.timer = void 0, this.timerExpiration = void 0, this.purgeStale();
-               for (const hh in this.expirations) {
-                 this.setTimer(hh, Math.max(0, hh - Bh()));
-                 break
-               }
-             }), bh);
-             xh.unref && xh.unref(), this.timerExpiration = hh, this.timer = xh
+         }
+         class Tm {
+           constructor(mm, xm) {
+             let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Int16Array(mm * mm);
+             this.chunkBottomLeft = xm, this.array = void 0, this.array = Xm()(Qm, [mm, mm])
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13139-L13140` → after: `L13311-L13312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13311-L13312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13311-L13312) · [Before (L13139-L13140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13139-L13140)

```diff
-           cancelTimer() {
-             this.timer && (clearTimeout(this.timer), this.timerExpiration = void 0, this.timer = void 0)
+           set(mm, xm, Qm) {
+             this.array.set(mm - this.chunkBottomLeft[0], xm - this.chunkBottomLeft[1], Qm)
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13142-L13143` → after: `L13314-L13315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13314-L13315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13314-L13315) · [Before (L13142-L13143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13142-L13143)

```diff
-           cancelTimers() {
-             return process.emitWarning('TTLCache.cancelTimers has been renamed to TTLCache.cancelTimer (no "s"), and will be removed in the next major version update'), this.cancelTimer()
+           get(mm, xm) {
+             return this.array.get(mm - this.chunkBottomLeft[0], xm - this.chunkBottomLeft[1])
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13145-L13148` → after: `L13317-L13318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13317-L13318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13317-L13318) · [Before (L13145-L13148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13145-L13148)

```diff
-           clear() {
-             const hh = this.dispose !== Vh.prototype.dispose ? [...this] : [];
-             this.data.clear(), this.expirationMap.clear(), this.cancelTimer(), this.expirations = Object.create(null);
-             for (const [bh, Bh] of hh) this.dispose(Bh, bh, "delete")
+           int16DataAt(mm, xm) {
+             return this.chunkBottomLeft[0] === mm && this.chunkBottomLeft[1] === xm ? this.array.data : null
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13150-L13160` → after: `L13320-L13325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13320-L13325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13320-L13325) · [Before (L13150-L13160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13150-L13160)

```diff
-           setTTL(hh) {
-             let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.ttl;
-             const xh = this.expirationMap.get(hh);
-             if (void 0 !== xh) {
-               const bh = this.expirations[xh];
-               !bh || bh.length <= 1 ? delete this.expirations[xh] : this.expirations[xh] = bh.filter((bh => bh !== hh))
-             }
-             if (bh !== 1 / 0) {
-               const xh = Math.floor(Bh() + bh);
-               this.expirationMap.set(hh, xh), this.expirations[xh] || (this.expirations[xh] = [], this.setTimer(xh, bh)), this.expirations[xh].push(hh)
-             } else this.expirationMap.set(hh, 1 / 0)
+         }
+         class rm {
+           constructor(mm, xm, Qm, am) {
+             let Om = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Int16Array(mm * mm * Qm * am);
+             if (this.chunkBottomLeft = xm, this.chunkTopRight = void 0, this.array = void 0, Om.length !== mm * mm * Qm * am) throw new Error(`Int16FourDArray data holds ${Om.length} values, not ${mm*mm*Qm*am}`);
+             this.chunkTopRight = [this.chunkBottomLeft[0] + mm - 1, this.chunkBottomLeft[1] + mm - 1], this.array = Xm()(Om, [mm, mm, Qm, am])
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13162-L13175` → after: `L13327-L13328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13327-L13328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13327-L13328) · [Before (L13162-L13175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13162-L13175)

```diff
-           set(hh, bh) {
-             let {
-               ttl: Bh = this.ttl,
-               noUpdateTTL: Vh = this.noUpdateTTL,
-               noDisposeOnSet: kh = this.noDisposeOnSet
-             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-             if (!xh(Bh)) throw new TypeError("ttl must be positive integer or Infinity");
-             if (this.expirationMap.has(hh)) {
-               Vh || this.setTTL(hh, Bh);
-               const xh = this.data.get(hh);
-               xh !== bh && (this.data.set(hh, bh), kh || this.dispose(xh, hh, "set"))
-             } else this.setTTL(hh, Bh), this.data.set(hh, bh);
-             for (; this.size > this.max;) this.purgeToCapacity();
-             return this
+           isInBounds(mm, xm) {
+             return mm >= this.chunkBottomLeft[0] && mm <= this.chunkTopRight[0] && xm >= this.chunkBottomLeft[1] && xm <= this.chunkTopRight[1]
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13177-L13178` → after: `L13330-L13331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13330-L13331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13330-L13331) · [Before (L13177-L13178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13177-L13178)

```diff
-           has(hh) {
-             return this.data.has(hh)
+           set(mm, xm, Qm, am, Xm) {
+             this.array.set(mm - this.chunkBottomLeft[0], xm - this.chunkBottomLeft[1], Qm, am, Xm)
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13180-L13182` → after: `L13333-L13334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13333-L13334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13333-L13334) · [Before (L13180-L13182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13180-L13182)

```diff
-           getRemainingTTL(hh) {
-             const bh = this.expirationMap.get(hh);
-             return bh === 1 / 0 ? bh : void 0 !== bh ? Math.max(0, Math.ceil(bh - Bh())) : 0
+           get(mm, xm, Qm, am) {
+             return this.array.get(mm - this.chunkBottomLeft[0], xm - this.chunkBottomLeft[1], Qm, am)
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13184-L13192` → after: `L13336-L13337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13336-L13337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13336-L13337) · [Before (L13184-L13192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13184-L13192)

```diff
-           get(hh) {
-             let {
-               updateAgeOnGet: bh = this.updateAgeOnGet,
-               ttl: Bh = this.ttl,
-               checkAgeOnGet: xh = this.checkAgeOnGet
-             } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-             const Vh = this.data.get(hh);
-             if (!xh || 0 !== this.getRemainingTTL(hh)) return bh && this.setTTL(hh, Bh), Vh;
-             this.delete(hh)
+           int16DataAt(mm, xm) {
+             return this.chunkBottomLeft[0] === mm && this.chunkBottomLeft[1] === xm ? this.array.data : null
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13194-L13203` → after: `L13339-L13343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13339-L13343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13339-L13343) · [Before (L13194-L13203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13194-L13203)

```diff
-           dispose(hh, bh) {}
-           delete(hh) {
-             const bh = this.expirationMap.get(hh);
-             if (void 0 !== bh) {
-               const Bh = this.data.get(hh);
-               this.data.delete(hh), this.expirationMap.delete(hh);
-               const xh = this.expirations[bh];
-               return xh && (xh.length <= 1 ? delete this.expirations[bh] : this.expirations[bh] = xh.filter((bh => bh !== hh))), this.dispose(Bh, hh, "delete"), 0 === this.size && this.cancelTimer(), !0
-             }
-             return !1
+           fill(mm) {
+             for (let xm = 0; xm < this.array.shape[0]; xm++)
+               for (let Qm = 0; Qm < this.array.shape[1]; Qm++)
+                 for (let am = 0; am < this.array.shape[2]; am++)
+                   for (let Xm = 0; Xm < this.array.shape[3]; Xm++) this.array.set(xm, Qm, am, Xm, mm)
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13205-L13220` → after: `L13345-L13349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13345-L13349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13345-L13349) · [Before (L13205-L13220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13205-L13220)

```diff
-           purgeToCapacity() {
-             for (const hh in this.expirations) {
-               const bh = this.expirations[hh];
-               if (!(this.size - bh.length >= this.max)) {
-                 const hh = this.size - this.max,
-                   Bh = [];
-                 for (const xh of bh.splice(0, hh)) Bh.push([xh, this.data.get(xh)]), this.data.delete(xh), this.expirationMap.delete(xh);
-                 for (const [bh, xh] of Bh) this.dispose(xh, bh, "evict");
-                 return
-               } {
-                 delete this.expirations[hh];
-                 const Bh = [];
-                 for (const hh of bh) Bh.push([hh, this.data.get(hh)]), this.data.delete(hh), this.expirationMap.delete(hh);
-                 for (const [hh, bh] of Bh) this.dispose(bh, hh, "evict")
-               }
-             }
+         }
+         class dm {
+           constructor(mm, xm, Qm) {
+             let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Int16Array(mm * mm * Qm);
+             this.chunkBottomLeft = xm, this.chunkTopRight = void 0, this.array = void 0, this.chunkTopRight = [this.chunkBottomLeft[0] + mm - 1, this.chunkBottomLeft[1] + mm - 1], this.array = Xm()(am, [mm, mm, Qm])
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13222-L13223` → after: `L13351-L13352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13351-L13352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13351-L13352) · [Before (L13222-L13223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13222-L13223)

```diff
-           get size() {
-             return this.data.size
+           isInBounds(mm, xm) {
+             return mm >= this.chunkBottomLeft[0] && mm <= this.chunkTopRight[0] && xm >= this.chunkBottomLeft[1] && xm <= this.chunkTopRight[1]
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13225-L13246` → after: `L13354-L13361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13354-L13361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13354-L13361) · [Before (L13225-L13246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13225-L13246)

```diff
-           purgeStale() {
-             const hh = Math.ceil(Bh());
-             for (const bh in this.expirations) {
-               if ("Infinity" === bh || bh > hh) return;
-               const Bh = [...this.expirations[bh] || []],
-                 xh = [];
-               delete this.expirations[bh];
-               for (const hh of Bh) xh.push([hh, this.data.get(hh)]), this.data.delete(hh), this.expirationMap.delete(hh);
-               for (const [hh, bh] of xh) this.dispose(bh, hh, "stale")
-             }
-             0 === this.size && this.cancelTimer()
-           }* entries() {
-             for (const hh in this.expirations)
-               for (const bh of this.expirations[hh]) yield [bh, this.data.get(bh)]
-           }* keys() {
-             for (const hh in this.expirations)
- ... (6 more removed lines; see GitHub link above)
+           set(mm, xm, Qm, am) {
+             this.array.set(mm - this.chunkBottomLeft[0], xm - this.chunkBottomLeft[1], Qm, am)
+           }
+           get(mm, xm, Qm) {
+             return this.array.get(mm - this.chunkBottomLeft[0], xm - this.chunkBottomLeft[1], Qm)
+           }
+           int16DataAt(mm, xm) {
+             return this.chunkBottomLeft[0] === mm && this.chunkBottomLeft[1] === xm ? this.array.data : null
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13249-L13254` → after: `L13364-L13380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13364-L13380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13364-L13380) · [Before (L13249-L13254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13249-L13254)

```diff
-         hh.exports = Vh
-       },
-       66807: hh => {
-         hh.exports = function(hh) {
-           for (var bh = new Array(hh), Bh = 0; Bh < hh; ++Bh) bh[Bh] = Bh;
-           return bh
+         class sm {
+           constructor(mm, xm) {
+             let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+             this.chunkBottomLeft = xm, this.needOutsideChunkDist = Qm, this.chunkTopRight = void 0, this.array = void 0;
+             const am = mm + 2 * Qm,
+               Om = new Array(am * am);
+             this.chunkTopRight = [this.chunkBottomLeft[0] + mm - 1, this.chunkBottomLeft[1] + mm - 1], this.array = Xm()(Om, [am, am])
+           }
+           isInBounds(mm, xm) {
+             return mm >= this.chunkBottomLeft[0] && mm <= this.chunkTopRight[0] && xm >= this.chunkBottomLeft[1] && xm <= this.chunkTopRight[1]
+           }
+           set(mm, xm, Qm) {
+             this.array.set(mm - this.chunkBottomLeft[0] + this.needOutsideChunkDist, xm - this.chunkBottomLeft[1] + this.needOutsideChunkDist, Qm)
+           }
+           get(mm, xm) {
+             return this.array.get(mm - this.chunkBottomLeft[0] + this.needOutsideChunkDist, xm - this.chunkBottomLeft[1] + this.needOutsideChunkDist)
+ ... (1 more added lines; see GitHub link above)
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13256-L13259` → after: `L13382-L13400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13382-L13400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13382-L13400) · [Before (L13256-L13259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13256-L13259)

```diff
-       },
-       66813: hh => {
-         function bh(hh) {
-           return !!hh.constructor && "function" === typeof hh.constructor.isBuffer && hh.constructor.isBuffer(hh)
+         class Gm {
+           constructor(mm, xm) {
+             this.innerContiguousArray = mm, this.generator = xm, this.outerSparseArray = []
+           }
+           static create(mm, xm, Qm) {
+             const am = new sm(mm, xm);
+             for (let Xm = xm[0]; Xm < xm[0] + mm; Xm++)
+               for (let Om = xm[1]; Om < xm[1] + mm; Om++) {
+                 const mm = Qm.generate(Xm, Om);
+                 am.set(Xm, Om, mm)
+               }
+             return new Gm(am, Qm)
+           }
+           getOrGenerate(mm, xm) {
+             var Qm;
+             if (this.innerContiguousArray.isInBounds(mm, xm)) return this.innerContiguousArray.get(mm, xm);
+ ... (3 more added lines; see GitHub link above)
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13261-L13264` → after: `L13402-L13414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13402-L13414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13402-L13414) · [Before (L13261-L13264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13261-L13264)

```diff
-         hh.exports = function(hh) {
-           return null != hh && (bh(hh) || function(hh) {
-             return "function" === typeof hh.readFloatLE && "function" === typeof hh.slice && bh(hh.slice(0, 0))
-           }(hh) || !!hh._isBuffer)
+         class fm {
+           constructor(mm) {
+             this.generator = mm, this.cache = new Map
+           }
+           getOrGenerate(mm, xm) {
+             let Qm = this.cache.get(mm);
+             if (void 0 !== Qm) {
+               const mm = Qm.get(xm);
+               if (void 0 !== mm) return mm
+             } else Qm = new Map, this.cache.set(mm, Qm);
+             const am = this.generator.generate(mm, xm);
+             return Qm.set(xm, am), am
+           }
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13266-L13273` → after: `L13416-L13425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13416-L13425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13416-L13425) · [Before (L13266-L13273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13266-L13273)

```diff
-       },
-       66896: hh => {
-         hh.exports = function(hh, bh) {
-           bh = bh || 2;
-           for (var Bh = 2 * (hh = hh || 1) + 1, xh = Math.pow(Bh, bh) - 1, Vh = new Array(xh), kh = 0; kh < xh; kh++)
-             for (var Oh = Vh[kh] = new Array(bh), vh = kh < xh / 2 ? kh : kh + 1, Zh = 1; Zh <= bh; Zh++) {
-               var Rh = vh % Math.pow(Bh, Zh);
-               Oh[Zh - 1] = Rh / Math.pow(Bh, Zh - 1) - hh, vh -= Rh
+         class hm {
+           constructor() {
+             this.columns = [], this.lastX = NaN, this.lastZ = NaN, this.lastColumn = void 0
+           }
+           get(mm, xm) {
+             if (mm !== this.lastX || xm !== this.lastZ) {
+               var Qm;
+               const am = null === (Qm = this.columns[mm]) || void 0 === Qm ? void 0 : Qm[xm];
+               if (void 0 === am) return;
+               this.keep(mm, xm, am)
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13275-L13303` → after: `L13427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13427) · [Before (L13275-L13303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13275-L13303)

```diff
-           return Vh
-         }
-       },
-       66803: (hh, bh, Bh) => {
-         var xh = Bh(66807),
-           Vh = Bh(66813),
-           kh = "undefined" !== typeof Float64Array;
- 
-         function Oh(hh, bh) {
-           return hh[0] - bh[0]
-         }
- 
-         function vh() {
-           var hh, bh = this.stride,
-             Bh = new Array(bh.length);
-           for (hh = 0; hh < Bh.length; ++hh) Bh[hh] = [Math.abs(bh[hh]), hh];
- ... (13 more removed lines; see GitHub link above)
+             return this.lastColumn
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13305-L13307` → after: `L13429-L13433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13429-L13433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13429-L13433) · [Before (L13305-L13307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13305-L13307)

```diff
-           if (0 === bh) {
-             kh = "function " + Bh + "(a,d) {this.data = a;this.offset = d};var proto=" + Bh + ".prototype;proto.dtype='" + hh + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=p … [truncated]
-             return new Function("TrivialArray", kh)(Rh[hh][0])
+           getOrCreate(mm, xm) {
+             return mm === this.lastX && xm === this.lastZ || this.keep(mm, xm, (this.columns[mm] ??= [])[xm] ??= []), this.lastColumn
+           }
+           keep(mm, xm, Qm) {
+             this.lastX = mm, this.lastZ = xm, this.lastColumn = Qm
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13366-L13388` → after: `L13436-L13438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13436-L13438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13436-L13438) · [Before (L13366-L13388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13366-L13388)

```diff
-         var Rh = {
-           float32: [],
-           float64: [],
-           int8: [],
-           int16: [],
-           int32: [],
-           uint8: [],
-           uint16: [],
-           uint32: [],
-           array: [],
-           uint8_clamped: [],
-           bigint64: [],
-           biguint64: [],
-           buffer: [],
-           generic: []
-         };
- ... (7 more removed lines; see GitHub link above)
+         class Um {
+           constructor() {
+             this.columns = new hm
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13390-L13392` → after: `L13440-L13445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13440-L13445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13440-L13445) · [Before (L13390-L13392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13390-L13392)

```diff
-           if (void 0 === xh) {
-             xh = 0;
-             for (vh = 0; vh < Oh; ++vh) Bh[vh] < 0 && (xh -= (bh[vh] - 1) * Bh[vh])
+           get(mm, xm, Qm) {
+             var am;
+             return null === (am = this.columns.get(mm, xm)) || void 0 === am ? void 0 : am[Qm]
+           }
+           set(mm, xm, Qm, am) {
+             this.columns.getOrCreate(mm, xm)[Qm] = am
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13434-L13439` → after: `L13448-L13460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13448-L13460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13448-L13460) · [Before (L13434-L13439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13434-L13439)

```diff
- 
-         function vh(hh, bh) {
-           if ("function" === typeof hh.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the fixed density implementation with a distanceFunction");
-           this.shape = hh.shape, this.minDistance = hh.minDistance, this.maxDistance = hh.maxDistance || 2 * hh.minDistance, this.maxTries = Math.ceil(Math.max(1, hh.tries || 30)), this.rng = bh || Math.random, this.dimension = this.shape.length, this.squaredMinDistance = this.mi … [truncated]
-           for (var Bh = 0; Bh < this.dimension; Bh++) this.gridShape.push(Math.ceil(this.shape[Bh] / this.cellSize));
-           this.grid = xh(this.gridShape)
+         class Nm {
+           constructor(mm, xm) {
+             this.outerSparseArray = mm, this.innerContiguousArray = xm
+           }
+           get(mm, xm, Qm) {
+             if (this.innerContiguousArray.isInBounds(mm, xm)) return this.innerContiguousArray.get(mm, xm, Qm);
+             const am = this.outerSparseArray.get(mm, xm, Qm);
+             if (void 0 === am) throw new Error(`Number not found for x=${mm}, z=${xm}, thirdIndex=${Qm}`);
+             return am
+           }
+           int16DataAt(mm, xm) {
+             return this.innerContiguousArray.int16DataAt(mm, xm)
+           }
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13441-L13466` → after: `L13462-L13467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13462-L13467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13462-L13467) · [Before (L13441-L13466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13441-L13466)

```diff
-         vh.prototype.shape = null, vh.prototype.dimension = null, vh.prototype.minDistance = null, vh.prototype.maxDistance = null, vh.prototype.minDistancePlusEpsilon = null, vh.prototype.squaredMinDistance = null, vh.prototype.deltaDistance = null, vh.prototype.cellSize = null, … [truncated]
-           for (var hh = new Array(this.dimension), bh = 0; bh < this.dimension; bh++) hh[bh] = this.rng() * this.shape[bh];
-           return this.directAddPoint(hh)
-         }, vh.prototype.addPoint = function(hh) {
-           var bh, Bh = !0;
-           if (hh.length === this.dimension)
-             for (bh = 0; bh < this.dimension && Bh; bh++) Bh = hh[bh] >= 0 && hh[bh] <= this.shape[bh];
-           else Bh = !1;
-           return Bh ? this.directAddPoint(hh) : null
-         }, vh.prototype.directAddPoint = function(hh) {
-           var bh, Bh = 0,
-             xh = this.grid.stride;
-           for (this.processList.push(hh), this.samplePoints.push(hh), bh = 0; bh < this.dimension; bh++) Bh += (hh[bh] / this.cellSize | 0) * xh[bh];
-           return this.grid.data[Bh] = this.samplePoints.length, hh
-         }, vh.prototype.inNeighbourhood = function(hh) {
-           var bh, Bh, xh, Vh, kh = this.dimension,
- ... (10 more removed lines; see GitHub link above)
+         const wm = new class {
+           get(mm, xm, Qm) {}
+         };
+         class Im {
+           constructor(mm, xm) {
+             this.innerContiguousArray = mm, this.generator = xm, this.outerSparseArray = new Um
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13468-L13473` → after: `L13469-L13482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13469-L13482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13469-L13482) · [Before (L13468-L13473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13468-L13473)

```diff
-           return !1
-         }, vh.prototype.next = function() {
-           for (var hh, bh, Bh, xh, kh, Oh, vh; this.processList.length > 0;) {
-             for (null === this.currentPoint && (this.currentPoint = this.processList.shift()), xh = this.currentPoint, hh = 0; hh < this.maxTries; hh++) {
-               for (Oh = !0, Bh = this.minDistancePlusEpsilon + this.deltaDistance * this.rng(), 2 === this.dimension ? (bh = this.rng() * Math.PI * 2, kh = [Math.cos(bh), Math.sin(bh)]) : kh = Vh(this.dimension, this.rng), vh = 0; Oh && vh < this.dimension; vh++) kh[vh] = xh[vh]  … [truncated]
-               if (Oh && !this.inNeighbourhood(kh)) return this.directAddPoint(kh)
+           static create(mm, xm, Qm, am) {
+             const Xm = new dm(mm, xm, Qm);
+             for (let Om = xm[0]; Om < xm[0] + mm; Om++)
+               for (let Qm = xm[1]; Qm < xm[1] + mm; Qm++) am.generateAndSet(Om, Qm, Xm);
+             return new Im(Xm, am)
+           }
+           static fromInner(mm, xm, Qm, am, Xm) {
+             return new Im(new dm(xm, Qm, am, mm), Xm)
+           }
+           getOrGenerate(mm, xm, Qm) {
+             if (this.innerContiguousArray.isInBounds(mm, xm)) return this.innerContiguousArray.get(mm, xm, Qm);
+             {
+               const am = this.outerSparseArray.get(mm, xm, Qm);
+               if (void 0 !== am) return am
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13475` → after: `L13484-L13487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13484-L13487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13484-L13487) · [Before (L13475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13475)

```diff
-             hh === this.maxTries && (this.currentPoint = null)
+             return this.generator.generateAndSet(mm, xm, this.outerSparseArray), this.outerSparseArray.get(mm, xm, Qm)
+           }
+           viewJustInnerChunk() {
+             return new Nm(wm, this.innerContiguousArray)
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13501-L13506` → after: `L13490-L13501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13490-L13501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13490-L13501) · [Before (L13501-L13506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13501-L13506)

```diff
- 
-         function vh(hh, bh) {
-           if ("function" !== typeof hh.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the variable density implementation without a distanceFunction");
-           this.shape = hh.shape, this.minDistance = hh.minDistance, this.maxDistance = hh.maxDistance || 2 * hh.minDistance, this.maxTries = Math.ceil(Math.max(1, hh.tries || 30)), this.distanceFunction = hh.distanceFunction, this.bias = Math.max(0, Math.min(1, hh.bias || 0)), th … [truncated]
-           for (var Bh = 0; Bh < this.dimension; Bh++) this.gridShape.push(Math.ceil(this.shape[Bh] / this.cellSize));
-           this.grid = xh(this.gridShape)
+         class Em {
+           constructor() {
+             this.columns = new hm
+           }
+           get(mm, xm, Qm, am) {
+             var Xm, Om;
+             return null === (Xm = this.columns.get(mm, xm)) || void 0 === Xm || null === (Om = Xm[Qm]) || void 0 === Om ? void 0 : Om[am]
+           }
+           set(mm, xm, Qm, am, Xm) {
+             const Om = this.columns.getOrCreate(mm, xm);
+             Om[Qm] || (Om[Qm] = []), Om[Qm][am] = Xm
+           }
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13508-L13541` → after: `L13503-L13505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13503-L13505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13503-L13505) · [Before (L13508-L13541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13508-L13541)

```diff
-         vh.prototype.shape = null, vh.prototype.dimension = null, vh.prototype.minDistance = null, vh.prototype.maxDistance = null, vh.prototype.minDistancePlusEpsilon = null, vh.prototype.deltaDistance = null, vh.prototype.cellSize = null, vh.prototype.maxTries = null, vh.protot … [truncated]
-           for (var hh = new Array(this.dimension), bh = 0; bh < this.dimension; bh++) hh[bh] = this.rng() * this.shape[bh];
-           return this.directAddPoint(hh)
-         }, vh.prototype.addPoint = function(hh) {
-           var bh, Bh = !0;
-           if (hh.length === this.dimension)
-             for (bh = 0; bh < this.dimension && Bh; bh++) Bh = hh[bh] >= 0 && hh[bh] <= this.shape[bh];
-           else Bh = !1;
-           return Bh ? this.directAddPoint(hh) : null
-         }, vh.prototype.directAddPoint = function(hh) {
-           var bh, Bh = 0,
-             xh = this.grid.stride,
-             Vh = this.samplePoints.length;
-           for (this.processList.push(Vh), this.samplePoints.push(hh), this.sampleDistance.push(this.distanceFunction(hh)), bh = 0; bh < this.dimension; bh++) Bh += (hh[bh] / this.cellSize | 0) * xh[bh];
-           return this.grid.data[Bh].push(Vh), hh
-         }, vh.prototype.inNeighbourhood = function(hh) {
- ... (18 more removed lines; see GitHub link above)
+         class Bm {
+           constructor(mm, xm) {
+             this.outerSparseArray = mm, this.innerContiguousArray = xm
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13543-L13552` → after: `L13507-L13538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13507-L13538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13507-L13538) · [Before (L13543-L13552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13543-L13552)

```diff
-           return !1
-         }, vh.prototype.next = function() {
-           for (var hh, bh, Bh, xh, kh, Oh, vh, Zh; this.processList.length > 0;) {
-             if (null === this.currentPoint) {
-               var Rh = this.processList.shift();
-               this.currentPoint = this.samplePoints[Rh], this.currentDistance = this.sampleDistance[Rh]
-             }
-             for (xh = this.currentPoint, kh = this.currentDistance, hh = 0; hh < this.maxTries; hh++) {
-               for (vh = !0, Bh = this.minDistancePlusEpsilon + this.deltaDistance * (kh + (1 - kh) * this.bias), 2 === this.dimension ? (bh = this.rng() * Math.PI * 2, Oh = [Math.cos(bh), Math.sin(bh)]) : Oh = Vh(this.dimension, this.rng), Zh = 0; vh && Zh < this.dimension; Zh++) … [truncated]
-               if (vh && !this.inNeighbourhood(Oh)) return this.directAddPoint(Oh)
+           get(mm, xm, Qm, am) {
+             if (this.innerContiguousArray.isInBounds(mm, xm)) return this.innerContiguousArray.get(mm, xm, Qm, am);
+             const Xm = this.outerSparseArray.get(mm, xm, Qm, am);
+             if (void 0 === Xm) throw new Error(`Number not found for x=${mm}, z=${xm}, thirdIndex=${Qm}, fourthIndex=${am}`);
+             return Xm
+           }
+           int16DataAt(mm, xm) {
+             return this.innerContiguousArray.int16DataAt(mm, xm)
+           }
+         }
+         const pm = new class {
+           get(mm, xm, Qm, am) {}
+         };
+         class lm {
+           constructor(mm, xm) {
+             this.innerContiguousArray = mm, this.generator = xm, this.outerSparseArray = new Em
+ ... (16 more added lines; see GitHub link above)
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13554` → after: `L13540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13540) · [Before (L13554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13554)

```diff
-             hh === this.maxTries && (this.currentPoint = null)
+             return this.generator.generateAndSet(mm, xm, this.outerSparseArray), this.outerSparseArray.get(mm, xm, Qm, am)
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13556-L13568` → after: `L13542-L13543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13542-L13543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13542-L13543) · [Before (L13556-L13568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13556-L13568)

```diff
-           return null
-         }, vh.prototype.fill = function() {
-           for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
-           return this.samplePoints
-         }, vh.prototype.getAllPoints = function() {
-           return this.samplePoints
-         }, vh.prototype.getAllPointsWithDistance = function() {
-           var hh, bh = new Array(this.samplePoints.length),
-             Bh = 0,
-             xh = 0;
-           for (Bh = 0; Bh < this.samplePoints.length; Bh++) {
-             for (hh = new Array(this.dimension + 1), xh = 0; xh < this.dimension; xh++) hh[xh] = this.samplePoints[Bh][xh];
-             hh[this.dimension] = this.sampleDistance[Bh], bh[Bh] = hh
+           viewJustInnerChunk() {
+             return new Bm(pm, this.innerContiguousArray)
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13598-L13600` → after: `L13547-L13616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13547-L13616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13547-L13616) · [Before (L13598-L13600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13598-L13600)

```diff
-       66860: (hh, bh, Bh) => {
-         var xh = Bh(66868),
-           Vh = Bh(66898);
+       66576: (mm, xm, Qm) => {
+         Qm.d(xm, {
+           e: () => Ym,
+           f: () => nm,
+           h: () => cm,
+           j: () => Om,
+           k: () => gm,
+           m: () => Xm,
+           p: () => am
+         });
+         const am = {
+             seaLevel: 0,
+             bedrockLevel: -100
+           },
+           Xm = -1e4,
+           Om = 1e4,
+ ... (54 more added lines; see GitHub link above)
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13603-L13629` → after: `L13619-L13621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13619-L13621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13619-L13621) · [Before (L13603-L13629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13603-L13629)

```diff
-           this.shape = hh.shape, "function" === typeof hh.distanceFunction ? this.implementation = new Vh(hh, bh) : this.implementation = new xh(hh, bh)
-         }
-         kh.prototype.implementation = null, kh.prototype.addRandomPoint = function() {
-           return this.implementation.addRandomPoint()
-         }, kh.prototype.addPoint = function(hh) {
-           return this.implementation.addPoint(hh)
-         }, kh.prototype.next = function() {
-           return this.implementation.next()
-         }, kh.prototype.fill = function() {
-           return this.implementation.fill()
-         }, kh.prototype.getAllPoints = function() {
-           return this.implementation.getAllPoints()
-         }, kh.prototype.getAllPointsWithDistance = function() {
-           return this.implementation.getAllPointsWithDistance()
-         }, kh.prototype.reset = function() {
-           this.implementation.reset()
- ... (11 more removed lines; see GitHub link above)
+           for (let Qm = 0; Qm < mm.length; Qm++) {
+             const am = Qm + Math.floor(xm.next() * (mm.length - Qm));
+             [mm[Qm], mm[am]] = [mm[am], mm[Qm]]
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13634-L13656` → after: `L13625-L13636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13625-L13636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13625-L13636) · [Before (L13634-L13656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13634-L13656)

```diff
-       },
-       66876: hh => {
-         hh.exports = {
-           integer: function(hh) {
-             var bh, Bh = hh.length,
-               xh = 1,
-               Vh = new Array(Bh);
-             for (bh = Bh; bh > 0; bh--) Vh[bh - 1] = xh, xh *= hh[bh - 1];
-             return {
-               stride: Vh,
-               data: new Uint32Array(xh)
-             }
-           },
-           array: function(hh) {
-             var bh, Bh, xh = hh.length,
-               Vh = 1,
- ... (7 more removed lines; see GitHub link above)
+         class Om {
+           constructor(mm) {
+             if (this.distribution = void 0, mm.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(mm)}`);
+             const xm = new Set;
+             let Qm = 0;
+             for (const Xm of mm) {
+               const am = Xm.value;
+               if (xm.has(am)) throw new Error(`Values must be unique: ${JSON.stringify(mm)}`);
+               xm.add(am);
+               const Om = Xm.weight;
+               if (Om <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(mm)}`);
+               Qm += Om
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13660-L13667` → after: `L13657-L13664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13657-L13664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13657-L13664) · [Before (L13660-L13667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13660-L13667)

```diff
-       },
-       43702: (hh, bh, Bh) => {
-         var xh = Bh(43708);
- 
-         function Vh(hh) {
-           for (var bh, Bh, Vh = 0, kh = hh.length, Oh = 0; Oh < hh.length;) {
-             for (bh = hh[Oh], Bh = 0; Oh < kh && hh[Oh] === bh;) ++Oh, ++Bh;
-             Vh += xh.log2(Bh) / 7 | 0, Vh += xh.log2(bh >>> 0) / 7 | 0, Vh += 2
+         class nm {
+           constructor(mm, xm) {
+             let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+             if (this.offset = void 0, this.multiplier = void 0, mm > xm) throw new Error(`Min must be less than or equal to Max, but Min=${mm} and Max=${xm}`);
+             Qm ? (this.multiplier = mm - xm, this.offset = xm) : (this.multiplier = xm - mm, this.offset = mm)
+           }
+           sample(mm) {
+             return mm.next() * this.multiplier + this.offset
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13671-L13679` → after: `L13667-L13670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13667-L13670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13667-L13670) · [Before (L13671-L13679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13671-L13679)

```diff
-         bh.size = Vh, bh.encode = function(hh, bh) {
-           bh || (bh = new Uint8Array(Vh(hh)));
-           for (var Bh, xh, kh = 0, Oh = bh.length, vh = 0; vh < hh.length;) {
-             for (Bh = hh[vh], xh = 0; vh < hh.length && hh[vh] === Bh;) ++vh, ++xh;
-             for (; kh < Oh && xh >= 128;) bh[kh++] = 128 + (127 & xh), xh >>>= 7;
-             if (kh >= Oh) throw new Error("RLE buffer overflow");
-             for (bh[kh++] = xh, Bh >>>= 0; kh < Oh && Bh >= 128;) bh[kh++] = 128 + (127 & Bh), Bh >>>= 7;
-             if (kh >= Oh) throw new Error("RLE buffer overflow");
-             bh[kh++] = Bh
+         class gm {
+           constructor(mm, xm) {
+             let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+             if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new nm(mm, xm, Qm), !Number.isInteger(mm) || !Number.isInteger(xm)) throw new Error(`Min and Max must be integers, but Min=${mm} and Max=${xm}`)
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13681-L13689` → after: `L13672-L13682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13672-L13682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13672-L13682) · [Before (L13681-L13689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13681-L13689)

```diff
-           return bh
-         }, bh.decode = function(hh, bh) {
-           for (var Bh, xh, Vh, kh, Oh = bh.length, vh = hh.length, Zh = 0, Rh = 0; Rh < vh;) {
-             for (Bh = 0, xh = 0; Rh < vh && hh[Rh] >= 128;) Bh += (127 & hh[Rh++]) << xh, xh += 7;
-             if (Bh += hh[Rh++] << xh, Rh >= vh) throw new Error("RLE buffer underrun");
-             if (Zh + Bh > Oh) throw new Error("Chunk buffer overflow");
-             for (Vh = 0, xh = 0; Rh < vh && hh[Rh] >= 128;) Vh += (127 & hh[Rh++]) << xh, xh += 7;
-             if (Rh >= vh) throw new Error("RLE buffer underrun");
-             for (Vh += hh[Rh++] << xh, kh = 0; kh < Bh; ++kh) bh[Zh++] = Vh
+           sample(mm) {
+             const xm = this.uniformRealDistribution.sample(mm);
+             return Math.floor(xm)
+           }
+         }
+         class Ym {
+           constructor(mm) {
+             this.probability = mm
+           }
+           sample(mm) {
+             return mm.next() < this.probability
```
