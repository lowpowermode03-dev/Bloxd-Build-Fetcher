# Changed — Bundle Modifications Report (Part 082 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `82 / 182` (**306** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 081](part-081.md) · [Part 083 →](part-083.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/worldgenWorker.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/worldgenWorker.js` (748 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032)

#### 306. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10769-L10780` → after: `L10207-L10254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10207-L10254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10207-L10254) · [Before (L10769-L10780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10769-L10780)

```diff
-         class WU {
-           constructor(mm, Hm, Um, dm) {
-             this.treeBlocks = mm, this.startX = Hm, this.startY = Um, this.startZ = dm
-           }
-           set(mm, Hm, Um, dm) {
-             this.treeBlocks.push({
-               x: mm + this.startX,
-               y: Hm + this.startY,
-               z: Um + this.startZ,
-               id: dm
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
+ ... (32 more added lines; see GitHub link above)
```

#### 307. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10782-L10830` → after: `L10256-L10469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10256-L10469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10256-L10469) · [Before (L10782-L10830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10782-L10830)

```diff
-         class OU {
-           constructor(mm, Hm, Um, dm, Am, Dm, Bm, Pm) {
-             this.prefabGenerator = dm, this.seed = void 0, this.Bb = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.nativeFill = null, this.bedrockId = void 0, … [truncated]
-           }
-           fillChunk(mm, Hm, Um, dm, xm) {
-             var Am, Bm;
-             if (Um + this.Bb <= Dm.v.bedrockLevel) return {
-               specialBlocks: []
-             };
-             const Pm = null !== (Am = null === (Bm = this.nativeFill) || void 0 === Bm ? void 0 : Bm.fill(mm, Hm, Um, dm, xm)) && void 0 !== Am ? Am : "none";
-             if ("object" === typeof Pm) return {
-               specialBlocks: Pm
-             };
-             "none" === Pm && this.fillBaseJs(mm, Hm, Um, dm, xm);
-             const Lm = new cm.d;
-             this.fillPrefabsJs(mm, Hm, Um, dm, xm.chunkPrefabs, Lm), this.fillOverlaysJs(mm, Hm, Um, dm, xm), this.fillFixedPointPrefabsJs(mm, Hm, Um, dm, xm.fixedPointPrefabsForChunk);
- ... (33 more removed lines; see GitHub link above)
+         const sQ = {
+           [Ym.c.COMMON]: new eQ({
+             enchantmentTier: "Tier 1",
+             enchantmentProbability: 1,
+             itemCategories: [{
+               minItems: 1,
+               maxItems: 2,
+               items: JQ(1)
+             }, {
+               minItems: 2,
+               maxItems: 3,
+               items: AQ(1)
+             }, {
+               minItems: 2,
+               maxItems: 3,
+               items: ZQ(1)
+ ... (198 more added lines; see GitHub link above)
```

#### 308. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10832-L10861` → after: `L10471-L10476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10471-L10476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10471-L10476) · [Before (L10832-L10861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10832-L10861)

```diff
-                 }
-             if (km + 1 >= Um && am - 4 < Um + this.Bb)
-               for (let Dm = Hm; Dm < Hm + this.Bb; Dm++)
-                 for (let xm = dm; xm < dm + this.Bb; xm++) {
-                   const Pm = Fm.biomeIds.get(Dm, xm),
-                     Lm = this.biomeSelector.getBiomeFromId(Pm),
-                     hm = Bm.get(Dm, xm, Am.e.GroundHeight),
-                     bm = Math.min(hm, Um + this.Bb);
-                   for (let Am = Math.max(hm - 4, Um); Am < bm; Am++) mm.set(Dm - Hm, Am - Um, xm - dm, Lm.getLowsoilBlockType(Dm, Am, xm, hm))
-                 }
-             const Rm = bm.banks;
-             for (let Am = 0; Am < Rm.length; Am += 3) {
-               const Hm = Rm[Am],
-                 dm = Rm[Am + 1] - Um,
-                 xm = Rm[Am + 2];
-               for (let Um = Math.max(dm - 4, 0); Um < Math.min(dm, this.Bb); Um++) mm.set(Hm, Um, xm, this.dirtId);
- ... (14 more removed lines; see GitHub link above)
+                 }, {
+                   name: "Fireball",
+                   frequency: 1,
+                   amount: {
+                     min: 4,
+                     max: 9
```

#### 309. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10863-L10881` → after: `L10478-L10483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10478-L10483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10478-L10483) · [Before (L10863-L10881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10863-L10881)

```diff
-                 }
-             }
-             if (km - 4 >= Um && this.oreGenerator.addOresToChunk(mm, Hm, Um, dm, 4, Bm, Lm), km >= Um && (Nm.addCavesToChunk(mm, Hm, Um, dm, Bm, Pm), pH.addCaveDecorationsToChunk(mm, Hm, Um, dm, this.Bb, hm)), Dm.v.bedrockLevel >= Um && Dm.v.bedrockLevel < Um + this.Bb)
-               for (let Am = Hm; Am < Hm + this.Bb; Am++)
-                 for (let xm = dm; xm < dm + this.Bb; xm++) mm.set(Am - Hm, Dm.v.bedrockLevel - Um, xm - dm, this.bedrockId);
-             this.addSurfaceBlocks(mm, Um, bm.flora)
-           }
-           fillPrefabsJs(mm, Hm, Um, dm, xm, Am) {
-             for (const Dm of xm) {
-               const xm = Dm.worldBox,
-                 Bm = Math.min(Hm + this.Bb - 1, xm.maxX),
-                 Pm = Math.min(Um + this.Bb - 1, xm.RH),
-                 Lm = Math.min(dm + this.Bb - 1, xm.maxZ),
-                 Fm = this.prefabGenerator.getDecodedPrefabSchematic(Dm.prefab);
-               for (let hm = Math.max(Hm, xm.minX); hm <= Bm; hm++)
-                 for (let Bm = Math.max(Um, xm.kH); Bm <= Pm; Bm++)
- ... (3 more removed lines; see GitHub link above)
+                 }, {
+                   name: "Iceball",
+                   frequency: 1,
+                   amount: {
+                     min: 4,
+                     max: 9
```

#### 310. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10883-L10931` → after: `L10485-L10490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10485-L10490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10485-L10490) · [Before (L10883-L10931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10883-L10931)

```diff
-             }
-           }
-           fillOverlaysJs(mm, Hm, Um, xm, Bm) {
-             const {
-               heightmapVals: Pm,
-               treesForChunk: Fm,
-               biomeInfos: hm,
-               surface: bm
-             } = Bm, am = bm.minTerrainHeight, km = bm.maxTerrainHeight, Rm = bm.hasWater;
-             km + this.treeGenerator.maxTreeHeight >= Um && this.treeGenerator.addTreesToChunk(mm, Hm, Um, xm, Fm);
-             const lm = bm.water;
-             for (let dm = 0; dm < lm.length; dm += 5) {
-               const Hm = lm[dm],
-                 xm = lm[dm + 1],
-                 Am = lm[dm + 2] - Um,
-                 Dm = lm[dm + 3] - Um;
- ... (33 more removed lines; see GitHub link above)
+                 }, {
+                   name: "Bouncy Bomb",
+                   frequency: 1,
+                   amount: {
+                     min: 4,
+                     max: 9
```

#### 311. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10935-L11167` → after: `L10517-L10541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10517-L10541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10517-L10541) · [Before (L10935-L11167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10935-L11167)

```diff
-           addSurfaceBlocks(mm, Hm, Um) {
-             for (let dm = 0; dm < Um.length; dm += 4) {
-               const xm = Um[dm + 1] - Hm;
-               xm >= 0 && xm < this.Bb && mm.set(Um[dm], xm, Um[dm + 2], Um[dm + 3])
-             }
-           }
-         }
-         var fU = Um(66929);
-         class GU {
-           constructor(mm) {
-             this.closest = mm
-           }
-           biome(mm, Hm) {
-             return this.closest.getOrGenerate(mm, Hm)[0].biome
-           }
-           biomeId(mm, Hm) {
- ... (217 more removed lines; see GitHub link above)
+           jsChestStr() {
+             const mm = `${this.seed}|${this.x}|${this.y}|${this.z}`,
+               xm = new cm.h(`${mm}|lootChestIds`),
+               Qm = Rm(Hm, 21, (mm => Uint8Array.from({
+                 length: mm
+               }, (() => Math.floor(256 * xm.next()))))),
+               am = this.lootChestInventoryDistribution.sample(new cm.h(`${mm}|lootChest`), Qm);
+             return (0, Ym.x)(am)
+           }
+         }
+         class hQ {
+           constructor(mm) {
+             this.seed = void 0, this.vy = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.nativeLoot … [truncated]
+             const {
+               seed: xm,
+               vy: Qm,
+ ... (9 more added lines; see GitHub link above)
```

#### 312. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11176-L11187` → after: `L10544-L10556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10544-L10556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10544-L10556) · [Before (L11176-L11187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11176-L11187)

```diff
-             }(dm),
-             Rm = function(mm) {
-               const Hm = (0, HH.g)(mm.pointGenerator),
-                 Um = (0, HH.e)(mm.lakeRadiusNoiseModifier),
-                 dm = dd({
-                   minRadius: mm.minRadius,
-                   maxRadius: mm.maxRadius,
-                   minGapFromHydrologyWater: mm.minGapFromHydrologyWater,
-                   needOutsideWaterDist: mm.needOutsideWaterDist,
-                   lakeRadiusNoiseAmplitude: mm.lakeRadiusNoiseAmplitude
-                 });
-               if (mm.constructor !== rH || null === Hm || null === Um || "string" !== typeof mm.seed || null === dm) return null;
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

#### 313. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11189-L11197` → after: `L10558-L10568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10558-L10568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10558-L10568) · [Before (L11189-L11197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11189-L11197)

```diff
-                 lakeRadiusNoiseAmplitude: xm,
-                 ...Am
-               } = dm;
-               return {
-                 seed: mm.seed,
-                 points: Hm,
-                 ...Am,
-                 lakeRadiusNoise: Um,
-                 lakeRadiusNoiseAmplitude: xm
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

#### 314. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11199-L11215` → after: `L10570-L10571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10570-L10571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10570-L10571) · [Before (L11199-L11215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11199-L11215)

```diff
-             }(dm.scatteredLakes),
-             lm = (0, HH.d)(Hm.biomesTotalFrequency),
-             Im = (0, HH.d)(Hm.biomeOffsetBound);
-           return null === Fm || null === hm || null === bm || null === am || null === km || null === Rm || null === lm || null === Im || null !== Bm && null === Lm ? null : {
-             seed: Hm.seed,
-             JH: Am,
-             entries: Dm,
-             biomesTotalFrequency: lm,
-             biomePoints: Fm,
-             biomeOffset: hm,
-             biomeOffsetBound: Im,
-             globalOffset: bm,
-             perturb: am,
-             IH: Boolean(dm.IH),
-             water: km,
-             scatteredLakes: Rm,
- ... (1 more removed lines; see GitHub link above)
+             }
+             this.prefabCentrePointGeneratorPerDensityPerType = Km
```

#### 315. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11217-L11231` → after: `L10573-L10582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10573-L10582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10573-L10582) · [Before (L11217-L11231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11217-L11231)

```diff
-         }
-         const Dd = ["Vines|meta|rot4", "Vines", "Vines|meta|rot2", "Vines|meta|rot3"],
-           Bd = ["addTreesToChunk", "addDeadTreeToChunk", "addTreeCanopyToChunk", "addTreeTrunkToChunk", "addStandardCanopyToChunk", "addFrilledCanopyToChunk", "addTallOrDroopyCanopyToChunk", "addFlatCanopyToChunk", "applyCanopyGenerationSchema"];
- 
-         function Pd(mm) {
-           const {
-             seed: Hm,
-             spanWaterId: Um,
-             stillWaterId: dm,
-             sandId: xm,
-             clayId: Am,
-             chalkId: Dm
-           } = mm, Bm = function(mm) {
-             const Hm = mm;
-             if (!CH(mm, VU, Bd) || Hm.Bb !== tH || !Array.isArray(Hm.deadWoodIds)) return null;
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

#### 316. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11233-L11251` → after: `L10584-L10602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10584-L10602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10584-L10602) · [Before (L11233-L11251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11233-L11251)

```diff
-             for (let Dm = 0; Dm < 5; Dm++) {
-               const mm = Hm.canopyInfos[Dm];
-               if (void 0 === mm) return null;
-               const {
-                 canopyBottomOffset: xm,
-                 canopyTopOffset: Am,
-                 radius: Bm,
-                 canopyLevelToGenerationSchema: Pm
-               } = mm;
-               if (![Bm, xm, Am].every(Number.isInteger)) return null;
-               const Lm = [];
-               for (let Hm = 0; Hm < 5; Hm++) {
-                 var dm;
-                 const mm = null !== (dm = Pm[Hm]) && void 0 !== dm ? dm : null,
-                   Um = [];
-                 if (null !== mm)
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
+ ... (3 more added lines; see GitHub link above)
```

#### 317. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11260-L11276` → after: `L10605-L10652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10605-L10652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10605-L10652) · [Before (L11260-L11276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11260-L11276)

```diff
-             const xm = [];
-             for (const Dm of Object.keys(Hm.treeInfos)) {
-               const {
-                 trunkBlockId: mm,
-                 trunkBaseId: dm,
-                 canopyLeavesId: Am,
-                 canopyLeavesWithDropId: Bm,
-                 canopyType: Pm
-               } = Hm.treeInfos[Dm], Lm = Number(Dm);
-               if (!Number.isInteger(Lm) || Lm < 0 || Lm > 255 || !Um[Pm] || void 0 === Bm) return null;
-               for (; xm.length <= Lm;) xm.push(null);
-               xm[Lm] = {
-                 trunk: ZH(mm),
-                 trunkBase: ZH(dm),
-                 leaves: ZH(Am),
-                 leavesWithDrop: null === Bm ? null : ZH(Bm),
- ... (1 more removed lines; see GitHub link above)
+             return Om
+           }
+           getPrefabsForChunk(mm, xm, Qm, am, Xm, nm, gm) {
+             const Ym = [],
+               cm = this.vy >> 1,
+               Km = mm - this.prefabRadius,
+               ym = mm + this.vy + this.prefabRadius,
+               em = xm - this.prefabRadius,
+               Fm = xm + this.vy + this.prefabRadius;
+             for (const bm in this.prefabCentrePointGeneratorPerDensityPerType) {
+               const Vm = Number(bm),
+                 Dm = this.prefabCentrePointGeneratorPerDensityPerType[Vm];
+               for (const bm in Dm) {
+                 const um = Number(bm),
+                   Pm = Dm[um];
+                 if (null === Pm) continue;
+ ... (32 more added lines; see GitHub link above)
```

#### 318. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11279-L11283` → after: `L10655-L10665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10655-L10665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10655-L10665) · [Before (L11279-L11283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11279-L11283)

```diff
-             const Am = [];
-             for (const Dm of Dd) {
-               const mm = Hm.blockMetadata[Dm];
-               if (void 0 === mm || null === mm) return null;
-               Am.push(ZH(mm.id))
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

#### 319. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11285-L11292` → after: `L10667-L10683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10667-L10683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10667-L10683) · [Before (L11285-L11292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11285-L11292)

```diff
-             return {
-               maxHeight: mm.maxTreeHeight,
-               types: xm,
-               canopies: Um,
-               dead: Pm.w.Dead,
-               fallenLog: Pm.w.FallenLog,
-               deadWoods: Hm.deadWoodIds.map(ZH),
-               vines: Am
+             const Ym = new Sm.b;
+             for (let Km = 0; Km < nm.spawnerBlockLocations.length; Km++) {
+               const xm = nm.spawnerBlockLocations[Km],
+                 Qm = EQ(mm, xm.localX, xm.localZ),
+                 Xm = BQ(mm, xm.localX, xm.localZ),
+                 gm = am + xm.localY,
+                 cm = this.mobTypeToSpawnerBlockId[Om[Km]];
+               Ym.set(Qm, gm, Xm, cm)
+             }
+             let cm = null;
+             return (0 !== xm || Qm) && (cm = hQ.BLOCK_ID_MAPPINGS.getBlockIdMapping(xm, Qm)), {
+               ...mm,
+               anchorY: am,
+               chestLocationToQuality: gm,
+               spawnerBlockLocationToBlockId: Ym,
+               blockIdMapping: cm,
+ ... (1 more added lines; see GitHub link above)
```

#### 320. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11357-L11362` → after: `L10686-L10694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10686-L10694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10686-L10694) · [Before (L11357-L11362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11357-L11362)

```diff
-           lookIndex(mm, Hm) {
-             if (null === this.shared) {
-               const mm = Uint16Array.from(this.prefabGenerator.specialBlockIds());
-               this.shared = {
-                 special: mm,
-                 looks: Rd(this.backend, mm)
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

#### 321. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11364-L11381` → after: `L10696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10696) · [Before (L11364-L11381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11364-L11381)

```diff
-             }
-             const {
-               shared: Um
-             } = this;
-             let dm = Um.looks.get(mm);
-             void 0 === dm && (dm = new Map, Um.looks.set(mm, dm));
-             let xm = dm.get(Hm);
-             if (void 0 === xm) {
-               const {
-                 backend: Am,
-                 methods: Dm
-               } = this, Bm = Hm === bd ? hd : Um.special, Pm = Hm === bd || null === Hm ? hd : Hm;
-               xm = new bm.b(Am, (() => {
-                 const Hm = Fd(Am, Dm, mm);
-                 return -1 === Hm ? -1 : Dm.addLook(Hm, Bm, Pm)
-               })), dm.set(Hm, xm)
- ... (2 more removed lines; see GitHub link above)
+             return gm - nm
```

#### 322. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11383-L11386` → after: `L10698-L10712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10698-L10712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10698-L10712) · [Before (L11383-L11386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11383-L11386)

```diff
-           columnValues(mm, Hm, Um, dm) {
-             const xm = [],
-               Am = (Um, dm, xm, Am) => Um < mm + tH && dm >= mm && xm < Hm + tH && Am >= Hm;
-             for (const Bm of Um) {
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

#### 323. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11388-L11392` → after: `L10714-L10715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10714-L10715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10714-L10715) · [Before (L11388-L11392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11388-L11392)

```diff
-                 prefab: mm,
-                 worldBox: Hm,
-                 blockIdMapping: Um,
-                 chestLocationToQuality: dm,
-                 spawnerBlockLocationToBlockId: Dm
+                 Ax: mm,
+                 Zx: Qm
```

#### 324. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11394-L11410` → after: `L10717-L10742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10717-L10742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10717-L10742) · [Before (L11394-L11410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11394-L11410)

```diff
-               if (!Am(Hm.minX, Hm.maxX, Hm.minZ, Hm.maxZ)) continue;
-               const {
-                 x: Pm,
-                 y: Lm,
-                 z: Fm
-               } = mm.schematic.dimensions, hm = this.lookIndex(mm.schematic, Um);
-               if (-1 === hm || Pm !== mm.dimensionX || Lm !== mm.dimensionY || Fm !== mm.dimensionZ) return null;
-               const bm = (Bm.shouldSwapXZ ? 1 : 0) | (null === Bm.xRotationOffset ? 0 : 2) | (null === Bm.zRotationOffset ? 0 : 4);
-               xm.push(hm, Hm.minX, Hm.kH, Hm.minZ, bm, dm.getNumItems(), Dm.getNumItems()), dm.forEachUnordered(((mm, Hm, Um, dm) => {
-                 xm.push(mm, Hm, Um, dm)
-               }));
-               let am = !1;
-               if (Dm.forEachUnordered(((mm, Hm, dm, Am) => {
-                   var Dm;
-                   const Bm = null !== (Dm = null === Um || void 0 === Um ? void 0 : Um[Am]) && void 0 !== Dm ? Dm : Am;
-                   am ||= this.prefabGenerator.isLootChest(Bm), xm.push(mm, Hm, dm, Bm)
- ... (1 more removed lines; see GitHub link above)
+               cm = this.getCaveGroundingInfoFromGroundingPoints(Ym, Om.groundingRadius, xm, mm, Qm, am)
+             } else cm = this.getSurfaceGroundingInfoFromGroundingPoints(Ym, Om.groundingRadius, Qm, am, Xm);
+             return cm.anchorY += Om.yOffset, cm
+           }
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
+ ... (10 more added lines; see GitHub link above)
```

#### 325. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11412-L11424` → after: `L10744-L10746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10744-L10746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10744-L10746) · [Before (L11412-L11424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11412-L11424)

```diff
-             for (const {
-                 schematic: Bm,
-                 bottomLeftX: Pm,
-                 bottomLeftZ: Lm,
-                 floorY: Fm,
-                 topRightX: hm,
-                 topRightZ: bm
-               }
-               of dm) {
-               if (!Am(Pm, hm, Lm, bm)) continue;
-               const mm = this.lookIndex(Bm, bd);
-               if (-1 === mm) return null;
-               xm.push(mm, Pm, Fm, Lm, 8, 0, 0)
+             return {
+               anchorY: gm,
+               isOnSolidGround: !0
```

#### 326. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11429-L11430` → after: `L10749-L10756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10749-L10756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10749-L10756) · [Before (L11429-L11430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11429-L11430)

```diff
-         }
-         const Id = ["getTopsoilBlock", "getLowsoilBlockType", "getDryBedBlock", "getStrataBlock"];
+           getCaveGroundingInfoFromGroundingPoints(mm, xm, Qm, am, Xm, Om) {
+             const nm = [];
+             for (const Ym of mm) {
+               const mm = Ym[0],
+                 Qm = Ym[1];
+               for (let am = mm - xm; am < mm + xm; am++)
+                 for (let mm = Qm - xm; mm < Qm + xm; mm++) yx(am, mm, Om, !1, nm)
+             }
```

#### 327. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11432-L11459` → after: `L10758-L10777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10758-L10777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10758-L10777) · [Before (L11432-L11459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11432-L11459)

```diff
-         function Nd(mm) {
-           if (!(mm instanceof eH.j)) return null;
-           if ((0, QH.e)(mm)) return {
-             wasteland: !0
-           };
-           const Hm = eH.j.prototype;
-           if (Id.every((Um => mm[Um] === Hm[Um]))) return {
-             snowy: !1,
-             topsoil: ZH(mm.topsoilBlockType),
-             lowsoil: ZH(mm.lowsoilBlockType)
-           };
-           const Um = eH.Z.prototype;
-           if (mm.getTopsoilBlock !== Um.getTopsoilBlock || mm.getLowsoilBlockType !== Um.getLowsoilBlockType || mm.getDryBedBlock !== Hm.getDryBedBlock || mm.getStrataBlock !== Hm.getStrataBlock) return null;
-           const dm = [];
-           for (const Fm of ["Snow", "Stone", "Grass Block", "Rocky Dirt", "Dirt"]) {
-             var xm;
- ... (12 more removed lines; see GitHub link above)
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

#### 328. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11461-L11468` → after: `L10779-L10780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10779-L10780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10779-L10780) · [Before (L11461-L11468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11461-L11468)

```diff
-         }
- 
-         function sd(mm, Hm, Um) {
-           return (0 | mm) === mm && (0 | Hm) === Hm && (0 | Um) === Um
-         }
-         class pd {
-           constructor(mm, Hm, Um, dm, xm) {
-             this.methods = Hm, this.tables = Um, this.prefabGenerator = dm, this.caveFreeCentre = xm, this.registration = void 0, this.prefabs = void 0, this.isWasteland = void 0, this.prefabs = null === Um.spec.overlays ? null : new ld(mm, Hm, dm), this.isWasteland = Um.spec.JH. … [truncated]
+           specialBlockIds() {
+             return [this.invisibleSolidBlockId, this.emptySpawnerBlockId, this.defaultSpawnerBlockId, ...this.chestToLootChestBlockId.entries().flat()]
```

#### 329. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11470-L11471` → after: `L10782-L10783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10782-L10783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10782-L10783) · [Before (L11470-L11471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11470-L11471)

```diff
-           idNow() {
-             return this.registration.idNow()
+           isLootChest(mm) {
+             return void 0 !== this.chestToLootChestBlockId.reverseGet(mm)
```

#### 330. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11473-L11474` → after: `L10785-L10786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10785-L10786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10785-L10786) · [Before (L11473-L11474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11473-L11474)

```diff
-           get isWhole() {
-             return null !== this.prefabs
+           lootChestData(mm, xm, Qm, am) {
+             return new fQ(0, this.seed, mm, xm, Qm, am, this.nativeLoot).generate()
```

#### 331. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11476` → after: `L10788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10788) · [Before (L11476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11476)

```diff
-           prefabValues(mm, Hm, Um, dm) {
+           getBlockFromPrefabAtPoint(mm, xm, Qm, am, Xm, Om) {
```

#### 332. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11478-L11483` → after: `L10790-L10791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10790-L10791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10790-L10791) · [Before (L11478-L11483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11478-L11483)

```diff
-             return null !== (xm = null === (Am = this.prefabs) || void 0 === Am ? void 0 : Am.columnValues(mm, Hm, Um, dm)) && void 0 !== xm ? xm : null
-           }
-           out() {
-             return this.methods.fillOut()
-           }
-           fill(mm, Hm, Um, dm, xm) {
+             let Ym = this.getPrefabBlock(mm, xm, Qm, am, Xm);
+             if (0 === Ym) return Ym;
```

#### 333. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11485-L11547` → after: `L10793-L10798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10793-L10798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10793-L10798) · [Before (L11485-L11547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11485-L11547)

```diff
-             const Dm = mm.data;
-             if (this.isWasteland || !(Dm instanceof Uint16Array) || 32768 !== Dm.length || 0 !== mm.offset || 1024 !== mm.stride[0] || 32 !== mm.stride[1] || 1 !== mm.stride[2] || !sd(Hm, Um, dm)) return "none";
-             const {
-               methods: Bm
-             } = this, Pm = this.registration.idNow(), Lm = this.caveFreeCentre(Hm, dm);
-             let Fm = Bm.fillChunk(Pm, Hm, Um, dm, Lm);
-             if (Fm === bm.t) {
-               const mm = this.prefabValues(Hm, dm, xm.chunkPrefabs, xm.fixedPointPrefabsForChunk),
-                 Am = function(mm, Hm, Um, dm, xm) {
-                   var Am, Dm;
-                   const {
-                     heightmapVals: Bm,
-                     biomeInfos: Pm,
-                     caveHeightmapVals: Lm,
-                     chunkOres: Fm,
-                     caveDecorations: hm,
- ... (47 more removed lines; see GitHub link above)
+             if (Ym === this.emptySpawnerBlockId && (Ym = null !== (cm = am.spawnerBlockLocationToBlockId.get(mm, xm, Qm)) && void 0 !== cm ? cm : this.defaultSpawnerBlockId), Ym < 0) return Ym;
+             if (Ym = null !== (nm = null === (gm = am.blockIdMapping) || void 0 === gm ? void 0 : gm[Ym]) && void 0 !== nm ? nm : Ym, this.isLootChest(Ym)) {
+               var Km;
+               const Xm = null !== (Km = am.chestLocationToQuality.get(mm, xm, Qm)) && void 0 !== Km ? Km : hQ.DEFAULT_CHEST_QUALITY,
+                 nm = new fQ(Ym, this.seed, mm, xm, Qm, Xm, this.nativeLoot);
+               Om.set(mm, xm, Qm, nm)
```

#### 334. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11549-L11551` → after: `L10800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10800) · [Before (L11549-L11551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11549-L11551)

```diff
-             if (Fm === bm.g) return [];
-             const hm = Fm === bm.k ? "base" : null !== (Am = this.specialBlocksOf(Fm)) && void 0 !== Am ? Am : "none";
-             return "none" !== hm && Dm.set(Bm.fillOut()), hm
+             return Ym
```

#### 335. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11553-L11554` → after: `L10802-L10814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10802-L10814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10802-L10814) · [Before (L11553-L11554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11553-L11554)

```diff
-           specialBlocksOf(mm) {
-             return mm === bm.g ? [] : (mm & bm.i) === bm.p ? this.lootChests(mm >> bm.n) : null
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

#### 336. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11556-L11567` → after: `L10816-L10852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10816-L10852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10816-L10852) · [Before (L11556-L11567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11556-L11567)

```diff
-           lootChests(mm) {
-             if (0 === mm) return [];
-             const Hm = this.methods.fillChests(mm).slice();
-             return Array.from({
-               length: mm
-             }, ((mm, Um) => {
-               const [dm, xm, Am, Dm] = Hm.subarray(4 * Um);
-               return {
-                 pos: [dm, xm, Am],
-                 ...this.prefabGenerator.lootChestData(dm, xm, Am, Dm)
-               }
-             }))
+           getDecodedPrefabSchematic(mm) {
+             const xm = hQ.DECODED_PREFAB_SCHEMATIC_CACHE.get(mm.schematic);
+             if (void 0 !== xm) return xm;
+             const {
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
+ ... (21 more added lines; see GitHub link above)
```

#### 337. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11571-L11599` → after: `L10856-L10858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10856-L10858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10856-L10858) · [Before (L11571-L11599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11571-L11599)

```diff
-         function Md(mm, Hm, Um) {
-           const dm = [];
-           let xm = 0;
-           for (; xm < mm.length;) {
-             if (xm + Qd > mm.length) return null;
-             const Am = Hm.prefabs[mm[xm]],
-               Dm = mm[xm + 6],
-               Bm = mm[xm + 7],
-               Pm = xm + Qd + Dm + Bm;
-             if (void 0 === Am || Dm !== Am.chestLocations.length || Bm !== Am.spawnerBlockLocations.length || Pm > mm.length) return null;
-             const Lm = Am.transformationsEnabled ? Hm.rotationValues[mm[xm + 3]] : 0,
-               Fm = !!Am.transformationsEnabled && Hm.mirrorValues[mm[xm + 4]];
-             if (void 0 === Lm || void 0 === Fm) return null;
-             const hm = [];
-             for (let Hm = 0; Hm < Dm; Hm++) {
-               const Um = Kd(Am.chestLocations[Hm].qualityDistribution, mm[xm + Qd + Hm]);
- ... (13 more removed lines; see GitHub link above)
+         function UQ(mm, xm) {
+           let Qm = xm - mm.anchorX;
+           return null !== mm.xRotationOffset && (Qm = mm.xRotationOffset - Qm), Qm
```

#### 338. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11603-L11604` → after: `L10862-L10863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10862-L10863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10862-L10863) · [Before (L11603-L11604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11603-L11604)

```diff
-           var Um;
-           return null === (Um = mm.distribution[Hm]) || void 0 === Um ? void 0 : Um.value
+           let Qm = xm - mm.anchorZ;
+           return null !== mm.zRotationOffset && (Qm = mm.zRotationOffset - Qm), Qm
```

#### 339. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11606-L11610` → after: `L10865-L10883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10865-L10883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10865-L10883) · [Before (L11606-L11610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11606-L11610)

```diff
-         const Qd = 8,
-           qd = 6;
-         class cd {
-           constructor(mm, Hm, Um, dm, xm, Am) {
-             this.methods = mm, this.terrain = Hm, this.fill = Um, this.parts = dm, this.live = xm, this.prefabGenerator = Am
+ 
+         function wQ(mm, xm, Qm, am, Xm) {
+           let Om = null,
+             nm = null,
+             gm = Xm;
+           switch (am) {
+             case 0:
+               break;
+             case 90:
+               Om = mm.dimensionX - 1, gm = !gm;
+               break;
+             case 180:
+               Om = mm.dimensionX - 1, nm = mm.dimensionZ - 1;
+               break;
+             case 270:
+               nm = mm.dimensionZ - 1, gm = !gm;
+ ... (3 more added lines; see GitHub link above)
```

#### 340. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11612-L11631` → after: `L10885-L10893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10885-L10893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10885-L10893) · [Before (L11612-L11631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11612-L11631)

```diff
-           make(mm, Hm, Um) {
-             if (!sd(mm, Hm, Um)) return null;
-             const {
-               methods: dm,
-               parts: xm
-             } = this, Am = xm.fixedPointPrefabTracker.fixedPointPrefabsForChunk(mm, Um);
-             if (Am.length > bm.v) return null;
-             const Dm = this.fill.idNow();
-             let Bm = dm.makeChunk(this.terrain.idNow(), Dm, mm, Hm, Um, Am, xm.caveFreeCentre(mm, Um));
-             if (Bm === bm.d) {
-               const xm = Md(dm.chunkPrefabs(), this.live, this.prefabGenerator),
-                 Pm = null === xm ? null : this.fill.prefabValues(mm, Um, xm, Am);
-               if (null === Pm) return null;
-               Bm = dm.finishChunk(Dm, mm, Hm, Um, Pm)
-             }
-             const Pm = this.fill.specialBlocksOf(Bm);
- ... (4 more removed lines; see GitHub link above)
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

#### 341. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11634-L11635` → after: `L10896-L10936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10896-L10936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10896-L10936) · [Before (L11634-L11635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11634-L11635)

```diff
-         var vd = Um(66942);
-         let Xd = null;
+ 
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
+           }
+         }
+ 
+         function EQ(mm, xm, Qm) {
+ ... (25 more added lines; see GitHub link above)
```

#### 342. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11637-L11651` → after: `L10938-L11109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10938-L11109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10938-L11109) · [Before (L11637-L11651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11637-L11651)

```diff
-           constructor(mm, Hm, Um, xm, Dm, Bm, Pm, Lm, Fm, am, km) {
-             var Rm, lm, Im, sm, pm, Mm, Km, Qm, qm;
-             if (this.Bb = mm, this.hashChunkContents = Fm, this.YH = km, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0 … [truncated]
-               const mm = Dm ? 1750 : 125;
-               Xd = new hm.e("chunk columns", mm, 4e4)
-             }
-             this.chunkColumnInfos = Xd.partition(), this.cactusIds = new Set([Hm.Cactus.id, Hm["Fat Cactus"].id]), this.caveGenerator = new Nm(xm, mm, Hm, null !== (Rm = null === Pm || void 0 === Pm ? void 0 : Pm.NH.pH) && void 0 !== Rm ? Rm : "Lava");
-             const cm = new cH(Hm, xm, mm, null !== (lm = null === Pm || void 0 === Pm ? void 0 : Pm.gH) && void 0 !== lm ? lm : [...qH, ...null !== (Im = null === Lm || void 0 === Lm ? void 0 : Lm.wH) && void 0 !== Im ? Im : []]),
-               Xm = {
-                 Bb: mm,
-                 blockMetadata: Hm,
-                 worldGenerator: this,
-                 seed: xm,
-                 biomeOpts: {
-                   oreGenerator: cm
+           static initCanopyGenerationSchemaByShape(mm, xm, Qm, am) {
+             return this.initCanopyGenerationSchemaByFunction(Qm, ((Qm, Xm) => {
+               const Om = am === MQ.CIRCLE ? Math.sqrt(Qm * Qm + Xm * Xm) : Math.max(Math.abs(Qm - Xm), Math.abs(Qm + Xm));
+               return Om < mm ? iQ.ALWAYS : Om < xm ? iQ.SOMETIMES : iQ.NEVER
+             }))
+           }
+           static initCanopyGenerationSchemaByFunction(mm, xm) {
+             const Qm = new am.f(2 * mm + 1, [-mm, -mm]);
+             for (let am = -mm; am <= mm; am++)
+               for (let Xm = -mm; Xm <= mm; Xm++) {
+                 const mm = xm(am, Xm);
+                 Qm.set(am, Xm, mm)
+               }
+             return Qm
+           }
+           constructor(mm, xm, Qm, am, Om) {
+ ... (156 more added lines; see GitHub link above)
```

#### 343. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11654-L11683` → after: `L11112-L11121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11112-L11121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11112-L11121) · [Before (L11654-L11683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11654-L11683)

```diff
-               tm = null !== (sm = null === Pm || void 0 === Pm ? void 0 : Pm.JH) && void 0 !== sm ? sm : null,
-               jm = null !== (pm = null === Lm || void 0 === Lm ? void 0 : Lm.buildBiomes) && void 0 !== pm ? pm : null,
-               Zm = null !== tm ? (0, UH.c)(tm, Xm) : null !== jm ? this.buildTerrainBiomes(jm, Xm) : (0, UH.g)(Xm);
-             this.biomeSelector = new UH.b(this, cm, xm, mm, Hm, Zm), this.treeGenerator = new VU(this, this.biomeSelector, mm, xm, Hm), this.fixedPointPrefabTracker = new mH.d(Bm, mm), this.prefabGenerator = new oU({
-               seed: xm,
-               Bb: mm,
-               blockMetadata: Hm,
-               itemMetadata: Um,
-               typeSettings: {
-                 [Am.j.SURFACE]: {
-                   densitySettings: {
-                     [Am.i.MEDIUM]: {
-                       minDistanceBetweenPrefabs: 100
-                     },
-                     [Am.i.HIGH]: {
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
```

#### 344. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11686-L11699` → after: `L11124-L11167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11124-L11167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11124-L11167) · [Before (L11686-L11699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11686-L11699)

```diff
-               prefabSize: this.prefabSize
-             }), this.noWaterHeightmapGenerator = new fU.g((0, fU.k)(xm)), this.heightmapPerturb = new dm.i([{
-               amplitude: 1,
-               frequency: 1 / 14
-             }, {
-               amplitude: 5,
-               frequency: 1 / 65
-             }, {
-               amplitude: 20,
-               frequency: .004
-             }], `${xm}HeightmapPerturb`);
-             let Cm = 0;
-             for (const {
-                 amplitude: dm
+               [pQ.TALL]: {
+                 canopyBottomOffset: -1,
+                 canopyTopOffset: 2,
+                 radius: 2,
+                 canopyLevelToGenerationSchema: {
+                   [lQ.TOP]: WQ.initCanopyGenerationSchemaByShape(.8, 2, 2, MQ.DIAMOND),
+                   [lQ.UPPER_MIDDLE]: WQ.initCanopyGenerationSchemaByShape(1.7, 1.7, 2, MQ.CIRCLE),
+                   [lQ.MIDDLE]: null,
+                   [lQ.LOWER_MIDDLE]: WQ.initCanopyGenerationSchemaByShape(1.7, 2.2, 2, MQ.CIRCLE),
+                   [lQ.BOTTOM]: WQ.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, MQ.CIRCLE)
+                 }
+               },
+               [pQ.FLAT]: {
+                 canopyBottomOffset: 0,
+                 canopyTopOffset: 1,
+                 radius: 3,
+ ... (28 more added lines; see GitHub link above)
```

#### 345. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11711-L11858` → after: `L11170-L11172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11170-L11172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11170-L11172) · [Before (L11711-L11858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11711-L11858)

```diff
-             const nm = (0, bm.bb)((() => Ad(this)), this.caveGenerator.nativeCaves, (() => TH(this)), (() => iH(this)));
-             this.nativeColumnTerrain = null === nm ? null : new Ud(nm, this.terrainParts), this.nativePlacementLive = null !== (Qm = null === nm || void 0 === nm || null === (qm = nm.placement) || void 0 === qm ? void 0 : qm.live) && void 0 !== Qm ? Qm : null, this.chunkFiller.na … [truncated]
-               const dm = (0, bm.eb)(),
-                 xm = null === dm || void 0 === dm ? void 0 : dm.fill;
-               if (!bm.x || void 0 === xm) return null;
-               const Am = mm();
-               return null === Am ? null : new pd(dm, xm, Am, Hm, Um)
-             }((() => function(mm) {
-               const {
-                 biomeSelector: Hm,
-                 chunkFiller: Um,
-                 caveGenerator: dm
-               } = mm;
-               if (mm.Bb !== tH || !CH(Um, OU, ["fillChunk", "fillBaseJs", "addSurfaceBlocks"]) || Um.Bb !== tH || Um.biomeSelector !== Hm || !CH(Hm, UH.b, ["getBiomeFromId"]) || !CH(Um.oreGenerator, cH, ["addOresToChunk"]) || Um.oreGenerator.Bb !== tH) return null;
-               const xm = [];
-               for (const am of Hm.JH) {
- ... (132 more removed lines; see GitHub link above)
+             for (const Xm in this.canopyInfos) {
+               const mm = this.canopyInfos[Xm];
+               if (mm.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${mm.radius} for canopy type "${Xm}" is larger than tree radius ${this.maxTreeRadius}`)
```

#### 346. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11860` → after: `L11174-L11181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11174-L11181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11174-L11181) · [Before (L11860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11860)

```diff
-             return [...Um]
+             let gm = 1e5,
+               cm = 0;
+             for (const Xm of mm.biomeSelector.zx) Xm.biome.treeMinDist && (gm = Math.min(gm, Xm.biome.treeMinDist), cm = Math.max(cm, Xm.biome.treeMinDist));
+             this.treePointGen = new Xm.d("tree", 6, !0, !1, am, 300, Qm, {
+               func: mm => xm.getBiome(mm[0], mm[1]).biome.treeMinDist || cm,
+               min: gm,
+               max: cm
+             }, !1, 2)
```

#### 347. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11862-L11870` → after: `L11183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11183) · [Before (L11862-L11870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11862-L11870)

```diff
-           getPrefabLootChests(mm, Hm, Um, dm, xm) {
-             const Am = new Map;
-             for (const Pm of this.prefabGenerator.getLootPrefabCentres(mm, Hm, Um, dm, this.biomeSelector)) {
-               var Dm;
-               if (void 0 !== xm && Pm.prefab.name !== xm) continue;
-               const mm = `${Math.floor(Pm.x/this.Bb)}|${Math.floor(Pm.z/this.Bb)}`,
-                 Hm = null !== (Dm = Am.get(mm)) && void 0 !== Dm ? Dm : [];
-               Hm.push(Pm), Am.set(mm, Hm)
-             }
+           getTreesForChunk(mm, xm, Qm, am, Xm, gm, Km) {
```

#### 348. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11872-L11888` → after: `L11185-L11208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11185-L11208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11185-L11208) · [Before (L11872-L11888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11872-L11888)

```diff
-             for (const Pm of Am.values()) {
-               const mm = Math.floor(Pm[0].x / this.Bb) * this.Bb,
-                 Hm = Math.floor(Pm[0].z / this.Bb) * this.Bb,
-                 {
-                   mainBiomes: Um,
-                   nearestFixedPrefabInfoForChunk: dm,
-                   heightmapVals: xm,
-                   caveHeightmapVals: Am
-                 } = this.getColumnTerrain(mm, Hm),
-                 Dm = this.prefabGenerator.getPrefabsForChunk(mm, Hm, xm, Um, Am, dm, this.biomeSelector);
-               for (const Lm of Dm) {
-                 if (!Pm.some((mm => mm.x === Lm.centreX && mm.z === Lm.centreZ && mm.prefab === Lm.prefab))) continue;
-                 const mm = null !== Lm.prefab.undergroundYInterval;
-                 for (const {
-                     x: Hm,
-                     y: Um,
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

#### 349. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11890-L11896` → after: `L11210-L11218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11210-L11218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11210-L11218) · [Before (L11890-L11896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11890-L11896)

```diff
-                   of Lm.chestLocationToQuality.entries()) Bm.push({
-                   x: Hm,
-                   y: Um,
-                   z: dm,
-                   underground: mm,
-                   FH: Lm.prefab.name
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

#### 350. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11901-L11937` → after: `L11222-L11229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11222-L11229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11222-L11229) · [Before (L11901-L11937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11901-L11937)

```diff
-           nativeChunk(mm, Hm, Um) {
-             return null === this.nativeChunks || void 0 !== this.chunkColumnInfos.get(mm, Um) ? null : this.nativeChunks.make(mm, Hm, Um)
-           }
-           getChunkInternal(mm, Hm, Um, dm) {
-             return this.chunkFiller.fillChunk(mm, Hm, Um, dm, this.getInfoForChunkColumn(Hm, dm))
-           }
-           getInfoForChunkColumn(mm, Hm) {
-             var Um, dm, xm;
-             if (this.mostRecentlyAccessedChunkColumn && this.mostRecentlyAccessedChunkColumnPos[0] === mm && this.mostRecentlyAccessedChunkColumnPos[1] === Hm) return this.mostRecentlyAccessedChunkColumn;
-             const Am = this.chunkColumnInfos.get(mm, Hm);
-             if (Am) return this.mostRecentlyAccessedChunkColumnPos[0] = mm, this.mostRecentlyAccessedChunkColumnPos[1] = Hm, this.mostRecentlyAccessedChunkColumn = Am, Am;
-             const Dm = this.getColumnTerrain(mm, Hm),
-               {
-                 mainBiomes: Bm,
-                 nearestFixedPrefabInfoForChunk: Pm,
-                 fixedPointPrefabsForChunk: Lm,
- ... (21 more removed lines; see GitHub link above)
+           getRandTreeInfo(mm, xm) {
+             var Qm, am;
+             const Xm = this.treeInfos[xm],
+               Om = null !== (Qm = Xm.minHeight) && void 0 !== Qm ? Qm : this.minTreeHeight,
+               nm = null !== (am = Xm.maxHeight) && void 0 !== am ? am : this.maxTreeHeight;
+             return {
+               height: Math.floor(mm.next() * (nm - Om)) + Om,
+               vineDir: mm.next() < Xm.vineProbability ? Math.floor(4 * mm.next()) : -1
```

#### 351. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11955-L11974` → after: `L11232-L11244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11232-L11244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11232-L11244) · [Before (L11955-L11974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11955-L11974)

```diff
-           getColumnTerrain(mm, Hm) {
-             var Um, xm;
-             return null !== (Um = null === (xm = this.nativeColumnTerrain) || void 0 === xm ? void 0 : xm.make(mm, Hm)) && void 0 !== Um ? Um : function(mm, Hm, Um) {
-               const xm = mm.closestBiomesForChunk(Hm, Um),
-                 {
-                   nearestFixedPrefabInfoForChunk: Dm,
-                   fixedPointPrefabsForChunk: Bm
-                 } = mm.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(Hm, Um),
-                 Pm = mm.heightmapGenerator(xm, Dm, mm.caveFreeCentre(Hm, Um)),
-                 Lm = dm.q.create(mm.Bb, [Hm, Um], Am.e.NumFields, Pm),
-                 Fm = mm.caveGenerator.getCaveHeightmapVals(Hm, Um, Lm),
-                 hm = new GU(xm);
-               return {
-                 mainBiomes: hm,
-                 nearestFixedPrefabInfoForChunk: Dm,
-                 fixedPointPrefabsForChunk: Bm,
- ... (4 more removed lines; see GitHub link above)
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
```

#### 352. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11976` → after: `L11246-L11248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11246-L11248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11246-L11248) · [Before (L11976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11976)

```diff
-             }(this.terrainParts, mm, Hm)
+               const nm = this.addTreeCanopyToChunk(mm, xm, Qm, am, Om, Xm);
+               this.addTreeTrunkToChunk(mm, xm, Qm, am, Om, nm)
+             }
```

#### 353. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11978-L11979` → after: `L11250-L11276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11250-L11276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11250-L11276) · [Before (L11978-L11979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11978-L11979)

```diff
-           getClosestBiomesForChunk(mm, Hm) {
-             return dm.u.create(this.Bb, [mm, Hm], this.biomeSelector)
+           addDeadTreeToChunk(mm, xm, Qm, am, Xm, Om) {
+             const nm = this.deadWoodIds[Math.floor(Om.next() * this.deadWoodIds.length)],
+               {
+                 treeX: gm,
+                 treeZ: cm,
+                 trunkBase: Km,
+                 height: ym
+               } = Xm,
+               em = (Xm, Om, gm) => {
+                 Xm >= xm && Xm < xm + this.vy && Om >= Qm && Om < Qm + this.vy && gm >= am && gm < am + this.vy && mm.set(Xm - xm, Om - Qm, gm - am, nm)
+               };
+             if (Xm.treeType === Ym.m.FallenLog) {
+               if (ym <= 1) return void em(gm, Km, cm);
+               for (let mm = -1; mm < ym - 1; mm++) em(0 === Xm.vineDir ? gm + mm : gm, Km, 0 === Xm.vineDir ? cm : cm + mm);
+               return
+             }
+ ... (11 more added lines; see GitHub link above)
```

#### 354. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11981-L12009` → after: `L11278-L11298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11278-L11298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11278-L11298) · [Before (L11981-L12009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11981-L12009)

```diff
-         }
-       },
-       66942: (mm, Hm, Um) => {
-         Um.d(Hm, {
-           c: () => Dm,
-           d: () => Bm
-         });
-         const dm = 50,
-           xm = {
-             x: 0,
-             z: 0
-           };
- 
-         function Am(mm) {
-           return 1e3 * Math.round((mm - 300) / 1e3) + 300
-         }
- ... (13 more removed lines; see GitHub link above)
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
+ ... (5 more added lines; see GitHub link above)
```

#### 355. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12011-L12015` → after: `L11300-L11312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11300-L11312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11300-L11312) · [Before (L12011-L12015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12011-L12015)

```diff
-           let Lm = xm,
-             Fm = Pm;
-           for (const xm of dm) {
-             const mm = Math.max(Math.abs(xm.x - Dm), Math.abs(xm.z - Bm));
-             mm < Fm && (Lm = xm, Fm = mm)
+           addStandardCanopyToChunk(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, em, Fm, bm, Vm, Dm, um) {
+             for (let Pm = nm; Pm <= gm; Pm++) {
+               const nm = Pm - Xm;
+               for (let Xm = Fm; Xm <= bm; Xm++) {
+                 let gm;
+                 gm = Xm === Vm ? lQ.TOP : Xm === Vm - 1 ? lQ.MIDDLE : lQ.BOTTOM;
+                 const Fm = Dm[gm];
+                 for (let bm = Ym; bm <= cm; bm++) {
+                   const gm = bm - Om;
+                   this.applyCanopyGenerationSchema(mm, xm, Qm, am, Pm, Xm, bm, Km, ym, em, nm, gm, Fm, um)
+                 }
+               }
+             }
```

#### 356. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12017-L12047` → after: `L11314-L11332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11314-L11332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11314-L11332) · [Before (L12017-L12047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12017-L12047)

```diff
-           return Lm
-         }
- 
-         function Bm(mm, Hm, Um) {
-           return null !== mm && Math.abs(Hm - mm.x) < dm && Math.abs(Um - mm.z) < dm
-         }
-       },
-       66831: (mm, Hm, Um) => {
-         Um.d(Hm, {
-           d: () => Am,
-           e: () => Dm,
-           g: () => Bm
-         });
-         var dm = Um(66833),
-           xm = Um(66842);
- 
- ... (15 more removed lines; see GitHub link above)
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

#### 357. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12049-L12052` → after: `L11334-L11346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11334-L11346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11334-L11346) · [Before (L12049-L12052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12049-L12052)

```diff
-           return {
-             seeds: Hm,
-             amplitudes: Um,
-             frequencies: dm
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

#### 358. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12054-L12065` → after: `L11348-L11360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11348-L11360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11348-L11360) · [Before (L12054-L12065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12054-L12065)

```diff
-         }
- 
-         function Bm(mm) {
-           if (mm.constructor !== dm.c || mm.useJitteredGrid || null !== mm.variableDensitySettings || !mm.useKthClosestPoint || "string" !== typeof mm.seed) return null;
-           const Hm = Am(mm.gridSize - (mm.customCellGap || mm.minDist)),
-             Um = Am(mm.gridSize),
-             xm = Am(mm.minDist);
-           return null === Hm || null === Um || null === xm ? null : {
-             seed: mm.seed,
-             gridSize: Um,
-             minDistance: xm,
-             shapeSize: Hm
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

#### 359. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12067-L12096` → after: `L11362-L11401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11362-L11401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11362-L11401) · [Before (L12067-L12096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12067-L12096)

```diff
-         }
-       },
-       66824: (mm, Hm, Um) => {
-         Um.d(Hm, {
-           c: () => Dm,
-           e: () => Lm,
-           g: () => hm,
-           j: () => bm,
-           l: () => am
-         });
-         var dm = Um(66831);
-         const xm = ["dustFlats", "scorchedMesa", "shatteredHighlands", "ruinFields", "saltFlats", "survivorGrove"],
-           Am = ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange Baked Clay", "B … [truncated]
-           Dm = ["deadBush", "rock", "rubble", "dryCactus", "bone", "grass", "tallGrass"],
-           Bm = 65535;
- 
- ... (14 more removed lines; see GitHub link above)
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
+           }
+           addTreeTrunkToChunk(mm, xm, Qm, am, Xm, Om) {
+             const nm = xm + this.vy,
+               gm = Qm + this.vy,
+ ... (24 more added lines; see GitHub link above)
```

#### 360. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12098-L12133` → after: `L11403-L11410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11403-L11410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11403-L11410) · [Before (L12098-L12133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12098-L12133)

```diff
-           return Hm
-         }
- 
-         function hm(mm, Hm) {
-           const Um = xm.indexOf(Hm.look),
-             Am = Fm(Hm.heights),
-             {
-               lowsoilBlockType: Dm,
-               strataDepth: Bm
-             } = mm,
-             Lm = (0, dm.d)(Hm.canyonCut),
-             hm = (0, dm.d)(Hm.outcropChance);
-           return -1 !== Um && null !== Am && null !== Lm && null !== hm && Pm(Dm) && Pm(Bm) ? {
-             look: Um,
-             heights: Am,
-             canyonCut: Lm,
- ... (20 more removed lines; see GitHub link above)
+           getAllBlocksForTree(mm) {
+             const xm = this.vy >> 1,
+               Qm = mm.treeX - xm,
+               am = mm.trunkBase,
+               Xm = mm.treeZ - xm,
+               Om = [],
+               nm = new jQ(Om, Qm, am, Xm);
+             return this.addTreesToChunk(nm, Qm, am, Xm, [mm]), Om
```

#### 361. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12136-L12153` → after: `L11413-L11415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11413-L11415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11413-L11415) · [Before (L12136-L12153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12136-L12153)

```diff
- 
-         function am(mm, Hm) {
-           const Um = Fm([mm.globalHeight, mm.canyon, mm.canyonWarp, mm.canyonMask, mm.patch, mm.fine]),
-             xm = Am.map((mm => {
-               var Um;
-               return null === (Um = Hm[mm]) || void 0 === Um ? void 0 : Um.id
-             }));
-           if (null === (0, dm.d)(mm.salt) || null === Um || !xm.every(Pm)) return null;
-           const [Dm, Bm, Lm, hm, bm, am] = Um;
-           return {
-             salt: 0 | mm.salt,
-             globalHeight: Dm,
-             canyon: Bm,
-             canyonWarp: Lm,
-             canyonMask: hm,
-             patch: bm,
- ... (2 more removed lines; see GitHub link above)
+         class jQ {
+           constructor(mm, xm, Qm, am) {
+             this.treeBlocks = mm, this.startX = xm, this.startY = Qm, this.startZ = am
```

#### 362. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12155-L12209` → after: `L11417-L11423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11417-L11423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11417-L11423) · [Before (L12155-L12209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12155-L12209)

```diff
-         }
-       },
-       66845: (mm, Hm, Um) => {
-         Um.d(Hm, {
-           A: () => hm,
-           E: () => Fm,
-           I: () => Bm,
-           L: () => Pm,
-           O: () => Lm,
-           S: () => Am,
-           T: () => xm,
-           U: () => Dm,
-           V: () => tm,
-           Y: () => nm,
-           _: () => cm,
-           b: () => Qm,
- ... (39 more removed lines; see GitHub link above)
+           set(mm, xm, Qm, am) {
+             this.treeBlocks.push({
+               x: mm + this.startX,
+               y: xm + this.startY,
+               z: Qm + this.startZ,
+               id: am
+             })
```

#### 363. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12212-L12214` → after: `L11426-L11584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11426-L11584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11426-L11584) · [Before (L12212-L12214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12212-L12214)

```diff
- 
-         function Km() {
-           return pm
+         class qQ {
+           constructor(mm, xm, Qm, am, Om, nm, gm, Ym) {
+             this.prefabGenerator = am, this.seed = void 0, this.vy = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.nativeFill = null, this.bedrockId = void 0, … [truncated]
+           }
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
+ ... (143 more added lines; see GitHub link above)
```

#### 364. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12217-L12218` → after: `L11588-L11589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11588-L11589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11588-L11589) · [Before (L12217-L12218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12217-L12218)

```diff
-           constructor(mm, Hm) {
-             this.backend = mm, this.add = Hm, this.id = 0, this.generation = 0, this.register()
+           constructor(mm) {
+             this.closest = mm
```

#### 365. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12220-L12221` → after: `L11591-L11592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11591-L11592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11591-L11592) · [Before (L12220-L12221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12220-L12221)

```diff
-           idNow() {
-             return this.generation !== this.backend.generation.value && this.register(), this.id
+           biome(mm, xm) {
+             return this.closest.getOrGenerate(mm, xm)[0].biome
```

#### 366. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12223-L12225` → after: `L11594-L11598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11594-L11598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11594-L11598) · [Before (L12223-L12225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12223-L12225)

```diff
-           register() {
-             const mm = this.backend.generation.value;
-             this.id = this.add(), this.generation = mm
+           biomeId(mm, xm) {
+             return this.closest.getOrGenerate(mm, xm)[0].biomeId
+           }
+           stoneTypeId(mm, xm) {
+             return this.closest.getOrGenerate(mm, xm)[0].biomeModifiers.stoneTypeId
```

#### 367. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12230` → after: `L11603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11603) · [Before (L12230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12230)

```diff
-             this.backend = mm, this.registration = void 0, this.registration = new Qm(mm, (() => void 0 === xm ? mm.addOctaves(Hm, Um, dm) : mm.addThreshold(Hm, Um, dm, xm.remaining, xm.low, xm.high)))
+             this.native = mm, this.chunkX = xm, this.chunkZ = Qm, this.fixed = am, this.caveFree = Xm, this.columns = []
```

#### 368. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12232-L12233` → after: `L11605-L11612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11605-L11612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11605-L11612) · [Before (L12232-L12233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12232-L12233)

```diff
-           getOctaves(mm, Hm) {
-             return this.backend.octaves(this.registration.idNow(), mm, Hm)
+           get(mm, xm) {
+             const Qm = this.columns[mm] ??= [];
+             let am = Qm[xm];
+             if (void 0 === am) {
+               const Xm = this.native.column(this.chunkX, this.chunkZ, mm, xm, this.fixed, this.caveFree);
+               am = null === Xm ? null : Float64Array.from(Xm), Qm[xm] = am
+             }
+             return am
```

#### 369. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12236-L12254` → after: `L11615-L11616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11615-L11616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11615-L11616) · [Before (L12236-L12254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12236-L12254)

```diff
- 
-         function cm(mm, Hm, Um) {
-           const dm = pm;
-           if (null === dm) return null;
-           const xm = Hm.map(((Hm, Um) => `${mm}${Um}`)),
-             Am = Hm.map((mm => {
-               let {
-                 amplitude: Hm
-               } = mm;
-               return Hm
-             })),
-             Dm = Hm.map((mm => {
-               let {
-                 frequency: Hm
-               } = mm;
-               return Hm
- ... (3 more removed lines; see GitHub link above)
+         const RQ = Om.d.NumFields,
+           HQ = Om.d.NumFields + 1;
```

#### 370. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12257-L12263` → after: `L11619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11619) · [Before (L12257-L12263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12257-L12263)

```diff
-             this.backend = mm, this.registration = void 0, this.registration = new Qm(mm, (() => mm.addCaves(Hm)))
-           }
-           idNow() {
-             return this.registration.idNow()
-           }
-           chunk(mm, Hm, Um) {
-             return this.backend.cavesChunk(this.registration.idNow(), mm, Hm, Um)
+             this.outer = mm, this.makeJs = xm, this.js = null
```

#### 371. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12265-L12266` → after: `L11621-L11624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11621-L11624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11621-L11624) · [Before (L12265-L12266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12265-L12266)

```diff
-           column(mm, Hm, Um, dm) {
-             return this.backend.cavesColumn(this.registration.idNow(), mm, Hm, Um, dm)
+           generateAndSet(mm, xm, Qm) {
+             const am = this.outer.get(mm, xm);
+             if (null === am) return this.js ??= this.makeJs(), void this.js.generateAndSet(mm, xm, Qm);
+             Qm.set(mm, xm, Om.d.GroundHeight, am[Om.d.GroundHeight]), Qm.set(mm, xm, Om.d.WaterHeight, am[Om.d.WaterHeight]), Qm.set(mm, xm, Om.d.CavesAllowedBelowY, am[Om.d.CavesAllowedBelowY]), Qm.set(mm, xm, Om.d.IsLake, am[Om.d.IsLake])
```

#### 372. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12274-L12275` → after: `L11628-L11629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11628-L11629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11628-L11629) · [Before (L12274-L12275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12274-L12275)

```diff
-           constructor(mm, Hm, Um, dm, xm) {
-             this.backend = mm, this.registration = void 0, this.hasSurface = void 0, this.placement = void 0, this.hasSurface = null !== dm, this.placement = xm, this.registration = new Qm(mm, (() => mm.addTerrain(Hm, null === Um ? null : Um.idNow(), dm, null === xm ? null : xm.s … [truncated]
+           constructor(mm, xm, Qm, am, Xm, Om, nm, gm) {
+             this.biomeSelector = mm, this.chunkX = xm, this.chunkZ = Qm, this.vy = am, this.biomeIds = Xm, this.stoneIds = Om, this.outer = nm, this.js = gm
```

#### 373. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12277-L12278` → after: `L11631-L11632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11631-L11632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11631-L11632) · [Before (L12277-L12278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12277-L12278)

```diff
-           idNow() {
-             return this.registration.idNow()
+           inner(mm, xm) {
+             return mm >= this.chunkX && mm < this.chunkX + this.vy && xm >= this.chunkZ && xm < this.chunkZ + this.vy
```

#### 374. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12280-L12281` → after: `L11634-L11637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11634-L11637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11634-L11637) · [Before (L12280-L12281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12280-L12281)

```diff
-           chunk(mm, Hm, Um, dm) {
-             return this.backend.terrainChunk(this.registration.idNow(), mm, Hm, Um, dm)
+           biome(mm, xm) {
+             if (this.inner(mm, xm)) return this.biomeSelector.getBiomeFromId(this.biomeIds.get(mm, xm));
+             const Qm = this.outer.get(mm, xm);
+             return null === Qm ? this.js.getOrGenerate(mm, xm)[0].biome : this.biomeSelector.getBiomeFromId(Qm[RQ])
```

#### 375. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12283-L12284` → after: `L11639-L11642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11639-L11642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11639-L11642) · [Before (L12283-L12284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12283-L12284)

```diff
-           column(mm, Hm, Um, dm, xm, Am) {
-             return this.backend.terrainColumn(this.registration.idNow(), mm, Hm, Um, dm, xm, Am)
+           biomeId(mm, xm) {
+             if (this.inner(mm, xm)) return this.biomeIds.get(mm, xm);
+             const Qm = this.outer.get(mm, xm);
+             return null === Qm ? this.js.getOrGenerate(mm, xm)[0].biomeId : Qm[RQ]
```

#### 376. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12286-L12287` → after: `L11644-L11647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11644-L11647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11644-L11647) · [Before (L12286-L12287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12286-L12287)

```diff
-           surface(mm, Hm, Um) {
-             return this.backend.terrainSurface(this.registration.idNow(), mm, Hm, Um)
+           stoneTypeId(mm, xm) {
+             if (this.inner(mm, xm)) return this.stoneIds.get(mm, xm);
+             const Qm = this.outer.get(mm, xm);
+             return null === Qm ? this.js.getOrGenerate(mm, xm)[0].biomeModifiers.stoneTypeId : Qm[HQ]
```

#### 377. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12299` → after: `L11652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11652) · [Before (L12299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12299)

```diff
-             this.backend = mm, this.registration = void 0, this.registration = new Qm(mm, (() => mm.addLoot(Hm)))
+             this.native = mm, this.parts = xm
```

#### 378. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12301-L12302` → after: `L11654-L11688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11654-L11688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11654-L11688) · [Before (L12301-L12302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12301-L12302)

```diff
-           chest(mm, Hm, Um, dm) {
-             return this.backend.lootChest(this.registration.idNow(), mm, Hm, Um, dm)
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
+ ... (19 more added lines; see GitHub link above)
```

#### 379. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12307-L12310` → after: `L11693-L11695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11693-L11695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11693-L11695) · [Before (L12307-L12310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12307-L12310)

```diff
-           const Hm = pm;
-           if (null === Hm) return null;
-           const Um = mm();
-           return null === Um ? null : new Cm(Hm, Um)
+           for (const xm in mm)
+             if (null === (0, xx.c)(mm[xm])) return null;
+           return mm
```

#### 380. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12312-L12365` → after: `L11697-L11818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11697-L11818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11697-L11818) · [Before (L12312-L12365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12312-L12365)

```diff
-       },
-       66842: (mm, Hm, Um) => {
-         Um.d(Hm, {
-           d: () => gm,
-           h: () => Xm,
-           i: () => qm,
-           m: () => cm,
-           o: () => nm,
-           q: () => Tm,
-           u: () => Cm,
-           x: () => Mm,
-           A: () => pm,
-           E: () => Qm,
-           I: () => lm,
-           L: () => Km,
-           O: () => sm,
- ... (38 more removed lines; see GitHub link above)
+ 
+         function Xa(mm, xm) {
+           if (null === xm && mm.carveGround !== Ex.h.prototype.carveGround) return null;
+           let Qm = null;
+           if (null !== xm) {
+             const am = (0, Zx.j)(mm, xm);
+             Qm = null === am ? null : {
+               kind: "wasteland",
+               tables: am
+             }
+           } else if (mm.getHeightmapVal === Ex.h.prototype.getHeightmapVal) {
+             const xm = (0, xx.f)(mm._heightmapSimplex);
+             Qm = null === xm ? null : {
+               kind: "octaves",
+               octaves: xm
+             }
+ ... (106 more added lines; see GitHub link above)
```

#### 381. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12367-L12374` → after: `L11820-L11841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11820-L11841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11820-L11841) · [Before (L12367-L12374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12367-L12374)

```diff
-             }(mm);
-             this.p = function(mm) {
-               const Hm = new Uint8Array(256);
-               for (let Um = 0; Um < 256; Um++) Hm[Um] = Um;
-               for (let Um = 0; Um < 255; Um++) {
-                 const dm = Um + ~~(mm() * (256 - Um)),
-                   xm = Hm[Um];
-                 Hm[Um] = Hm[dm], Hm[dm] = xm
+             }(am),
+             Vm = function(mm) {
+               const xm = (0, xx.i)(mm.pointGenerator),
+                 Qm = (0, xx.f)(mm.lakeRadiusNoiseModifier),
+                 am = aa({
+                   minRadius: mm.minRadius,
+                   maxRadius: mm.maxRadius,
+                   minGapFromHydrologyWater: mm.minGapFromHydrologyWater,
+                   needOutsideWaterDist: mm.needOutsideWaterDist,
+                   lakeRadiusNoiseAmplitude: mm.lakeRadiusNoiseAmplitude
+                 });
+               if (mm.constructor !== px || null === xm || null === Qm || "string" !== typeof mm.seed || null === am) return null;
+               const {
+                 lakeRadiusNoiseAmplitude: Xm,
+                 ...Om
+               } = am;
+ ... (6 more added lines; see GitHub link above)
```

#### 382. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12376-L12415` → after: `L11843-L11859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11843-L11859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11843-L11859) · [Before (L12376-L12415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12376-L12415)

```diff
-               return Hm
-             }(Hm), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
-             for (let Um = 0; Um < 512; Um++) this.perm[Um] = this.p[255 & Um], this.permMod12[Um] = this.perm[Um] % 12
-           }
-           noise2D(mm, Hm) {
-             const Um = this.permMod12,
-               dm = this.perm;
-             let xm = 0,
-               Bm = 0,
-               Pm = 0;
-             const Lm = (mm + Hm) * Am,
-               Fm = Math.floor(mm + Lm),
-               bm = Math.floor(Hm + Lm),
-               am = (Fm + bm) * Dm,
-               km = mm - (Fm - am),
-               Rm = Hm - (bm - am);
- ... (24 more removed lines; see GitHub link above)
+             }(am.scatteredLakes),
+             Dm = (0, xx.c)(xm.biomesTotalFrequency),
+             um = (0, xx.c)(xm.biomeOffsetBound);
+           return null === Km || null === ym || null === em || null === Fm || null === bm || null === Vm || null === Dm || null === um || null !== gm && null === cm ? null : {
+             seed: xm.seed,
+             zx: Om,
+             entries: nm,
+             biomesTotalFrequency: Dm,
+             biomePoints: Km,
+             biomeOffset: ym,
+             biomeOffsetBound: um,
+             globalOffset: em,
+             perturb: Fm,
+             ox: Boolean(am.ox),
+             water: bm,
+             scatteredLakes: Vm,
+ ... (1 more added lines; see GitHub link above)
```

#### 383. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12417-L12447` → after: `L11861-L11902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11861-L11902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11861-L11902) · [Before (L12417-L12447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12417-L12447)

```diff
-           noise3D(mm, Hm, Um) {
-             const dm = this.permMod12,
-               xm = this.perm;
-             let Am, Dm, Lm, Fm;
-             const bm = (mm + Hm + Um) * Bm,
-               am = Math.floor(mm + bm),
-               km = Math.floor(Hm + bm),
-               Rm = Math.floor(Um + bm),
-               lm = (am + km + Rm) * Pm,
-               Im = mm - (am - lm),
-               Nm = Hm - (km - lm),
-               sm = Um - (Rm - lm);
-             let pm, Mm, Km, Qm, qm, cm;
-             Im >= Nm ? Nm >= sm ? (pm = 1, Mm = 0, Km = 0, Qm = 1, qm = 1, cm = 0) : Im >= sm ? (pm = 1, Mm = 0, Km = 0, Qm = 1, qm = 0, cm = 1) : (pm = 0, Mm = 0, Km = 1, Qm = 1, qm = 0, cm = 1) : Nm < sm ? (pm = 0, Mm = 0, Km = 1, Qm = 0, qm = 1, cm = 1) : Im < sm ? (pm = 0, Mm … [truncated]
-             const Xm = Im - pm + Pm,
-               tm = Nm - Mm + Pm,
- ... (15 more removed lines; see GitHub link above)
+         }
+         const na = ["Vines|meta|rot4", "Vines", "Vines|meta|rot2", "Vines|meta|rot3"],
+           ga = ["addTreesToChunk", "addDeadTreeToChunk", "addTreeCanopyToChunk", "addTreeTrunkToChunk", "addStandardCanopyToChunk", "addFrilledCanopyToChunk", "addTallOrDroopyCanopyToChunk", "addFlatCanopyToChunk", "applyCanopyGenerationSchema"];
+ 
+         function Ya(mm) {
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
+ ... (26 more added lines; see GitHub link above)
```

#### 384. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12449-L12453` → after: `L11904-L11921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11904-L11921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11904-L11921) · [Before (L12449-L12453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12449-L12453)

```diff
-             let rm = .6 - Xm * Xm - tm * tm - jm * jm;
-             if (rm < 0) Dm = 0;
-             else {
-               const mm = 3 * dm[um + pm + xm[Tm + Mm + xm[em + Km]]];
-               rm *= rm, Dm = rm * rm * (hm[mm] * Xm + hm[mm + 1] * tm + hm[mm + 2] * jm)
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

#### 385. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12455-L12459` → after: `L11923-L11927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11923-L11927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11923-L11927) · [Before (L12455-L12459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12455-L12459)

```diff
-             let gm = .6 - Zm * Zm - Cm * Cm - nm * nm;
-             if (gm < 0) Lm = 0;
-             else {
-               const mm = 3 * dm[um + Qm + xm[Tm + qm + xm[em + cm]]];
-               gm *= gm, Lm = gm * gm * (hm[mm] * Zm + hm[mm + 1] * Cm + hm[mm + 2] * nm)
+             const Om = [];
+             for (const nm of na) {
+               const mm = xm.blockMetadata[nm];
+               if (void 0 === mm || null === mm) return null;
+               Om.push(sx(mm.id))
```

#### 386. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12461-L12465` → after: `L11929-L11936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11929-L11936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11929-L11936) · [Before (L12461-L12465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12461-L12465)

```diff
-             let ym = .6 - om * om - zm * zm - Jm * Jm;
-             if (ym < 0) Fm = 0;
-             else {
-               const mm = 3 * dm[um + 1 + xm[Tm + 1 + xm[em + 1]]];
-               ym *= ym, Fm = ym * ym * (hm[mm] * om + hm[mm + 1] * zm + hm[mm + 2] * Jm)
+             return {
+               maxHeight: mm.maxTreeHeight,
+               types: Xm,
+               canopies: Qm,
+               dead: Ym.m.Dead,
+               fallenLog: Ym.m.FallenLog,
+               deadWoods: xm.deadWoodIds.map(sx),
+               vines: Om
```

#### 387. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12467` → after: `L11938-L11999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11938-L11999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11938-L11999) · [Before (L12467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12467)

```diff
-             return 32 * (Am + Dm + Lm + Fm)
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

#### 388. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12469-L12523` → after: `L12001-L12007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12001-L12007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12001-L12007) · [Before (L12469-L12523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12469-L12523)

```diff
-           noise4D(mm, Hm, Um, dm) {
-             const xm = this.perm;
-             let Am, Dm, Bm, Pm, hm;
-             const am = (mm + Hm + Um + dm) * Lm,
-               km = Math.floor(mm + am),
-               Rm = Math.floor(Hm + am),
-               lm = Math.floor(Um + am),
-               Im = Math.floor(dm + am),
-               Nm = (km + Rm + lm + Im) * Fm,
-               sm = mm - (km - Nm),
-               pm = Hm - (Rm - Nm),
-               Mm = Um - (lm - Nm),
-               Km = dm - (Im - Nm);
-             let Qm = 0,
-               qm = 0,
-               cm = 0,
- ... (39 more removed lines; see GitHub link above)
+           lookIndex(mm, xm) {
+             if (null === this.shared) {
+               const mm = Uint16Array.from(this.prefabGenerator.specialBlockIds());
+               this.shared = {
+                 special: mm,
+                 looks: Fa(this.backend, mm)
+               }
```

#### 389. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12525-L12529` → after: `L12009-L12023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12009-L12023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12009-L12023) · [Before (L12525-L12529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12525-L12529)

```diff
-             let LH = .6 - rm * rm - gm * gm - ym * ym - Em * Em;
-             if (LH < 0) Dm = 0;
-             else {
-               const mm = xm[xH + tm + xm[AH + jm + xm[DH + Zm + xm[BH + Cm]]]] % 32 * 4;
-               LH *= LH, Dm = LH * LH * (bm[mm] * rm + bm[mm + 1] * gm + bm[mm + 2] * ym + bm[mm + 3] * Em)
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

#### 390. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12531-L12535` → after: `L12025-L12054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12025-L12054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12025-L12054) · [Before (L12531-L12535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12531-L12535)

```diff
-             let FH = .6 - Vm * Vm - Wm * Wm - Om * Om - fm * fm;
-             if (FH < 0) Bm = 0;
-             else {
-               const mm = xm[xH + nm + xm[AH + om + xm[DH + zm + xm[BH + Jm]]]] % 32 * 4;
-               FH *= FH, Bm = FH * FH * (bm[mm] * Vm + bm[mm + 1] * Wm + bm[mm + 2] * Om + bm[mm + 3] * fm)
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

#### 391. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12537-L12541` → after: `L12056-L12068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12056-L12068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12056-L12068) · [Before (L12537-L12541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12537-L12541)

```diff
-             let hH = .6 - Gm * Gm - wm * wm - Ym * Ym - im * im;
-             if (hH < 0) Pm = 0;
-             else {
-               const mm = xm[xH + um + xm[AH + Tm + xm[DH + em + xm[BH + Sm]]]] % 32 * 4;
-               hH *= hH, Pm = hH * hH * (bm[mm] * Gm + bm[mm + 1] * wm + bm[mm + 2] * Ym + bm[mm + 3] * im)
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

#### 392. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12543-L12547` → after: `L12070-L12191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12070-L12191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12070-L12191) · [Before (L12543-L12547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12543-L12547)

```diff
-             let bH = .6 - mH * mH - HH * HH - UH * UH - dH * dH;
-             if (bH < 0) hm = 0;
-             else {
-               const mm = xm[xH + 1 + xm[AH + 1 + xm[DH + 1 + xm[BH + 1]]]] % 32 * 4;
-               bH *= bH, hm = bH * bH * (bm[mm] * mH + bm[mm + 1] * HH + bm[mm + 2] * UH + bm[mm + 3] * dH)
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

#### 393. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12549` → after: `L12193-L12195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12193-L12195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12193-L12195) · [Before (L12549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12549)

```diff
-             return 27 * (Am + Dm + Bm + Pm + hm)
+             if (Km === em.g) return [];
+             const ym = Km === em.l ? "base" : null !== (Om = this.specialBlocksOf(Km)) && void 0 !== Om ? Om : "none";
+             return "none" !== ym && nm.set(gm.fillOut()), ym
```

#### 394. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12551-L12584` → after: `L12197-L12198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12197-L12198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12197-L12198) · [Before (L12551-L12584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12551-L12584)

```diff
-         };
-         var km = Um(66817),
-           Rm = Um(66845);
- 
-         function lm(mm, Hm, Um) {
-           return Math.abs(mm[0] - Hm) + Math.abs(mm[1] - Um)
-         }
- 
-         function Im(mm, Hm) {
-           const Um = mm[0] - Hm[0],
-             dm = mm[1] - Hm[1];
-           return Um * Um + dm * dm
-         }
- 
-         function Nm(mm, Hm, Um) {
-           const dm = mm[0] - Hm,
- ... (18 more removed lines; see GitHub link above)
+           specialBlocksOf(mm) {
+             return mm === em.g ? [] : (mm & em.i) === em.r ? this.lootChests(mm >> em.o) : null
```

#### 395. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12586-L12598` → after: `L12200-L12211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12200-L12211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12200-L12211) · [Before (L12586-L12598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12586-L12598)

```diff
-         }
- 
-         function Mm(mm, Hm, Um) {
-           const dm = Im(Hm, Um),
-             xm = ((mm[0] - Hm[0]) * (Um[0] - Hm[0]) + (mm[1] - Hm[1]) * (Um[1] - Hm[1])) / dm;
-           return sm(mm, Hm[0] + xm * (Um[0] - Hm[0]), Hm[1] + xm * (Um[1] - Hm[1]))
-         }
- 
-         function Km(mm) {
-           if (Math.abs(mm[0]) < 1e-4) mm[0] = 0, mm[1] = 1;
-           else {
-             const Hm = Math.sqrt(mm[0] * mm[0] + mm[1] * mm[1]);
-             mm[0] = mm[0] / Hm, mm[1] = mm[1] / Hm
+           lootChests(mm) {
+             if (0 === mm) return [];
+             const xm = this.methods.fillChests(mm).slice();
+             return Array.from({
+               length: mm
+             }, ((mm, Qm) => {
+               const [am, Xm, Om, nm] = xm.subarray(4 * Qm);
+               return {
+                 pos: [am, Xm, Om],
+                 ...this.prefabGenerator.lootChestData(am, Xm, Om, nm)
+               }
+             }))
```

#### 396. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12602` → after: `L12215-L12216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12215-L12216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12215-L12216) · [Before (L12602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12602)

```diff
-         function Qm(mm) {
+         function ta(mm, xm, Qm) {
+           const am = [];
```

#### 397. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12604-L12605` → after: `L12218-L12232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12218-L12232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12218-L12232) · [Before (L12604-L12605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12604-L12605)

```diff
-           for (const {
-               amplitude: Um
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
+               ym.push(Qm)
```

#### 398. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12607` → after: `L12234-L12242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12234-L12242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12234-L12242) · [Before (L12607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12607)

```diff
-             of mm.customOctaves) Hm += Um;
+             const em = [];
+             for (let xm = 0; xm < gm; xm++) {
+               const Qm = Ja(Om.spawnerBlockLocations[xm].mobTypeDistribution, mm[Xm + Aa + nm + xm]);
+               if (void 0 === Qm) return null;
+               em.push(Qm)
+             }
+             const Fm = wQ(Om, mm[Xm + 1], mm[Xm + 2], cm, Km);
+             am.push(Qm.prefabAtPoint(Fm, cm, Km, mm[Xm + 5], ym, em)), Xm = Ym
+           }
```

#### 399. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12611-L12621` → after: `L12253-L12254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12253-L12254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12253-L12254) · [Before (L12611-L12621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12611-L12621)

```diff
-           constructor(mm, Hm) {
-             if (this.customOctaves = void 0, this._simplexes = [], this.native = void 0, this.seed = void 0, console.assert(void 0 !== Hm, "Seed must be defined"), this.customOctaves = mm, this.seed = Hm, this.native = (0, Rm._)(Hm, mm), null === this.native)
-               for (let Um = 0; Um < mm.length; Um++) this._simplexes.push(new am(`${Hm}${Um}`))
-           }
-           maxMagnitude() {
-             let mm = 1;
-             for (const {
-                 amplitude: Hm
-               }
-               of this.customOctaves) mm += Math.abs(Hm);
-             return mm
+           constructor(mm, xm, Qm, am, Xm, Om) {
+             this.methods = mm, this.terrain = xm, this.fill = Qm, this.parts = am, this.live = Xm, this.prefabGenerator = Om
```

#### 400. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12623-L12631` → after: `L12256-L12274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12256-L12274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12256-L12274) · [Before (L12623-L12631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12623-L12631)

```diff
-           getOctaves(mm, Hm) {
-             if (null !== this.native) return this.native.getOctaves(mm, Hm);
-             let Um = 0;
-             for (let dm = 0; dm < this.customOctaves.length; dm++) {
-               const {
-                 amplitude: xm,
-                 frequency: Am
-               } = this.customOctaves[dm];
-               Um += this._simplexes[dm].noise2D(mm * Am, Hm * Am) * xm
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
+             }
+             const Ym = this.fill.specialBlocksOf(gm);
+ ... (3 more added lines; see GitHub link above)
```

#### 401. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12637-L12638` → after: `L12281-L12340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12281-L12340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12281-L12340) · [Before (L12637-L12638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12637-L12638)

```diff
-           constructor(mm, Hm, Um) {
-             this.customOctaves = void 0, this._simplexes = [], this.remainingAmplitudes = void 0, this.threshold = void 0, this.native = void 0, console.assert(void 0 !== Um, "Seed must be defined"), this.customOctaves = mm, this.threshold = Hm, this.remainingAmplitudes = new Arr … [truncated]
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
+ ... (44 more added lines; see GitHub link above)
```

#### 402. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12640-L12646` → after: `L12342-L12427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12342-L12427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12342-L12427) · [Before (L12640-L12646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12640-L12646)

```diff
-             for (let xm = this.remainingAmplitudes.length - 1; xm >= 0; xm--) dm += this.customOctaves[xm].amplitude, this.remainingAmplitudes[xm] = dm;
-             if (this.native = (0, Rm._)(Um, mm, {
-                 remaining: this.remainingAmplitudes,
-                 low: Hm.low,
-                 high: Hm.high
-               }), null === this.native)
-               for (let xm = 0; xm < mm.length; xm++) this._simplexes.push(new am(`${Um}${xm}`))
+             for (const {
+                 amplitude: am
+               }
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
+ ... (70 more added lines; see GitHub link above)
```

#### 403. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12648-L12652` → after: `L12429-L12434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12429-L12434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12429-L12434) · [Before (L12648-L12652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12648-L12652)

```diff
-           getOctaves(mm, Hm) {
-             if (null !== this.native) return this.native.getOctaves(mm, Hm);
-             let Um = 0;
-             for (let dm = 0; dm < this.customOctaves.length; dm++) {
-               if (Um - this.remainingAmplitudes[dm] > this.threshold.high || Um + this.remainingAmplitudes[dm] < this.threshold.low) return km.d;
+           setCaveFreeStarts(mm) {
+             this.KQ = mm, this.mostRecentlyAccessedChunkColumn = null, this.chunkColumnInfos = Sa.partition()
+           }
+           getChunk(mm, xm, Qm, am) {
+             try {
+               var Xm;
```

#### 404. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12654-L12657` → after: `L12436-L12447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12436-L12447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12436-L12447) · [Before (L12654-L12657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12654-L12657)

```diff
-                 amplitude: xm,
-                 frequency: Am
-               } = this.customOctaves[dm];
-               Um += this._simplexes[dm].noise2D(mm * Am, Hm * Am) * xm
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

#### 405. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12713-L12714` → after: `L12450-L12451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12450-L12451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12450-L12451) · [Before (L12713-L12714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12713-L12714)

```diff
-           get(mm, Hm, Um) {
-             return this.array.get(mm - this.chunkBottomLeft[0], Hm - this.chunkBottomLeft[1], Um)
+           getDistToLakeEdge(mm, xm, Qm) {
+             return this.waterBodyGenerator.getDistToScatteredLakeEdge(mm, xm, Qm)
```

#### 406. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12716-L12717` → after: `L12453-L12458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12453-L12458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12453-L12458) · [Before (L12716-L12717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12716-L12717)

```diff
-           int16DataAt(mm, Hm) {
-             return this.chunkBottomLeft[0] === mm && this.chunkBottomLeft[1] === Hm ? this.array.data : null
+           getOresForChunkColumn(mm, xm) {
+             const Qm = this.vy,
+               am = Math.floor(mm / Qm) * Qm,
+               Xm = Math.floor(xm / Qm) * Qm,
+               Om = Math.floor(Qm / 2);
+             return this.getClosestBiomesForChunk(am, Xm).getOrGenerate(am + Om, Xm + Om)[0].biome.oreGenerator.getOreBlocksForChunk(am, Xm)
```

#### 407. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12719-L12726` → after: `L12460-L12487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12460-L12487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12460-L12487) · [Before (L12719-L12726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12719-L12726)

```diff
-         }
-         class Zm {
-           constructor(mm, Hm) {
-             let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             this.chunkBottomLeft = Hm, this.needOutsideChunkDist = Um, this.chunkTopRight = void 0, this.array = void 0;
-             const dm = mm + 2 * Um,
-               Am = new Array(dm * dm);
-             this.chunkTopRight = [this.chunkBottomLeft[0] + mm - 1, this.chunkBottomLeft[1] + mm - 1], this.array = xm()(Am, [dm, dm])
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

#### 408. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12728-L12729` → after: `L12489-L12504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12489-L12504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12489-L12504) · [Before (L12728-L12729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12728-L12729)

```diff
-           isInBounds(mm, Hm) {
-             return mm >= this.chunkBottomLeft[0] && mm <= this.chunkTopRight[0] && Hm >= this.chunkBottomLeft[1] && Hm <= this.chunkTopRight[1]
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

#### 409. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12731-L12732` → after: `L12506-L12543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12506-L12543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12506-L12543) · [Before (L12731-L12732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12731-L12732)

```diff
-           set(mm, Hm, Um) {
-             this.array.set(mm - this.chunkBottomLeft[0] + this.needOutsideChunkDist, Hm - this.chunkBottomLeft[1] + this.needOutsideChunkDist, Um)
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

#### 410. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12734-L12735` → after: `L12545-L12546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12545-L12546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12545-L12546) · [Before (L12734-L12735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12734-L12735)

```diff
-           get(mm, Hm) {
-             return this.array.get(mm - this.chunkBottomLeft[0] + this.needOutsideChunkDist, Hm - this.chunkBottomLeft[1] + this.needOutsideChunkDist)
+           nativeChunk(mm, xm, Qm) {
+             return null === this.nativeChunks || void 0 !== this.chunkColumnInfos.get(mm, Qm) ? null : this.nativeChunks.make(mm, xm, Qm)
```

#### 411. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12737-L12740` → after: `L12548-L12549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12548-L12549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12548-L12549) · [Before (L12737-L12740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12737-L12740)

```diff
-         }
-         class Cm {
-           constructor(mm, Hm) {
-             this.innerContiguousArray = mm, this.generator = Hm, this.outerSparseArray = []
+           getChunkInternal(mm, xm, Qm, am) {
+             return this.chunkFiller.fillChunk(mm, xm, Qm, am, this.getInfoForChunkColumn(xm, am))
```

#### 412. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12742-L12749` → after: `L12551-L12597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12551-L12597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12551-L12597) · [Before (L12742-L12749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12742-L12749)

```diff
-           static create(mm, Hm, Um) {
-             const dm = new Zm(mm, Hm);
-             for (let xm = Hm[0]; xm < Hm[0] + mm; xm++)
-               for (let Am = Hm[1]; Am < Hm[1] + mm; Am++) {
-                 const mm = Um.generate(xm, Am);
-                 dm.set(xm, Am, mm)
-               }
-             return new Cm(dm, Um)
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

#### 413. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12751-L12755` → after: `L12599-L12623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12599-L12623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12599-L12623) · [Before (L12751-L12755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12751-L12755)

```diff
-           getOrGenerate(mm, Hm) {
-             var Um;
-             if (this.innerContiguousArray.isInBounds(mm, Hm)) return this.innerContiguousArray.get(mm, Hm);
-             let dm = null === (Um = this.outerSparseArray[mm]) || void 0 === Um ? void 0 : Um[Hm];
-             return void 0 !== dm || (dm = this.generator.generate(mm, Hm), this.outerSparseArray[mm] || (this.outerSparseArray[mm] = []), this.outerSparseArray[mm][Hm] = dm), dm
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
+ ... (9 more added lines; see GitHub link above)
```

#### 414. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12758-L12760` → after: `L12626-L12653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12626-L12653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12626-L12653) · [Before (L12758-L12760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12758-L12760)

```diff
-         class nm {
-           constructor(mm) {
-             this.generator = mm, this.cache = new Map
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

#### 415. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12762-L12769` → after: `L12655-L12659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12655-L12659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12655-L12659) · [Before (L12762-L12769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12762-L12769)

```diff
-           getOrGenerate(mm, Hm) {
-             let Um = this.cache.get(mm);
-             if (void 0 !== Um) {
-               const mm = Um.get(Hm);
-               if (void 0 !== mm) return mm
-             } else Um = new Map, this.cache.set(mm, Um);
-             const dm = this.generator.generate(mm, Hm);
-             return Um.set(Hm, dm), dm
+           let cm = Xm,
+             Km = Ym;
+           for (const Xm of am) {
+             const mm = Math.max(Math.abs(Xm.x - nm), Math.abs(Xm.z - gm));
+             mm < Km && (cm = Xm, Km = mm)
```

#### 416. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12772-L12783` → after: `L12663-L12691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12663-L12691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12663-L12691) · [Before (L12772-L12783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12772-L12783)

```diff
-         class om {
-           constructor() {
-             this.columns = [], this.lastX = NaN, this.lastZ = NaN, this.lastColumn = void 0
-           }
-           get(mm, Hm) {
-             if (mm !== this.lastX || Hm !== this.lastZ) {
-               var Um;
-               const dm = null === (Um = this.columns[mm]) || void 0 === Um ? void 0 : Um[Hm];
-               if (void 0 === dm) return;
-               this.keep(mm, Hm, dm)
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

#### 417. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12785-L12786` → after: `L12693-L12696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12693-L12696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12693-L12696) · [Before (L12785-L12786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12785-L12786)

```diff
-           getOrCreate(mm, Hm) {
-             return mm === this.lastX && Hm === this.lastZ || this.keep(mm, Hm, (this.columns[mm] ??= [])[Hm] ??= []), this.lastColumn
+           return {
+             seeds: xm,
+             amplitudes: Qm,
+             frequencies: am
```

#### 418. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12788-L12789` → after: `L12698-L12709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12698-L12709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12698-L12709) · [Before (L12788-L12789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12788-L12789)

```diff
-           keep(mm, Hm, Um) {
-             this.lastX = mm, this.lastZ = Hm, this.lastColumn = Um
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

#### 419. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12792-L12794` → after: `L12712-L12740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12712-L12740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12712-L12740) · [Before (L12792-L12794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12792-L12794)

```diff
-         class zm {
-           constructor() {
-             this.columns = new om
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

#### 420. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12796` → after: `L12742-L12770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12742-L12770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12742-L12770) · [Before (L12796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12796)

```diff
-           get(mm, Hm, Um) {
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

#### 421. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12798-L12801` → after: `L12772-L12777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12772-L12777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12772-L12777) · [Before (L12798-L12801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12798-L12801)

```diff
-             return null === (dm = this.columns.get(mm, Hm)) || void 0 === dm ? void 0 : dm[Um]
-           }
-           set(mm, Hm, Um, dm) {
-             this.columns.getOrCreate(mm, Hm)[Um] = dm
+             return null !== (xm = Qm[mm]) && void 0 !== xm ? xm : 0
+           }));
+           return [xm, Xm, ...Om].map(am.c).includes(null) ? null : {
+             salt: 0 | xm,
+             chances: Om,
+             outcropChance: Xm
```

#### 422. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12804-L12812` → after: `L12780-L12797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12780-L12797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12780-L12797) · [Before (L12804-L12812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12804-L12812)

```diff
-         class Jm {
-           constructor(mm, Hm) {
-             this.outerSparseArray = mm, this.innerContiguousArray = Hm
-           }
-           get(mm, Hm, Um) {
-             if (this.innerContiguousArray.isInBounds(mm, Hm)) return this.innerContiguousArray.get(mm, Hm, Um);
-             const dm = this.outerSparseArray.get(mm, Hm, Um);
-             if (void 0 === dm) throw new Error(`Number not found for x=${mm}, z=${Hm}, thirdIndex=${Um}`);
-             return dm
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

#### 423. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12814-L12815` → after: `L12799-L12853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12799-L12853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12799-L12853) · [Before (L12814-L12815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12814-L12815)

```diff
-           int16DataAt(mm, Hm) {
-             return this.innerContiguousArray.int16DataAt(mm, Hm)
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

#### 424. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12818-L12820` → after: `L12856-L12859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12856-L12859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12856-L12859) · [Before (L12818-L12820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12818-L12820)

```diff
-         const um = new class {
-           get(mm, Hm, Um) {}
-         };
+ 
+         function Zm() {
+           return Jm
+         }
```

#### 425. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12822-L12832` → after: `L12861-L12862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12861-L12862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12861-L12862) · [Before (L12822-L12832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12822-L12832)

```diff
-           constructor(mm, Hm) {
-             this.innerContiguousArray = mm, this.generator = Hm, this.outerSparseArray = new zm
-           }
-           static create(mm, Hm, Um, dm) {
-             const xm = new jm(mm, Hm, Um);
-             for (let Am = Hm[0]; Am < Hm[0] + mm; Am++)
-               for (let Um = Hm[1]; Um < Hm[1] + mm; Um++) dm.generateAndSet(Am, Um, xm);
-             return new Tm(xm, dm)
-           }
-           static fromInner(mm, Hm, Um, dm, xm) {
-             return new Tm(new jm(Hm, Um, dm, mm), xm)
+           constructor(mm, xm) {
+             this.backend = mm, this.add = xm, this.id = 0, this.generation = 0, this.register()
```

#### 426. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12834-L12840` → after: `L12864-L12865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12864-L12865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12864-L12865) · [Before (L12834-L12840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12834-L12840)

```diff
-           getOrGenerate(mm, Hm, Um) {
-             if (this.innerContiguousArray.isInBounds(mm, Hm)) return this.innerContiguousArray.get(mm, Hm, Um);
-             {
-               const dm = this.outerSparseArray.get(mm, Hm, Um);
-               if (void 0 !== dm) return dm
-             }
-             return this.generator.generateAndSet(mm, Hm, this.outerSparseArray), this.outerSparseArray.get(mm, Hm, Um)
+           idNow() {
+             return this.generation !== this.backend.generation.value && this.register(), this.id
```

#### 427. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12842-L12843` → after: `L12867-L12869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12867-L12869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12867-L12869) · [Before (L12842-L12843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12842-L12843)

```diff
-           viewJustInnerChunk() {
-             return new Jm(um, this.innerContiguousArray)
+           register() {
+             const mm = this.backend.generation.value;
+             this.id = this.add(), this.generation = mm
```

#### 428. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12847-L12852` → after: `L12873-L12874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12873-L12874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12873-L12874) · [Before (L12847-L12852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12847-L12852)

```diff
-           constructor() {
-             this.columns = new om
-           }
-           get(mm, Hm, Um, dm) {
-             var xm, Am;
-             return null === (xm = this.columns.get(mm, Hm)) || void 0 === xm || null === (Am = xm[Um]) || void 0 === Am ? void 0 : Am[dm]
+           constructor(mm, xm, Qm, am, Xm) {
+             this.backend = mm, this.registration = void 0, this.registration = new km(mm, (() => void 0 === Xm ? mm.addOctaves(xm, Qm, am) : mm.addThreshold(xm, Qm, am, Xm.remaining, Xm.low, Xm.high)))
```

#### 429. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12854-L12856` → after: `L12876-L12877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12876-L12877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12876-L12877) · [Before (L12854-L12856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12854-L12856)

```diff
-           set(mm, Hm, Um, dm, xm) {
-             const Am = this.columns.getOrCreate(mm, Hm);
-             Am[Um] || (Am[Um] = []), Am[Um][dm] = xm
+           getOctaves(mm, xm) {
+             return this.backend.octaves(this.registration.idNow(), mm, xm)
```

#### 430. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12861` → after: `L12901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12901) · [Before (L12861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12861)

```diff
-             this.outerSparseArray = mm, this.innerContiguousArray = Hm
+             this.backend = mm, this.registration = void 0, this.registration = new km(mm, (() => mm.addCaves(xm)))
```

#### 431. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12863-L12867` → after: `L12903-L12904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12903-L12904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12903-L12904) · [Before (L12863-L12867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12863-L12867)

```diff
-           get(mm, Hm, Um, dm) {
-             if (this.innerContiguousArray.isInBounds(mm, Hm)) return this.innerContiguousArray.get(mm, Hm, Um, dm);
-             const xm = this.outerSparseArray.get(mm, Hm, Um, dm);
-             if (void 0 === xm) throw new Error(`Number not found for x=${mm}, z=${Hm}, thirdIndex=${Um}, fourthIndex=${dm}`);
-             return xm
+           idNow() {
+             return this.registration.idNow()
```

#### 432. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12869-L12870` → after: `L12906-L12910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12906-L12910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12906-L12910) · [Before (L12869-L12870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12869-L12870)

```diff
-           int16DataAt(mm, Hm) {
-             return this.innerContiguousArray.int16DataAt(mm, Hm)
+           chunk(mm, xm, Qm) {
+             return this.backend.cavesChunk(this.registration.idNow(), mm, xm, Qm)
+           }
+           column(mm, xm, Qm, am) {
+             return this.backend.cavesColumn(this.registration.idNow(), mm, xm, Qm, am)
```

#### 433. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12873-L12875` → after: `L12913-L12916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12913-L12916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12913-L12916) · [Before (L12873-L12875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12873-L12875)

```diff
-         const rm = new class {
-           get(mm, Hm, Um, dm) {}
-         };
+ 
+         function rm(mm) {
+           return null === Jm ? null : new Tm(Jm, mm)
+         }
```

#### 434. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12877-L12878` → after: `L12918-L12919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12918-L12919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12918-L12919) · [Before (L12877-L12878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12877-L12878)

```diff
-           constructor(mm, Hm) {
-             this.innerContiguousArray = mm, this.generator = Hm, this.outerSparseArray = new em
+           constructor(mm, xm, Qm, am, Xm) {
+             this.backend = mm, this.registration = void 0, this.hasSurface = void 0, this.placement = void 0, this.hasSurface = null !== am, this.placement = Xm, this.registration = new km(mm, (() => mm.addTerrain(xm, null === Qm ? null : Qm.idNow(), am, null === Xm ? null : Xm.s … [truncated]
```

#### 435. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12880-L12884` → after: `L12921-L12922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12921-L12922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12921-L12922) · [Before (L12880-L12884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12880-L12884)

```diff
-           static create(mm, Hm, Um, dm, xm) {
-             const Am = new tm(mm, Hm, Um, dm);
-             for (let Dm = Hm[0]; Dm < Hm[0] + mm; Dm++)
-               for (let Um = Hm[1]; Um < Hm[1] + mm; Um++) xm.generateAndSet(Dm, Um, Am);
-             return new gm(Am, xm)
+           idNow() {
+             return this.registration.idNow()
```

#### 436. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12886-L12888` → after: `L12924-L12925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12924-L12925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12924-L12925) · [Before (L12886-L12888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12886-L12888)

```diff
-           static fromInner(mm, Hm, Um, dm, xm, Am) {
-             const Dm = new tm(Hm, Um, dm, xm, mm);
-             return new gm(Dm, Am)
+           chunk(mm, xm, Qm, am) {
+             return this.backend.terrainChunk(this.registration.idNow(), mm, xm, Qm, am)
```

#### 437. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12890-L12896` → after: `L12927-L12928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12927-L12928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12927-L12928) · [Before (L12890-L12896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12890-L12896)

```diff
-           getOrGenerate(mm, Hm, Um, dm) {
-             if (this.innerContiguousArray.isInBounds(mm, Hm)) return this.innerContiguousArray.get(mm, Hm, Um, dm);
-             {
-               const xm = this.outerSparseArray.get(mm, Hm, Um, dm);
-               if (void 0 !== xm) return xm
-             }
-             return this.generator.generateAndSet(mm, Hm, this.outerSparseArray), this.outerSparseArray.get(mm, Hm, Um, dm)
+           column(mm, xm, Qm, am, Xm, Om) {
+             return this.backend.terrainColumn(this.registration.idNow(), mm, xm, Qm, am, Xm, Om)
```

#### 438. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12898-L12899` → after: `L12930-L12931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12930-L12931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12930-L12931) · [Before (L12898-L12899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12898-L12899)

```diff
-           viewJustInnerChunk() {
-             return new Sm(rm, this.innerContiguousArray)
+           surface(mm, xm, Qm) {
+             return this.backend.terrainSurface(this.registration.idNow(), mm, xm, Qm)
```

#### 439. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12902-L12958` → after: `L12934-L12940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12934-L12940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12934-L12940) · [Before (L12902-L12958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12902-L12958)

```diff
-       },
-       66817: (mm, Hm, Um) => {
-         Um.d(Hm, {
-           d: () => Pm,
-           g: () => Dm,
-           k: () => Lm,
-           o: () => Am,
-           q: () => Bm,
-           s: () => xm,
-           v: () => dm
-         });
-         const dm = {
-             seaLevel: 0,
-             bedrockLevel: -100
-           },
-           xm = -1e4,
- ... (41 more removed lines; see GitHub link above)
+ 
+         function sm(mm, xm, Qm, am) {
+           const Xm = Jm;
+           if (null === Xm) return null;
+           const Om = mm();
+           return null === Om ? null : new dm(Xm, Om, xm, null === xm ? null : Qm(), null === xm ? null : am())
+         }
```

#### 440. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12960-L12966` → after: `L12942-L12943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12942-L12943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12942-L12943) · [Before (L12960-L12966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12960-L12966)

```diff
-           constructor(mm) {
-             this.a = void 0, this.reseed(mm)
-           }
-           reseed(mm) {
-             let Hm = 2166136261;
-             for (let Um = 0; Um < mm.length; Um++) Hm = Math.imul(Hm ^ mm.charCodeAt(Um), 16777619);
-             this.a = Hm
+           constructor(mm, xm) {
+             this.backend = mm, this.registration = void 0, this.registration = new km(mm, (() => mm.addLoot(xm)))
```

#### 441. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12968-L12970` → after: `L12945-L12946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12945-L12946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12945-L12946) · [Before (L12968-L12970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12968-L12970)

```diff
-           next() {
-             let mm = this.a += 1831565813;
-             return mm = Math.imul(mm ^ mm >>> 15, 1 | mm), mm ^= mm + Math.imul(mm ^ mm >>> 7, 61 | mm), ((mm ^ mm >>> 14) >>> 0) / 4294967296
+           chest(mm, xm, Qm, am) {
+             return this.backend.lootChest(this.registration.idNow(), mm, xm, Qm, am)
```

#### 442. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12974-L12979` → after: `L12950-L12954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12950-L12954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12950-L12954) · [Before (L12974-L12979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12974-L12979)

```diff
-         function xm(mm, Hm) {
-           for (let Um = 0; Um < mm.length; Um++) {
-             const dm = Um + Math.floor(Hm.next() * (mm.length - Um));
-             [mm[Um], mm[dm]] = [mm[dm], mm[Um]]
-           }
-           return mm
+         function fm(mm) {
+           const xm = Jm;
+           if (null === xm) return null;
+           const Qm = mm();
+           return null === Qm ? null : new Gm(xm, Qm)
```

#### 443. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12981-L13002` → after: `L12956-L13018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12956-L13018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12956-L13018) · [Before (L12981-L13002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12981-L13002)

```diff
-         class Am {
-           constructor(mm) {
-             if (this.distribution = void 0, mm.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(mm)}`);
-             const Hm = new Set;
-             let Um = 0;
-             for (const xm of mm) {
-               const dm = xm.value;
-               if (Hm.has(dm)) throw new Error(`Values must be unique: ${JSON.stringify(mm)}`);
-               Hm.add(dm);
-               const Am = xm.weight;
-               if (Am <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(mm)}`);
-               Um += Am
-             }
-             let dm = 0;
-             this.distribution = mm.map((mm => {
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
+ ... (47 more added lines; see GitHub link above)
```

#### 444. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13004-L13017` → after: `L13020-L13022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13020-L13022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13020-L13022) · [Before (L13004-L13017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13004-L13017)

```diff
-             }))
-           }
-           sample(mm) {
-             const Hm = mm.next();
-             for (const Um of this.distribution)
-               if (Hm < Um.cumulativeProbability) return Um.value;
-             return this.distribution[this.distribution.length - 1].value
-           }
-         }
-         class Dm {
-           constructor(mm, Hm) {
-             let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-             if (this.offset = void 0, this.multiplier = void 0, mm > Hm) throw new Error(`Min must be less than or equal to Max, but Min=${mm} and Max=${Hm}`);
-             Um ? (this.multiplier = mm - Hm, this.offset = Hm) : (this.multiplier = Hm - mm, this.offset = mm)
+               return xm
+             }(xm), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
+             for (let Qm = 0; Qm < 512; Qm++) this.perm[Qm] = this.p[255 & Qm], this.permMod12[Qm] = this.perm[Qm] % 12
```

#### 445. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13019-L13020` → after: `L13024-L13059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13024-L13059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13024-L13059) · [Before (L13019-L13020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13019-L13020)

```diff
-           sample(mm) {
-             return mm.next() * this.multiplier + this.offset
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

#### 446. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13022-L13026` → after: `L13061-L13111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13061-L13111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13061-L13111) · [Before (L13022-L13026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13022-L13026)

```diff
-         }
-         class Bm {
-           constructor(mm, Hm) {
-             let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-             if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new Dm(mm, Hm, Um), !Number.isInteger(mm) || !Number.isInteger(Hm)) throw new Error(`Min and Max must be integers, but Min=${mm} and Max=${Hm}`)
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

#### 447. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13028-L13030` → after: `L13113-L13193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13113-L13193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13113-L13193) · [Before (L13028-L13030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13028-L13030)

```diff
-           sample(mm) {
-             const Hm = this.uniformRealDistribution.sample(mm);
-             return Math.floor(Hm)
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

#### 448. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13033-L13039` → after: `L13202-L13206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13202-L13206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13202-L13206) · [Before (L13033-L13039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13033-L13039)

```diff
-         class Pm {
-           constructor(mm) {
-             this.probability = mm
-           }
-           sample(mm) {
-             return mm.next() < this.probability
-           }
+ 
+         function um(mm, xm) {
+           const Qm = mm[0] - xm[0],
+             am = mm[1] - xm[1];
+           return Qm * Qm + am * am
```

#### 449. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13068-L13069` → after: `L13209-L13212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13209-L13212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13209-L13212) · [Before (L13068-L13069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13068-L13069)

```diff
-         function Pm(mm) {
-           return Boolean(mm.treeMinDist && mm.treeMinDist <= 10 && !mm.spectralTreeChance && !mm.pineTreeChance && !mm.jungleTreeChance && !mm.autumnMapleTreeChance)
+         function Pm(mm, xm, Qm) {
+           const am = mm[0] - xm,
+             Xm = mm[1] - Qm;
+           return am * am + Xm * Xm
```

#### 450. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13072-L13073` → after: `L13215-L13218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13215-L13218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13215-L13218) · [Before (L13072-L13073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13072-L13073)

```diff
-         function Lm(mm) {
-           return void 0 === mm || null === mm
+         function tm(mm, xm, Qm) {
+           const am = mm[0] - xm,
+             Xm = mm[1] - Qm;
+           return Math.sqrt(am * am + Xm * Xm)
```

#### 451. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13078-L13079` → after: `L13221-L13229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13221-L13229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13221-L13229) · [Before (L13078-L13079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13078-L13079)

```diff
-         function bm(mm) {
-           return mm >> hm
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

#### 452. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13082-L13083` → after: `L13232-L13235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13232-L13235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13232-L13235) · [Before (L13082-L13083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13082-L13083)

```diff
-         function am(mm) {
-           return mm << hm
+         function Am(mm, xm, Qm) {
+           const am = um(xm, Qm),
+             Xm = ((mm[0] - xm[0]) * (Qm[0] - xm[0]) + (mm[1] - xm[1]) * (Qm[1] - xm[1])) / am;
+           return tm(mm, xm[0] + Xm * (Qm[0] - xm[0]), xm[1] + Xm * (Qm[1] - xm[1]))
```

#### 453. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13087` → after: `L13239-L13243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13239-L13243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13239-L13243) · [Before (L13087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13087)

```diff
-           return JSON.stringify(mm)
+           if (Math.abs(mm[0]) < 1e-4) mm[0] = 0, mm[1] = 1;
+           else {
+             const xm = Math.sqrt(mm[0] * mm[0] + mm[1] * mm[1]);
+             mm[0] = mm[0] / xm, mm[1] = mm[1] / xm
+           }
```

#### 454. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13092-L13095` → after: `L13246-L13252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13246-L13252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13246-L13252) · [Before (L13092-L13095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13092-L13095)

```diff
-         function Rm(mm, Hm) {
-           if ("Air" === mm) return 0;
-           const Um = Hm[mm];
-           return null === Um || void 0 === Um ? void 0 : Um.id
+         function km(mm) {
+           let xm = 0;
+           for (const {
+               amplitude: Qm
+             }
+             of mm.customOctaves) xm += Qm;
+           return xm
```

#### 455. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13109-L13125` → after: `L13255-L13257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13255-L13257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13255-L13257) · [Before (L13109-L13125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13109-L13125)

```diff
-           constructor() {
-             let {
-               max: mm = 1 / 0,
-               ttl: Hm,
-               updateAgeOnGet: Um = !1,
-               checkAgeOnGet: xm = !1,
-               noUpdateTTL: Am = !1,
-               dispose: Dm,
-               noDisposeOnSet: Bm = !1
-             } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-             if (this.expirations = Object.create(null), this.data = new Map, this.expirationMap = new Map, void 0 !== Hm && !dm(Hm)) throw new TypeError("ttl must be positive integer or Infinity if set");
-             if (!dm(mm)) throw new TypeError("max must be positive integer or Infinity");
-             if (this.ttl = Hm, this.max = mm, this.updateAgeOnGet = !!Um, this.checkAgeOnGet = !!xm, this.noUpdateTTL = !!Am, this.noDisposeOnSet = !!Bm, void 0 !== Dm) {
-               if ("function" !== typeof Dm) throw new TypeError("dispose must be function if set");
-               this.dispose = Dm
-             }
- ... (1 more removed lines; see GitHub link above)
+           constructor(mm, xm) {
+             if (this.customOctaves = void 0, this._simplexes = [], this.native = void 0, this.seed = void 0, console.assert(void 0 !== xm, "Seed must be defined"), this.customOctaves = mm, this.seed = xm, this.native = (0, Vm.eb)(xm, mm), null === this.native)
+               for (let Qm = 0; Qm < mm.length; Qm++) this._simplexes.push(new Fm(`${xm}${Qm}`))
```

#### 456. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13127-L13134` → after: `L13259-L13262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13259-L13262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13259-L13262) · [Before (L13127-L13134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13127-L13134)

```diff
-           setTimer(mm, Hm) {
-             if (this.timerExpiration < mm) return;
-             this.timer && clearTimeout(this.timer);
-             const dm = setTimeout((() => {
-               this.timer = void 0, this.timerExpiration = void 0, this.purgeStale();
-               for (const mm in this.expirations) {
-                 this.setTimer(mm, Math.max(0, mm - Um()));
-                 break
+           maxMagnitude() {
+             let mm = 1;
+             for (const {
+                 amplitude: xm
```

#### 457. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13136-L13148` → after: `L13264-L13265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13264-L13265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13264-L13265) · [Before (L13136-L13148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13136-L13148)

```diff
-             }), Hm);
-             dm.unref && dm.unref(), this.timerExpiration = mm, this.timer = dm
-           }
-           cancelTimer() {
-             this.timer && (clearTimeout(this.timer), this.timerExpiration = void 0, this.timer = void 0)
-           }
-           cancelTimers() {
-             return process.emitWarning('TTLCache.cancelTimers has been renamed to TTLCache.cancelTimer (no "s"), and will be removed in the next major version update'), this.cancelTimer()
-           }
-           clear() {
-             const mm = this.dispose !== xm.prototype.dispose ? [...this] : [];
-             this.data.clear(), this.expirationMap.clear(), this.cancelTimer(), this.expirations = Object.create(null);
-             for (const [Hm, Um] of mm) this.dispose(Um, Hm, "delete")
+               of this.customOctaves) mm += Math.abs(xm);
+             return mm
```

#### 458. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13150-L13155` → after: `L13267-L13275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13267-L13275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13267-L13275) · [Before (L13150-L13155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13150-L13155)

```diff
-           setTTL(mm) {
-             let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.ttl;
-             const dm = this.expirationMap.get(mm);
-             if (void 0 !== dm) {
-               const Hm = this.expirations[dm];
-               !Hm || Hm.length <= 1 ? delete this.expirations[dm] : this.expirations[dm] = Hm.filter((Hm => Hm !== mm))
+           getOctaves(mm, xm) {
+             if (null !== this.native) return this.native.getOctaves(mm, xm);
+             let Qm = 0;
+             for (let am = 0; am < this.customOctaves.length; am++) {
+               const {
+                 amplitude: Xm,
+                 frequency: Om
+               } = this.customOctaves[am];
+               Qm += this._simplexes[am].noise2D(mm * Om, xm * Om) * Xm
```

#### 459. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13157-L13182` → after: `L13277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13277) · [Before (L13157-L13182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13157-L13182)

```diff
-             if (Hm !== 1 / 0) {
-               const dm = Math.floor(Um() + Hm);
-               this.expirationMap.set(mm, dm), this.expirations[dm] || (this.expirations[dm] = [], this.setTimer(dm, Hm)), this.expirations[dm].push(mm)
-             } else this.expirationMap.set(mm, 1 / 0)
-           }
-           set(mm, Hm) {
-             let {
-               ttl: Um = this.ttl,
-               noUpdateTTL: xm = this.noUpdateTTL,
-               noDisposeOnSet: Am = this.noDisposeOnSet
-             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-             if (!dm(Um)) throw new TypeError("ttl must be positive integer or Infinity");
-             if (this.expirationMap.has(mm)) {
-               xm || this.setTTL(mm, Um);
-               const dm = this.data.get(mm);
-               dm !== Hm && (this.data.set(mm, Hm), Am || this.dispose(dm, mm, "set"))
- ... (10 more removed lines; see GitHub link above)
+             return Qm
```

#### 460. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13184-L13192` → after: `L13279-L13290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13279-L13290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13279-L13290) · [Before (L13184-L13192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13184-L13192)

```diff
-           get(mm) {
-             let {
-               updateAgeOnGet: Hm = this.updateAgeOnGet,
-               ttl: Um = this.ttl,
-               checkAgeOnGet: dm = this.checkAgeOnGet
-             } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-             const xm = this.data.get(mm);
-             if (!dm || 0 !== this.getRemainingTTL(mm)) return Hm && this.setTTL(mm, Um), xm;
-             this.delete(mm)
+         }
+         class Sm {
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
```

#### 461. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13194-L13201` → after: `L13292-L13301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13292-L13301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13292-L13301) · [Before (L13194-L13201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13194-L13201)

```diff
-           dispose(mm, Hm) {}
-           delete(mm) {
-             const Hm = this.expirationMap.get(mm);
-             if (void 0 !== Hm) {
-               const Um = this.data.get(mm);
-               this.data.delete(mm), this.expirationMap.delete(mm);
-               const dm = this.expirations[Hm];
-               return dm && (dm.length <= 1 ? delete this.expirations[Hm] : this.expirations[Hm] = dm.filter((Hm => Hm !== mm))), this.dispose(Um, mm, "delete"), 0 === this.size && this.cancelTimer(), !0
+           getOctaves(mm, xm) {
+             if (null !== this.native) return this.native.getOctaves(mm, xm);
+             let Qm = 0;
+             for (let am = 0; am < this.customOctaves.length; am++) {
+               if (Qm - this.remainingAmplitudes[am] > this.threshold.high || Qm + this.remainingAmplitudes[am] < this.threshold.low) return bm.e;
+               const {
+                 amplitude: Xm,
+                 frequency: Om
+               } = this.customOctaves[am];
+               Qm += this._simplexes[am].noise2D(mm * Om, xm * Om) * Xm
```

#### 462. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13203` → after: `L13303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13303) · [Before (L13203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13203)

```diff
-             return !1
+             return Qm
```

#### 463. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13205-L13220` → after: `L13305-L13309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13305-L13309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13305-L13309) · [Before (L13205-L13220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13205-L13220)

```diff
-           purgeToCapacity() {
-             for (const mm in this.expirations) {
-               const Hm = this.expirations[mm];
-               if (!(this.size - Hm.length >= this.max)) {
-                 const mm = this.size - this.max,
-                   Um = [];
-                 for (const dm of Hm.splice(0, mm)) Um.push([dm, this.data.get(dm)]), this.data.delete(dm), this.expirationMap.delete(dm);
-                 for (const [Hm, dm] of Um) this.dispose(dm, Hm, "evict");
-                 return
-               } {
-                 delete this.expirations[mm];
-                 const Um = [];
-                 for (const mm of Hm) Um.push([mm, this.data.get(mm)]), this.data.delete(mm), this.expirationMap.delete(mm);
-                 for (const [mm, Hm] of Um) this.dispose(Hm, mm, "evict")
-               }
-             }
+         }
+         class Tm {
+           constructor(mm, xm) {
+             let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Int16Array(mm * mm);
+             this.chunkBottomLeft = xm, this.array = void 0, this.array = Xm()(Qm, [mm, mm])
```

#### 464. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13222-L13223` → after: `L13311-L13312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13311-L13312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13311-L13312) · [Before (L13222-L13223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13222-L13223)

```diff
-           get size() {
-             return this.data.size
+           set(mm, xm, Qm) {
+             this.array.set(mm - this.chunkBottomLeft[0], xm - this.chunkBottomLeft[1], Qm)
```

#### 465. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13225-L13246` → after: `L13314-L13318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13314-L13318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13314-L13318) · [Before (L13225-L13246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13225-L13246)

```diff
-           purgeStale() {
-             const mm = Math.ceil(Um());
-             for (const Hm in this.expirations) {
-               if ("Infinity" === Hm || Hm > mm) return;
-               const Um = [...this.expirations[Hm] || []],
-                 dm = [];
-               delete this.expirations[Hm];
-               for (const mm of Um) dm.push([mm, this.data.get(mm)]), this.data.delete(mm), this.expirationMap.delete(mm);
-               for (const [mm, Hm] of dm) this.dispose(Hm, mm, "stale")
-             }
-             0 === this.size && this.cancelTimer()
-           }* entries() {
-             for (const mm in this.expirations)
-               for (const Hm of this.expirations[mm]) yield [Hm, this.data.get(Hm)]
-           }* keys() {
-             for (const mm in this.expirations)
- ... (6 more removed lines; see GitHub link above)
+           get(mm, xm) {
+             return this.array.get(mm - this.chunkBottomLeft[0], xm - this.chunkBottomLeft[1])
+           }
+           int16DataAt(mm, xm) {
+             return this.chunkBottomLeft[0] === mm && this.chunkBottomLeft[1] === xm ? this.array.data : null
```

#### 466. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13249-L13294` → after: `L13321-L13344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13321-L13344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13321-L13344) · [Before (L13249-L13294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13249-L13294)

```diff
-         mm.exports = xm
-       },
-       66795: mm => {
-         mm.exports = function(mm) {
-           for (var Hm = new Array(mm), Um = 0; Um < mm; ++Um) Hm[Um] = Um;
-           return Hm
-         }
-       },
-       66804: mm => {
-         function Hm(mm) {
-           return !!mm.constructor && "function" === typeof mm.constructor.isBuffer && mm.constructor.isBuffer(mm)
-         }
-         mm.exports = function(mm) {
-           return null != mm && (Hm(mm) || function(mm) {
-             return "function" === typeof mm.readFloatLE && "function" === typeof mm.slice && Hm(mm.slice(0, 0))
-           }(mm) || !!mm._isBuffer)
- ... (30 more removed lines; see GitHub link above)
+         class rm {
+           constructor(mm, xm, Qm, am) {
+             let Om = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Int16Array(mm * mm * Qm * am);
+             if (this.chunkBottomLeft = xm, this.chunkTopRight = void 0, this.array = void 0, Om.length !== mm * mm * Qm * am) throw new Error(`Int16FourDArray data holds ${Om.length} values, not ${mm*mm*Qm*am}`);
+             this.chunkTopRight = [this.chunkBottomLeft[0] + mm - 1, this.chunkBottomLeft[1] + mm - 1], this.array = Xm()(Om, [mm, mm, Qm, am])
+           }
+           isInBounds(mm, xm) {
+             return mm >= this.chunkBottomLeft[0] && mm <= this.chunkTopRight[0] && xm >= this.chunkBottomLeft[1] && xm <= this.chunkTopRight[1]
+           }
+           set(mm, xm, Qm, am, Xm) {
+             this.array.set(mm - this.chunkBottomLeft[0], xm - this.chunkBottomLeft[1], Qm, am, Xm)
+           }
+           get(mm, xm, Qm, am) {
+             return this.array.get(mm - this.chunkBottomLeft[0], xm - this.chunkBottomLeft[1], Qm, am)
+           }
+           int16DataAt(mm, xm) {
+ ... (8 more added lines; see GitHub link above)
```

#### 467. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13296-L13303` → after: `L13346-L13349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13346-L13349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13346-L13349) · [Before (L13296-L13303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13296-L13303)

```diff
- 
-         function Pm(mm, Hm) {
-           var Um = ["View", Hm, "d", mm].join("");
-           Hm < 0 && (Um = "View_Nil" + mm);
-           var xm = "generic" === mm;
-           if (-1 === Hm) {
-             var Am = "function " + Um + "(a){this.data=a;};var proto=" + Um + ".prototype;proto.dtype='" + mm + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){ret … [truncated]
-             return new Function(Am)()
+         class dm {
+           constructor(mm, xm, Qm) {
+             let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Int16Array(mm * mm * Qm);
+             this.chunkBottomLeft = xm, this.chunkTopRight = void 0, this.array = void 0, this.chunkTopRight = [this.chunkBottomLeft[0] + mm - 1, this.chunkBottomLeft[1] + mm - 1], this.array = Xm()(am, [mm, mm, Qm])
```

#### 468. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13305-L13307` → after: `L13351-L13361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13351-L13361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13351-L13361) · [Before (L13305-L13307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13305-L13307)

```diff
-           if (0 === Hm) {
-             Am = "function " + Um + "(a,d) {this.data = a;this.offset = d};var proto=" + Um + ".prototype;proto.dtype='" + mm + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=p … [truncated]
-             return new Function("TrivialArray", Am)(Lm[mm][0])
+           isInBounds(mm, xm) {
+             return mm >= this.chunkBottomLeft[0] && mm <= this.chunkTopRight[0] && xm >= this.chunkBottomLeft[1] && xm <= this.chunkTopRight[1]
+           }
+           set(mm, xm, Qm, am) {
+             this.array.set(mm - this.chunkBottomLeft[0], xm - this.chunkBottomLeft[1], Qm, am)
+           }
+           get(mm, xm, Qm) {
+             return this.array.get(mm - this.chunkBottomLeft[0], xm - this.chunkBottomLeft[1], Qm)
+           }
+           int16DataAt(mm, xm) {
+             return this.chunkBottomLeft[0] === mm && this.chunkBottomLeft[1] === xm ? this.array.data : null
```

#### 469. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13366-L13388` → after: `L13364-L13370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13364-L13370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13364-L13370) · [Before (L13366-L13388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13366-L13388)

```diff
-         var Lm = {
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
+         class sm {
+           constructor(mm, xm) {
+             let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+             this.chunkBottomLeft = xm, this.needOutsideChunkDist = Qm, this.chunkTopRight = void 0, this.array = void 0;
+             const am = mm + 2 * Qm,
+               Om = new Array(am * am);
+             this.chunkTopRight = [this.chunkBottomLeft[0] + mm - 1, this.chunkBottomLeft[1] + mm - 1], this.array = Xm()(Om, [am, am])
```

#### 470. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13390-L13392` → after: `L13372-L13379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13372-L13379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13372-L13379) · [Before (L13390-L13392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13390-L13392)

```diff
-           if (void 0 === dm) {
-             dm = 0;
-             for (Bm = 0; Bm < Dm; ++Bm) Um[Bm] < 0 && (dm -= (Hm[Bm] - 1) * Um[Bm])
+           isInBounds(mm, xm) {
+             return mm >= this.chunkBottomLeft[0] && mm <= this.chunkTopRight[0] && xm >= this.chunkBottomLeft[1] && xm <= this.chunkTopRight[1]
+           }
+           set(mm, xm, Qm) {
+             this.array.set(mm - this.chunkBottomLeft[0] + this.needOutsideChunkDist, xm - this.chunkBottomLeft[1] + this.needOutsideChunkDist, Qm)
+           }
+           get(mm, xm) {
+             return this.array.get(mm - this.chunkBottomLeft[0] + this.needOutsideChunkDist, xm - this.chunkBottomLeft[1] + this.needOutsideChunkDist)
```

#### 471. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13424-L13432` → after: `L13382-L13400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13382-L13400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13382-L13400) · [Before (L13424-L13432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13424-L13432)

```diff
-       },
-       66853: (mm, Hm, Um) => {
-         var dm = Um(66857).integer,
-           xm = Um(66861),
-           Am = Um(66868);
- 
-         function Dm(mm, Hm) {
-           for (var Um = 0, dm = 0; dm < mm.length; dm++) Um += Math.pow(mm[dm] - Hm[dm], 2);
-           return Um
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

#### 472. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13434-L13439` → after: `L13402-L13414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13402-L13414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13402-L13414) · [Before (L13434-L13439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13434-L13439)

```diff
- 
-         function Bm(mm, Hm) {
-           if ("function" === typeof mm.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the fixed density implementation with a distanceFunction");
-           this.shape = mm.shape, this.minDistance = mm.minDistance, this.maxDistance = mm.maxDistance || 2 * mm.minDistance, this.maxTries = Math.ceil(Math.max(1, mm.tries || 30)), this.rng = Hm || Math.random, this.dimension = this.shape.length, this.squaredMinDistance = this.mi … [truncated]
-           for (var Um = 0; Um < this.dimension; Um++) this.gridShape.push(Math.ceil(this.shape[Um] / this.cellSize));
-           this.grid = dm(this.gridShape)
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

#### 473. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13441-L13464` → after: `L13416-L13425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13416-L13425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13416-L13425) · [Before (L13441-L13464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13441-L13464)

```diff
-         Bm.prototype.shape = null, Bm.prototype.dimension = null, Bm.prototype.minDistance = null, Bm.prototype.maxDistance = null, Bm.prototype.minDistancePlusEpsilon = null, Bm.prototype.squaredMinDistance = null, Bm.prototype.deltaDistance = null, Bm.prototype.cellSize = null, … [truncated]
-           for (var mm = new Array(this.dimension), Hm = 0; Hm < this.dimension; Hm++) mm[Hm] = this.rng() * this.shape[Hm];
-           return this.directAddPoint(mm)
-         }, Bm.prototype.addPoint = function(mm) {
-           var Hm, Um = !0;
-           if (mm.length === this.dimension)
-             for (Hm = 0; Hm < this.dimension && Um; Hm++) Um = mm[Hm] >= 0 && mm[Hm] <= this.shape[Hm];
-           else Um = !1;
-           return Um ? this.directAddPoint(mm) : null
-         }, Bm.prototype.directAddPoint = function(mm) {
-           var Hm, Um = 0,
-             dm = this.grid.stride;
-           for (this.processList.push(mm), this.samplePoints.push(mm), Hm = 0; Hm < this.dimension; Hm++) Um += (mm[Hm] / this.cellSize | 0) * dm[Hm];
-           return this.grid.data[Um] = this.samplePoints.length, mm
-         }, Bm.prototype.inNeighbourhood = function(mm) {
-           var Hm, Um, dm, xm, Am = this.dimension,
- ... (8 more removed lines; see GitHub link above)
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

#### 474. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13466` → after: `L13427-L13438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13427-L13438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13427-L13438) · [Before (L13466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13466)

```diff
-             if (-1 !== Um && 0 !== this.grid.data[Um] && Dm(mm, this.samplePoints[this.grid.data[Um] - 1]) < this.squaredMinDistance) return !0
+             return this.lastColumn
+           }
+           getOrCreate(mm, xm) {
+             return mm === this.lastX && xm === this.lastZ || this.keep(mm, xm, (this.columns[mm] ??= [])[xm] ??= []), this.lastColumn
+           }
+           keep(mm, xm, Qm) {
+             this.lastX = mm, this.lastZ = xm, this.lastColumn = Qm
+           }
+         }
+         class Um {
+           constructor() {
+             this.columns = new hm
```

#### 475. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13468-L13475` → after: `L13440-L13445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13440-L13445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13440-L13445) · [Before (L13468-L13475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13468-L13475)

```diff
-           return !1
-         }, Bm.prototype.next = function() {
-           for (var mm, Hm, Um, dm, Am, Dm, Bm; this.processList.length > 0;) {
-             for (null === this.currentPoint && (this.currentPoint = this.processList.shift()), dm = this.currentPoint, mm = 0; mm < this.maxTries; mm++) {
-               for (Dm = !0, Um = this.minDistancePlusEpsilon + this.deltaDistance * this.rng(), 2 === this.dimension ? (Hm = this.rng() * Math.PI * 2, Am = [Math.cos(Hm), Math.sin(Hm)]) : Am = xm(this.dimension, this.rng), Bm = 0; Dm && Bm < this.dimension; Bm++) Am[Bm] = dm[Bm]  … [truncated]
-               if (Dm && !this.inNeighbourhood(Am)) return this.directAddPoint(Am)
-             }
-             mm === this.maxTries && (this.currentPoint = null)
+           get(mm, xm, Qm) {
+             var am;
+             return null === (am = this.columns.get(mm, xm)) || void 0 === am ? void 0 : am[Qm]
+           }
+           set(mm, xm, Qm, am) {
+             this.columns.getOrCreate(mm, xm)[Qm] = am
```

#### 476. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13501-L13506` → after: `L13448-L13460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13448-L13460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13448-L13460) · [Before (L13501-L13506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13501-L13506)

```diff
- 
-         function Bm(mm, Hm) {
-           if ("function" !== typeof mm.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the variable density implementation without a distanceFunction");
-           this.shape = mm.shape, this.minDistance = mm.minDistance, this.maxDistance = mm.maxDistance || 2 * mm.minDistance, this.maxTries = Math.ceil(Math.max(1, mm.tries || 30)), this.distanceFunction = mm.distanceFunction, this.bias = Math.max(0, Math.min(1, mm.bias || 0)), th … [truncated]
-           for (var Um = 0; Um < this.dimension; Um++) this.gridShape.push(Math.ceil(this.shape[Um] / this.cellSize));
-           this.grid = dm(this.gridShape)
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

#### 477. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13508-L13541` → after: `L13462-L13467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13462-L13467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13462-L13467) · [Before (L13508-L13541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13508-L13541)

```diff
-         Bm.prototype.shape = null, Bm.prototype.dimension = null, Bm.prototype.minDistance = null, Bm.prototype.maxDistance = null, Bm.prototype.minDistancePlusEpsilon = null, Bm.prototype.deltaDistance = null, Bm.prototype.cellSize = null, Bm.prototype.maxTries = null, Bm.protot … [truncated]
-           for (var mm = new Array(this.dimension), Hm = 0; Hm < this.dimension; Hm++) mm[Hm] = this.rng() * this.shape[Hm];
-           return this.directAddPoint(mm)
-         }, Bm.prototype.addPoint = function(mm) {
-           var Hm, Um = !0;
-           if (mm.length === this.dimension)
-             for (Hm = 0; Hm < this.dimension && Um; Hm++) Um = mm[Hm] >= 0 && mm[Hm] <= this.shape[Hm];
-           else Um = !1;
-           return Um ? this.directAddPoint(mm) : null
-         }, Bm.prototype.directAddPoint = function(mm) {
-           var Hm, Um = 0,
-             dm = this.grid.stride,
-             xm = this.samplePoints.length;
-           for (this.processList.push(xm), this.samplePoints.push(mm), this.sampleDistance.push(this.distanceFunction(mm)), Hm = 0; Hm < this.dimension; Hm++) Um += (mm[Hm] / this.cellSize | 0) * dm[Hm];
-           return this.grid.data[Um].push(xm), mm
-         }, Bm.prototype.inNeighbourhood = function(mm) {
- ... (18 more removed lines; see GitHub link above)
+         const wm = new class {
+           get(mm, xm, Qm) {}
+         };
+         class Im {
+           constructor(mm, xm) {
+             this.innerContiguousArray = mm, this.generator = xm, this.outerSparseArray = new Um
```

#### 478. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13543-L13548` → after: `L13469-L13482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13469-L13482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13469-L13482) · [Before (L13543-L13548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13543-L13548)

```diff
-           return !1
-         }, Bm.prototype.next = function() {
-           for (var mm, Hm, Um, dm, Am, Dm, Bm, Pm; this.processList.length > 0;) {
-             if (null === this.currentPoint) {
-               var Lm = this.processList.shift();
-               this.currentPoint = this.samplePoints[Lm], this.currentDistance = this.sampleDistance[Lm]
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

#### 479. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13550-L13552` → after: `L13484-L13538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13484-L13538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13484-L13538) · [Before (L13550-L13552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13550-L13552)

```diff
-             for (dm = this.currentPoint, Am = this.currentDistance, mm = 0; mm < this.maxTries; mm++) {
-               for (Bm = !0, Um = this.minDistancePlusEpsilon + this.deltaDistance * (Am + (1 - Am) * this.bias), 2 === this.dimension ? (Hm = this.rng() * Math.PI * 2, Dm = [Math.cos(Hm), Math.sin(Hm)]) : Dm = xm(this.dimension, this.rng), Pm = 0; Bm && Pm < this.dimension; Pm++) … [truncated]
-               if (Bm && !this.inNeighbourhood(Dm)) return this.directAddPoint(Dm)
+             return this.generator.generateAndSet(mm, xm, this.outerSparseArray), this.outerSparseArray.get(mm, xm, Qm)
+           }
+           viewJustInnerChunk() {
+             return new Nm(wm, this.innerContiguousArray)
+           }
+         }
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
+ ... (39 more added lines; see GitHub link above)
```

#### 480. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13554` → after: `L13540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13540) · [Before (L13554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13554)

```diff
-             mm === this.maxTries && (this.currentPoint = null)
+             return this.generator.generateAndSet(mm, xm, this.outerSparseArray), this.outerSparseArray.get(mm, xm, Qm, am)
```

#### 481. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13556-L13568` → after: `L13542-L13543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13542-L13543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13542-L13543) · [Before (L13556-L13568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13556-L13568)

```diff
-           return null
-         }, Bm.prototype.fill = function() {
-           for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
-           return this.samplePoints
-         }, Bm.prototype.getAllPoints = function() {
-           return this.samplePoints
-         }, Bm.prototype.getAllPointsWithDistance = function() {
-           var mm, Hm = new Array(this.samplePoints.length),
-             Um = 0,
-             dm = 0;
-           for (Um = 0; Um < this.samplePoints.length; Um++) {
-             for (mm = new Array(this.dimension + 1), dm = 0; dm < this.dimension; dm++) mm[dm] = this.samplePoints[Um][dm];
-             mm[this.dimension] = this.sampleDistance[Um], Hm[Um] = mm
+           viewJustInnerChunk() {
+             return new Bm(pm, this.innerContiguousArray)
```

#### 482. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13598-L13600` → after: `L13547-L13616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13547-L13616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13547-L13616) · [Before (L13598-L13600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13598-L13600)

```diff
-       66849: (mm, Hm, Um) => {
-         var dm = Um(66853),
-           xm = Um(66881);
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

#### 483. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13603-L13629` → after: `L13619-L13621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13619-L13621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13619-L13621) · [Before (L13603-L13629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13603-L13629)

```diff
-           this.shape = mm.shape, "function" === typeof mm.distanceFunction ? this.implementation = new xm(mm, Hm) : this.implementation = new dm(mm, Hm)
-         }
-         Am.prototype.implementation = null, Am.prototype.addRandomPoint = function() {
-           return this.implementation.addRandomPoint()
-         }, Am.prototype.addPoint = function(mm) {
-           return this.implementation.addPoint(mm)
-         }, Am.prototype.next = function() {
-           return this.implementation.next()
-         }, Am.prototype.fill = function() {
-           return this.implementation.fill()
-         }, Am.prototype.getAllPoints = function() {
-           return this.implementation.getAllPoints()
-         }, Am.prototype.getAllPointsWithDistance = function() {
-           return this.implementation.getAllPointsWithDistance()
-         }, Am.prototype.reset = function() {
-           this.implementation.reset()
- ... (11 more removed lines; see GitHub link above)
+           for (let Qm = 0; Qm < mm.length; Qm++) {
+             const am = Qm + Math.floor(xm.next() * (mm.length - Qm));
+             [mm[Qm], mm[am]] = [mm[am], mm[Qm]]
```

#### 484. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13634-L13656` → after: `L13625-L13636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13625-L13636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13625-L13636) · [Before (L13634-L13656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13634-L13656)

```diff
-       },
-       66857: mm => {
-         mm.exports = {
-           integer: function(mm) {
-             var Hm, Um = mm.length,
-               dm = 1,
-               xm = new Array(Um);
-             for (Hm = Um; Hm > 0; Hm--) xm[Hm - 1] = dm, dm *= mm[Hm - 1];
-             return {
-               stride: xm,
-               data: new Uint32Array(dm)
-             }
-           },
-           array: function(mm) {
-             var Hm, Um, dm = mm.length,
-               xm = 1,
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

#### 485. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13660-L13667` → after: `L13657-L13664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13657-L13664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13657-L13664) · [Before (L13660-L13667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13660-L13667)

```diff
-       },
-       44039: (mm, Hm, Um) => {
-         var dm = Um(44047);
- 
-         function xm(mm) {
-           for (var Hm, Um, xm = 0, Am = mm.length, Dm = 0; Dm < mm.length;) {
-             for (Hm = mm[Dm], Um = 0; Dm < Am && mm[Dm] === Hm;) ++Dm, ++Um;
-             xm += dm.log2(Um) / 7 | 0, xm += dm.log2(Hm >>> 0) / 7 | 0, xm += 2
+         class nm {
+           constructor(mm, xm) {
+             let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+             if (this.offset = void 0, this.multiplier = void 0, mm > xm) throw new Error(`Min must be less than or equal to Max, but Min=${mm} and Max=${xm}`);
+             Qm ? (this.multiplier = mm - xm, this.offset = xm) : (this.multiplier = xm - mm, this.offset = mm)
+           }
+           sample(mm) {
+             return mm.next() * this.multiplier + this.offset
```

#### 486. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13671-L13679` → after: `L13667-L13670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13667-L13670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13667-L13670) · [Before (L13671-L13679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13671-L13679)

```diff
-         Hm.size = xm, Hm.encode = function(mm, Hm) {
-           Hm || (Hm = new Uint8Array(xm(mm)));
-           for (var Um, dm, Am = 0, Dm = Hm.length, Bm = 0; Bm < mm.length;) {
-             for (Um = mm[Bm], dm = 0; Bm < mm.length && mm[Bm] === Um;) ++Bm, ++dm;
-             for (; Am < Dm && dm >= 128;) Hm[Am++] = 128 + (127 & dm), dm >>>= 7;
-             if (Am >= Dm) throw new Error("RLE buffer overflow");
-             for (Hm[Am++] = dm, Um >>>= 0; Am < Dm && Um >= 128;) Hm[Am++] = 128 + (127 & Um), Um >>>= 7;
-             if (Am >= Dm) throw new Error("RLE buffer overflow");
-             Hm[Am++] = Um
+         class gm {
+           constructor(mm, xm) {
+             let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+             if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new nm(mm, xm, Qm), !Number.isInteger(mm) || !Number.isInteger(xm)) throw new Error(`Min and Max must be integers, but Min=${mm} and Max=${xm}`)
```

#### 487. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13681-L13689` → after: `L13672-L13682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13672-L13682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13672-L13682) · [Before (L13681-L13689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13681-L13689)

```diff
-           return Hm
-         }, Hm.decode = function(mm, Hm) {
-           for (var Um, dm, xm, Am, Dm = Hm.length, Bm = mm.length, Pm = 0, Lm = 0; Lm < Bm;) {
-             for (Um = 0, dm = 0; Lm < Bm && mm[Lm] >= 128;) Um += (127 & mm[Lm++]) << dm, dm += 7;
-             if (Um += mm[Lm++] << dm, Lm >= Bm) throw new Error("RLE buffer underrun");
-             if (Pm + Um > Dm) throw new Error("Chunk buffer overflow");
-             for (xm = 0, dm = 0; Lm < Bm && mm[Lm] >= 128;) xm += (127 & mm[Lm++]) << dm, dm += 7;
-             if (Lm >= Bm) throw new Error("RLE buffer underrun");
-             for (xm += mm[Lm++] << dm, Am = 0; Am < Um; ++Am) Hm[Pm++] = xm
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

#### 488. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13694` → after: `L13686-L13711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13686-L13711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13686-L13711) · [Before (L13694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13694)

```diff
-       44047: (mm, Hm) => {
+       447: (mm, xm, Qm) => {
+         Qm.d(xm, {
+           B: () => Vm,
+           E: () => Ym,
+           F: () => cm,
+           M: () => em,
+           b: () => gm,
+           c: () => nm,
+           d: () => Xm,
+           m: () => Om,
+           p: () => Fm,
+           t: () => Km,
+           x: () => bm
+         });
+         var am = Qm(451);
+         const Xm = 36;
+ ... (10 more added lines; see GitHub link above)
```

#### 489. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13696-L13697` → after: `L13713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13713) · [Before (L13696-L13697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13696-L13697)

```diff
-           var Hm = 32;
-           return (mm &= -mm) && Hm--, 65535 & mm && (Hm -= 16), 16711935 & mm && (Hm -= 8), 252645135 & mm && (Hm -= 4), 858993459 & mm && (Hm -= 2), 1431655765 & mm && (Hm -= 1), Hm
+           return Boolean(mm.treeMinDist && mm.treeMinDist <= 10 && !mm.spectralTreeChance && !mm.pineTreeChance && !mm.jungleTreeChance && !mm.autumnMapleTreeChance)
```

#### 490. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13699-L13745` → after: `L13715-L13717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13715-L13717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13715-L13717) · [Before (L13699-L13745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13699-L13745)

```diff
-         Hm.INT_BITS = 32, Hm.INT_MAX = 2147483647, Hm.INT_MIN = -1 << 31, Hm.sign = function(mm) {
-           return (mm > 0) - (mm < 0)
-         }, Hm.abs = function(mm) {
-           var Hm = mm >> 31;
-           return (mm ^ Hm) - Hm
-         }, Hm.min = function(mm, Hm) {
-           return Hm ^ (mm ^ Hm) & -(mm < Hm)
-         }, Hm.max = function(mm, Hm) {
-           return mm ^ (mm ^ Hm) & -(mm < Hm)
-         }, Hm.isPow2 = function(mm) {
-           return !(mm & mm - 1) && !!mm
-         }, Hm.log2 = function(mm) {
-           var Hm, Um;
-           return Hm = (mm > 65535) << 4, Hm |= Um = ((mm >>>= Hm) > 255) << 3, Hm |= Um = ((mm >>>= Um) > 15) << 2, (Hm |= Um = ((mm >>>= Um) > 3) << 1) | (mm >>>= Um) >> 1
-         }, Hm.log10 = function(mm) {
-           return mm >= 1e9 ? 9 : mm >= 1e8 ? 8 : mm >= 1e7 ? 7 : mm >= 1e6 ? 6 : mm >= 1e5 ? 5 : mm >= 1e4 ? 4 : mm >= 1e3 ? 3 : mm >= 100 ? 2 : mm >= 10 ? 1 : 0
- ... (31 more removed lines; see GitHub link above)
+ 
+         function cm(mm) {
+           return void 0 === mm || null === mm
```

#### 491. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13748` → after: `L13748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13748) · [Before (L13748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13748)

```diff
-       776: mm => {
+       708: mm => {
```

#### 492. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13753` → after: `L13753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13753) · [Before (L13753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13753)

```diff
-         Hm.keys = () => [], Hm.resolve = Hm, Hm.id = 776, mm.exports = Hm
+         xm.keys = () => [], xm.resolve = xm, xm.id = 708, mm.exports = xm
```

#### 493. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13776-L13782` → after: `L13776-L13783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13776-L13783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13776-L13783) · [Before (L13776-L13782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13776-L13782)

```diff
-   }, Um.f = {}, Um.e = mm => Promise.all(Object.keys(Um.f).reduce(((Hm, dm) => (Um.f[dm](mm, Hm), Hm)), [])), Um.u = mm => "static/js/sc9uua." + (97 === mm ? "worldgenTables" : mm) + "." + {
-     97: "8f8ae93f",
-     101: "f2031d2e",
-     102: "5225f76d",
-     103: "fea528e2",
-     104: "702f5ff3",
-     105: "781d6d77"
+   }, Qm.f = {}, Qm.e = mm => Promise.all(Object.keys(Qm.f).reduce(((xm, am) => (Qm.f[am](mm, xm), xm)), [])), Qm.u = mm => "static/js/f61kqq." + (97 === mm ? "worldgenTables" : mm) + "." + {
+     97: "48059149",
+     101: "3e19c9f3",
+     102: "460ca593",
+     103: "5343da84",
+     104: "7bc8f5b9",
+     105: "919b0182",
+     106: "ffd20475"
```

#### 494. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13859` → after: `L13860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13860) · [Before (L13859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13859)

```diff
-       Um = Hm < 0 ? this.length + Hm : Hm;
+       Qm = xm < 0 ? this.length + xm : xm;
```

#### 495. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13874-L13877` → after: `L13875-L13878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13875-L13878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13875-L13878) · [Before (L13874-L13877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13874-L13877)

```diff
-     yb: () => bm,
-     Eb: () => am,
-     Vb: () => wH,
-     MH: () => km,
+     Cy: () => em,
+     Ry: () => Fm,
+     Hy: () => Cx,
+     sx: () => bm,
```

#### 496. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13880-L13929` → after: `L13881-L13930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13881-L13930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13881-L13930) · [Before (L13880-L13929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13880-L13929)

```diff
-     md: () => Rm,
-     Wb: () => lm,
-     Ob: () => Im,
-     fb: () => Nm,
-     Gb: () => sm,
-     wb: () => pm,
-     Yb: () => Mm,
-     ib: () => Km,
-     ma: () => Qm,
-     Ha: () => qm,
-     Ua: () => cm,
-     da: () => Xm,
-     xa: () => tm,
-     Aa: () => jm,
-     Da: () => Zm,
-     Ba: () => Cm,
- ... (34 more removed lines; see GitHub link above)
+     XQ: () => Vm,
+     me: () => Dm,
+     xe: () => um,
+     Qe: () => Pm,
+     ae: () => tm,
+     Xe: () => Jm,
+     Oe: () => Am,
+     ne: () => Zm,
+     ge: () => km,
+     Ye: () => om,
+     ve: () => Sm,
+     ce: () => Tm,
+     Ke: () => rm,
+     ye: () => dm,
+     ee: () => sm,
+     Fe: () => Gm,
+ ... (34 more added lines; see GitHub link above)
```

#### 497. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13936` → after: `L13937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13937) · [Before (L13936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13936)

```diff
-   var Lm = Um(66792),
+   var cm = Qm(66553),
```

#### 498. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13958` → after: `L13959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13959) · [Before (L13958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13958)

```diff
-       this.__wbg_generation !== RH && IH("yb");
+       this.__wbg_generation !== bx && Dx("Cy");
```

#### 499. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13965` → after: `L13966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13966) · [Before (L13965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13965)

```diff
-       VH.lj6l(mm, 0)
+       Wx.nVIc(mm, 0)
```

#### 500. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13968-L13969` → after: `L13969-L13970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13969-L13970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13969-L13970) · [Before (L13968-L13969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13968-L13969)

```diff
-       this.__wbg_generation !== RH && IH("yb");
-       const Hm = JH(mm, VH.JFJ6, VH.OtTl),
+       this.__wbg_generation !== bx && Dx("Cy");
+       const xm = Nx(mm, Wx.a95s, Wx.boCj),
```

#### 501. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13971` → after: `L13972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13972) · [Before (L13971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13971)

```diff
-       VH.yWg1(this.__wbg_ptr, Hm, Um)
+       Wx.UcIl(this.__wbg_ptr, xm, Qm)
```

#### 502. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13974-L13975` → after: `L13975-L13976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13975-L13976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13975-L13976) · [Before (L13974-L13975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13974-L13975)

```diff
-       this.__wbg_generation !== RH && IH("yb");
-       const Hm = JH(mm, VH.JFJ6, VH.OtTl),
+       this.__wbg_generation !== bx && Dx("Cy");
+       const xm = Nx(mm, Wx.a95s, Wx.boCj),
```

#### 503. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13977` → after: `L13978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13978) · [Before (L13977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13977)

```diff
-       VH.xXHs(this.__wbg_ptr, Hm, Um)
+       Wx.bshD(this.__wbg_ptr, xm, Qm)
```

#### 504. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13980-L13981` → after: `L13981-L13982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13981-L13982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13981-L13982) · [Before (L13980-L13981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13980-L13981)

```diff
-       this.__wbg_generation !== RH && IH("yb");
-       return VH.YRGa(this.__wbg_ptr) >>> 0
+       this.__wbg_generation !== bx && Dx("Cy");
+       return Wx.FfJy(this.__wbg_ptr) >>> 0
```

#### 505. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13984` → after: `L13985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13985) · [Before (L13984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13984)

```diff
-       const mm = VH.dkV1();
+       const mm = Wx.yehi();
```

#### 506. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13988-L13989` → after: `L13989-L13990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13989-L13990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13989-L13990) · [Before (L13988-L13989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13988-L13989)

```diff
-       this.__wbg_generation !== RH && IH("yb");
-       return VH.r46a(this.__wbg_ptr) >>> 0
+       this.__wbg_generation !== bx && Dx("Cy");
+       return Wx.sMmF(this.__wbg_ptr) >>> 0
```

#### 507. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13992-L13993` → after: `L13993-L13994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13993-L13994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13993-L13994) · [Before (L13992-L13993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13992-L13993)

```diff
-       this.__wbg_generation !== RH && IH("yb");
-       return VH.bLo5(this.__wbg_ptr) >>> 0
+       this.__wbg_generation !== bx && Dx("Cy");
+       return Wx.cLIQ(this.__wbg_ptr) >>> 0
```

#### 508. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13996-L13997` → after: `L13997-L13998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13997-L13998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13997-L13998) · [Before (L13996-L13997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13996-L13997)

```diff
-       this.__wbg_generation !== RH && IH("yb");
-       return VH.Huzg(this.__wbg_ptr) >>> 0
+       this.__wbg_generation !== bx && Dx("Cy");
+       return Wx.vVSs(this.__wbg_ptr) >>> 0
```

#### 509. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14003` → after: `L14004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14004) · [Before (L14003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14003)

```diff
-       this.__wbg_generation !== RH && IH("Eb");
+       this.__wbg_generation !== bx && Dx("Ry");
```

#### 510. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14010` → after: `L14011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14011) · [Before (L14010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14010)

```diff
-       VH.cMwi(mm, 0)
+       Wx.ViYw(mm, 0)
```

#### 511. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14013-L14014` → after: `L14014-L14015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14014-L14015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14014-L14015) · [Before (L14013-L14014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14013-L14014)

```diff
-       this.__wbg_generation !== RH && IH("Eb");
-       return VH.XGCy(this.__wbg_ptr, mm) >>> 0
+       this.__wbg_generation !== bx && Dx("Ry");
+       return Wx.hC8i(this.__wbg_ptr, mm) >>> 0
```

#### 512. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14017-L14018` → after: `L14018-L14019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14018-L14019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14018-L14019) · [Before (L14017-L14018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14017-L14018)

```diff
-       this.__wbg_generation !== RH && IH("Eb");
-       return VH.rL9d(this.__wbg_ptr, mm) >>> 0
+       this.__wbg_generation !== bx && Dx("Ry");
+       return Wx.yRhz(this.__wbg_ptr, mm) >>> 0
```

#### 513. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14021` → after: `L14022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14022) · [Before (L14021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14021)

```diff
-       const Hm = VH.oNHx(void 0 === (Um = mm) || null === Um ? Number.MAX_SAFE_INTEGER : mm >>> 0);
+       const xm = Wx.D4y0(void 0 === (Qm = mm) || null === Qm ? Number.MAX_SAFE_INTEGER : mm >>> 0);
```

#### 514. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14026-L14027` → after: `L14027-L14028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14027-L14028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14027-L14028) · [Before (L14026-L14027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14026-L14027)

```diff
-       this.__wbg_generation !== RH && IH("Eb");
-       return VH.yVrz(this.__wbg_ptr) >>> 0
+       this.__wbg_generation !== bx && Dx("Ry");
+       return Wx.qG9U(this.__wbg_ptr) >>> 0
```

#### 515. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14030-L14031` → after: `L14031-L14032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14031-L14032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14031-L14032) · [Before (L14030-L14031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14030-L14031)

```diff
-       this.__wbg_generation !== RH && IH("Eb");
-       return VH.F05n(this.__wbg_ptr) >>> 0
+       this.__wbg_generation !== bx && Dx("Ry");
+       return Wx.TDpK(this.__wbg_ptr) >>> 0
```

#### 516. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14034-L14035` → after: `L14035-L14036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14035-L14036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14035-L14036) · [Before (L14034-L14035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14034-L14035)

```diff
-       this.__wbg_generation !== RH && IH("Eb");
-       return VH.UYw5(this.__wbg_ptr, mm) >>> 0
+       this.__wbg_generation !== bx && Dx("Ry");
+       return Wx.sB6I(this.__wbg_ptr, mm) >>> 0
```

#### 517. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14040` → after: `L14041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14041) · [Before (L14040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14040)

```diff
-     const Um = JH(mm, VH.JFJ6, VH.OtTl),
+     const Qm = Nx(mm, Wx.a95s, Wx.boCj),
```

#### 518. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14042` → after: `L14043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14043) · [Before (L14042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14042)

```diff
-       xm = VH.yB0T(Um, dm, Hm);
+       Xm = Wx.FLDN(Qm, am, xm);
```

#### 519. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14047` → after: `L14048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14048) · [Before (L14047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14047)

```diff
-     VH.xt0W()
+     Wx.m5Iv()
```

#### 520. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14051` → after: `L14052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14052) · [Before (L14051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14051)

```diff
-     return VH.skP7() >>> 0
+     return Wx.v4ZB() >>> 0
```

#### 521. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14055` → after: `L14056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14056) · [Before (L14055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14055)

```diff
-     return 0 !== VH.d9o1(mm)
+     return 0 !== Wx.JNhr(mm)
```

#### 522. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14059` → after: `L14060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14060) · [Before (L14059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14059)

```diff
-     return 0 !== VH.bzrH(mm)
+     return 0 !== Wx.sbEO(mm)
```

#### 523. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14063` → after: `L14064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14064) · [Before (L14063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14063)

```diff
-     VH.dHXM(mm)
+     Wx.bhED(mm)
```

#### 524. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14067` → after: `L14068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14068) · [Before (L14067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14067)

```diff
-     return VH.mcGC() >>> 0
+     return Wx.NUtF() >>> 0
```

#### 525. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14071` → after: `L14072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14072) · [Before (L14071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14071)

```diff
-     return VH.a4mS() >>> 0
+     return Wx.I4fO() >>> 0
```

#### 526. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14075` → after: `L14076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14076) · [Before (L14075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14075)

```diff
-     return 0 !== VH.a1kY()
+     return 0 !== Wx.DW1d()
```

#### 527. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14079` → after: `L14080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14080) · [Before (L14079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14079)

```diff
-     return VH.fYvk() >>> 0
+     return Wx.RNbq() >>> 0
```

#### 528. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14085` → after: `L14086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14086) · [Before (L14085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14085)

```diff
-       const Um = VH.CNRI();
+       const Qm = Wx.MIYo();
```

#### 529. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14088` → after: `L14089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14089) · [Before (L14088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14088)

```diff
-       VH.WK5A(mm, Hm, 1)
+       Wx.Dnue(mm, xm, 1)
```

#### 530. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14093` → after: `L14094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14094) · [Before (L14093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14093)

```diff
-     VH.Avbj(pH(mm))
+     Wx.hbjv(tx(mm))
```

#### 531. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14097` → after: `L14098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14098) · [Before (L14097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14097)

```diff
-     const Hm = nH(mm, VH.JFJ6),
+     const xm = fx(mm, Wx.a95s),
```

#### 532. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14099` → after: `L14100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14100) · [Before (L14099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14099)

```diff
-     return VH.jmVL(Hm, Um) >>> 0
+     return Wx.CXgL(xm, Qm) >>> 0
```

#### 533. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14103` → after: `L14104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14104) · [Before (L14103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14103)

```diff
-     return VH.WnUl(mm, Hm, Um) >>> 0
+     return Wx.PfS2(mm, xm, Qm) >>> 0
```

#### 534. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14107` → after: `L14108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14108) · [Before (L14107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14107)

```diff
-     return VH.p7u2() >>> 0
+     return Wx.vZ3u() >>> 0
```

#### 535. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14111` → after: `L14112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14112) · [Before (L14111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14111)

```diff
-     return VH.QpTp(mm, Hm, Um, dm, xm) >>> 0
+     return Wx.Vpks(mm, xm, Qm, am, Xm) >>> 0
```

#### 536. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14115` → after: `L14116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14116) · [Before (L14115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14115)

```diff
-     return VH.w0E5() >>> 0
+     return Wx.VB8U() >>> 0
```

#### 537. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14119` → after: `L14120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14120) · [Before (L14119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14119)

```diff
-     return VH.mgdt() >>> 0
+     return Wx.uAIy() >>> 0
```

#### 538. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14123` → after: `L14124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14124) · [Before (L14123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14123)

```diff
-     const Am = oH(xm, VH.JFJ6),
+     const Om = hx(Xm, Wx.a95s),
```

#### 539. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14125` → after: `L14126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14126) · [Before (L14125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14125)

```diff
-     return VH.gJtU(mm, Hm, Um, dm, Am, Dm) >>> 0
+     return Wx.oNu3(mm, xm, Qm, am, Om, nm) >>> 0
```

#### 540. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14129` → after: `L14130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14130) · [Before (L14129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14129)

```diff
-     return VH.lxsw(mm, Hm, Um, dm, xm, Am, Dm, Bm) >>> 0
+     return Wx.Umtt(mm, xm, Qm, am, Xm, Om, nm, gm) >>> 0
```

#### 541. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14133` → after: `L14134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14134) · [Before (L14133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14133)

```diff
-     return VH.WCIn() >>> 0
+     return Wx.Eh8a() >>> 0
```

#### 542. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14137` → after: `L14138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14138) · [Before (L14137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14137)

```diff
-     return VH.ppnZ() >>> 0
+     return Wx.Bg2x() >>> 0
```

#### 543. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14141` → after: `L14142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14142) · [Before (L14141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14141)

```diff
-     const Um = zH(mm, VH.JFJ6),
+     const Qm = Ux(mm, Wx.a95s),
```

#### 544. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14143` → after: `L14144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14144) · [Before (L14143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14143)

```diff
-       xm = nH(Hm, VH.JFJ6),
+       Xm = fx(xm, Wx.a95s),
```

#### 545. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14145` → after: `L14146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14146) · [Before (L14145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14145)

```diff
-     return VH.GV3o(Um, dm, xm, Am) >>> 0
+     return Wx.Pjtf(Qm, am, Xm, Om) >>> 0
```

#### 546. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14149` → after: `L14150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14150) · [Before (L14149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14149)

```diff
-     return VH.Ua4f() >>> 0
+     return Wx.ygqk() >>> 0
```

#### 547. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14153` → after: `L14154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14154) · [Before (L14153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14153)

```diff
-     return VH.BWWN(mm, Hm, Um, dm, xm, Am) >>> 0
+     return Wx.FmwO(mm, xm, Qm, am, Xm, Om) >>> 0
```

#### 548. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14157` → after: `L14158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14158) · [Before (L14157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14157)

```diff
-     const Mm = nH(dm, VH.JFJ6),
+     const Am = fx(am, Wx.a95s),
```

#### 549. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14159` → after: `L14160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14160) · [Before (L14159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14159)

```diff
-       Qm = nH(xm, VH.JFJ6),
+       km = fx(Xm, Wx.a95s),
```

#### 550. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14161` → after: `L14162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14162) · [Before (L14161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14161)

```diff
-       cm = nH(Am, VH.JFJ6),
+       Sm = fx(Om, Wx.a95s),
```

#### 551. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14163` → after: `L14164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14164) · [Before (L14163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14163)

```diff
-       tm = nH(Dm, VH.JFJ6),
+       rm = fx(nm, Wx.a95s),
```

#### 552. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14165` → after: `L14166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14166) · [Before (L14165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14165)

```diff
-       Zm = oH(Bm, VH.JFJ6),
+       sm = hx(gm, Wx.a95s),
```

#### 553. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14167` → after: `L14168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14168) · [Before (L14167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14167)

```diff
-       nm = zH(Pm, VH.JFJ6),
+       fm = Ux(Ym, Wx.a95s),
```

#### 554. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14169` → after: `L14170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14170) · [Before (L14169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14169)

```diff
-       zm = oH(Lm, VH.JFJ6),
+       Um = hx(cm, Wx.a95s),
```

#### 555. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14171` → after: `L14172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14172) · [Before (L14171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14171)

```diff
-       um = oH(Fm, VH.JFJ6),
+       wm = hx(Km, Wx.a95s),
```

#### 556. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14173` → after: `L14174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14174) · [Before (L14173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14173)

```diff
-       em = oH(hm, VH.JFJ6),
+       Em = hx(ym, Wx.a95s),
```

#### 557. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14175` → after: `L14176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14176) · [Before (L14175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14175)

```diff
-       rm = oH(bm, VH.JFJ6),
+       pm = hx(em, Wx.a95s),
```

#### 558. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14177` → after: `L14178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14178) · [Before (L14177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14177)

```diff
-       ym = oH(am, VH.JFJ6),
+       Mm = hx(Fm, Wx.a95s),
```

#### 559. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14179` → after: `L14180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14180) · [Before (L14179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14179)

```diff
-       Vm = oH(Rm, VH.JFJ6),
+       Wm = hx(Vm, Wx.a95s),
```

#### 560. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14181` → after: `L14182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14182) · [Before (L14181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14181)

```diff
-     return VH.DfSV(mm, Hm, Um, Mm, Km, Qm, qm, cm, Xm, tm, jm, Zm, Cm, nm, om, zm, Jm, um, Tm, em, Sm, rm, gm, ym, Em, km, Vm, Wm, lm, Im, Nm, sm, pm) >>> 0
+     return Wx.EGiS(mm, xm, Qm, Am, Zm, km, om, Sm, Tm, rm, dm, sm, Gm, fm, hm, Um, Nm, wm, Im, Em, Bm, pm, lm, Mm, im, bm, Wm, jm, Dm, um, Pm, tm, Jm) >>> 0
```

#### 561. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14185` → after: `L14186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14186) · [Before (L14185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14185)

```diff
-     const dm = nH(Hm, VH.JFJ6),
+     const am = fx(xm, Wx.a95s),
```

#### 562. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14187` → after: `L14188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14188) · [Before (L14187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14187)

```diff
-       Am = nH(Um, VH.JFJ6),
+       Om = fx(Qm, Wx.a95s),
```

#### 563. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14189` → after: `L14190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14190) · [Before (L14189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14189)

```diff
-     return VH.EZ6Q(mm, dm, xm, Am, Dm)
+     return Wx.uutv(mm, am, Xm, Om, nm)
```

#### 564. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14193` → after: `L14194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14194) · [Before (L14193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14193)

```diff
-     return VH.w0Gq() >>> 0
+     return Wx.CCTB() >>> 0
```

#### 565. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14200` → after: `L14201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14201) · [Before (L14200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14200)

```diff
-       }(dm, VH.JFJ6),
+       }(am, Wx.a95s),
```

#### 566. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14202` → after: `L14203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14203) · [Before (L14202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14202)

```diff
-       Bm = oH(xm, VH.JFJ6),
+       gm = hx(Xm, Wx.a95s),
```

#### 567. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14204` → after: `L14205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14205) · [Before (L14204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14204)

```diff
-     return VH.faV5(mm, Hm, Um, Am, Dm, Bm, Pm)
+     return Wx.XwOB(mm, xm, Qm, Om, nm, gm, Ym)
```

#### 568. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14208` → after: `L14209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14209) · [Before (L14208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14208)

```diff
-     const Am = oH(mm, VH.JFJ6),
+     const Om = hx(mm, Wx.a95s),
```

#### 569. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14210` → after: `L14211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14211) · [Before (L14210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14210)

```diff
-       Bm = oH(Hm, VH.JFJ6),
+       gm = hx(xm, Wx.a95s),
```

#### 570. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14212` → after: `L14213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14213) · [Before (L14212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14212)

```diff
-       Lm = oH(Um, VH.JFJ6),
+       cm = hx(Qm, Wx.a95s),
```

#### 571. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14214` → after: `L14215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14215) · [Before (L14214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14214)

```diff
-       hm = oH(dm, VH.JFJ6),
+       ym = hx(am, Wx.a95s),
```

#### 572. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14216` → after: `L14217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14217) · [Before (L14216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14216)

```diff
-       am = oH(xm, VH.JFJ6),
+       Fm = hx(Xm, Wx.a95s),
```

#### 573. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14218` → after: `L14219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14219) · [Before (L14218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14218)

```diff
-     VH.geQ6(Am, Dm, Bm, Pm, Lm, Fm, hm, bm, am, km)
+     Wx.LFup(Om, nm, gm, Ym, cm, Km, ym, em, Fm, bm)
```

#### 574. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14222` → after: `L14223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14223) · [Before (L14222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14222)

```diff
-     VH.Z6rj(mm, Hm, Um, dm)
+     Wx.D6N4(mm, xm, Qm, am)
```

#### 575. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14226` → after: `L14227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14227) · [Before (L14226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14226)

```diff
-     const Um = zH(mm, VH.JFJ6),
+     const Qm = Ux(mm, Wx.a95s),
```

#### 576. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14228` → after: `L14229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14229) · [Before (L14228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14228)

```diff
-       xm = nH(Hm, VH.JFJ6),
+       Xm = fx(xm, Wx.a95s),
```

#### 577. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14230` → after: `L14231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14231) · [Before (L14230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14230)

```diff
-     return VH.CVG6(Um, dm, xm, Am) >>> 0
+     return Wx.n2jE(Qm, am, Xm, Om) >>> 0
```

#### 578. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14234` → after: `L14235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14235) · [Before (L14234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14234)

```diff
-     return VH.tCSg(mm, Hm, Um, dm, xm) >>> 0
+     return Wx.IKJo(mm, xm, Qm, am, Xm) >>> 0
```

#### 579. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14238` → after: `L14239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14239) · [Before (L14238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14238)

```diff
-     return VH.pQ8y() >>> 0
+     return Wx.Tw3L() >>> 0
```

#### 580. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14242` → after: `L14243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14243) · [Before (L14242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14242)

```diff
-     const xm = nH(mm, VH.JFJ6),
+     const Xm = fx(mm, Wx.a95s),
```

#### 581. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14244` → after: `L14245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14245) · [Before (L14244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14244)

```diff
-       Dm = oH(Hm, VH.JFJ6),
+       nm = hx(xm, Wx.a95s),
```

#### 582. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14246` → after: `L14247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14247) · [Before (L14246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14246)

```diff
-       Pm = zH(Um, VH.JFJ6),
+       Ym = Ux(Qm, Wx.a95s),
```

#### 583. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14248` → after: `L14249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14249) · [Before (L14248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14248)

```diff
-       Fm = zH(dm, VH.JFJ6),
+       Km = Ux(am, Wx.a95s),
```

#### 584. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14250` → after: `L14251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14251) · [Before (L14250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14250)

```diff
-     return VH.fsXV(xm, Am, Dm, Bm, Pm, Lm, Fm, hm) >>> 0
+     return Wx.oATf(Xm, Om, nm, gm, Ym, cm, Km, ym) >>> 0
```

#### 585. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14254` → after: `L14255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14255) · [Before (L14254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14254)

```diff
-     const Bm = nH(mm, VH.JFJ6),
+     const gm = fx(mm, Wx.a95s),
```

#### 586. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14256` → after: `L14257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14257) · [Before (L14256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14256)

```diff
-       Lm = oH(Hm, VH.JFJ6),
+       cm = hx(xm, Wx.a95s),
```

#### 587. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14258` → after: `L14259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14259) · [Before (L14258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14258)

```diff
-       hm = zH(Um, VH.JFJ6),
+       ym = Ux(Qm, Wx.a95s),
```

#### 588. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14260` → after: `L14261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14261) · [Before (L14260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14260)

```diff
-       am = zH(dm, VH.JFJ6),
+       Fm = Ux(am, Wx.a95s),
```

#### 589. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14262` → after: `L14263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14263) · [Before (L14262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14262)

```diff
-       Rm = zH(xm, VH.JFJ6),
+       Vm = Ux(Xm, Wx.a95s),
```

#### 590. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14264` → after: `L14265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14265) · [Before (L14264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14264)

```diff
-     return VH.ijxJ(Bm, Pm, Lm, Fm, hm, bm, am, km, Rm, lm, Am, Dm) >>> 0
+     return Wx.A6c9(gm, Ym, cm, Km, ym, em, Fm, bm, Vm, Dm, Om, nm) >>> 0
```

#### 591. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14268` → after: `L14269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14269) · [Before (L14268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14268)

```diff
-     return VH.eSyE(mm, Hm, Um)
+     return Wx.O0Mg(mm, xm, Qm)
```

#### 592. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14272` → after: `L14273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14273) · [Before (L14272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14272)

```diff
-     VH.FkOw()
+     Wx.q8dw()
```

#### 593. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14276` → after: `L14277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14277) · [Before (L14276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14276)

```diff
-     const Am = nH(mm, VH.JFJ6),
+     const Om = fx(mm, Wx.a95s),
```

#### 594. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14278` → after: `L14279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14279) · [Before (L14278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14278)

```diff
-       Bm = VH.cDQi(Am, Dm, Hm, Um, dm, xm);
+       gm = Wx.hzS7(Om, nm, xm, Qm, am, Xm);
```

#### 595. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14280` → after: `L14281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14281) · [Before (L14280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14280)

```diff
-     return 0 !== Bm[0] && (Pm = MH(Bm[0], Bm[1]).slice(), VH.WK5A(Bm[0], 8 * Bm[1], 8)), Pm
+     return 0 !== gm[0] && (Ym = Jx(gm[0], gm[1]).slice(), Wx.Dnue(gm[0], 8 * gm[1], 8)), Ym
```

#### 596. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14285` → after: `L14286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14286) · [Before (L14285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14285)

```diff
-       const Bm = nH(mm, VH.JFJ6),
+       const gm = fx(mm, Wx.a95s),
```

#### 597. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14287` → after: `L14288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14288) · [Before (L14287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14287)

```diff
-         Lm = VH.OOBe(Bm, Pm, Hm, Um, dm, xm, Am, function(mm) {
+         cm = Wx.Feh5(gm, Ym, xm, Qm, am, Xm, Om, function(mm) {
```

#### 598. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14292` → after: `L14293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14293) · [Before (L14292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14292)

```diff
-       return 0 !== Lm[0] && (Fm = MH(Lm[0], Lm[1]).slice(), VH.WK5A(Lm[0], 8 * Lm[1], 8)), Fm
+       return 0 !== cm[0] && (Km = Jx(cm[0], cm[1]).slice(), Wx.Dnue(cm[0], 8 * cm[1], 8)), Km
```

#### 599. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14299` → after: `L14300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14300) · [Before (L14299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14299)

```diff
-     const Bm = zH(mm, VH.JFJ6),
+     const gm = Ux(mm, Wx.a95s),
```

#### 600. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14301` → after: `L14302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14302) · [Before (L14301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14301)

```diff
-       Lm = nH(Hm, VH.JFJ6),
+       cm = fx(xm, Wx.a95s),
```

#### 601. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14303` → after: `L14304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14304) · [Before (L14303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14303)

```diff
-       hm = zH(dm, VH.JFJ6),
+       ym = Ux(am, Wx.a95s),
```

#### 602. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14305` → after: `L14306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14306) · [Before (L14305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14305)

```diff
-       am = nH(xm, VH.JFJ6),
+       Fm = fx(Xm, Wx.a95s),
```

#### 603. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14307` → after: `L14308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14308) · [Before (L14307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14307)

```diff
-       Rm = zH(Am, VH.JFJ6),
+       Vm = Ux(Om, Wx.a95s),
```

#### 604. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14309` → after: `L14310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14310) · [Before (L14309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14309)

```diff
-       Im = nH(Dm, VH.JFJ6),
+       um = fx(nm, Wx.a95s),
```

#### 605. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14311` → after: `L14312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14312) · [Before (L14311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14311)

```diff
-     return VH.R0fM(Bm, Pm, Lm, Fm, Um, hm, bm, am, km, Rm, lm, Im, Nm) >>> 0
+     return Wx.FigN(gm, Ym, cm, Km, Qm, ym, em, Fm, bm, Vm, Dm, um, Pm) >>> 0
```

#### 606. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14315` → after: `L14316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14316) · [Before (L14315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14315)

```diff
-     return VH.XjKa() >>> 0
+     return Wx.wiUE() >>> 0
```

#### 607. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14319` → after: `L14320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14320) · [Before (L14319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14319)

```diff
-     return VH.DrmA() >>> 0
+     return Wx.yAbE() >>> 0
```

#### 608. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14323` → after: `L14324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14324) · [Before (L14323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14323)

```diff
-     return VH.CzyQ(mm, Hm, Um, dm, xm, Am) >>> 0
+     return Wx.vxs8(mm, xm, Qm, am, Xm, Om) >>> 0
```

#### 609. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14327` → after: `L14328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14328) · [Before (L14327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14327)

```diff
-     return VH.qWma(mm, Hm, Um, dm, xm, Am, Dm, Bm) >>> 0
+     return Wx.HrRi(mm, xm, Qm, am, Xm, Om, nm, gm) >>> 0
```

#### 610. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14331` → after: `L14332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14332) · [Before (L14331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14331)

```diff
-     return VH.N7sZ() >>> 0
+     return Wx.gMcR() >>> 0
```

#### 611. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14335` → after: `L14336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14336) · [Before (L14335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14335)

```diff
-     return VH.nMi0() >>> 0
+     return Wx.QWzi() >>> 0
```
