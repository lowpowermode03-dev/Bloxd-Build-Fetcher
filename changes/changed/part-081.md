# Changed — Bundle Modifications Report (Part 081 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `81 / 182` (**261** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 080](part-080.md) · [Part 082 →](part-082.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/worldgenWorker.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/worldgenWorker.js` (748 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032)

#### 45. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L606-L607` → after: `L857-L869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L857-L869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L857-L869) · [Before (L606-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L606-L607)

```diff
-           getGroundHeight(mm, Hm) {
-             return -3 + this.height.getOctaves(mm, Hm)
+           addBiomeFloraToColumn(mm, xm, Qm, am, Xm, Om, nm) {
+             const Ym = this.mound(am, Om);
+             if (Ym) {
+               const gm = nm + 1 - Xm;
+               for (let Xm = 0; Xm < Ym.height && gm + Xm < this.vy; Xm++) gm + Xm >= 0 && mm.set(am - xm, gm + Xm, Om - Qm, Ym.block);
+               return
+             }
+             const cm = gm(am, Om, this.salt);
+             let Km = 0;
+             for (const em of Nm.d) {
+               var ym;
+               if (Km += null !== (ym = this.chances[em]) && void 0 !== ym ? ym : 0, cm < Km) return void(wm.has(em) && this.sinkholes.taking(am, Om) || this.place(mm, am - xm, nm + 1 - Xm, Om - Qm, em, gm(am, Om, 1540483477 ^ this.salt)))
+             }
```

#### 46. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L609-L611` → after: `L871-L879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L871-L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L871-L879) · [Before (L609-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L609-L611)

```diff
-           soilTop(mm, Hm, Um) {
-             const dm = Bm(mm, Um, 461845907 ^ this.noise.salt);
-             return dm < .05 ? this.ids["Mossy Messy Stone"] : dm < .08 ? this.ids["Messy Stone"] : dm < .09 ? this.ids["Cracked Stone Bricks"] : this.noise.fine(mm, Um) > -.1 ? this.ids["Overgrown Dry Grass Block"] : this.ids["Dry Grass Block"]
+           place(mm, xm, Qm, am, Xm, Om) {
+             const nm = (Xm, Om) => {
+                 Qm + Xm >= 0 && Qm + Xm < this.vy && mm.set(xm, Qm + Xm, am, Om)
+               },
+               gm = this.ids;
+             if ("rock" === Xm) {
+               const mm = Om < .5 ? gm.rock1 : Om < .8 ? gm.rock2 : gm.rock3;
+               nm(0, mm), Om < .3 && nm(1, mm)
+             } else "rubble" === Xm ? nm(0, Om < .55 ? gm.rubble1 : Om < .75 ? gm.rubble2 : gm.rubble3) : "dryCactus" === Xm ? (nm(0, gm.dryCactus), Om < .5 && nm(1, gm.dryCactus)) : "tallGrass" === Xm ? (nm(0, gm.tallGrass), nm(1, gm.tallGrassTop)) : nm(0, gm[Xm])
```

#### 47. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L614` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L882) · [Before (L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L614)

```diff
-         class DH extends em {
+         class Em extends Um.h {
```

#### 48. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L616-L625` → after: `L884-L887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L884-L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L884-L887) · [Before (L616-L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L616-L625)

```diff
-             super(mm, Hm, Um, `${dm}SaltFlats`, Am, Dm), this.key = "saltFlats", this.floraChances = {
-               deadBush: .002,
-               bone: 6e-4
-             }, this.outcropChance = bm.saltFlats, this.canyonStrength = 0, this.strataDepth = 6, this.height = void 0, this.treeMinDist = null, this.topsoilBlockType = this.ids.Chalk, this.lowsoilBlockType = this.ids.Sand, this.height = new xm.i([{
-               amplitude: 1.5,
-               frequency: 1 / 120
-             }, {
-               amplitude: .6,
-               frequency: .05
-             }], `${dm}SaltFlatsHeight`)
+             super(mm, xm, Qm, am, Xm, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null), this.noise = Om, this.key = void 0, this.grassChance = 0, this.tallGrassChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.mapleTreeCh … [truncated]
+             const nm = {};
+             for (const gm of ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange B … [truncated]
+             this.ids = nm, this.lowsoilBlockType = nm.Dirt
```

#### 49. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L627-L635` → after: `L889-L892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L889-L892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L889-L892) · [Before (L627-L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L627-L635)

```diff
-           heightNoises() {
-             return [this.height]
-           }
-           getGroundHeight(mm, Hm) {
-             return -8 + this.height.getOctaves(mm, Hm)
-           }
-           soilTop(mm, Hm, Um) {
-             const dm = this.noise.patch(mm, Um);
-             return dm > .5 ? this.ids.Sand : dm < -.55 ? this.ids.Clay : this.ids.Chalk
+           init() {
+             super.init();
+             const mm = new Im(this.blockMetadata, this.vy, this.noise, this.seed, this.floraChances, ((mm, xm) => this.mound(mm, xm)));
+             this.floraGenerator = mm, this.floraSalt = mm.salt
```

#### 50. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L637-L638` → after: `L894-L903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L894-L903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L894-L903) · [Before (L637-L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L637-L638)

```diff
-           soilBelow(mm, Hm, Um, dm) {
-             return Hm >= dm - 2 ? this.ids.Sand : this.ids.Clay
+           wastelandTables() {
+             return {
+               shared: this.noise.shared,
+               look: this.key,
+               heights: this.heightNoises(),
+               canyonCut: this.canyonStrength * this.canyonDepth,
+               outcropChance: this.outcropChance,
+               floraSalt: this.floraSalt,
+               floraChances: this.floraChances
+             }
```

#### 51. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L640-L641` → after: `L905-L907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L905-L907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L905-L907) · [Before (L640-L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L640-L641)

```diff
-           getStrataBlock(mm, Hm, Um, dm) {
-             return this.noise.sinkholes.wallBlock(mm, Hm, Um, dm)
+           getHeightmapVal(mm, xm) {
+             const Qm = this.getGroundHeight(mm, xm);
+             return this.canyonStrength > 0 ? Qm - this.canyonStrength * this.canyonDepth * this.noise.canyonDepth(mm, xm) : Qm
```

#### 52. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L643-L656` → after: `L909-L910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L909-L910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L909-L910) · [Before (L643-L656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L643-L656)

```diff
-         }
-         class BH extends em {
-           constructor(mm, Hm, Um, dm, Am, Dm) {
-             super(mm, Hm, Um, `${dm}SurvivorGrove`, Am, Dm), this.key = "survivorGrove", this.floraChances = {
-               grass: .12,
-               tallGrass: .015,
-               deadBush: .004
-             }, this.mapleTreeChance = 6, this.deadTreeChance = 1, this.canyonStrength = .3, this.outcropChance = bm.survivorGrove, this.height = void 0, this.treeMinDist = 9, this.topsoilBlockType = this.ids["Grass Block"], this.height = new xm.i([{
-               amplitude: 4,
-               frequency: 1 / 70
-             }, {
-               amplitude: 2,
-               frequency: 1 / 30
-             }], `${dm}SurvivorGroveHeight`)
+           carveGround(mm, xm, Qm) {
+             return this.noise.sinkholes.carveGround(mm, xm, Qm)
```

#### 53. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L658-L659` → after: `L912-L913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L912-L913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L912-L913) · [Before (L658-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L658-L659)

```diff
-           heightNoises() {
-             return [this.height]
+           allowsPrefab(mm, xm, Qm, am, Xm) {
+             return this.noise.sinkholes.clearsPrefab(mm, xm, Qm, am, Xm)
```

#### 54. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L661-L662` → after: `L915-L919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L915-L919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L915-L919) · [Before (L661-L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L661-L662)

```diff
-           getGroundHeight(mm, Hm) {
-             return -3 + this.height.getOctaves(mm, Hm)
+           getTopsoilBlock(mm, xm, Qm) {
+             const am = this.noise.sinkholes.wallBlock(mm, xm, Qm, xm);
+             return am || (this.outcropDistance(mm, Qm) <= 2 ? function(mm, xm, Qm, am) {
+               return Ym(mm, xm, Qm, am ^ ym) < .85
+             }(mm, xm, Qm, this.noise.salt) ? this.ids["Copper Ore"] : this.ids.Andesite : this.soilTop(mm, xm, Qm))
```

#### 55. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L665` → after: `L922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L922) · [Before (L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L665)

```diff
-             return this.noise.fine(mm, Um) < -.6 ? this.ids["Dry Grass Block"] : this.ids["Grass Block"]
+             return this.topsoilBlockType
```

#### 56. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L667-L668` → after: `L924-L926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L924-L926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L924-L926) · [Before (L667-L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L667-L668)

```diff
-           getDryBedBlock(mm, Hm, Um) {
-             return this.ids.Dirt
+           getLowsoilBlockType(mm, xm, Qm, am) {
+             const Xm = this.noise.sinkholes.wallBlock(mm, xm, Qm, am);
+             return Xm || (xm >= am - 2 && this.outcropDistance(mm, Qm) <= 1 ? this.ids["Copper Ore"] : this.soilBelow(mm, xm, Qm, am))
```

#### 57. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L670-L696` → after: `L928-L929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L928-L929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L928-L929) · [Before (L670-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L670-L696)

```diff
-         }
-         const PH = {
-           buildBiomes: function(mm) {
-             let {
-               Bb: Hm,
-               blockMetadata: Um,
-               worldGenerator: dm,
-               seed: xm,
-               biomeOpts: Dm,
-               biomeAt: Bm
-             } = mm;
-             const Pm = [Hm, Um, dm, xm, Dm, new gm(xm, Um, Bm)],
-               Fm = {
-                 dustFlats: new UH(...Pm),
-                 scorchedMesa: new dH(...Pm),
-                 shatteredHighlands: new xH(...Pm),
- ... (11 more removed lines; see GitHub link above)
+           soilBelow(mm, xm, Qm, am) {
+             return this.copperSeam(mm, xm, Qm) || this.lowsoilBlockType
```

#### 58. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L698-L713` → after: `L931-L937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L931-L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L931-L937) · [Before (L698-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L698-L713)

```diff
-         }
-       },
-       445: (mm, Hm, Um) => {
-         Um.d(Hm, {
-           e: () => dm
-         });
-         class dm {
-           constructor(mm, Hm) {
-             this.keyToValueTable = mm, this.valueToKeyTable = void 0;
-             const Um = {};
-             for (const dm in this.keyToValueTable) {
-               const mm = this.keyToValueTable[dm];
-               if (void 0 !== Um[mm]) throw new Error(`Duplicate value found in bi-directional table: ${String(mm)}`);
-               Um[mm] = "string" === Hm ? dm : Number(dm)
-             }
-             this.valueToKeyTable = Um
+           outcropDistance(mm, xm) {
+             const Qm = function(mm, xm, Qm, am) {
+               const Xm = Math.floor(mm / 36),
+                 Om = Math.floor(xm / 36);
+               return Fm(Xm, Om, Qm) >= am ? 1 / 0 : Math.abs(mm - bm(Xm, Om, Qm, 1)) + Math.abs(xm - bm(Xm, Om, Qm, 2))
+             }(mm, xm, this.noise.salt, this.outcropChance);
+             return Qm <= 2 && this.noise.sinkholes.taking(mm, xm) ? 1 / 0 : Qm
```

#### 59. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L715-L716` → after: `L939-L946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L939-L946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L939-L946) · [Before (L715-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L715-L716)

```diff
-           get(mm) {
-             return this.keyToValueTable[mm]
+           mound(mm, xm) {
+             const Qm = function(mm, xm, Qm, am) {
+               return 0 === am || 1 === am && gm(mm, xm, Qm ^ ym ^ 3) < .5 ? 2 - am : 0
+             }(mm, xm, this.noise.salt, this.outcropDistance(mm, xm));
+             return Qm > 0 ? {
+               block: this.ids["Copper Ore"],
+               height: Qm
+             } : null
```

#### 60. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L718-L722` → after: `L948-L954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L948-L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L948-L954) · [Before (L718-L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L718-L722)

```diff
-           entries() {
-             return Object.keys(this.keyToValueTable).map((mm => {
-               const Hm = this.keyToValueTable[mm];
-               return [this.valueToKeyTable[Hm], Hm]
-             }))
+           copperSeam(mm, xm, Qm) {
+             return function(mm, xm, Qm, am, Xm) {
+               const Om = 1013904242 ^ am;
+               if ((7 & xm) !== (7 & Om) || Ym(mm >> 3, xm, Qm >> 3, Om) >= .5) return !1;
+               const nm = Xm(mm, Qm);
+               return nm > .05 && nm < .95 && Ym(mm, xm, Qm, Om) < .75
+             }(mm, xm, Qm, this.noise.salt, ((mm, xm) => this.noise.canyonDepth(mm, xm))) ? this.ids["Copper Ore"] : 0
```

#### 61. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L724-L725` → after: `L956-L958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L956-L958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L956-L958) · [Before (L724-L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L724-L725)

```diff
-           reverseGet(mm) {
-             return this.valueToKeyTable[mm]
+           getDryBedBlock(mm, xm, Qm) {
+             const am = this.noise.patch(mm + 900, Qm);
+             return am > .45 ? this.ids.Sand : am < -.6 ? this.ids.Clay : this.ids.Gravel
```

#### 62. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L728-L759` → after: `L961-L964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L961-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L961-L964) · [Before (L728-L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L728-L759)

```diff
-       },
-       66912: (mm, Hm, Um) => {
-         Um.d(Hm, {
-           b: () => xm
-         });
-         var dm = Um(66914);
-         class xm {
-           constructor(mm, Hm, Um, xm) {
-             let Am = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new dm.d,
-               Dm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {
-                 x: 0,
-                 y: 0,
-                 z: 0
-               },
-               Bm = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
-               Pm = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
- ... (16 more removed lines; see GitHub link above)
+         var Bm = Qm(66686);
+ 
+         function pm(mm) {
+           return mm < 0 ? 0 : mm > 1 ? 1 : mm
```

#### 63. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L767-L776` → after: `L967-L1006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L967-L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L967-L1006) · [Before (L767-L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L767-L776)

```diff
-           constructor() {
-             this.storage = new Map, this.zeroStorage = new Map, this.mutationCountMask = 2147483647, this.mutationCount = 0, this.itemCount = 0, this.hasBoxes = !1
-           }
-           set(mm, Hm, Um, dm) {
-             this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
-             const xm = 1023 & mm | (1023 & Hm) << 10 | (1023 & Um) << 20;
-             let Am = dm;
-             if (Pm(mm) && Pm(Hm) && Pm(Um) || (Am = new Lm(mm, Hm, Um, dm), this.hasBoxes = !0), Math.abs(mm) < 512 && Math.abs(Hm) < 512 && Math.abs(Um) < 512) {
-               const mm = this.unbox(this.zeroStorage.get(xm));
-               return this.zeroStorage.has(xm) || this.itemCount++, this.zeroStorage.set(xm, Am), mm
+           constructor(mm, xm, Qm) {
+             this.salt = void 0, this.sinkholes = void 0, this.canyon = void 0, this.canyonWarp = void 0, this.canyonMask = void 0, this.patchNoise = void 0, this.fineNoise = void 0, this.shared = void 0, this.canyonAtX = NaN, this.canyonAtZ = NaN, this.canyonAt = 0, this.salt = f … [truncated]
+               return nm(`${mm}Wasteland`)
+             }(mm);
+             const am = (0, Bm.g)(mm);
+             this.sinkholes = new hm({
+               salt: this.salt,
+               globalHeight: am
+             }, xm, ((mm, xm) => this.fine(mm, xm)), ((mm, xm) => {
+               return am = Qm(mm, xm), Object.hasOwn(cm, am.key) ? am.key : null;
+               var am
+             })), this.canyon = new Xm.g([{
+               amplitude: 1,
+               frequency: 1 / 260
+             }], `${mm}WastelandCanyon`), this.canyonWarp = new Xm.g([{
+               amplitude: 28,
+ ... (24 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L791-L804` → after: `L1009-L1018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1009-L1018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1009-L1018) · [Before (L791-L804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L791-L804)

```diff
-           remove(mm, Hm, Um) {
-             this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
-             const dm = 1023 & mm | (1023 & Hm) << 10 | (1023 & Um) << 20;
-             if (Math.abs(mm) < 512 && Math.abs(Hm) < 512 && Math.abs(Um) < 512) return void(this.zeroStorage.delete(dm) && this.itemCount--);
-             const xm = mm >> 10 & 1023 | (Hm >> 10 & 1023) << 10 | (Um >> 10 & 1023) << 20,
-               Am = this.storage.get(xm);
-             Am && Am.delete(dm) && this.itemCount--
-           }
-           removeBy(mm) {
-             for (const {
-                 x: Hm,
-                 y: Um,
-                 z: dm,
-                 val: xm
+           canyonDepth(mm, xm) {
+             if (mm === this.canyonAtX && xm === this.canyonAtZ) return this.canyonAt;
+             let Qm = 0;
+             const am = pm(2.5 * (this.canyonMask.getOctaves(mm, xm) + .15));
+             if (am > 0) {
+               const Xm = Math.abs(this.canyon.getOctaves(mm + this.canyonWarp.getOctaves(mm, xm), xm + this.canyonWarp.getOctaves(mm + 311, xm - 173))),
+                 Om = .09 * am;
+               if (Xm < Om) {
+                 const mm = pm((Om - Xm) / (.45 * Om));
+                 Qm = mm * mm * (3 - 2 * mm)
```

#### 65. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L810-L874` → after: `L1023-L1024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1023-L1024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1023-L1024) · [Before (L810-L874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L810-L874)

```diff
-           unbox(mm) {
-             return this.hasBoxes && hm(mm) ? mm.val : mm
-           }* iterate(mm) {
-             let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : am;
-             const Um = this.mutationCount;
-             for (const dm of Hm(this.zeroStorage)) {
-               if (!this.zeroStorage.has(dm)) continue;
-               const Hm = this.zeroStorage.get(dm);
-               if (this.hasBoxes && hm(Hm) ? yield {
-                   x: Hm.x,
-                   y: Hm.y,
-                   z: Hm.z,
-                   val: Hm.val
-                 } : yield {
-                   x: xm(dm),
-                   y: Am(dm),
- ... (49 more removed lines; see GitHub link above)
+           patch(mm, xm) {
+             return this.patchNoise.getOctaves(mm, xm)
```

#### 66. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L876-L879` → after: `L1026-L1027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1026-L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1026-L1027) · [Before (L876-L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L876-L879)

```diff
-           getNumItemsVerySlowly() {
-             let mm = 0;
-             for (const Hm of this.storage.values()) mm += Hm.size;
-             return mm += this.zeroStorage.size, mm
+           fine(mm, xm) {
+             return this.fineNoise.getOctaves(mm, xm)
```

#### 67. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L884-L888` → after: `L1037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1037) · [Before (L884-L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L884-L888)

```diff
-           return mm << 22 >> 22
-         }
- 
-         function Am(mm) {
-           return mm << 12 >> 22
+           return Uint8Array.from(atob(mm), (mm => mm.charCodeAt(0)))
```

#### 68. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L891-L892` → after: `L1041-L1053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1041-L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1041-L1053) · [Before (L891-L892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L891-L892)

```diff
-         function Dm(mm) {
-           return mm << 2 >> 22
+         function Cm() {
+           return Lm ??= function() {
+             const mm = new Wm.b;
+             return mm.set(0, 0, 0, zm("5BMAAh0CiAEBHQGIAQEdA4gBBB0BiAECHQ8AAoEBAYgBAYEBBIgBAYEBBYgBA4EBDwAFgQEBiAEFfwOBAQOIAQ8AAYIBBYABBX8BgAEBggEBgAEBggEBgAEBggEPAAGCAQWAAQV/AYIBBIABAYIBDwABggEFgAEFfwGAAQEAA4ABAYIBDwABggEFgAEFfwWAAQGCAQ8AAYIBAYABAQAMgAECggEPAAGCAQWAAQKCAQiAAQGCA … [truncated]
+               x: 0,
+               y: 0,
+               z: 0
+             }, {
+               x: 29,
+               y: 40,
+               z: 29
+             }, mm)
+           }(), Lm
```

#### 69. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L896-L900` → after: `L1107-L1113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1107-L1113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1107-L1113) · [Before (L896-L900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L896-L900)

```diff
-           return ((mm >> Um & 1023) << 10 | Hm >> Um & 1023) << 12 >> 12
-         }
- 
-         function Pm(mm) {
-           return mm << 12 >> 12 === mm && (0 !== mm || 1 / mm > 0)
+           return (0, Um.$)(mm, [{
+             prefab: mx,
+             frequency: Qm
+           }, ...Um.e.map((mm => ({
+             prefab: mm,
+             frequency: xm
+           })))])
```

#### 70. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L902-L904` → after: `L1115-L1127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1115-L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1115-L1127) · [Before (L902-L904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L902-L904)

```diff
-         class Lm {
-           constructor(mm, Hm, Um, dm) {
-             this.x = mm, this.y = Hm, this.z = Um, this.val = dm, Fm.add(this)
+         class Qx extends Em {
+           constructor(mm, xm, Qm, Om, nm, gm) {
+             super(mm, xm, Qm, `${Om}DustFlats`, nm, gm, xx(am.i.MEDIUM, 1.25, Rm)), this.key = "dustFlats", this.floraChances = {
+               deadBush: .012,
+               rock: .0015,
+               bone: 2e-4
+             }, this.deadTreeChance = 3, this.fallenLogChance = 1, this.outcropChance = em.dustFlats, this.height = void 0, this.treeMinDist = 20, this.topsoilBlockType = this.ids["Dry Grass Block"], this.height = new Xm.g([{
+               amplitude: 5,
+               frequency: 1 / 90
+             }, {
+               amplitude: 2,
+               frequency: 1 / 30
+             }], `${Om}DustFlatsHeight`)
```

#### 71. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L906-L922` → after: `L1129-L1130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1129-L1130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1129-L1130) · [Before (L906-L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L906-L922)

```diff
-         }
-         const Fm = new WeakSet;
- 
-         function hm(mm) {
-           return "object" === typeof mm && null !== mm && Fm.has(mm)
-         }
- 
-         function bm(mm) {
-           return mm.keys()
-         }
- 
-         function am(mm) {
-           return Array.from(mm.keys()).sort(((mm, Hm) => mm - Hm))
-         }
-         class km extends Error {
-           constructor() {
- ... (1 more removed lines; see GitHub link above)
+           heightNoises() {
+             return [this.height]
```

#### 72. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L924-L938` → after: `L1132-L1133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1132-L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1132-L1133) · [Before (L924-L938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L924-L938)

```diff
-         }
-       },
-       66883: (mm, Hm, Um) => {
-         Um.d(Hm, {
-           e: () => dm,
-           h: () => Dm
-         });
-         class dm {
-           constructor(mm, Hm, Um) {
-             var dm;
-             this.name = mm, this.max = Hm, this.vy = Um, this.head = new Bm(0, null, null), this.size = 0, this.epoch = 0, this.epochStartMs = Date.now(), this.hits = 0, this.misses = 0;
-             const xm = setInterval((() => {
-               this.dropIdleEntriesIfDue(Date.now())
-             }), Um);
-             null === (dm = xm.unref) || void 0 === dm || dm.call(xm)
+           getGroundHeight(mm, xm) {
+             return -2 + this.height.getOctaves(mm, xm)
```

#### 73. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L940-L941` → after: `L1135-L1140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1135-L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1135-L1140) · [Before (L940-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L940-L941)

```diff
-           setMax(mm) {
-             for (this.max = mm; this.size > mm;) this.drop(this.head.prev)
+           soilTop(mm, xm, Qm) {
+             const am = this.noise.patch(mm, Qm);
+             if (am > .45) return this.ids.Gravel;
+             if (am < -.55) return this.ids.Sand;
+             const Xm = this.noise.fine(mm, Qm);
+             return Xm > .3 ? this.ids["Messy Dirt"] : Xm < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
```

#### 74. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L943-L944` → after: `L1142-L1157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1142-L1157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1142-L1157) · [Before (L943-L944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L943-L944)

```diff
-           partition() {
-             return new xm(this)
+         }
+         class ax extends Em {
+           constructor(mm, xm, Qm, am, Om, nm) {
+             super(mm, xm, Qm, `${am}ScorchedMesa`, Om, nm), this.key = "scorchedMesa", this.floraChances = {
+               deadBush: .015,
+               dryCactus: .0012,
+               rock: 8e-4
+             }, this.outcropChance = em.scorchedMesa, this.deadTreeChance = 1, this.strataDepth = 90, this.canyonStrength = 1.3, this.height = void 0, this.bandPalette = void 0, this.treeMinDist = 45, this.topsoilBlockType = this.ids["Red Sand"], this.lowsoilBlockType = this.ids[" … [truncated]
+               amplitude: 40,
+               frequency: 1 / 300
+             }, {
+               amplitude: 12,
+               frequency: 1 / 80
+             }], `${am}ScorchedMesaHeight`);
+             const gm = this.ids;
+             this.bandPalette = [gm["Orange Baked Clay"], gm["Baked Clay"], gm["Orange Baked Clay"], gm["Brown Baked Clay"], gm["Red Baked Clay"], gm["Orange Baked Clay"], gm["Yellow Baked Clay"], gm["Baked Clay"], gm["Light Gray Baked Clay"], gm["Red Baked Clay"], gm["White Baked … [truncated]
```

#### 75. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L946-L953` → after: `L1159-L1160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1159-L1160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1159-L1160) · [Before (L946-L953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L946-L953)

```diff
-           stats() {
-             return {
-               name: this.name,
-               size: this.size,
-               max: this.max,
-               hits: this.hits,
-               misses: this.misses
-             }
+           heightNoises() {
+             return [this.height]
```

#### 76. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L955-L957` → after: `L1162-L1167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1162-L1167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1162-L1167) · [Before (L955-L957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L955-L957)

```diff
-           recordLookup(mm) {
-             if (void 0 !== mm) return this.hits++, mm.epoch = this.epoch, this.head.next !== mm && (Pm(mm), this.linkFirst(mm)), mm.value;
-             this.misses++
+           getGroundHeight(mm, xm) {
+             const Qm = this.height.getOctaves(mm, xm) + 8;
+             if (Qm <= 6) return .6 * Qm;
+             const am = (Qm - 6) / 9,
+               Xm = Math.floor(am);
+             return 3.6 + 9 * (Xm + pm((am - Xm - .7) / .3)) * 1.5
```

#### 77. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L959-L960` → after: `L1169-L1170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1169-L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1169-L1170) · [Before (L959-L960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L959-L960)

```diff
-           add(mm) {
-             this.dropIdleEntriesIfDue(Date.now()), mm.epoch = this.epoch, this.linkFirst(mm), this.size++, this.size > this.max && this.drop(this.head.prev)
+           soilTop(mm, xm, Qm) {
+             return xm >= 12 ? this.ids["Red Sand"] : this.noise.fine(mm, Qm) > .45 ? this.ids["Messy Dirt"] : this.ids["Red Sand"]
```

#### 78. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L962-L963` → after: `L1172-L1173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1172-L1173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1172-L1173) · [Before (L962-L963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L962-L963)

```diff
-           replace(mm, Hm) {
-             Pm(mm), this.size--, this.add(Hm)
+           soilBelow(mm, xm, Qm, am) {
+             return xm >= am - 1 ? this.ids["Red Sand"] : this.getStrataBlock(mm, xm, Qm, am) || this.lowsoilBlockType
```

#### 79. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L965-L966` → after: `L1175-L1182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1175-L1182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1175-L1182) · [Before (L965-L966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L965-L966)

```diff
-           dropIdleEntriesIfDue(mm) {
-             mm - this.epochStartMs >= this.vy && (this.dropEntriesIdleSince(this.epoch - 1), this.epoch++, this.epochStartMs = mm)
+           getStrataBlock(mm, xm, Qm, am) {
+             if (xm < -8) return 0;
+             const Xm = this.noise.patch(.25 * mm, .25 * Qm),
+               Om = Math.floor((xm + 4 * Xm) / 3);
+             return function(mm, xm, Qm, am, Xm, Om, nm) {
+               const cm = 1541459225 ^ am;
+               return Xm > .15 && xm >= nm - 16 && gm(Om, 1, cm) < .25 && Ym(mm, xm, Qm, cm) < .06
+             }(mm, xm, Qm, this.noise.salt, Xm, Om, am) ? this.ids["Gold Ore"] : this.bandPalette[Math.floor(gm(Om, 0, this.noise.salt) * this.bandPalette.length)]
```

#### 80. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L968-L969` → after: `L1184-L1185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1184-L1185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1184-L1185) · [Before (L968-L969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L968-L969)

```diff
-           dropEntriesIdleSince(mm) {
-             for (; this.size > 0 && this.head.prev.epoch < mm;) this.drop(this.head.prev)
+           getDryBedBlock(mm, xm, Qm) {
+             return this.ids["Red Sand"]
```

#### 81. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L971-L972` → after: `L1187-L1202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1187-L1202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1187-L1202) · [Before (L971-L972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L971-L972)

```diff
-           drop(mm) {
-             Pm(mm), mm.entries.delete(mm.key), this.size--
+         }
+         class Xx extends Em {
+           constructor(mm, xm, Qm, am, Om, nm) {
+             super(mm, xm, Qm, `${am}ShatteredHighlands`, Om, nm), this.key = "shatteredHighlands", this.floraChances = {
+               deadBush: .006,
+               rock: .004
+             }, this.outcropChance = em.shatteredHighlands, this.deadTreeChance = 2, this.fallenLogChance = 1, this.strataDepth = 24, this.canyonStrength = .3, this.ridge1 = void 0, this.ridge2 = void 0, this.bumps = void 0, this.treeMinDist = 30, this.topsoilBlockType = this.ids[ … [truncated]
+               amplitude: 60,
+               frequency: 1 / 240
+             }], `${am}HighlandsRidge1`), this.ridge2 = new Xm.g([{
+               amplitude: 25,
+               frequency: 1 / 110
+             }], `${am}HighlandsRidge2`), this.bumps = new Xm.g([{
+               amplitude: 6,
+               frequency: .02
+             }], `${am}HighlandsBumps`)
```

#### 82. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L974-L976` → after: `L1204-L1229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1204-L1229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1204-L1229) · [Before (L974-L976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L974-L976)

```diff
-           linkFirst(mm) {
-             const Hm = this.head.next;
-             mm.prev = this.head, mm.next = Hm, Hm.prev = mm, this.head.next = mm
+           heightNoises() {
+             return [this.ridge1, this.ridge2, this.bumps]
+           }
+           getGroundHeight(mm, xm) {
+             return 1.2 * (85 - Math.abs(this.ridge1.getOctaves(mm, xm)) - Math.abs(this.ridge2.getOctaves(mm, xm))) - 25 + this.bumps.getOctaves(mm, xm)
+           }
+           soilTop(mm, xm, Qm) {
+             const am = this.noise.fine(mm, Qm);
+             return xm > 58 ? am > .35 ? this.ids.Gravel : am < -.4 ? this.ids.Andesite : this.ids.Stone : xm > 36 ? am > .25 ? this.ids.Gravel : am < -.45 ? this.ids.Stone : this.ids["Rocky Dirt"] : am > .3 ? this.ids["Messy Dirt"] : am < -.5 ? this.ids["Rocky Dirt"] : this.ids[" … [truncated]
+           }
+           soilBelow(mm, xm, Qm, am) {
+             const Xm = this.peakSeam(mm, xm, Qm);
+             return 0 !== Xm ? Xm : xm > 50 ? this.ids.Stone : xm > 34 ? this.ids["Rocky Dirt"] : this.ids.Dirt
+           }
+           getStrataBlock(mm, xm, Qm, am) {
+             return this.peakSeam(mm, xm, Qm)
+ ... (10 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L979-L981` → after: `L1232-L1245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1232-L1245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1232-L1245) · [Before (L979-L981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L979-L981)

```diff
-         class xm {
-           constructor(mm) {
-             this.partitioner = mm, this.entries = new Map
+         class Ox extends Em {
+           constructor(mm, xm, Qm, Om, nm, gm) {
+             super(mm, xm, Qm, `${Om}RuinFields`, nm, gm, xx(am.i.HIGH, 2.25, Hm)), this.key = "ruinFields", this.floraChances = {
+               deadBush: .02,
+               rubble: .008,
+               rock: .001,
+               bone: 3e-4
+             }, this.outcropChance = em.ruinFields, this.deadTreeChance = 3, this.fallenLogChance = 2, this.canyonStrength = .45, this.height = void 0, this.treeMinDist = 12, this.topsoilBlockType = this.ids["Overgrown Dry Grass Block"], this.height = new Xm.g([{
+               amplitude: 3,
+               frequency: 1 / 80
+             }, {
+               amplitude: 1.5,
+               frequency: .04
+             }], `${Om}RuinFieldsHeight`)
```

#### 84. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L983-L984` → after: `L1247-L1248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1247-L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1247-L1248) · [Before (L983-L984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L983-L984)

```diff
-           get(mm, Hm) {
-             return this.partitioner.recordLookup(this.entries.get(Dm(mm, Hm)))
+           heightNoises() {
+             return [this.height]
```

#### 85. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L986-L990` → after: `L1250-L1255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1250-L1255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1250-L1255) · [Before (L986-L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L986-L990)

```diff
-           set(mm, Hm, Um) {
-             const dm = Dm(mm, Hm),
-               xm = new Bm(dm, Um, this.entries),
-               Am = this.entries.get(dm);
-             this.entries.set(dm, xm), void 0 === Am ? this.partitioner.add(xm) : this.partitioner.replace(Am, xm)
+           getGroundHeight(mm, xm) {
+             return -3 + this.height.getOctaves(mm, xm)
+           }
+           soilTop(mm, xm, Qm) {
+             const am = gm(mm, Qm, 461845907 ^ this.noise.salt);
+             return am < .05 ? this.ids["Mossy Messy Stone"] : am < .08 ? this.ids["Messy Stone"] : am < .09 ? this.ids["Cracked Stone Bricks"] : this.noise.fine(mm, Qm) > -.1 ? this.ids["Overgrown Dry Grass Block"] : this.ids["Dry Grass Block"]
```

#### 86. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L993-L996` → after: `L1258-L1286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1258-L1286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1258-L1286) · [Before (L993-L996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L993-L996)

```diff
-         const Am = 2 ** 25;
- 
-         function Dm(mm, Hm) {
-           return mm > -Am && mm < Am && Hm > -Am && Hm < Am ? mm * (2 * Am) + Hm : `${mm}|${Hm}`
+         class nx extends Em {
+           constructor(mm, xm, Qm, am, Om, nm) {
+             super(mm, xm, Qm, `${am}SaltFlats`, Om, nm), this.key = "saltFlats", this.floraChances = {
+               deadBush: .002,
+               bone: 6e-4
+             }, this.outcropChance = em.saltFlats, this.canyonStrength = 0, this.strataDepth = 6, this.height = void 0, this.treeMinDist = null, this.topsoilBlockType = this.ids.Chalk, this.lowsoilBlockType = this.ids.Sand, this.height = new Xm.g([{
+               amplitude: 1.5,
+               frequency: 1 / 120
+             }, {
+               amplitude: .6,
+               frequency: .05
+             }], `${am}SaltFlatsHeight`)
+           }
+           heightNoises() {
+             return [this.height]
+           }
+ ... (13 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L998-L1000` → after: `L1288-L1312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1288-L1312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1288-L1312) · [Before (L998-L1000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L998-L1000)

```diff
-         class Bm {
-           constructor(mm, Hm, Um) {
-             this.key = mm, this.value = Hm, this.entries = Um, this.prev = this, this.next = this, this.epoch = 0
+         class gx extends Em {
+           constructor(mm, xm, Qm, am, Om, nm) {
+             super(mm, xm, Qm, `${am}SurvivorGrove`, Om, nm), this.key = "survivorGrove", this.floraChances = {
+               grass: .12,
+               tallGrass: .015,
+               deadBush: .004
+             }, this.mapleTreeChance = 6, this.deadTreeChance = 1, this.canyonStrength = .3, this.outcropChance = em.survivorGrove, this.height = void 0, this.treeMinDist = 9, this.topsoilBlockType = this.ids["Grass Block"], this.height = new Xm.g([{
+               amplitude: 4,
+               frequency: 1 / 70
+             }, {
+               amplitude: 2,
+               frequency: 1 / 30
+             }], `${am}SurvivorGroveHeight`)
+           }
+           heightNoises() {
+             return [this.height]
+ ... (9 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1003-L1005` → after: `L1315-L1341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1315-L1341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1315-L1341) · [Before (L1003-L1005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1003-L1005)

```diff
- 
-         function Pm(mm) {
-           mm.prev.next = mm.next, mm.next.prev = mm.prev
+         const Yx = {
+           buildBiomes: function(mm) {
+             let {
+               vy: xm,
+               blockMetadata: Qm,
+               worldGenerator: am,
+               seed: Xm,
+               biomeOpts: nm,
+               biomeAt: gm
+             } = mm;
+             const Ym = [xm, Qm, am, Xm, nm, new lm(Xm, Qm, gm)],
+               Km = {
+                 dustFlats: new Qx(...Ym),
+                 scorchedMesa: new ax(...Ym),
+                 shatteredHighlands: new Xx(...Ym),
+                 ruinFields: new Ox(...Ym),
+ ... (11 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1008-L1014` → after: `L1344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1344) · [Before (L1008-L1014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1008-L1014)

```diff
-       66923: (mm, Hm, Um) => {
-         function dm(mm) {
-           const Hm = atob(mm),
-             Um = new Uint8Array(Hm.length);
-           for (let dm = 0; dm < Hm.length; dm++) Um[dm] = Hm.charCodeAt(dm);
-           return Um
-         }
+       422: (mm, xm, Qm) => {
```

#### 90. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1016-L1017` → after: `L1346-L1371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1346-L1371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1346-L1371) · [Before (L1016-L1017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1016-L1017)

```diff
-           d: () => dm
-         })
+           e: () => am
+         });
+         class am {
+           constructor(mm, xm) {
+             this.keyToValueTable = mm, this.valueToKeyTable = void 0;
+             const Qm = {};
+             for (const am in this.keyToValueTable) {
+               const mm = this.keyToValueTable[am];
+               if (void 0 !== Qm[mm]) throw new Error(`Duplicate value found in bi-directional table: ${String(mm)}`);
+               Qm[mm] = "string" === xm ? am : Number(am)
+             }
+             this.valueToKeyTable = Qm
+           }
+           get(mm) {
+             return this.keyToValueTable[mm]
+           }
+ ... (10 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1019` → after: `L1373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1373) · [Before (L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1019)

```diff
-       66892: (mm, Hm, Um) => {
+       66666: (mm, xm, Qm) => {
```

#### 92. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1021-L1045` → after: `L1375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1375) · [Before (L1021-L1045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1021-L1045)

```diff
-           b: () => gm,
-           f: () => cm,
-           j: () => jm,
-           k: () => Wm,
-           n: () => Om,
-           q: () => im,
-           s: () => Zm,
-           v: () => em,
-           x: () => Ym,
-           z: () => wm,
-           C: () => ym,
-           E: () => Cm,
-           G: () => um,
-           H: () => nm,
-           I: () => rm,
-           J: () => Em,
- ... (9 more removed lines; see GitHub link above)
+           e: () => Xm
```

#### 93. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1047-L1060` → after: `L1377-L1402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1377-L1402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1377-L1402) · [Before (L1047-L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1047-L1060)

```diff
-         var dm = Um(66842),
-           xm = Um(469),
-           Am = Um(66901),
-           Dm = Um(66905),
-           Bm = Um(66912),
-           Pm = Um(66914),
-           Lm = Um(66923);
- 
-         function Fm(mm, Hm, Um) {
-           const dm = new Pm.d;
-           for (const Am of Um) {
-             const mm = dm.get(Am.chunkX, Am.chunkY, Am.chunkZ);
-             if (!(0, xm.L)(mm)) throw new Error(`Duplicate chunk at ${Am.chunkX}, ${Am.chunkY}, ${Am.chunkZ}`);
-             dm.set(Am.chunkX, Am.chunkY, Am.chunkZ, Am.rle)
+         var am = Qm(66670);
+         class Xm {
+           constructor(mm, xm, Qm, Xm) {
+             let Om = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new am.b,
+               nm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {
+                 x: 0,
+                 y: 0,
+                 z: 0
+               },
+               gm = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
+               Ym = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+             this.name = mm, this.startOffset = xm, this.dimensions = Qm, this.rleChunkStorage = Xm, this.blockData = Om, this.pasteOffset = nm, this.lobbyCode = gm, this.disjoint = Ym
+           }
+           getRLEChunk(mm, xm, Qm) {
+             return this.rleChunkStorage.get(mm, xm, Qm)
+           }
+ ... (10 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1068-L1271` → after: `L1405-L1412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1405-L1412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1405-L1412) · [Before (L1068-L1271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1068-L1271)

```diff
-         const hm = {
-           treeJungleLarge1: Fm("treeJungleLarge1", {
-             x: 31,
-             y: 33,
-             z: 31
-           }, [{
-             chunkX: 0,
-             chunkY: 0,
-             chunkZ: 0,
-             rle: (0, Lm.d)("8BsAAtMBHgAB0wG/BwAB0wEeAAXTARsABdMBoAYAAeAPHwAB4A8fAAHgDx8AAeAPGwAB0wEDAAHgDxsABtMBGQAH0wEZAAbTAdsCAAPTAR0ABNMBGwAF0wGcBAAH0wEYAArTARcAAdMBAwAE0wH4AQAB4A8fAAHgDx8AAeAPAtMBHAAF0wEaAAjTARkAB9MBHQAC0wE6AAEYoQMABNMBAgAB0wEYAAnTARYACtMBFwAC0wEEAALTAbYBAAHg … [truncated]
-           }, {
-             chunkX: 0,
-             chunkY: 1,
-             chunkZ: 0,
-             rle: (0, Lm.d)("gIACAA==")
-           }]),
- ... (188 more removed lines; see GitHub link above)
+       },
+       66670: (mm, xm, Qm) => {
+         Qm.d(xm, {
+           b: () => am
+         });
+         class am {
+           constructor() {
+             this.storage = new Map, this.zeroStorage = new Map, this.mutationCountMask = 2147483647, this.mutationCount = 0, this.itemCount = 0, this.hasBoxes = !1
```

#### 95. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1273-L1480` → after: `L1414-L1537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1414-L1537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1414-L1537) · [Before (L1273-L1480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1273-L1480)

```diff
-           return new Bm.b(mm, {
-             x: 0,
-             y: 0,
-             z: 0
-           }, Hm, dm)
-         }
-         const am = {
-           rockJungleLarge1: bm("rockJungleLarge1", {
-             x: 30,
-             y: 19,
-             z: 30
-           }, [{
-             chunkX: 0,
-             chunkY: 0,
-             chunkZ: 0,
-             rle: (0, Lm.d)("xgEAAWcDAAFnGwAFZwwAAWcDAAFnCwADZwMAAWcDAAFnBQAFZwcAAWcDAAFnBQAFZwYAA2cIAAVnBgADZxMAA2fhBgABZxcAAWcDAAFnAQAFZw4AAWcGAAVnAQAFZwQAAWcHAAVnBQADZwEAAWcBAANnAQABZwEABWcFAAVnBwAJZwEABWcGAANnCAAIZwMAA2cTAANnLAAD7QPNBAAXHAkABRwBAhEcCQABAgQcAQIPHAICCQACAgEcAgIB … [truncated]
- ... (192 more removed lines; see GitHub link above)
+           set(mm, xm, Qm, am) {
+             this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
+             const Xm = 1023 & mm | (1023 & xm) << 10 | (1023 & Qm) << 20;
+             let Om = am;
+             if (Ym(mm) && Ym(xm) && Ym(Qm) || (Om = new cm(mm, xm, Qm, am), this.hasBoxes = !0), Math.abs(mm) < 512 && Math.abs(xm) < 512 && Math.abs(Qm) < 512) {
+               const mm = this.unbox(this.zeroStorage.get(Xm));
+               return this.zeroStorage.has(Xm) || this.itemCount++, this.zeroStorage.set(Xm, Om), mm
+             }
+             const nm = mm >> 10 & 1023 | (xm >> 10 & 1023) << 10 | (Qm >> 10 & 1023) << 20;
+             let gm = this.storage.get(nm);
+             gm || (gm = new Map, this.storage.set(nm, gm));
+             const Km = this.unbox(gm.get(Xm));
+             return gm.has(Xm) || this.itemCount++, gm.set(Xm, Om), Km
+           }
+           get(mm, xm, Qm) {
+             var am;
+ ... (108 more added lines; see GitHub link above)
```

#### 96. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1483-L1487` → after: `L1540-L1548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1540-L1548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1540-L1548) · [Before (L1483-L1487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1483-L1487)

```diff
-           const dm = new Pm.d;
-           for (const Am of Um) {
-             const mm = dm.get(Am.chunkX, Am.chunkY, Am.chunkZ);
-             if (!(0, xm.L)(mm)) throw new Error(`Duplicate chunk at ${Am.chunkX}, ${Am.chunkY}, ${Am.chunkZ}`);
-             dm.set(Am.chunkX, Am.chunkY, Am.chunkZ, Am.rle)
+           return ((mm >> Qm & 1023) << 10 | xm >> Qm & 1023) << 12 >> 12
+         }
+ 
+         function Ym(mm) {
+           return mm << 12 >> 12 === mm && (0 !== mm || 1 / mm > 0)
+         }
+         class cm {
+           constructor(mm, xm, Qm, am) {
+             this.x = mm, this.y = xm, this.z = Qm, this.val = am, Km.add(this)
```

#### 97. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1495-L1544` → after: `L1551-L1716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1551-L1716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1551-L1716) · [Before (L1495-L1544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1495-L1544)

```diff
-         const Rm = {
-           ruinSnowLarge1: km("ruinSnowLarge1", {
-             x: 37,
-             y: 40,
-             z: 38
-           }, [{
-             chunkX: 0,
-             chunkY: 0,
-             chunkZ: 0,
-             rle: (0, Lm.d)("UgADIhwABSIbAAUiGwABIgH6CQEiAfoJASI7AAEiAQABIgEAASIaAAciGAAJIhYACyIVAAsiFQAKIhYACiIXAAMiAQABIgEAAyIXAAMiAwADIhYABCIDAAMiEwAIIgEAByIQABEiDwARIg8ABd0MByIF3QwVAAUiGwAFIhoAByIZAAgiFgANIg8AEyINABMiDQAB3QwRIgHdDA4AAd0MECIQAAHdDA8iEQAB3QwNIgHdDBYAAyIHAAPdDBIA … [truncated]
-           }, {
-             chunkX: 0,
-             chunkY: 0,
-             chunkZ: 1,
-             rle: (0, Lm.d)("gBAAAd0M/wcAAR0B3QweAAEdHwAB+gm/BwABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAdUMAd0MHAACHAEdHQAB1QwBHQHdDB0AAh0eAALdDP4GAAMcAR0cAAIcAh0cAAIcAR0B3QwcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0M/wQAASIfAAEiHwABIh8AASIfAAEiHwABIh8ABBwBHRsABBwB3QwbAAMcAR0cAAIc … [truncated]
-           }, {
- ... (34 more removed lines; see GitHub link above)
+         const Km = new WeakSet;
+ 
+         function ym(mm) {
+           return "object" === typeof mm && null !== mm && Km.has(mm)
+         }
+ 
+         function em(mm) {
+           return mm.keys()
+         }
+ 
+         function Fm(mm) {
+           return Array.from(mm.keys()).sort(((mm, xm) => mm - xm))
+         }
+         class bm extends Error {
+           constructor() {
+             super(`${am.name} has been mutated during iteration`)
+ ... (150 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1549-L1554` → after: `L1721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1721) · [Before (L1549-L1554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1549-L1554)

```diff
-             rle: (0, Lm.d)("AgAFHBsABRwbAAUcGwABHQMcAdUMGwAB1QwDHAEdGwAB3QwDHAHdDBwAAxwdAAMcHQADHB0AAxwdAAMcHQABHQEcAR0dAAEdARwBHR0AAd0MAdUMAd0MHgABHR8AAd0MnAQABxwDAAH6CQYcAR0OAAccBAABHAEdBBwB1QwOAAccBAABHQHVDAQcAd0MDgABHQUcAR0EAAHVDAHdDAHVDAIcAR0PAAEdBRwBHQQAAd0MAQABHQIcAR0PAAHd … [truncated]
-           }, {
-             chunkX: 0,
-             chunkY: 0,
-             chunkZ: 1,
-             rle: (0, Lm.d)("gEgAARwfAAHVDB8AAR0fAAHdDJ8HAAIcHgACHB4AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BAACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwAB … [truncated]
+             rle: (0, cm.b)("8BsAAtMBHgAB0wG/BwAB0wEeAAXTARsABdMBoAYAAeAPHwAB4A8fAAHgDx8AAeAPGwAB0wEDAAHgDxsABtMBGQAH0wEZAAbTAdsCAAPTAR0ABNMBGwAF0wGcBAAH0wEYAArTARcAAdMBAwAE0wH4AQAB4A8fAAHgDx8AAeAPAtMBHAAF0wEaAAjTARkAB9MBHQAC0wE6AAEYoQMABNMBAgAB0wEYAAnTARYACtMBFwAC0wEEAALTAbYBAAHg … [truncated]
```

#### 99. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1559-L1560` → after: `L1726-L1732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1726-L1732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1726-L1732) · [Before (L1559-L1560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1559-L1560)

```diff
-             rle: (0, Lm.d)("hBAAAR0fAAHVDB8AAd0MvgcAAR0BHAEdHQAB+gkBHAEdHgABHQHdDB4AAR0fAAH6Cf8GAAHdDIQwAAYiAd0MGQAC3QwEIhwABN0MtwcABiIDAAEiAt0MFAAC3QwHIgHdDBgAAt0MBSIbAAXdDJYHAAMiCQAC3QwSAAUiGwAB3QwKIhYAAt0MCCIYAAjdDPMGAAQiCwACIg8AAd0MBCIKAALdDBAACCIYAALdDAoiFgAC3QwIIhgACN0M0gYA … [truncated]
-           }, {
+             rle: (0, cm.b)("gIACAA==")
+           }]),
+           treeJungleLarge2: Km("treeJungleLarge2", {
+             x: 28,
+             y: 35,
+             z: 26
+           }, [{
```

#### 100. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1569-L1574` → after: `L1736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1736) · [Before (L1569-L1574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1569-L1574)

```diff
-             rle: (0, Lm.d)("BQABHQccAd0MAfoJAQALHAHdDAkAAd0MBxwDAAHVDAkcAR0LAAccAwABHQkcAdUMCwAHHAMAAd0MCRwB3QwLAAccBAAJHAwABxwEAAgcAR0MAAccBAAIHAHVDAwABxwEAAgcAd0MDAAHHAQAAR0HHA0ABxwEAAHVDAccDQAB1QwGHAQAAd0MBxwNAAEdBRwBHQUABxwNAAHdDAUcAR0FAAccDgAFHAHdDAUABhwBHQ4ABRwGAAHVDAUcAdUM … [truncated]
-           }, {
-             chunkX: 1,
-             chunkY: 0,
-             chunkZ: 1,
-             rle: (0, Lm.d)("gIACAA==")
+             rle: (0, cm.b)("lAQAAdMBHAAB0wEBAAPTARoABtMB2QIAA9MBHQAG0wGTAwAB0wEeAALTAR4AAtMBKAAB4A8bAAHTAQMAAeAPBQAB0wEVAAXTAQQAAtMBFQAC0wEBAAbTARoABtMB2QIABNMBGwAI0wEaAALTAQIAAdMB0QIAAtMBHQAG0wEaAAbTARsABNMBYwAE0wEFAALTARUACtMBFgAK0wEWAAnTAbcCAArTARYACtMBFwAH0wHQAgAB0wEDAAHTARoA … [truncated]
```

#### 101. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1576` → after: `L1738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1738) · [Before (L1576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1576)

```diff
-             chunkX: 1,
+             chunkX: 0,
```

#### 102. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1579-L1584` → after: `L1741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1741) · [Before (L1579-L1584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1579-L1584)

```diff
-             rle: (0, Lm.d)("iQgAAd0MAR0fAAEdHwAB3Qy19wEA")
-           }, {
-             chunkX: 1,
-             chunkY: 1,
-             chunkZ: 1,
-             rle: (0, Lm.d)("gIACAA==")
+             rle: (0, cm.b)("gIACAA==")
```

#### 103. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1586-L1589` → after: `L1743-L1746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1743-L1746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1743-L1746) · [Before (L1586-L1589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1586-L1589)

```diff
-           ruinSnowMedium1: km("ruinSnowMedium1", {
-             x: 13,
-             y: 19,
-             z: 29
+           treeMapleLarge1: Km("treeMapleLarge1", {
+             x: 24,
+             y: 27,
+             z: 24
```

#### 104. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1594` → after: `L1751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1751) · [Before (L1594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1594)

```diff
-             rle: (0, Lm.d)("AQAB3QwGHQHdDAEdAdUMAx0B3QwBAAXdDAMdBd0MBQAB3QwEHQHdDAEAAd0MAtUMAR0B3QwHAAHdDAEdAd0MCwAB3QwBHQHVDAH6CQMAAR0B+gkB3QwJAAHdDA0AAfoJAd0MBAAB+gmWBwAB3QwBHQHVDAEdBRwBHQHVDAQdAdUMBB0FHAHdDAH6CQHdDAUAAh0C1QwFHQHVDAMdA9UMCB0IAAHVDAEdAdUMAh0B1QwKHQPdDAHVDAIdAdUM … [truncated]
+             rle: (0, cm.b)("7wMAAdIBGAAB0gEBAAHSAQQAAtIBFQAB0gECAAHSAQMAAdIBAQAB0gEBAAHSARoAAdIBuwYAAdIBHgAC0gEdAAHSAQEAAtIBHQAC0gEFAAHSAQEAAtIBGwAB0gEBAATSARQAAdIBHgAB0gECAAHSAQIAAeMPAwAC0gEVAAHSAQYAAtIBHAAB0gEBAAHSAQIAAdIB1wUAAtIBGwAC0gEhAALSAR0AAtIBBAAC0gEB4w8EAAHSAQ8ABdIBAwAB … [truncated]
```

#### 105. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1596-L1599` → after: `L1753-L1756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1753-L1756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1753-L1756) · [Before (L1596-L1599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1596-L1599)

```diff
-           ruinSnowMedium2: km("ruinSnowMedium2", {
-             x: 34,
-             y: 21,
-             z: 17
+           treeMapleLarge2: Km("treeMapleLarge2", {
+             x: 32,
+             y: 34,
+             z: 32
```

#### 106. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1604` → after: `L1761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1761) · [Before (L1604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1604)

```diff
-             rle: (0, Lm.d)("CwABHB8AASMfAAEdHwABGh8AARoZAAEaBQABGhkAAYEBBQABgQG8AQABgQEfAAGBAdkEAAHdDAMAARwBIgUcAd0MHAABHQEaAR0eAAEaAYEBGwADgQEBGgGBARoAAdUMAd4MAh0BGgGBARYAAoEBBxoCgQEVAAKBAQHgDAWBAQHgDAKBARYAAoEBAgABgQECAAKBARgAAoEBAQABgQEBAAKBAQHdDBkABYEBHAADgQEeAAGBAR8AAYEB+QQA … [truncated]
+             rle: (0, cm.b)("iB4AAdIBAgAB0gEdAAHSAQEAAdIBHAAB0gGeBwAB0gEeAATSAQIAAdIBGQAB4w8BAALSAQIAAdIBGQAG0gEeAAHSAeoFAAHSAQIAAeMPAQAC0gEaAAHSAQIAAdIBAQAB0gEZAAHSARkAAdIBBAAB4w8B0gEZAAHSAQQAAdIBEQAB0gEDAAHSARwABdIBGQAB0gEBAAXSARoACNIBGQAB0gEBAAHSAQEAAtIBHAAB0gEBAAHSAY0FAALSAR0A … [truncated]
```

#### 107. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1617` → after: `L1764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1764) · [Before (L1617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1617)

```diff
-             chunkY: 0,
+             chunkY: 1,
```

#### 108. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1619` → after: `L1766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1766) · [Before (L1619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1619)

```diff
-             rle: (0, Lm.d)("gQgAASIBhgEGAAEiGAAB3gzeBwABjAUBIgEABd0MAQABIgGMBRUAASMJAAEjFQABgQEJAAGBAR8AAYYBHwAB3gz2BgABIgXdDAECAd0MGgAF3QwdAAHfDLsHAAPdDAECAd0MAwIB3QwYAALdDAGMBQHdDAGMBQLdDBwAAdAFugcAAd0MAgIBzgEC3QwEAgHdDBYAAt0MAYwFAt0MAowFAt0MGgABzwUBjAUBzQUBAAHfDBwAAdEFmgcAAd0M … [truncated]
+             rle: (0, cm.b)("gIACAA==")
```

#### 109. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1621-L1624` → after: `L1768-L1771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1768-L1771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1768-L1771) · [Before (L1621-L1624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1621-L1624)

```diff
-           ruinSnowSmall2: km("ruinSnowSmall2", {
-             x: 14,
-             y: 19,
-             z: 14
+           treePalmLarge1: Km("treePalmLarge1", {
+             x: 11,
+             y: 14,
+             z: 11
```

#### 110. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1629` → after: `L1776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1776) · [Before (L1629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1629)

```diff
-             rle: (0, Lm.d)("gQgABd0MAx0F3QwYAAHdDAHVDAH6CR4AAd0MuQcAAt0MAx0FHAPdDBUACB0CAAHfDBUAAfoJAt0MAdUMAx0B1QwbAAEdA90MAR0bAAGIAQEAAdEMAd8MAYEBGwABgQEDAAGIARsAAYEBAwABiAEbAAGIAQMAAYEBGwABiAEDAAGBARsAAoEBAQACgQEcAAKIAQGBAbcFAAHdDAEdCRwC3QwUAAHdDAMdBBwCHRcAAx0C1QwEHRcAA90MAR0C … [truncated]
+             rle: (0, cm.b)("xQoAAeYP/gcAA/ADnQgAA/AD2wcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AOdBQAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMbAAHmDwHwAwIAAfYDAgAB8AMB5g8ZAAXwAx0AAfADvAcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AP8BwAD8APdBwAD8AP+BwAB5g+6tQEA")
```

#### 111. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1631` → after: `L1778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1778) · [Before (L1631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1631)

```diff
-           ruinSnowSmall3: km("ruinSnowSmall3", {
+           treePalmLarge2: Km("treePalmLarge2", {
```

#### 112. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1633-L1634` → after: `L1780-L1781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1780-L1781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1780-L1781) · [Before (L1633-L1634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1633-L1634)

```diff
-             y: 14,
-             z: 12
+             y: 16,
+             z: 13
```

#### 113. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1639` → after: `L1786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1786) · [Before (L1639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1639)

```diff
-             rle: (0, Lm.d)("BAAC3Qz7BwAD3QwB1QwDHQLVDBoAAfoJBd0M1gcAAt0MAdUMBR0C1QwBHQHdDBYAAh0B1QwBHQXdDBcAAfoJA90MugcAAt0MAdUMAR0DAgHVDAEdAdUMAh0WAAEdAdUMAwIDHQLdDBYAAt0MAR0BLgHVDAHdDAH6CQHdDBsAAYEBHwABiAEfAAGBAR8AAYYBHgABgQECiAEeAAGIAfoFAAHdDAHVDAMCAdUMAwIB1QwBHQHVDBUAAd0MAwIB … [truncated]
+             rle: (0, cm.b)("hgsAAeYP/gcAA/ADnQgAA/AD/QcAA/AD2gcAAfADBwAB8AMYAALwAwEAAfADAQAC8APcBAAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDGgAB5g8B8AMDAAH2AwMAAfADAeYPFwAH8AMcAAHwA7sHAAHwAwcAAfADGAAC8AMBAAHwAwEAAvAD+wcAA/AD/QcAA/AD3QcAA/AD/gcA … [truncated]
```

#### 114. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1641-L1644` → after: `L1788-L1791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1788-L1791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1788-L1791) · [Before (L1641-L1644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1641-L1644)

```diff
-           ruinSnowSmall4: km("ruinSnowSmall4", {
-             x: 11,
-             y: 9,
-             z: 12
+           treePineLarge1: Km("treePineLarge1", {
+             x: 30,
+             y: 40,
+             z: 30
```

#### 115. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1649` → after: `L1796-L1801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1796-L1801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1796-L1801) · [Before (L1649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1649)

```diff
-             rle: (0, Lm.d)("AwAH3Qz5BwABHAPdDAEdARwC3QwYAAEcAwAB3QwBHRoAARwEAAEdGgABHAQAAd0MGgABHP4GAAUdAxwBHQHdDBYAASID3QwCHQHVDAIdFwABIgMAAd0MAx0B3QwXAAEiBAAD3QwYAAEiBgABHfcGAAEiAdUMBB0CHAEdARwB3QwVAAEiAtUMBx0WAAEiBd0MAR0B1QwB3QwBHRYAASICAAHQBQIAAt0MAQIB3QwdAAEdAYwFAdUMHwAB0wXV … [truncated]
+             rle: (0, cm.b)("jAIABNABHQAC0AEB5A8B0AHbBwAB5A8F0AEBqA0ZAAHQAQHkDwPQAQHkDwHQARsAAtABnwcAAtABGgABqA0I0AEXAAXQAQEAA9ABEgAC0AEFAALQAQYAAdABAeQPAdABtQEAA9ABHgAB0AG9BQAC0AEB5A8E0AEXAATQAQLkDwHQAQHkDwPQARIAAtABAeQPBNABAwAF0AEPAAXQAQoAAeQPAtABAeQPAdABDQAC0AEOAALQAZQBAAHQAQHk … [truncated]
+           }, {
+             chunkX: 0,
+             chunkY: 1,
+             chunkZ: 0,
+             rle: (0, cm.b)("zUgAA9AB/AcAAdABAagNBNABGwAD0AGdBwAB0AEgAALQARsAAeQPBtABGgAD0AEBCgHQAR0AAtABHgAC0AEfAAHkD7wGAALQAQIKHQAB0AECCgHQARsAAtABAgoC0AEBqA0ZAAHQAQMKAtABGwAC0AEBCgHQAR0AAdABAQoB0AEdAAPQAR4AAeQPnQYAAdABAgoB0AEbAAHQAQHkDwIKAtABGQAD0AECCgPQARkAAtABAwoB0AEcAAPQAR4A … [truncated]
```

#### 116. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1651-L1654` → after: `L1803-L1806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1803-L1806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1803-L1806) · [Before (L1651-L1654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1651-L1654)

```diff
-           ruinStoneLarge1: km("ruinStoneLarge1", {
-             x: 26,
-             y: 33,
-             z: 26
+           treePineLarge2: Km("treePineLarge2", {
+             x: 30,
+             y: 40,
+             z: 30
```

#### 117. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1659` → after: `L1811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1811) · [Before (L1659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1659)

```diff
-             rle: (0, Lm.d)("gQgAAQIWAAECCAABCgFkAWYBAAEKAWQBZgFkAQoBVAQAAVQBCgFkAWYBZAQAAQroBwABZKkDAAEcHgABiAGhBAABHBQAAWYSAAFkAwABZhsAAt4BHwAB3gEfAAHeAR8AAd4B9QEAARwfAAEcAYgBHQABiAEBVB0AAYgBHwABgQGoAQABMx4AAVQBMwFUHQABVAEzAVQdAAFUATMBVBsAAYEBAQABVAEzAVQbAAGBAQEAAVQBMwFUGwAFExsA … [truncated]
+             rle: (0, cm.b)("qwIAAdABAagNAtABHAAE0AG7BwAD0AEB5A8B0AEB5A8aAAHkDwbQARkABdABuwcABtABFgAL0AEUAAHQAQHkDwPQAQkAAdABsgcABtABAeQPBNABFAAM0AEB5A8C0AEPAAPQAQHkDwLQAQQAAtABAgAF0AEOAAHQAQIAAdABCwAC0AGVAQAC0AEB5A8eAAHQAbwFAAHQAQGoDQTQAQGoDRYAAagNC9ABEwAQ0AEOAAHQAQEKBtABAgAB5A8B … [truncated]
```

#### 118. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1664` → after: `L1816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1816) · [Before (L1664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1664)

```diff
-             rle: (0, Lm.d)("gIACAA==")
+             rle: (0, cm.b)("y1AAA9ABvAcAAtABAagNPAABqA0F0AEbAAHkDwLQAZwHAAPQAQHkDx4AAtABGwAG0AEbAAHQAQHkDwHQAQEKAdABHAAD0AH7BgAD0AECCh0AAdABAgoB0AEaAAHkDwLQAQIKAtABGgAB0AEDCgLQARoAAtABAgoB0AEcAAPQAR4AAdABHwAB0AGcBgAB0AEB5A8B0AECCgHQAQGoDRsAAdABAgoB0AEaAAPQAQIKA9ABGQAC0AEDCgHQARoA … [truncated]
```

#### 119. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1666-L1669` → after: `L1818-L1821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1818-L1821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1818-L1821) · [Before (L1666-L1669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1666-L1669)

```diff
-           ruinStoneLarge2: km("ruinStoneLarge2", {
-             x: 38,
-             y: 31,
-             z: 38
+           treeSpectralLarge1: Km("treeSpectralLarge1", {
+             x: 37,
+             y: 40,
+             z: 37
```

#### 120. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1674` → after: `L1826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1826) · [Before (L1674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1674)

```diff
-             rle: (0, Lm.d)("lwgAAQIBAAQCGgABIwWzBwEjGQABIwGzBwEcAR0CswcBIxkAASMBhwEBswcBhwEBHQEcASMZAAEjAR0BhwEB5AcCHQEjGQABIwGBAQEdAeQHAbMHAYcBASMZAAEjAYEBAbMHAYEBAhwBIxkAASMCgQEBhwEBHAGHAQEjGQABIwKBAQGzBwGHAQEcASMZAAEjA4EBAYcBARwBIxkAASMDgQEChwEBIxkAASMBgQEBiAECgQEBhwEBIxkAASMB … [truncated]
+             rle: (0, cm.b)("1AQAAv8MHwAB/wz3AQAC/wwdAAH/DALgDAMAAf8MGQAB/wwCAAH/DAIAAf8MHwAB/wwfAAH/DOMDAAH/DB8AAf8MHwAB/wweAAL/DB4AAeAMAf8MHAAD/wwB3QwcAAH/DALdDHYAAf8MHwAB/wwfAAH/DB8AAuAMHwAB4AweAAH/DAHgDAkAAf8MFQAB/wwJAAL/DBoAAf8MAwAB/wz6AwAB/wwfAAH/DB8AAv8MAQAB4AwCAAH/DBkAAv8M … [truncated]
```

#### 121. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1679` → after: `L1831-L1841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1831-L1841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1831-L1841) · [Before (L1679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1679)

```diff
-             rle: (0, Lm.d)("gJUBAAGBAR8AAR0fAAEjHwABiAGfAgACAh4AA7MHAYEBHAABHQGzBwGHAR0AAh0BswcdAAGBAQEdAYcBHQABhwEBHR4AAocBHgABhwEBgQEeAAKBAR4AAoEBHgACgQEeAAKIAR4AAYgBHwABgQEfAAGHAR8AAYEBHwABIx8AAYgBHwABhwEBAAJkHAABgQEBAAJkHAADgQEBZBwAA4EBHgACIx8AAYEBnQIAAQIBAAICHAABgQEBswcBgQEB … [truncated]
+             rle: (0, cm.b)("w18AAf8M3wcAAf8MPAAB/wzBBgAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MHQAB4AwBAAH/DL0HAAH/DAHgDAEAAf8MHQAD4AwB/wwbAAX/DPsFAAH/DB8AAf8MYAAB/ww/AAPgDAH/DBsABeAMHAAD4AycBwAB/wwfAALgDAP/DBsABOAMHAAC4AwD/wybBgAB/wwfAAH/DCIAAf8MHAAB/wwB4AwBAAH/DBwAAf8MAQAC/wwcAAHg … [truncated]
+           }, {
+             chunkX: 0,
+             chunkY: 1,
+             chunkZ: 0,
+             rle: (0, cm.b)("EgAB/wwfAAH/DN8HAALgDAH/DB0AAeAMAd0M3QcAAf8MA+AMAf8MHAAB/wwB4AwC3QwcAAH/DAHgDB4AAd0MngcAAf8MA+AMAf8MGwAC/wwB4AwB/wwcAAH/DALgDAL/DBsAAf8MnQcAAeAMAQAE4AwB/wwEAAL/DBQAAv8MAuAMBQAB4AwXAAH/DAHgDAL/DAUAAd0MAf8MFQAD/wwB3QwdAAH/DP0GAAH/DAPgDAH/DAMAAf8MAeAMAf8M … [truncated]
+           }, {
+             chunkX: 0,
+             chunkY: 1,
+             chunkZ: 1,
+             rle: (0, cm.b)("oDgAAf8MHwAB/wwfAAHgDB8AAv8M3gcAAeAMAf8MHgAB4AwB3QyfBwAB/wwfAAH/DB4AAeAMAf8MHgAB/wwB4Ay+BwAB4AwfAAHgDAH/DJ4PAAH/DP8HAAH/DAIAAv8MHAAB/wwB3QzdBwAC/wwBAAH/DAHgDBwAAd0MAeAMAd0M3AcAA+AMAv8MGwAB3QwB/wwB3QwC/wzbBwAE/wwB4AwbAAHdDAL/DAHgDNwHAAL/DAHgDAH/DBwAAf8M … [truncated]
```

#### 122. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1684` → after: `L1846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1846) · [Before (L1684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1684)

```diff
-             rle: (0, Lm.d)("CAACAgIABQIIAAMCCwABZAGzBwEjA7MHAoEBASMBHQYAAWQDgQEBswcMAAEdASMDswcCgQEBIwGzBwYAAWQDgQEBswcMAAEcASMBHQGzBwKIAQGBAQEjCAABiAEEgQELAAHdAQEjAYcBAYgBARwCgQEBIwcAAogBA4EBAYgBCwAB3QEBIwGBAQMcAYEBASMHAAGHAQWBAQsAAd0BASMCgQEBHAGIAQGHAQEjBgABHAaBAQsAAd0BASMCgQEB … [truncated]
+             rle: (0, cm.b)("zgQAAf8MHwAB/wwfAAH/DB8AAeAMHQAC/wwB4AwFAAH/DBcAAv8MAQAB/wwEAAH/DBcAA/8MAgAE/wwYAALgDAEABf8MGQAH/wwBAALgDAEAAf8MAgAC/wwRAAb/DALgDAEAAf8MAeAMFgAB3QwE/wwBAAHgDB0AAd0MAeAMAf8MAeAM9QUAA/8MHQAC4AwB/wwdAAT/DBsAAf8MAeAMAQAB4AwcAAT/DAEAA/8MGQAB4AwB3QwB/wwBAAP/ … [truncated]
```

#### 123. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1689-L1695` → after: `L1851-L1867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1851-L1867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1851-L1867) · [Before (L1689-L1695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1689-L1695)

```diff
-             rle: (0, Lm.d)("gIACAA==")
-           }]),
-           ruinStoneLarge3: km("ruinStoneLarge3", {
-             x: 38,
-             y: 39,
-             z: 38
-           }, [{
+             rle: (0, cm.b)("gIACAA==")
+           }, {
+             chunkX: 1,
+             chunkY: 1,
+             chunkZ: 0,
+             rle: (0, cm.b)("gIACAA==")
+           }, {
+             chunkX: 1,
+             chunkY: 1,
+             chunkZ: 1,
+             rle: (0, cm.b)("gIACAA==")
+           }]),
+           treeSpectralLarge2: Km("treeSpectralLarge2", {
+             x: 34,
+             y: 40,
+             z: 37
+ ... (1 more added lines; see GitHub link above)
```

#### 124. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1699` → after: `L1871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1871) · [Before (L1699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1699)

```diff
-             rle: (0, Lm.d)("kBAAAgIBAAECAgABAhkAAYcBAbMHAQABHAEAAbMHARwBswcBhwEXAAGHAR8AAbMHHwABhwEfAAGHAR8AAYcBHwABgQEfAAGBAR8AAYEBHwABgQEFAAHeAQHdAQGIARcAAYEBBQAC3gEBiAEXAAGIAQQAA94BAYgBFwABgQEBFAMAAt4BARQBgQEXAAGBAQFYARoBAAHeAQHdAQEUAVgBgQEXAAEjARoBUAEaAQABFAFQARQBIxkAARoBWAEa … [truncated]
+             rle: (0, cm.b)("rgUAAv8MHgAD/wwdAAL/DAHgDJkBAAH/DB8AAf8MHAAC/wwBAAH/DBwAAuAMBP8MwQQAAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DAHgDAH/DB0AAuAMAf8MHQAB4AwC/wwdAAH/DKABAAH/DBcAAf8MAeAMAf8MAgAB4AwCAAH/DMoFAAH/DBIAA/8MCgAB/wwTAAHgDAH/DAoAAf8MEgAB/wwB4AwB/wwKAAH/DBIAAf8MDAAB/wwN … [truncated]
```

#### 125. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1704` → after: `L1876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1876) · [Before (L1704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1704)

```diff
-             rle: (0, Lm.d)("gFEAARwfAAEcHwABhwEfAAGHAR8AAYcBHwABhwEfAAGHAb8NAAECHwABhwF/AAHbAR8AAdsBHwAB2wGhBgABAh0AAYcBArMHXQAB2wEfAAHbAR8AAdsBHwAB2wGgBgACAh0AAoEBAhwfAAEcngEAAYgBHwABHB8AARwfAAEcHwABiAEfAAGIAR8AAYgBHwABiAEfAAGIAR8AASP9AwABAgIAAQIcAAOHAQEcHQABHAKHAR0AA4cBHgABhwEf … [truncated]
+             rle: (0, cm.b)("4EcAAf8MwR4AAf8MHwAB/wwfAAH/DB8AAf8MHQAB/wwBAAH/DP0GAAL/DB4AAv8MHgAC/wweAALgDAH/DB0AAf8MHwAB4AwBAAH/DB0AAf8MAQAB/wyABgAB/wwcAAL/DAEAAf8MHAAE/wwcAAT/DBwABP8MHAAC/wwB4AwB/wwcAAPgDAH/DBwAA/8MHQAC/wyeBgAC/wweAAP/DB0AA/8MHQAD/wwdAAL/DB4AAeAMAv8MHQAB/wwCAAH/ … [truncated]
```

#### 126. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1709` → after: `L1881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1881) · [Before (L1709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1709)

```diff
-             rle: (0, Lm.d)("nXgAAuQHART8BwAB5AcDFB0AARQBAAEUHQAB5Ae+BwAB5AcBFAGzBx8AARoBswceAAEUARoeAAHkB50HAAEUARofAAEaAbMHHwABGgHWAx8AARQfAAHkBx8AAeQH3AYAAeQHARoBswcfAAEaAbMHHgACGh4AAeQHnQcAAeQHAxodAAEaAQABFB0AAeQHvwcAAuQHARTgVwA=")
+             rle: (0, cm.b)("BwAE/wwC4AwBAAH/DBsAAf8MAQAC/wwdAAL/DB8AAf8MAeAMAQAB/wwcAAHdDAH/DAHdDPkGAAP/DAPgDAL/DBoAA+AMAQAC/wwbAAP/DAHgDAH/DBsAAf8MAQAC/wwdAAHdDPsGAAH/DAEAAf8MBOAMHAAB/wwC4AwB/wwcAAHgDAP/DBwABP8MHAAB3QwBAAH/DAHdDPkGAAL/DAEAAf8MA+AMGwAB/wwBAAH/DAHgDB0AAuAMAv8MHAAB … [truncated]
```

#### 127. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1714` → after: `L1886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1886) · [Before (L1714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1714)

```diff
-             rle: (0, Lm.d)("gHgAAuQH/gcAAhQB5AceAAEUHwAB5Ae+BwABswcBFAHkBx0AARQfAAEUHwAB5AegBwACFB0AAbMHARQeAAEavwcAAbMHARQB5AcdAAEaHwABFB8AAeQHnwcAAhQB5AceAAEUHwAB5Ae+BwAC5Af+VwA=")
+             rle: (0, cm.b)("gEAAAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DL8HAAHgDB8AAeAMHwAB4AwfAAH/DP8GAAHgDB8AAuAMHgAB4AwfAAL/DB4AAf8M4AYAAf8MHwAB/wweAAHgDAH/DB4AAv8MHgAB/wwB3QzeBwAB/wwfAAH/DN8WAAL/DP4HAAHdDAH/DP4HAAH/DP93AA==")
```

#### 128. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1719` → after: `L1891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1891) · [Before (L1719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1719)

```diff
-             rle: (0, Lm.d)("EgAFAgEAAQIWAAGzBwEcARMBGQUTAYcBAbMHAWQUAAGzBwEcAS8BAAQQAc4BARwXAAGzBwGSCAEABZIIAbMHFwABgQEHAAGHARcAAYEBBwABhwEXAAGHAQcAAYcBFwABgQEHAAGHARcAAYEBBwABgQEXAAGBAQcAAYEBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQcAAYEBHwABgQEeAAEUAYEBHQACGgGzBxwAAhodAAGBAQEaHgABswcf … [truncated]
+             rle: (0, cm.b)("7wMAAf8MHwAB/wwfAAH/DB8AAf8MHAAB4AwCAAH/DBsAAf8MAuAMAv8MHAAB/wwC4AwcAAT/DAHgDBsABP8MHQAD3QydBgAB/wwfAAH/DB8AAf8MHwAB/wwgAAH/DEAAAf8MHQAD/wzx8QEA")
```

#### 129. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1724` → after: `L1896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1896) · [Before (L1724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1724)

```diff
-             rle: (0, Lm.d)("gIACAA==")
+             rle: (0, cm.b)("gIACAA==")
```

#### 130. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1729` → after: `L1901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1901) · [Before (L1729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1729)

```diff
-             rle: (0, Lm.d)("gIACAA==")
+             rle: (0, cm.b)("gIACAA==")
```

#### 131. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1734-L1739` → after: `L1906-L1927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1906-L1927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1906-L1927) · [Before (L1734-L1739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1734-L1739)

```diff
-             rle: (0, Lm.d)("gIACAA==")
-           }]),
-           ruinStoneMedium1: km("ruinStoneMedium1", {
-             x: 11,
-             y: 16,
-             z: 17
+             rle: (0, cm.b)("gIACAA==")
+           }])
+         };
+ 
+         function em(mm, xm, Qm) {
+           const am = new Ym.b;
+           for (const Om of Qm) {
+             const mm = am.get(Om.chunkX, Om.chunkY, Om.chunkZ);
+             if (!(0, Xm.F)(mm)) throw new Error(`Duplicate chunk at ${Om.chunkX}, ${Om.chunkY}, ${Om.chunkZ}`);
+             am.set(Om.chunkX, Om.chunkY, Om.chunkZ, Om.rle)
+           }
+           return new gm.e(mm, {
+             x: 0,
+             y: 0,
+             z: 0
+           }, xm, am)
+ ... (6 more added lines; see GitHub link above)
```

#### 132. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1744` → after: `L1932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1932) · [Before (L1744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1744)

```diff
-             rle: (0, Lm.d)("BAABAgEAAgIBAAECAgABAhcAA7MHAYgBAQACswcBiAECswcBAAGHARUAArMHAYgBAwABiAEBHQGzBwEAAYcBFwABiAEDAAGBAQEAAR0BAAGIARcAAYEBAwABiAEDAAGHARcAAYcBAwABgQEDAAGBARcAAYEBBwABiAEXAAGHAQcAAYgBFwABhwH7BQAFAgEAAQICAAMCFAABiAEEIgGzBwUiArMHEwABhwEBHAMiAbMHAR0BswcDIgGzBxQA … [truncated]
+             rle: (0, cm.b)("xgEAAWcDAAFnGwAFZwwAAWcDAAFnCwADZwMAAWcDAAFnBQAFZwcAAWcDAAFnBQAFZwYAA2cIAAVnBgADZxMAA2fhBgABZxcAAWcDAAFnAQAFZw4AAWcGAAVnAQAFZwQAAWcHAAVnBQADZwEAAWcBAANnAQABZwEABWcFAAVnBwAJZwEABWcGAANnCAAIZwMAA2cTAANnLAAD7QPNBAAXHAkABRwBAhEcCQABAgQcAQIPHAICCQACAgEcAgIB … [truncated]
```

#### 133. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1746-L1749` → after: `L1934-L1937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1934-L1937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1934-L1937) · [Before (L1746-L1749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1746-L1749)

```diff
-           ruinStoneMedium10: km("ruinStoneMedium10", {
-             x: 13,
-             y: 30,
-             z: 28
+           rockJungleLarge2: em("rockJungleLarge2", {
+             x: 29,
+             y: 19,
+             z: 29
```

#### 134. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1754` → after: `L1942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1942) · [Before (L1754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1754)

```diff
-             rle: (0, Lm.d)("SwAE3gEcAAHeAQEAAd4BHQAD3gEdAAPeAR0AA94BHQAC3gEeAALeAR4AAt4BHgAC3gEeAALeAR4AAd4B+QQAAgICAAMCAQABAgIAAQICAAICDgAC3gEBHAizBwEcAbMHAhwDswcBHAwAA94BARwBiAEBgQEBHAGzBwGBAQGIAQKzBwGBAQEcArMHAogBArMHDQAB3gEBAAEcAwABiAEB7QcBeAHtBwGBAQIAAeoHAYgBARwBgQEBHAGIAQ8A … [truncated]
+             rle: (0, cm.b)("zwEAAWcDAAFnGwAFZxwAA2f3BQABow8HAgGjDxgAB6MPdAABZwMAAWcbAAVnBgABZxUAA2cFAAVnFwABZwMABWcXAAhnGQADZ7kFAAGjDwMCBhwCAgGjDxQAAaMPCQIBow8WAAKjDwYCAaMPGQAGow8aAAGWAQEAAZYBAgABDhYAAWcIAAEOFAAFZwUAAWcBDgFnEwAFZwQABWcTAANnAwABZwEABWcXAAhnGAAFZxwAA2eXBQABow8CAgsc … [truncated]
```

#### 135. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1756-L1759` → after: `L1944-L1947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1944-L1947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1944-L1947) · [Before (L1756-L1759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1756-L1759)

```diff
-           ruinStoneMedium11: km("ruinStoneMedium11", {
-             x: 11,
-             y: 20,
-             z: 31
+           rockJungleLarge3: em("rockJungleLarge3", {
+             x: 29,
+             y: 22,
+             z: 29
```

#### 136. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1764` → after: `L1952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1952) · [Before (L1764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1764)

```diff
-             rle: (0, Lm.d)("KQAB3gECAAHeAQMAAd4BATAXAALeAQEAAd4BAwAC3gEBAAHeARQAA94BAQAC3gECAALeAQEAAd4BFAAD3gEBAALeAQIAAt4BAQAB3gEUAAPeAQIAAd4BBQAB3gEVAALeAQIAAd4BBQAB3gGzBgABAgIAAQIBAAECAQABAgEAAwIBAAICAgABAgEAAgIFAAKBAQIcAQABHAEdAhwDHQIcAR0CHAEdARwCHQIcAR0BAAIdBgABgQECAAEdARwB … [truncated]
+             rle: (0, cm.b)("iwkAAWcdAAVnAgABZxMAAWcDAAtnEQAFZwEAA2cBAAVnEgADZwcAA2f5BQAIAhgAAaMPAQIBow8DAgKjDxgAAQ4Bow8BAAOjDxoAAQ4EAAEOGQABZwEOAWcDAAEOGAAFZwEAAWcBDgFnAQABZwMAAWcOAAFnAgAPZwwABWcBAANnAQAFZwEAA2cNAAVnAQAIZxMAA2cDAANn2AUADRwCAhEABwIFHAICAaMPEQANAgGjDxIAB6MPBQIBow8T … [truncated]
```

#### 137. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1766-L1769` → after: `L1954-L1957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1954-L1957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1954-L1957) · [Before (L1766-L1769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1766-L1769)

```diff
-           ruinStoneMedium2: km("ruinStoneMedium2", {
-             x: 19,
-             y: 15,
-             z: 19
+           rockJungleLarge4: em("rockJungleLarge4", {
+             x: 29,
+             y: 24,
+             z: 29
```

#### 138. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1774` → after: `L1962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1962) · [Before (L1774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1774)

```diff
-             rle: (0, Lm.d)("JgABiAEFAAGIARkAAYgBBQABiAEZAAGGAQUAAYYBGQABhwEFAAGBARkAAYcBBQABiAEZAAKHAQOBAQKIARkAAYcBAQABgQEBAAGBAQEAAYEBmgYABRwbAAMdAbMHAR0bAAKzBwEAAbMHASIbAAGzBwEiAQABIgGzBxsAAiIBAAGzBwEiGwACIgEAAiIZAAKHAQIiAhwBIgKBARcAAYcBBwABgQGXBgAJHBcAAYgBAbMHAuYHASMC5gcBHQGI … [truncated]
+             rle: (0, cm.b)("jAkAAWcDAAFnFQABZwMAAWcBAAVnAQABZxMABWcCAAhnEgADZwYABWccAANn+wUABgIaAAGjDwUCGwAFow8dAAEOGwABZwMAAQ4VAAFnAwAGZwEOAWcSAAVnAQAJZxEABWcCAAhnEgADZwcAA2chAAPtA80FAAQCBQAIAg8AAaMPAwIFAAGjDwcCEAADow8FAAEOB6MPEQABlgEBDgUAAQ4DAAGWARUAAQ4EAAFnAQ4BZxcAAWcBDgFnAgAF … [truncated]
```

#### 139. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1776-L1779` → after: `L1964-L1967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1964-L1967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1964-L1967) · [Before (L1776-L1779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1776-L1779)

```diff
-           ruinStoneMedium3: km("ruinStoneMedium3", {
-             x: 16,
-             y: 18,
-             z: 29
+           rockJungleLarge5: em("rockJungleLarge5", {
+             x: 32,
+             y: 25,
+             z: 33
```

#### 140. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1784-L1790` → after: `L1972-L1973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1972-L1973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1972-L1973) · [Before (L1784-L1790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1784-L1790)

```diff
-             rle: (0, Lm.d)("JwABZPsHAALeAQMAAmQNAALeAQEAAmQHAAHeAQcAAd4BCwAB3gELAAHeAQcAAd4BHwABZB8AAWQfAAFktwYAAS4BAgMAAgIBAAECBwACAgIAAwIJAAGIAQGzBwEcAbMHAYgBAbMHARwBswcBiAEHAAGIAQGzBwEcAbMHAYgBAbMHARwBswcBiAEBZAUAAd0BAYgBAd4BAgABgQEB3gECZAGIAQcAAYgBAwABiAEB3gEBAAFkAYgBBgAB3QEB … [truncated]
-           }]),
-           ruinStoneMedium4: km("ruinStoneMedium4", {
-             x: 20,
-             y: 15,
-             z: 23
-           }, [{
+             rle: (0, cm.b)("9AkAAWcDAAFnGwAFZxwAA2exBwABZwMAAWcIAAFnEgAFZwYABWcRAANnBwAFZxwAA2eyBQABow8GAgEAAQIFHAECEgABow8EAgMAAQIDHAECFAADow8EAAICARwCAhUAAZYBBQABow8DAgGjDxwAAaMPAQIBow8dAAGWAQGjDwEOHwABDhQAAWcJAAFnAQ4BZxEABWcGAAVnEAAFZwYABWcRAANnCAADZ7EFAAICBRwBAggcAQIPAAGjDwEC … [truncated]
+           }, {
```

#### 141. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1793-L1794` → after: `L1976-L1977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1976-L1977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1976-L1977) · [Before (L1793-L1794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1793-L1794)

```diff
-             chunkZ: 0,
-             rle: (0, Lm.d)("NQABZAsAAd4BHwAB3gEfAAHeAQMAAWQbAAHeAQIAAWQcAAHeAQIAAWQcAAHeAZ8GAAECAQACAgEvAwADAgEAAwIBAAICDQAB3QEBiAEBswcBHAGzBwGIAQMAAYgBAbMHARwBswcBiAEBswcBHAGzBwGIAQEdARwBHQGIAQFkCQAB3QEBiAEDAAGBAQMAAYEBAwABiAEDAAGBAQMAAYgBCgAB3QEBgQEDAAGBAQMAAYEBAwABiAEDAAGIAQMA … [truncated]
+             chunkZ: 1,
+             rle: (0, cm.b)("gIACAA==")
```

#### 142. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1796-L1799` → after: `L1979-L1982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1979-L1982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1979-L1982) · [Before (L1796-L1799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1796-L1799)

```diff
-           ruinStoneMedium5: km("ruinStoneMedium5", {
-             x: 16,
-             y: 24,
-             z: 18
+           rockJungleLarge6: em("rockJungleLarge6", {
+             x: 30,
+             y: 28,
+             z: 32
```

#### 143. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1804` → after: `L1987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1987) · [Before (L1804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1804)

```diff
-             rle: (0, Lm.d)("JAABZAoAAWQVAAFkHwACZB4AAWT+BgABAgMcAQICHBkABLMHCAACZBIAAR0CswcdAAOzBx0AAWQBHAEiAWQcAAFkARzdBgAGHAECAQACHAEAAQIVAASzBwYAAbMHAgABZBIAAR0DswccAAEcA7MHAwACZBcAAhwCIgFkAQABZAIAAmQYAAEiAhwfAAIctwYAChwBAgEcFQAGswcFAAKzBwFkEQABHAazBwUAAh0BZBEAAhwBswcBHAKzBwEd … [truncated]
+             rle: (0, cm.b)("zhIAAWcDAAFnGwAFZxwAA2ciAAFnAwABZxsABWccAANnkgQAAQIFHAECAQABAgUcAQIRAAGjDwECAxwCAgEAAgIDHAICEgABAgMcAQIDAAECAxwBAhMAAaMPAwIBow8DAAGjDwMCAaMPDgABZwMAAWcBAAMCBQADAgGWAQ4ABWcBAAOjDwUAA6MPEAADZwQAAZYBBQABlgF7AAFnHQAFZxsABWccAANnBAABZxIAAWcDAAFnBgAFZxAABmcD … [truncated]
```

#### 144. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1806-L1809` → after: `L1989-L1992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1989-L1992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1989-L1992) · [Before (L1806-L1809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1806-L1809)

```diff
-           ruinStoneMedium6: km("ruinStoneMedium6", {
-             x: 21,
-             y: 15,
-             z: 26
+           rockSnowLarge1: em("rockSnowLarge1", {
+             x: 36,
+             y: 40,
+             z: 36
```

#### 145. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1814-L1820` → after: `L1997-L1998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1997-L1998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1997-L1998) · [Before (L1814-L1820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1814-L1820)

```diff
-             rle: (0, Lm.d)("BwABHIAIAAEcLQABZAsAAWQfAAGWAZ8HAAMCAwACHAMAAQIBAAICAQAFAgsAAYgBAR0BHAEdAYgBA94BAYgBAR0BHAEdAYgBAR0BHAEdAYgBAR0BHAEdAYgBAWQKAAGIAQFkAt4BAYcBA94BAYEBAQAC3gEBiAEB3gECAAGBAQFkAt4BAYgBAZYBCgABgQED3gEBhwED3gEBgQEBAALeAQGIAQHeAQQAAt4BDAABgQED3gEBgQED3gEBhwEB … [truncated]
-           }]),
-           ruinStoneMedium7: km("ruinStoneMedium7", {
-             x: 16,
-             y: 23,
-             z: 17
-           }, [{
+             rle: (0, cm.b)("BgAB3QwBHQHVDAUcAR0YAAIdBBwBHQHdDBgAAt0MBBwBHRsAAxwBHQHdDBsABB0cAAHVDAIdAd0MHAAD3Qy4BgAB3QwCHQkcAd0MBgAC3QwMAAHdDAEdCRwWAAHdDAHVDAccAR0XAAIdBhwB1QwXAAHdDAHVDAUcAdUMAd0MGAAB3QwEHAIdGgABHQIcAh0B3QwaAAHVDAIcAR0B3QwbAAHdDAIcAd0MHQACHB4AAhweAAIdHgACHR4AAt0M … [truncated]
+           }, {
```

#### 146. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1824-L1830` → after: `L2007-L2008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R2007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L2007-L2008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L2007-L2008) · [Before (L1824-L1830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1824-L1830)

```diff
-             rle: (0, Lm.d)("JAABZEAAAmSeBwADHAECAhwZAASzBxwAA7MHHQADswcdAAIcASIdAAGBAQEcHgACgQEeAAEcAYEBHgACHP0FAAYcAQIBAAIcFgAFswcGAAGzBxQAAR0EswcbAAEdARwDswccAAEdARwCIgFkAQABZAMAAWQYAAEiARwBHR8AARwBHVkAAoEB3AUAChwBAgEcAgITAAazBwUAArMHEgABHQazBwUAArMHAWQRAAEdARwBswcBAAOzBwUAArMH … [truncated]
-           }]),
-           ruinStoneMedium8: km("ruinStoneMedium8", {
-             x: 14,
-             y: 18,
-             z: 8
-           }, [{
+             rle: (0, cm.b)("jigAAd0M/AcAAd0MAR0B1QwB3QwdAAEdAd0MHgAB3Qy8BwAB1QwBHAEdAhwBHRoAAd0MBB0B3QwbAAEdAd0MAh0cAAHdDAEAAt0MmgcAAR0FHAHdDBkAAh0BHAEdAdUMAR0aAAHdDAEdAdUMAx0bAAHdDAHVDAPdDBwAAd0M/AYAAR0B1QwFHAHdDBgAAd0MAh0DHAEdGgAB3QwBHQMcAR0bAAHdDAIcAR0B3QwcAAEcAh0dAAHVDAEdAd0M … [truncated]
+           }, {
```

#### 147. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1834-L1841` → after: `L2017-L2019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R2017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L2017-L2019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L2017-L2019) · [Before (L1834-L1841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1834-L1841)

```diff
-             rle: (0, Lm.d)("JAACZN4HAAMCHQABIgGBAQEiHwABgQG7BwABAgEAAwIaAAGBAQUiAYEBHAABIgEEASIeAAGWAZsHAAQCAQABAhkAAWQHIhkAAYgBASIBBAEiAgQBgQEbAAGWAQHRDF0AAbMHHwABswcBAAIcHAABswcBAAIcHAABswcBAAKzBxwAAbMHAQACHRwAAbMHAQACHR4AAh38BAACAgEAAwIZAAGHAQUiAYcBGgABBAIiAQQBIhsAAZYBAQAB3gEB … [truncated]
-           }]),
-           ruinStoneMedium9: km("ruinStoneMedium9", {
-             x: 14,
-             y: 11,
-             z: 13
-           }, [{
-             chunkX: 0,
+             rle: (0, cm.b)("AQAB3QwBHQUcAgAB3QwBHQYcAwALHAIAAd0MBRwDAAEdBhwDAAscAwAFHAMAAd0MAR0FHAMAAdUMChwDAAUcBAABHQUcAwABHQocAwAFHAQAAd0MBRwDAAHdDAocAwAFHAUABBwBHQQAChwDAAUcBQAEHAEdBAAKHAMABBwBHQUABBwB3QwEAAEdAhwBHQYcAwAEHAEdBQAEHAUAAh0BHAHVDAYcAwAEHAHdDAUAAR0DHAUAAd0MAR0B1QwB … [truncated]
+           }, {
+             chunkX: 1,
```

#### 148. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1844` → after: `L2027-L2032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R2027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L2027-L2032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L2027-L2032) · [Before (L1844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1844)

```diff
-             rle: (0, Lm.d)("AgACAh4AA7MHHQABswcBHQGBAR0AARwB4gceAAEdHwACgQEeAAGIAQGBAQGIAR0AAoEBAYgBHQABgQEB4gf+BQACAh0AAbMHARkBEwEAAYEBGwABgQEDAAEcGwABHAMAAYgBGwABiAEDAAGBARsAAR0DAAGBARsAAYEBAhMBAAGBARsAAYEBAcwBHgABiAH/BQACAh0AAbMHARkCEwEAARMBswcZAAGzBwG9BwQAARwZAAGIAQUAAR0ZAAGB … [truncated]
+             rle: (0, cm.b)("gIACAA==")
+           }, {
+             chunkX: 1,
+             chunkY: 1,
+             chunkZ: 1,
+             rle: (0, cm.b)("gIACAA==")
```

#### 149. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1846-L1849` → after: `L2034-L2037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R2034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L2034-L2037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L2034-L2037) · [Before (L1846-L1849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1846-L1849)

```diff
-           ruinStoneSmall1: km("ruinStoneSmall1", {
-             x: 11,
-             y: 9,
-             z: 11
+           rockSnowLarge2: em("rockSnowLarge2", {
+             x: 36,
+             y: 40,
+             z: 38
```

#### 150. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1854-L1860` → after: `L2042-L2043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R2042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L2042-L2043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L2042-L2043) · [Before (L1854-L1860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1854-L1860)

```diff
-             rle: (0, Lm.d)("ghAAAQICAAGzBwEuAR0aAAGHAQMAAYgBHwABiAEfAAGBAR8AAYYBHgAChwEBgQEeAAGHAbsGAAICAbMHAYEBARwCHRkAAocBBQABiAEZAAGHAQUAAYcBHwABhwEfAAGGAR4AAYEBAYgBHwABgQG5BgABswcBzAED6AcBHAGzBxoAAYcB3QcAAR0BHAXoBwEdAQIXAAFkBwABgQF3AAGBAQcAAYcB2AYAARwF6AcBswcBAhYAAWQBiAEDAAHR … [truncated]
-           }]),
-           ruinStoneSmall2: km("ruinStoneSmall2", {
-             x: 11,
-             y: 8,
-             z: 12
-           }, [{
+             rle: (0, cm.b)("BgACHAHVDAHdDBwAAR0BHAEdHQABHQHVDAHdDB0AAd0MAR0fAAH6Cf4GAAUcAR0GAATdDAcAAR0CHAYABRwB3QwRAAHdDAIcBgAFHBMAAhwGAAUcEwACHAYAAR0EHBMAAdUMARwGAAIdAhwBHRMAAdUMARwGAAHdDAHVDAIcAR0TAAHdDAEdBwAB3QwBHQEcAd0MFAAB1QwIAAHVDAEcFQAB3QwIAAHdDAEdHwAB1QwfAAHdDJwFAAEdBRwE … [truncated]
+           }, {
```

#### 151. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1864-L1870` → after: `L2052-L2053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R2052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L2052-L2053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L2052-L2053) · [Before (L1864-L1870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1864-L1870)

```diff
-             rle: (0, Lm.d)("AgACAgGzBwEdAgACAhcAAYgBAbMHAR0DAAGzBwEdAYgBAbMHFgABiAECIgMAARwBIgGIAQGzBxYAAocBBQABIgGBARcAAYYBBwABhgEfAAGBAdYGAAECBgABHQIAAbMHAS4UAAGzBwEcCQABhwEUAAEiAcwBCQABhwEUAAEiCgABgQGUBwABAgEAAR0IAAECFAABHQGzBwkAAYcBFAABswe/BwABswcEAAEd/gcAAbMHAQACHfsHAAMCAc8B … [truncated]
-           }]),
-           ruinStoneSmall3: km("ruinStoneSmall3", {
-             x: 12,
-             y: 9,
-             z: 13
-           }, [{
+             rle: (0, cm.b)("kYABAAHeDAHdDAH6CfsHAAHdDAIcAR0B3QwBHRsAAR0BHAEdAQAB3QwbAAEdARwB3QwBAAHeDBsAAfoJAR0CAAHeDBwAAR0CAAHeDBwAAd0MHwAB3gy9BgABHQEcAfoJARwB1QwBHRoAAd0MARwBLQEcAt0MGwAB1QwBLQEdHQABHQEtAR0dAAHdDAEtAd0MHgABLR8AAR0fAAHdDJ0GAAHdDAIcAdUMAd0MHAAB1QwBHAH6CQHeDBwAAR0B … [truncated]
+           }, {
```

#### 152. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1874` → after: `L2072-L2077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R2072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L2072-L2077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L2072-L2077) · [Before (L1874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1874)

```diff
-             rle: (0, Lm.d)("BgADAh0AArMHAYgBHQABIgEAAYEBuAcAAQIBAAECAQABAgEdAQABswcYAAGHAQEAArMHAYcBAc0BGgABgQEBAAIiAYgBHQABIgEAAYEBnAcAAQICAAEdAbMHAR0aAAGHAQEcHgABiAEfAAGBAR8AAYYB/wYAAQIBswcCAAGzBxoAAWQBswcfAAEiwAcAAgIEAAECFgACZAKzBwEcBAABhwEBiAEXAAGzBwEiBQABhwG6BwABAgEdAwACAhcA … [truncated]
+             rle: (0, cm.b)("gIACAA==")
+           }, {
+             chunkX: 1,
+             chunkY: 1,
+             chunkZ: 1,
+             rle: (0, cm.b)("gIACAA==")
```

#### 153. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1876-L1879` → after: `L2079-L2082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R2079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L2079-L2082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L2079-L2082) · [Before (L1876-L1879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1876-L1879)

```diff
-           ruinStoneSmall4: km("ruinStoneSmall4", {
-             x: 9,
-             y: 10,
-             z: 8
+           rockSnowLarge3: em("rockSnowLarge3", {
+             x: 38,
+             y: 40,
+             z: 33
```

#### 154. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1884-L1890` → after: `L2087-L2088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R2087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L2087-L2088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L2087-L2088) · [Before (L1884-L1890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1884-L1890)

```diff
-             rle: (0, Lm.d)("AgACAh4AASIBHR4AArMHHgABIp4HAAECHwABHQEcHgABIgHRDB4AASKeBwABAgHMAR4AARwBHR8AAbMHRAABZB4AAWQeAAJkuwYAAQIfAAGIAQMAAYgBGwABiAEDAAGIARsAAYEBAwABiAEBZBoAAYEBAwABgQEBZBoAAYYBAYcBAQABgQEBhgEbAAOHAQGBAQGIAR0AAmSgBgABAh8AAR0CZB0AAR0BZB4AASI8AAFkHwACZOAGAAEcAbMH … [truncated]
-           }]),
-           ruinStoneSmall5: km("ruinStoneSmall5", {
-             x: 13,
-             y: 11,
-             z: 13
-           }, [{
+             rle: (0, cm.b)("AQAB1QwBHQgcFgAB3QwB1QwDHQHVDAQcFwAB3QwCHQHVDAEdBBwYAATdDAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAAEHBwAAxwBHRwAAR0CHAEdHAABHQIcAd0MHAAB3QwCHB4AAhweAAIcHgACHB4AAhweAAIcHgABHQEcHgABHQEcHgAB3QwB1QwfAAHVDB8AAd0MlwEAAh0JHBUAAd0MAx0B1QwGHBYAAd0M … [truncated]
+           }, {
```

#### 155. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1894-L1900` → after: `L2097-L2098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R2097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L2097-L2098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L2097-L2098) · [Before (L1894-L1900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1894-L1900)

```diff
-             rle: (0, Lm.d)("JwABZBsAAd4BAwABlgEbAAHeAQYAAWQfAAFkIAABZNcGAAUCAQADAhUAAbMHAYEBAbMHAYEBA7MHAR0DswcVAAGBAQEdAoEBBB0BgQECHBUAAR0BgQEBHQGBAQEdAoEBA4gBARwBZBMAAd0BAYEBAYgBAQADgQEBiAECgQEBiAEBHRQAAd0BAYgBAwABiAEGgQEaAASBAQKIARoAAogBA4EBAYgBGwABgQEBAAGBAQEAAYEB9QUAAgIBAAMC … [truncated]
-           }]),
-           ruinStoneSmall6: km("ruinStoneSmall6", {
-             x: 11,
-             y: 9,
-             z: 11
-           }, [{
+             rle: (0, cm.b)("mngAAd0M/gcAAh0B3QwdAAHdDAEdHwAB3Qy/BwAB1QwfAAHdDMo3AAMcAd0MHAABHQEcAR0dAAHVDAIdHQAB3QwBHQHdDB4AAd0M/QYAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAABHQEcAR0dAAIdAdUMHQAB3QwBHQHdDB4AAd0MvQYAAR0EHBsAAd0MAxwBHRwAAxwBHRwAAxwB3QwcAAHVDAEcAR0dAAMdHQAB3QwBHQHdDB4AAd0M … [truncated]
+           }, {
```

#### 156. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1904` → after: `L2117-L2122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R2117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L2117-L2122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L2117-L2122) · [Before (L1904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1904)

```diff
-             rle: (0, Lm.d)("JQAB3gEfAAHeAb4HAAECAQABAhwAAWQBswcBhwEBHRwAAZYBAYEBAYgBAYEBHQABgQEB4gcBiAEdAAGBAQHiBwGBAR4AAYgBAYEBHgABgQG9BgABAgMAAQIZAAHdAQGHAQGBAQEAAhQCswceAAGBAQEdHgABgQEBhgEeAAKBARwAARIBGAGBAQGIAR4AAYEBvQYAAgIBAAECGQABgQEBAAEUAhoBFAGBARgAAd4BBgABhwEYAAHeAQYAAYEB … [truncated]
+             rle: (0, cm.b)("gIACAA==")
+           }, {
+             chunkX: 1,
+             chunkY: 1,
+             chunkZ: 1,
+             rle: (0, cm.b)("gIACAA==")
```

#### 157. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1910` → after: `L2127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R2127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L2127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L2127) · [Before (L1910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1910)

```diff
-           const dm = new Pm.d;
+           const am = new Ym.b;
```

#### 158. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1913` → after: `L2130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R2130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L2130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L2130) · [Before (L1913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1913)

```diff
-             if (!(0, xm.L)(mm)) throw new Error(`Duplicate chunk at ${Am.chunkX}, ${Am.chunkY}, ${Am.chunkZ}`);
+             if (!(0, Xm.F)(mm)) throw new Error(`Duplicate chunk at ${Om.chunkX}, ${Om.chunkY}, ${Om.chunkZ}`);
```

#### 159. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1916` → after: `L2133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R2133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L2133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L2133) · [Before (L1916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1916)

```diff
-           return new Bm.b(mm, {
+           return new gm.e(mm, {
```

#### 160. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1923-L7576` → after: `L2140-L5464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R2140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L2140-L5464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L2140-L5464) · [Before (L1923-L7576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1923-L7576)

```diff
-             dungeonDraugrLarge1: Im("dungeonDraugrLarge1", {
-               x: 21,
-               y: 14,
-               z: 40
-             }, [{
-               chunkX: 0,
-               chunkY: 0,
-               chunkZ: 0,
-               rle: (0, Lm.d)("JAAcHAEAGBwDHQ0cAh0HHAMdBRwDHQIcAR0GAAIdAsICBQACwgIDHQMAAh0BAAUdAcICBAADHQLCAgIdAgABHQIAAsICAx0CAAkdBAACHQMABR0CAAYdAgADHQEAAR0CwgIBHQQAAR0FAAMdAgAGHQLCAgQdAgABHQLCAoYGABocAgAMHAyBARQcDIEBFBwMHwYcBAABHQEfB38BHwx/AR8DfwHNAQF/BAABHQGBAQd/AYEBDH8BgQEFfw … [truncated]
-             }, {
-               chunkX: 0,
-               chunkY: 0,
-               chunkZ: 1,
-               rle: (0, Lm.d)("IAAEHBwABxwZAAEdBxwbAAEdHgACHRwAAR0BAAIdHAAEHZwGAAIcHgAGHBoACBwYAAgcGAACfwEfAR0cAAJ/AYEBAR0cAAJ/AYEBAR0cAAJ/AR8dAAMf/QUABRwbAAccGQAIHBgAAxwBHQQcGAADfwEdHAADfwEdHAADfx0AA38dAAIcAR/9BQAGHBoABxwZAAgcGAADHAEdBBwYAAN/AR0cAAN/AR0cAAN/AR0cAAN/HQACHAEf/QUABh … [truncated]
-             }]),
-             dungeonDraugrMedium1: Im("dungeonDraugrMedium1", {
- ... (5638 more removed lines; see GitHub link above)
+           ruinSnowLarge1: bm("ruinSnowLarge1", {
+             x: 37,
+             y: 40,
+             z: 38
+           }, [{
+             chunkX: 0,
+             chunkY: 0,
+             chunkZ: 0,
+             rle: (0, cm.b)("UgADIhwABSIbAAUiGwABIgH6CQEiAfoJASI7AAEiAQABIgEAASIaAAciGAAJIhYACyIVAAsiFQAKIhYACiIXAAMiAQABIgEAAyIXAAMiAwADIhYABCIDAAMiEwAIIgEAByIQABEiDwARIg8ABd0MByIF3QwVAAUiGwAFIhoAByIZAAgiFgANIg8AEyINABMiDQAB3QwRIgHdDA4AAd0MECIQAAHdDA8iEQAB3QwNIgHdDBYAAyIHAAPdDBIA … [truncated]
+           }, {
+             chunkX: 0,
+             chunkY: 0,
+             chunkZ: 1,
+             rle: (0, cm.b)("gBAAAd0M/wcAAR0B3QweAAEdHwAB+gm/BwABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAdUMAd0MHAACHAEdHQAB1QwBHQHdDB0AAh0eAALdDP4GAAMcAR0cAAIcAh0cAAIcAR0B3QwcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0M/wQAASIfAAEiHwABIh8AASIfAAEiHwABIh8ABBwBHRsABBwB3QwbAAMcAR0cAAIc … [truncated]
+           }, {
+             chunkX: 0,
+ ... (3309 more added lines; see GitHub link above)
```

#### 161. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7578-L7588` → after: `L5466-L5545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5466-L5545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5466-L5545) · [Before (L7578-L7588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7578-L7588)

```diff
-               Dm = jm[Hm];
-             for (let Pm = 0; Pm < Dm; Pm++) {
-               var Bm;
-               if (0 === xm.length) {
-                 console.warn("Ran out of enchantments to choose from");
-                 break
-               }
-               const {
-                 enchantments: Hm
-               } = Am, Um = xm[Math.floor(mm.next() * xm.length)];
-               Hm[Um] = (null !== (Bm = Hm[Um]) && void 0 !== Bm ? Bm : 0) + 1, Hm[Um] >= Zm && xm.splice(xm.indexOf(Um), 1)
+               yOffset: -4,
+               transformationsEnabled: !0,
+               chestLocations: [{
+                 localX: 6,
+                 localY: 6,
+                 localZ: 32,
+                 qualityDistribution: new Dm.f([{
+                   value: Xm.c.UNCOMMON,
+                   weight: 1
+                 }, {
+                   value: Xm.c.RARE,
+                   weight: 1
+                 }])
+               }, {
+                 localX: 33,
+                 localY: 6,
+ ... (64 more added lines; see GitHub link above)
```

#### 162. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7590-L7615` → after: `L5547-L5684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5547-L5684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5547-L5684) · [Before (L7590-L7615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7590-L7615)

```diff
-             return Am
-           }
-         }
-         const tm = {
-             Sword: ["Damage", "Attack Speed", "Critical Damage"],
-             Spear: ["Damage", "Attack Speed", "Critical Damage"],
-             Dagger: ["Damage", "Attack Speed", "Critical Damage"],
-             Mace: ["Damage", "Attack Speed", "Critical Damage"],
-             Whip: ["Damage", "Attack Speed", "Critical Damage"],
-             Helmet: ["Protection", "Health", "Health Regen"],
-             Chestplate: ["Protection", "Health", "Health Regen"],
-             Leggings: ["Protection", "Health", "Health Regen"],
-             Boots: ["Protection", "Health", "Health Regen"],
-             Gauntlets: ["Protection", "Health", "Health Regen"],
-             Bow: ["Arrow Speed", "Arrow Damage", "Quick Charge"],
-             Crossbow: ["Arrow Speed", "Arrow Damage", "Quick Charge"],
- ... (10 more removed lines; see GitHub link above)
+           },
+           Jm = [{
+             Dx: "ruinStoneSmall1",
+             frequency: .15
+           }, {
+             Dx: "ruinStoneSmall2",
+             frequency: .15
+           }, {
+             Dx: "ruinStoneSmall3",
+             frequency: .15
+           }, {
+             Dx: "ruinStoneSmall4",
+             frequency: .15
+           }, {
+             Dx: "ruinStoneMedium1",
+             frequency: .15
+ ... (122 more added lines; see GitHub link above)
```

#### 163. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7618-L7622` → after: `L5687-L5694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5687-L5694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5687-L5694) · [Before (L7618-L7622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7618-L7622)

```diff
-             "Tier 1": 1,
-             "Tier 2": 2,
-             "Tier 3": 3,
-             "Tier 4": 4,
-             "Tier 5": 5
+             ruins: Zm.ruins,
+             trees: [{
+               Dx: "treePineLarge1",
+               frequency: 5
+             }, {
+               Dx: "treePineLarge2",
+               frequency: 5
+             }]
```

#### 164. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7624-L7638` → after: `L5696-L5714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5696-L5714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5696-L5714) · [Before (L7624-L7638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7624-L7638)

```diff
-           Zm = 3;
-         const Cm = [0, 90, 180, 270],
-           nm = /^(meta\|rot\d)\|([lrud]+)$/,
-           om = "nesw",
-           zm = /^meta\|([nesw]*)\|?(Stacked)?$/,
-           Jm = ["nx", "px", "ny", "py", "nz", "pz"],
-           um = [
-             [-1, 0, 0],
-             [1, 0, 0],
-             [0, -1, 0],
-             [0, 1, 0],
-             [0, 0, -1],
-             [0, 0, 1]
-           ],
-           Tm = /^meta\|conn\|([a-z_]+)$/;
+           om = [{
+             Dx: "dungeonDraugrSmall1",
+             frequency: 45
+           }, {
+             Dx: "dungeonDraugrMedium1",
+             frequency: 10
+           }, {
+             Dx: "dungeonDraugrLarge1",
+             frequency: 10
+           }, {
+             Dx: "dungeonMagmaLarge1",
+             frequency: 25
+           }],
+           Sm = Jm.map((mm => {
+             let {
+               Dx: xm
+ ... (3 more added lines; see GitHub link above)
```

#### 165. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7640-L7648` → after: `L5716-L5727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5716-L5727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5716-L5727) · [Before (L7640-L7648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7640-L7648)

```diff
-         function em(mm, Hm, Um) {
-           const dm = new Set(mm.split("_").map((mm => {
-             const [dm, xm, Am] = um[Jm.indexOf(mm)];
-             let [Dm, Bm] = [dm, Am];
-             Um && ([Dm, Bm] = [Bm, Dm]);
-             for (let Um = 0; Um < Hm; Um++)[Dm, Bm] = [-Bm, Dm];
-             return um.findIndex((mm => mm[0] === Dm && mm[1] === xm && mm[2] === Bm))
-           })));
-           return Jm.filter(((mm, Hm) => dm.has(Hm))).join("_")
+         function Tm(mm) {
+           for (var xm = arguments.length, Qm = new Array(xm > 1 ? xm - 1 : 0), am = 1; am < xm; am++) Qm[am - 1] = arguments[am];
+           return rm(mm, Qm.flat().map((mm => {
+             let {
+               Dx: xm,
+               frequency: Qm
+             } = mm;
+             return {
+               prefab: xm,
+               frequency: Qm
+             }
+           })))
```

#### 166. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7660-L7662` → after: `L5730-L5740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5730-L5740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5730-L5740) · [Before (L7660-L7662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7660-L7662)

```diff
-         function Wm(mm) {
-           const Hm = mm.split("_").filter((mm => !mm.endsWith("y")));
-           return 2 !== Hm.length ? void 0 : Hm[0][0] === Hm[1][0] ? "z" : "x"
+         function rm(mm, xm) {
+           let Qm = 0;
+           for (const am of xm) Qm += am.frequency;
+           if (Qm > 100) throw new Error(`Total frequency of prefabs exceeds 100: ${Qm}`);
+           return {
+             density: mm,
+             frequencyParams: {
+               noPrefabFrequency: 100 - Qm,
+               prefabFrequencies: xm
+             }
+           }
```

#### 167. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7664-L7668` → after: `L5742-L5893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5742-L5893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5742-L5893) · [Before (L7664-L7668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7664-L7668)

```diff
-         const Om = function(mm) {
-           const Hm = new WeakMap;
-           return (Um, dm) => {
-             let xm = Hm.get(Um);
-             return void 0 === xm && (xm = mm(Um, dm), Hm.set(Um, xm)), xm
+         class dm {
+           constructor(mm, xm, Qm, am, Xm) {
+             let {
+               oreGenerator: Om
+             } = Xm, gm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
+             this.minDistanceFromOrigin = 0, this.offsettedHeight = -5, this.topsoilBlockType = void 0, this.lowsoilBlockType = void 0, this.topwaterBlockType = void 0, this.blockMetadata = void 0, this.vy = void 0, this.treeMinDist = 5, this.hasScatteredLakes = !1, this._heightma … [truncated]
+             const Ym = Math.ceil(Qm.prefabSize / 2),
+               cm = {
+                 [nm.k.SURFACE]: gm,
+                 [nm.k.UNDERGROUND]: Tm(nm.i.MEDIUM, om)
+               };
+             this.prefabDataPerType = Object.fromEntries(Object.values(nm.k).filter((mm => Number.isInteger(mm))).map((mm => Number(mm))).map((mm => {
+               const xm = cm[mm];
+               if (!xm || 0 === xm.frequencyParams.prefabFrequencies.length) return [mm, null];
+               const {
+                 density: am,
+ ... (136 more added lines; see GitHub link above)
```

#### 168. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7670-L7675` → after: `L5895-L5896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5895-L5896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5895-L5896) · [Before (L7670-L7675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7670-L7675)

```diff
-         }((mm => new fm(mm)));
-         class fm {
-           constructor(mm) {
-             this.blockMetadata = mm, this.blockIdMappings = new Map, this.maxBlockId = void 0;
-             const Hm = new Set(Object.keys(mm).map((Hm => mm[Hm].id)));
-             Hm.add(0), this.maxBlockId = Math.max(...Hm)
+           getStrataBlock(mm, xm, Qm, am) {
+             return 0
```

#### 169. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7677-L7679` → after: `L5898-L5899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5898-L5899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5898-L5899) · [Before (L7677-L7679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7677-L7679)

```diff
-           static
-           for (mm) {
-             return Om(mm)
+           wastelandTables() {
+             return null
```

#### 170. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7681-L7684` → after: `L5901-L5902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5901-L5902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5901-L5902) · [Before (L7681-L7684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7681-L7684)

```diff
-           getBlockIdMapping(mm, Hm) {
-             const Um = this.getBlockIdMappingKey(mm, Hm);
-             let dm = this.blockIdMappings.get(Um);
-             return void 0 === dm && Cm.includes(mm) && (dm = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, mm, Hm), this.blockIdMappings.set(Um, dm)), dm
+           getDryBedBlock(mm, xm, Qm) {
+             return this.getTopsoilBlock(mm, xm, Qm)
```

#### 171. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7686-L7687` → after: `L5904-L5905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5904-L5905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5904-L5905) · [Before (L7686-L7687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7686-L7687)

```diff
-           turnBlockId(mm, Hm, Um) {
-             return this.mapBlockId(this.blockMetadata[mm], Hm, this.getRotationMapping(Hm, Um), Um)
+           getTotalTreeChance() {
+             return this.totalTreeChance
```

#### 172. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7689-L7690` → after: `L5907-L5909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5907-L5909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5907-L5909) · [Before (L7689-L7690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7689-L7690)

```diff
-           getBlockIdMappingKey(mm, Hm) {
-             return `r${mm}|m${Number(Hm)}`
+           hasPrefabs(mm, xm) {
+             const Qm = this.prefabDataPerType[mm];
+             return null !== Qm && Qm.density === xm
```

#### 173. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7692-L7699` → after: `L5911-L5912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5911-L5912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5911-L5912) · [Before (L7692-L7699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7692-L7699)

```diff
-           createBlockIdMapping(mm, Hm, Um, dm) {
-             const xm = new Uint16Array(Hm + 1),
-               Am = this.getRotationMapping(Um, dm);
-             for (const Dm in mm) {
-               const Hm = mm[Dm];
-               xm[Hm.id] = this.mapBlockId(Hm, Um, Am, dm)
-             }
-             return xm
+           canPlaceSurfacePrefab(mm, xm) {
+             return !0
```

#### 174. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7701-L7709` → after: `L5914-L5915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5914-L5915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5914-L5915) · [Before (L7701-L7709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7701-L7709)

```diff
-           getRotationMapping(mm, Hm) {
-             const Um = Math.round(mm / 90),
-               dm = new Uint8Array(4);
-             for (let xm = 0; xm < 4; xm++) dm[xm] = (4 + xm - Um) % 4;
-             if (Hm) {
-               let mm = dm[0];
-               dm[0] = dm[1], dm[1] = mm, mm = dm[2], dm[2] = dm[3], dm[3] = mm
-             }
-             return dm
+           allowsPrefab(mm, xm, Qm, am, Xm) {
+             return !0
```

#### 175. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7711-L7770` → after: `L5917-L5919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5917-L5919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5917-L5919) · [Before (L7711-L7770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7711-L7770)

```diff
-           mapBlockId(mm, Hm, Um, dm) {
-             var xm, Am, Dm, Bm;
-             const {
-               blockMetadata: Pm
-             } = this, Lm = Math.round(Hm / 90), {
-               id: Fm,
-               meta: hm
-             } = mm, {
-               rot: bm,
-               rootName: am,
-               metaStr: km
-             } = hm;
-             let Rm;
-             const [, lm, Im] = null !== (xm = zm.exec(km)) && void 0 !== xm ? xm : [], Nm = !0 === (null === (Am = Pm[am]) || void 0 === Am ? void 0 : Am.connectedTexture) ? null === (Dm = Tm.exec(km)) || void 0 === Dm ? void 0 : Dm[1] : void 0, sm = !0 === (null === (Bm = Pm[am] … [truncated]
-             if (null !== sm) {
-               var pm, Mm, Km;
- ... (44 more removed lines; see GitHub link above)
+           getRandomPrefab(mm, xm, Qm) {
+             const am = this.prefabDataPerType[xm];
+             return null === am || am.density !== Qm ? null : am.distribution.sample(mm)
```

#### 176. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7773-L7808` → after: `L5922-L5931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5922-L5931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5922-L5931) · [Before (L7773-L7808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7773-L7808)

```diff
-         var Gm = Um(66792),
-           wm = Um.n(Gm);
-         let Ym = (mm, Hm, Um) => {
-             let dm = (2 << Math.log(mm.length - 1) / Math.LN2) - 1,
-               xm = -~(1.6 * dm * Hm / mm.length);
-             return function() {
-               let Am = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hm,
-                 Dm = "";
-               for (;;) {
-                 let Hm = Um(xm),
-                   Bm = 0 | xm;
-                 for (; Bm--;)
-                   if (Dm += mm[Hm[Bm] & dm] || "", Dm.length === Am) return Dm
-               }
-             }
-           },
- ... (20 more removed lines; see GitHub link above)
+         class sm extends dm {
+           constructor(mm, xm, Qm, Xm, Om) {
+             super(mm, xm, Qm, `${Xm}Desert`, Om, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null), this.key = "desert", this.grassChance = 0, this.tallGrassChance = 0, this.cactusChance = 6e-4, this.flowerPatchDistApart = 200, this.chiliPepperChance = 30, th … [truncated]
+               amplitude: 2,
+               frequency: 1 / 70
+             }, {
+               amplitude: 1,
+               frequency: 1 / 30
+             }], `${Xm}DesertBiomeHeightMap`)
+           }
```

#### 177. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7810-L7831` → after: `L5933-L5936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5933-L5936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5933-L5936) · [Before (L7810-L7831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7810-L7831)

```diff
- 
-         function FH(mm, Hm, Um) {
-           const dm = [];
-           return Um.qH && dm.push({
-             offset: dH,
-             XP: mm[Hm].id
-           }), Um.cH && dm.push({
-             offset: AH,
-             XP: mm[`${Hm}|meta|rot2|side`].id
-           }, {
-             offset: DH,
-             XP: mm[`${Hm}|meta|rot4|side`].id
-           }, {
-             offset: BH,
-             XP: mm[`${Hm}|meta|rot1|side`].id
-           }, {
- ... (6 more removed lines; see GitHub link above)
+         class Gm extends sm {
+           constructor() {
+             super(...arguments), this.key = "manyCactusDesert", this.cactusChance = .05
+           }
```

#### 178. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7833-L7849` → after: `L5938-L5942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5938-L5942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5938-L5942) · [Before (L7833-L7849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7833-L7849)

```diff
- 
-         function hH(mm, Hm) {
-           return null === Hm ? function(mm) {
-             return [{
-               seedPrefix: "crystal",
-               anchorOptions: FH(mm, "Crystal", {
-                 qH: !0,
-                 cH: !0,
-                 vH: !0
-               }),
-               clusterBoxSize: 4,
-               tH: .8,
-               jH: 0,
-               XH: .12,
-               nH: .25,
-               shallowClusterY: -20,
- ... (1 more removed lines; see GitHub link above)
+         class fm extends sm {
+           constructor(mm, xm, Qm, Om, gm) {
+             super(mm, xm, Qm, Om, gm, Tm(nm.i.VERY_HIGH, [{
+               Dx: "treePalmLarge1",
+               frequency: 45
```

#### 179. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7851-L7887` → after: `L5944-L5955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5944-L5955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5944-L5955) · [Before (L7851-L7887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7851-L7887)

```diff
-               seedPrefix: "mushroom",
-               anchorOptions: FH(mm, "Glowing Mushroom", {
-                 qH: !0,
-                 cH: !0,
-                 vH: !1
-               }),
-               clusterBoxSize: 4,
-               tH: .7,
-               jH: 2,
-               XH: .58
-             }]
-           }(mm) : Hm.map((Hm => function(mm, Hm) {
-             const Um = Hm.ZH;
-             return {
-               seedPrefix: Hm.blockName,
-               anchorOptions: FH(mm, Hm.blockName, {
- ... (21 more removed lines; see GitHub link above)
+               Dx: "treePalmLarge2",
+               frequency: 45
+             }])), this.key = "oasis", this.hasScatteredLakes = !0, this.maxPrefabDistFromLakeEdge = 18, this.tags.push(Xm.b.OASIS), this._heightmapSimplex = new am.g([{
+               amplitude: 1,
+               frequency: 1 / 90
+             }, {
+               amplitude: .5,
+               frequency: 1 / 35
+             }], `${Om}OasisBiomeHeightMap`)
+           }
+           canPlaceSurfacePrefab(mm, xm) {
+             return !(this.worldGenerator.getDistToLakeEdge(mm, xm, this.maxPrefabDistFromLakeEdge) > this.maxPrefabDistFromLakeEdge)
```

#### 180. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7890-L7893` → after: `L5958-L5961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5958-L5961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5958-L5961) · [Before (L7890-L7893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7890-L7893)

```diff
- 
-         function aH(mm, Hm, Um, dm) {
-           const xm = [];
-           return bH(mm, Hm, Um, dm, xm), xm
+         class hm extends sm {
+           constructor(mm, xm, Qm, am, Xm) {
+             super(mm, xm, Qm, `${am}RedDesert`, Xm), this.key = "redDesert", this.chiliPepperChance = 30, this.lavaChiliPepperChance = 30, this.topsoilBlockType = xm["Red Sand"].id, this.lowsoilBlockType = xm["Red Sand"].id
+           }
```

#### 181. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7895-L7901` → after: `L5963-L5971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5963-L5971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5963-L5971) · [Before (L7895-L7901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7895-L7901)

```diff
- 
-         function kH(mm, Hm, Um) {
-           let dm = 0;
-           for (; dm < mm.length;) {
-             const xm = mm[dm];
-             if (Hm > xm.ceilingY) break;
-             Um < xm.floorY ? dm++ : (Hm = Math.min(xm.floorY, Hm), Um = Math.max(xm.ceilingY, Um), mm.splice(dm, 1))
+         class Um extends dm {
+           constructor(mm, xm, Qm, Om, gm) {
+             super(mm, xm, Qm, `${Om}Plains`, gm, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Tm(nm.i.MEDIUM, Jm, Am)), this.key = "plains", this.grassChance = .162, this.tallGrassChance = .016, this.flowerPatchDistApart = 20, this.forgetMeNotChance = 100, thi … [truncated]
+               amplitude: 4,
+               frequency: 1 / 70
+             }, {
+               amplitude: 2,
+               frequency: 1 / 30
+             }], `${Om}PlainsBiomeHeightMap`)
```

#### 182. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7908-L7910` → after: `L5974-L5976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5974-L5976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5974-L5976) · [Before (L7908-L7910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7908-L7910)

```diff
-         class RH {
-           constructor(mm) {
-             this.caveHeightmapVals = mm
+         class Nm extends Um {
+           constructor() {
+             super(...arguments), this.key = "tallGrassPlains", this.grassChance = .06, this.tallGrassChance = .12
```

#### 183. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7912-L7913` → after: `L5978-L5987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5978-L5987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5978-L5987) · [Before (L7912-L7913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7912-L7913)

```diff
-           generate(mm, Hm) {
-             return aH(mm, Hm, this.caveHeightmapVals, !1)
+         }
+         class wm extends Um {
+           constructor(mm, xm, Qm, am, Xm) {
+             super(mm, xm, Qm, am, Xm, Tm(nm.i.MEDIUM, [{
+               Dx: "treeMapleLarge1",
+               frequency: 6
+             }, {
+               Dx: "treeMapleLarge2",
+               frequency: 9
+             }])), this.key = "meadowPlains", this.grassChance = .12, this.tallGrassChance = .24, this.cornChance = 25e-5, this.flowerPatchDistApart = 5
```

#### 184. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7916-L7918` → after: `L5990-L5992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5990-L5992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5990-L5992) · [Before (L7916-L7918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7916-L7918)

```diff
-         class lH {
-           constructor(mm, Hm, Um, dm) {
-             this.caveHeightmapVals = mm, this.heightmapVals = Hm, this.surfaceMargin = Um, this.minCaveHeight = dm
+         class Im extends Um {
+           constructor(mm, xm, Qm, am, Xm) {
+             super(mm, xm, Qm, am, Xm, Tm(nm.i.MEDIUM, Am)), this.key = "snowyPlains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 9e-4, this.tallGrassChance = 1e-4, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTuli … [truncated]
```

#### 185. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7920-L7935` → after: `L5994-L6003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5994-L6003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5994-L6003) · [Before (L7920-L7935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7920-L7935)

```diff
-           generate(mm, Hm) {
-             const Um = aH(mm, Hm, this.caveHeightmapVals, !0);
-             if (0 === Um.length) return Um;
-             const dm = this.heightmapVals.getOrGenerate(mm, Hm, Am.e.GroundHeight) - this.surfaceMargin,
-               {
-                 minCaveHeight: xm
-               } = this,
-               Dm = [];
-             for (const Am of Um) {
-               const mm = Math.min(Am.ceilingY, dm);
-               mm - Am.floorY + 1 < xm || Dm.push(mm === Am.ceilingY ? Am : {
-                 floorY: Am.floorY,
-                 ceilingY: mm
-               })
-             }
-             return Dm
+         }
+         class Em extends dm {
+           constructor(mm, xm, Qm, Xm, Om) {
+             super(mm, xm, Qm, `${Xm}Forest`, Om, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Tm(nm.i.MEDIUM, Zm.ruins, Zm.trees)), this.key = "forest", this.mapleTreeChance = 15, this.aspenTreeChance = 1, this.flowerPatchDistApart = 28, this.redMushroomChance … [truncated]
+               amplitude: 4,
+               frequency: 1 / 70
+             }, {
+               amplitude: 2,
+               frequency: 1 / 30
+             }], `${Xm}ForestBiomeHeightMap`)
```

#### 186. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7938-L7940` → after: `L6006-L6008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6006-L6008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6006-L6008) · [Before (L7938-L7940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7938-L7940)

```diff
-         class IH {
-           constructor(mm, Hm, Um, xm) {
-             this.heightmapVals = mm, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new dm.o(new RH(Hm)), this.decoratableCavesCache = new dm.o(new lH(Hm, mm, Um, xm))
+         class Bm extends Em {
+           constructor() {
+             super(...arguments), this.key = "plumForest", this.pumpkinChance = 30, this.melonChance = 0, this.aspenTreeChance = 0, this.plumTreeChance = 1
```

#### 187. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7942-L7943` → after: `L6010-L6013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6010-L6013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6010-L6013) · [Before (L7942-L7943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7942-L7943)

```diff
-           getAllCaves(mm, Hm) {
-             return this.allCavesCache.getOrGenerate(mm, Hm)
+         }
+         class pm extends Em {
+           constructor() {
+             super(...arguments), this.key = "pearForest", this.melonChance = 30, this.aspenTreeChance = 0, this.pearTreeChance = 1
```

#### 188. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7945-L7946` → after: `L6015-L6018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6015-L6018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6015-L6018) · [Before (L7945-L7946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7945-L7946)

```diff
-           getGroundHeight(mm, Hm) {
-             return this.heightmapVals.getOrGenerate(mm, Hm, Am.e.GroundHeight)
+         }
+         class lm extends Em {
+           constructor(mm, xm, Qm, am, Om) {
+             super(mm, xm, Qm, am, Om, Tm(nm.i.MEDIUM, Zm.ruins)), this.key = "autumnForest", this.flowerPatchDistApart = 13, this.fallenMapleLeavesChance = 800, this.pumpkinChance = 30, this.melonChance = 0, this.autumnFernChance = .01, this.autumnMapleTreeChance = 15, this.autum … [truncated]
```

#### 189. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7948-L7949` → after: `L6020-L6047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6020-L6047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6020-L6047) · [Before (L7948-L7949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7948-L7949)

```diff
-           getDecoratableCaves(mm, Hm) {
-             return this.decoratableCavesCache.getOrGenerate(mm, Hm)
+         }
+         class Mm extends Em {
+           constructor(mm, xm, Qm, am, Xm) {
+             super(mm, xm, Qm, am, Xm, Tm(nm.i.HIGH, [{
+               Dx: "treeJungleLarge1",
+               frequency: 20
+             }, {
+               Dx: "treeJungleLarge2",
+               frequency: 20
+             }, {
+               Dx: "rockJungleLarge1",
+               frequency: 8
+             }, {
+               Dx: "rockJungleLarge2",
+               frequency: 8
+             }, {
+ ... (12 more added lines; see GitHub link above)
```

#### 190. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7952-L7958` → after: `L6050-L6053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6050-L6053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6050-L6053) · [Before (L7952-L7958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7952-L7958)

```diff
- 
-         function NH(mm, Hm, Um, dm) {
-           if (Hm > dm.getGroundHeight(mm, Um)) return !1;
-           const xm = dm.getAllCaves(mm, Um);
-           for (const Am of xm)
-             if (Hm >= Am.floorY && Hm <= Am.ceilingY) return !1;
-           return !0
+         class im extends Em {
+           constructor(mm, xm, Qm, am, Xm) {
+             super(mm, xm, Qm, am, Xm, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Tm(nm.i.MEDIUM, km.ruins, km.trees)), this.key = "pineForest", this.minDistanceFromOrigin = 200, this.grassChance = 0, this.tallGrassChance = 0, this.pineGrassChance = .02, this … [truncated]
+           }
```

#### 191. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7960-L7965` → after: `L6055-L6057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6055-L6057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6055-L6057) · [Before (L7960-L7965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7960-L7965)

```diff
- 
-         function sH(mm, Hm, Um, dm, xm, Am) {
-           let Dm = null;
-           const Bm = [];
-           for (const Pm of dm) {
-             NH(mm + Pm.offset[0], Hm + Pm.offset[1], Um + Pm.offset[2], Am) && (Pm.offset === dH ? Dm = Pm : Bm.push(Pm))
+         class Wm extends im {
+           constructor(mm, xm, Qm, am, Xm) {
+             super(mm, xm, Qm, am, Xm), this.key = "snowyPineForest", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cranberryChanc … [truncated]
```

#### 192. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7969-L7983` → after: `L6060-L6062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6060-L6062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6060-L6062) · [Before (L7969-L7983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7969-L7983)

```diff
-         class pH {
-           constructor(mm, Hm, Um) {
-             let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-             this.Bb = Hm, this.seed = Um, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
-             const Am = hH(mm, dm);
-             let Dm = 0,
-               Bm = 0;
-             for (const xm of Am) {
-               var Pm;
-               if (!Number.isInteger(xm.clusterBoxSize) || xm.clusterBoxSize < 2 || xm.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${xm.seedPrefix}" has invalid clusterBoxSize (${xm.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs … [truncated]
-               const mm = xm.clusterBoxSize >> 1;
-               mm > Dm && (Dm = mm), Bm += Math.max(xm.XH, null !== (Pm = xm.nH) && void 0 !== Pm ? Pm : xm.XH)
-             }
-             if (Bm > 1) throw new Error(`Cave decoration cluster chances sum to ${Bm} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
-             this.pointsGen = new xm.c("caveDeco", 10, !1, !0, Um, 4, Hm, null, !0), this.pointsGen.assertReachableFromChunkCentre(Hm, Dm), this.configs = Am, this.maxHalfBox = Dm
+         class jm extends Em {
+           constructor(mm, xm, Qm, am, Xm) {
+             super(mm, xm, Qm, `${am}Blue`, Xm), this.key = "bluebellForest", this.bluebellChance = 10, this.melonChance = 0, this.flowerPatchDistApart = 12, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance … [truncated]
```

#### 193. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7985-L8000` → after: `L6064-L6067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6064-L6067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6064-L6067) · [Before (L7985-L8000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7985-L8000)

```diff
-           getDecorationsForChunkColumn(mm, Hm, Um, dm) {
-             const xm = [],
-               Am = this.Bb,
-               Dm = mm + Am,
-               Bm = Hm + Am,
-               Pm = new IH(Um, dm, 4, 3),
-               Lm = mm + (Am >> 1),
-               Fm = Hm + (Am >> 1),
-               hm = this.pointsGen.getPointsAroundPoint(Lm, Fm),
-               bm = this.maxHalfBox;
-             for (const am of hm) {
-               const Um = am[0],
-                 dm = am[1];
-               Um + bm <= mm || Um - bm >= Dm || dm + bm <= Hm || dm - bm >= Bm || this.collectClusterPlacements(Um, dm, mm, Dm, Hm, Bm, Pm, xm)
-             }
-             return xm
+         }
+         class qm extends Em {
+           constructor(mm, xm, Qm, am, Xm) {
+             super(mm, xm, Qm, am, Xm, Tm(nm.i.MEDIUM, Zm.trees)), this.key = "cherryForest", this.mapleTreeChance = 1, this.aspenTreeChance = 1, this.cherryTreeChance = 15, this.flowerPatchDistApart = 12, this.defaultFlowerInsidePatchSpawnChance = .4, this.defaultFlowerPatchRadiu … [truncated]
```

#### 194. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8002-L8004` → after: `L6069-L6078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6069-L6078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6069-L6078) · [Before (L8002-L8004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8002-L8004)

```diff
-           static addCaveDecorationsToChunk(mm, Hm, Um, dm, xm, Am) {
-             const Dm = Um + xm;
-             for (const Bm of Am) Bm.y >= Um && Bm.y < Dm && mm.set(Bm.x - Hm, Bm.y - Um, Bm.z - dm, Bm.XP)
+         }
+         class zm extends dm {
+           constructor(mm, xm, Qm, Xm, Om) {
+             super(mm, xm, Qm, `${Xm}RollingHills`, Om), this.key = "rollingHills", this.riceChance = 30, this.topsoilBlockType = xm["Grass Block"].id, this.treeMinDist = 25, this.offsettedHeight = 20, this._heightmapSimplex = new am.g([{
+               amplitude: 20,
+               frequency: .005
+             }, {
+               amplitude: 4,
+               frequency: 1 / 70
+             }], `${Xm}RollingHillsBiomeHeightMap`)
```

#### 195. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8006-L8024` → after: `L6080-L6092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6080-L6092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6080-L6092) · [Before (L8006-L8024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8006-L8024)

```diff
-           collectClusterPlacements(mm, Hm, Um, dm, xm, Am, Dm, Bm) {
-             const Pm = Dm.getDecoratableCaves(mm, Hm);
-             if (0 === Pm.length) return;
-             const Fm = new Lm.i(`${this.seed}|${mm}|${Hm}|cluster`),
-               hm = Fm.next(),
-               bm = Fm.next(),
-               am = Fm.next(),
-               km = Pm[Math.floor(hm * Pm.length)],
-               Rm = km.floorY + Math.floor(bm * (km.ceilingY - km.floorY + 1));
-             let lm = 0,
-               Im = null;
-             for (const Lm of this.configs)
-               if (lm += LH(Lm, Rm), am < lm) {
-                 Im = Lm;
-                 break
-               } if (null === Im) return;
- ... (3 more removed lines; see GitHub link above)
+         }
+         class Lm extends dm {
+           constructor(mm, xm, Qm, Xm, Om) {
+             super(mm, xm, Qm, `${Xm}SnowyMountains`, Om), this.key = "snowyMountains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.ridgedNoiseAmplitude = void 0, this.ridgedNoiseOctave1 = void 0, this. … [truncated]
+               amplitude: 80,
+               frequency: .005
+             }], `${Xm}SnowyMountainsBiomeRidgedNoise`), this.ridgedNoiseOctave2 = new am.g([{
+               amplitude: 20,
+               frequency: 1 / 120
+             }], `${Xm}SnowyMountainsBiomeRidgedNoiseOctave2`), this.nonRidgedNoise = new am.g([{
+               amplitude: 8,
+               frequency: 1 / 120
+             }], `${Xm}SnowyMountainsBiomeNonRidgedNoise`), this.ridgedNoiseAmplitude = (0, am.y)(this.ridgedNoiseOctave1) + (0, am.y)(this.ridgedNoiseOctave2)
```

#### 196. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8026-L8051` → after: `L6094-L6102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6094-L6102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6094-L6102) · [Before (L8026-L8051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8026-L8051)

```diff
-           scatterClusterCells(mm, Hm, Um, dm, xm, Am, Dm) {
-             const {
-               clusterBoxSize: Bm,
-               tH: Pm,
-               anchorOptions: Lm
-             } = dm, Fm = Bm >> 1, hm = mm - Fm, bm = Hm - Fm, am = Um - Fm;
-             for (let km = 0; km < Fm; km++)
-               for (let mm = 0; mm < Fm; mm++)
-                 for (let Hm = 0; Hm < Fm; Hm++) {
-                   const Um = Am.next(),
-                     dm = Am.next(),
-                     Bm = Am.next();
-                   if (Um >= Pm) continue;
-                   const Fm = Math.floor(8 * dm),
-                     Rm = hm + 2 * km + (1 & Fm),
-                     lm = bm + 2 * mm + (Fm >> 1 & 1),
- ... (10 more removed lines; see GitHub link above)
+           getHeightmapVal(mm, xm) {
+             const Qm = this.ridgedNoiseAmplitude - Math.abs(this.ridgedNoiseOctave1.getOctaves(mm, xm)) - Math.abs(this.ridgedNoiseOctave2.getOctaves(mm, xm));
+             return this.offsettedHeight + Qm + this.nonRidgedNoise.getOctaves(mm, xm)
+           }
+           getTopsoilBlock(mm, xm, Qm) {
+             return xm > 80 ? this.blockMetadata.Snow.id : xm > 60 ? this.blockMetadata.Stone.id : this.blockMetadata["Grass Block"].id
+           }
+           getLowsoilBlockType(mm, xm, Qm, am) {
+             return xm > 85 && xm >= am - 2 ? this.blockMetadata.Snow.id : xm > 57 ? this.blockMetadata.Stone.id : xm > 53 ? this.blockMetadata["Rocky Dirt"].id : this.blockMetadata.Dirt.id
```

#### 197. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8054-L8059` → after: `L6105-L6153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6105-L6153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6105-L6153) · [Before (L8054-L8059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8054-L8059)

```diff
- 
-         function MH(mm, Hm, Um, dm) {
-           const xm = dm.getDecoratableCaves(mm, Um);
-           for (const Am of xm)
-             if (Hm >= Am.floorY && Hm <= Am.ceilingY) return !0;
-           return !1
+         class Cm extends Um {
+           constructor(mm, xm, Qm, Xm, Om) {
+             super(mm, xm, Qm, Xm, Om, Tm(nm.i.HIGH, [{
+               Dx: "treeSpectralLarge1",
+               frequency: 4
+             }, {
+               Dx: "treeSpectralLarge2",
+               frequency: 4
+             }, {
+               Dx: "rockSnowLarge1",
+               frequency: 18
+             }, {
+               Dx: "rockSnowLarge2",
+               frequency: 18
+             }, {
+               Dx: "rockSnowLarge3",
+ ... (33 more added lines; see GitHub link above)
```

#### 198. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8061-L8112` → after: `L6155-L6213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6155-L6213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6155-L6213) · [Before (L8061-L8112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8061-L8112)

```diff
-         var KH = Um(66901),
-           QH = Um(66824);
-         const qH = [{
-           blockName: "Moonstone Ore",
-           radius: 2,
-           EH: 40,
-           kH: -85,
-           RH: -85,
-           VH: .5
-         }, {
-           blockName: "Diamond Ore",
-           radius: 2,
-           EH: 13,
-           kH: -100,
-           RH: -85,
-           VH: .28
- ... (36 more removed lines; see GitHub link above)
+         class Rm extends Em {
+           constructor(mm, xm, Qm, Xm, Om) {
+             super(mm, xm, Qm, Xm, Om, Tm(nm.i.HIGH, [{
+               Dx: "treeSpectralLarge1",
+               frequency: 8
+             }, {
+               Dx: "treeSpectralLarge2",
+               frequency: 8
+             }, {
+               Dx: "rockSnowLarge1",
+               frequency: 4
+             }, {
+               Dx: "rockSnowLarge2",
+               frequency: 4
+             }, {
+               Dx: "rockSnowLarge3",
+ ... (43 more added lines; see GitHub link above)
```

#### 199. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8114-L8135` → after: `L6215-L6263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6215-L6263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6215-L6263) · [Before (L8114-L8135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8114-L8135)

```diff
-           getOreBlocksForChunk(mm, Hm) {
-             const Um = [],
-               xm = new Lm.i(`${mm}${Hm}${this.seed}oreExists`);
-             for (const Am of this.gH) {
-               const Dm = Am.pointGenerator.getPointsAroundPoint(mm + this.Bb / 2, Hm + this.Bb / 2),
-                 Bm = mm + this.Bb + Am.radius,
-                 Pm = mm - Am.radius - 1,
-                 Fm = Hm + this.Bb + Am.radius,
-                 hm = Hm - Am.radius - 1;
-               for (const bm of Dm) {
-                 if (bm[0] >= Bm || bm[0] <= Pm || bm[1] >= Fm || bm[1] <= hm) continue;
-                 const Dm = new Lm.i(`${bm[0]}${bm[1]}${this.seed}ore`),
-                   am = Math.floor(Dm.next() * (Am.RH + 1 - Am.kH)) + Am.kH,
-                   km = Math.max(mm, bm[0] - Am.radius),
-                   Rm = Math.min(mm + this.Bb - 1, bm[0] + Am.radius),
-                   lm = Math.max(Hm, bm[1] - Am.radius),
- ... (6 more removed lines; see GitHub link above)
+         }
+       },
+       66708: (mm, xm, Qm) => {
+         Qm.d(xm, {
+           d: () => Km,
+           g: () => Vm,
+           k: () => bm,
+           n: () => em
+         });
+         var am = Qm(66655),
+           Xm = Qm(66663),
+           Om = Qm(66600),
+           nm = Qm(447),
+           gm = Qm(66596),
+           Ym = Qm(4808),
+           cm = Qm(66648);
+ ... (33 more added lines; see GitHub link above)
```

#### 200. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8139-L8144` → after: `L6266-L6268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6266-L6268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6266-L6268) · [Before (L8139-L8144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8139-L8144)

```diff
-           addOresToChunk(mm, Hm, Um, dm, xm, Dm, Bm) {
-             const Pm = Um + this.Bb,
-               Lm = Bm.length;
-             for (let Fm = 0; Fm < Lm; Fm += 4) {
-               const Lm = Bm[Fm + 1];
-               if (Lm < Um || Lm >= Pm) continue;
+           generate(mm, xm) {
+             const [Qm, am] = this.getBiomeOffsets(mm, xm), Xm = this.biomePointGen.getKClosestPointsWithWeights(mm + Qm, xm + am, 60), Om = [];
+             for (let nm = 0; nm < Xm.length; nm++) {
```

#### 201. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8146-L8150` → after: `L6270-L6280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6270-L6280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6270-L6280) · [Before (L8146-L8150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8146-L8150)

```diff
-                 bm = Bm[Fm + 2];
-               if (Lm < Dm.get(hm, bm, Am.e.GroundHeight) - xm) {
-                 const xm = Bm[Fm + 3];
-                 mm.set(hm - Hm, Lm - Um, bm - dm, xm)
-               }
+                 {
+                   biome: xm,
+                   biomeId: Qm
+                 } = this.getBiomeForBiomePoint(mm.pt),
+                 am = {
+                   weight: mm.weight,
+                   biome: xm,
+                   biomeId: Qm,
+                   biomeModifiers: null
+                 };
+               0 === nm && (am.biomeModifiers = this.getBiomeModifiersForBiomePoint(mm.pt)), Om.push(am)
```

#### 202. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8153-L8159` → after: `L6284-L6286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6284-L6286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6284-L6286) · [Before (L8153-L8159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8153-L8159)

```diff
-         }
-         class vH {
-           constructor() {
-             this.blocks = [], this.startY = 0
-           }
-           set(mm, Hm, Um, dm) {
-             return this.blocks.push(mm, this.startY + Hm, Um, dm), dm
+           getBiome(mm, xm) {
+             const [Qm, am] = this.getBiomeOffsets(mm, xm), Xm = this.biomePointGen.getClosestPoint(mm + Qm, xm + am);
+             return this.getBiomeForBiomePoint(Xm)
```

#### 203. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8161-L8164` → after: `L6288-L6298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6288-L6298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6288-L6298) · [Before (L8161-L8164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8161-L8164)

```diff
-         }
-         class XH {
-           constructor(mm, Hm, Um, dm) {
-             this.Bb = mm, this.biomeSelector = Hm, this.seed = Um, this.random = new Lm.i(""), this.lilyPadId = void 0, this.lilyPadId = dm["Lily Pad"].id
+           regionMayHaveScatteredLakes(mm, xm) {
+             const Qm = this.biomePointGen.gridSize;
+             if (mm >= this.lastScatteredLakeCellX * Qm + this.biomeOffsetBound && mm < (this.lastScatteredLakeCellX + 1) * Qm - this.biomeOffsetBound && xm >= this.lastScatteredLakeCellZ * Qm + this.biomeOffsetBound && xm < (this.lastScatteredLakeCellZ + 1) * Qm - this.biomeOffse … [truncated]
+             const [am, Xm] = this.getBiomeOffsets(mm, xm), Om = mm + am, nm = xm + Xm, gm = this.biomePointGen.getCellCoordFromGlobalCoord(Om, nm), Ym = gm[0], cm = gm[1];
+             if (Ym === this.lastScatteredLakeCellX && cm === this.lastScatteredLakeCellZ) return this.lastScatteredLakeCellResult;
+             let Km = !1;
+             for (const ym of this.biomePointGen.getPointsAroundPoint(Om, nm))
+               if (this.getBiomeForBiomePoint(ym).biome.hasScatteredLakes) {
+                 Km = !0;
+                 break
+               } return this.lastScatteredLakeCellX = Ym, this.lastScatteredLakeCellZ = cm, this.lastScatteredLakeCellResult = Km, Km
```

#### 204. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8166-L8184` → after: `L6300-L6316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6300-L6316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6300-L6316) · [Before (L8166-L8184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8166-L8184)

```diff
-           getInfoForChunkColumn(mm, Hm, Um, dm, xm, Bm) {
-             const Pm = [],
-               Lm = [],
-               Fm = [],
-               hm = new vH;
-             let bm = 1 / 0,
-               am = -1 / 0,
-               km = !1;
-             for (let Rm = mm; Rm < mm + this.Bb; Rm++)
-               for (let lm = Hm; lm < Hm + this.Bb; lm++) {
-                 const Im = this.biomeSelector.getBiomeFromId(xm.biomeIds.get(Rm, lm)),
-                   sm = Um.getOrGenerate(Rm, lm, Am.e.GroundHeight),
-                   pm = Um.getOrGenerate(Rm, lm, Am.e.WaterHeight);
-                 bm = Math.min(bm, sm), am = Math.max(am, sm);
-                 const Mm = Rm - mm,
-                   Km = lm - Hm;
- ... (3 more removed lines; see GitHub link above)
+           regionMayHaveVeryHighSurfacePrefabs(mm, xm, Qm, am) {
+             const Om = this.biomePointGen.gridSize,
+               nm = Math.floor((mm - this.biomeOffsetBound) / Om),
+               gm = Math.floor((xm - this.biomeOffsetBound) / Om),
+               Ym = Math.floor((Qm + this.biomeOffsetBound) / Om),
+               cm = Math.floor((am + this.biomeOffsetBound) / Om);
+             for (let Km = nm; Km <= Ym; Km++)
+               for (let mm = gm; mm <= cm; mm++) {
+                 const xm = this.biomePointGen.getPointsAroundPoint(Km * Om, mm * Om);
+                 let Qm = this.veryHighSurfacePrefabCells.get(xm);
+                 if (void 0 === Qm) {
+                   Qm = !1;
+                   for (const mm of xm)
+                     if (this.getBiomeForBiomePoint(mm).biome.hasPrefabs(Xm.k.SURFACE, Xm.i.VERY_HIGH)) {
+                       Qm = !0;
+                       break
+ ... (1 more added lines; see GitHub link above)
```

#### 205. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8186-L8188` → after: `L6318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6318) · [Before (L8186-L8188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8186-L8188)

```diff
-                 let Qm = Im.floraGenerator;
-                 if (Im.hasScatteredLakes && this.isBesideLake(Rm, lm, Um) && (this.random.reseed(`${Rm}|${lm}|${this.seed}oasisShore`), this.random.next() < .85 && (Lm.push(Mm, sm, Km), Qm = this.biomeSelector.baseBiome.floraGenerator)), !Nm.isInCave(Rm, sm, lm, dm) && !mH.d.isWi … [truncated]
-                   for (let Um = sm + 1; Um <= sm + Im.maxFloraHeight; Um += this.Bb) hm.startY = Um, Qm.addBiomeFloraToColumn(hm, mm, Hm, Rm, Um, lm, sm)
+                 if (Qm) return !0
```

#### 206. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8208-L8286` → after: `L6322-L6326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6322-L6326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6322-L6326) · [Before (L8208-L8286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8208-L8286)

```diff
-           isInsideWater(mm, Hm, Um) {
-             return Um.getOrGenerate(mm + 1, Hm, Am.e.WaterHeight) !== Dm.s && Um.getOrGenerate(mm - 1, Hm, Am.e.WaterHeight) !== Dm.s && Um.getOrGenerate(mm, Hm + 1, Am.e.WaterHeight) !== Dm.s && Um.getOrGenerate(mm, Hm - 1, Am.e.WaterHeight) !== Dm.s
-           }
-           isBesideLake(mm, Hm, Um) {
-             return this.isLakeWater(mm + 1, Hm, Um) || this.isLakeWater(mm - 1, Hm, Um) || this.isLakeWater(mm, Hm + 1, Um) || this.isLakeWater(mm, Hm - 1, Um)
-           }
-           isLakeWater(mm, Hm, Um) {
-             return Um.getOrGenerate(mm, Hm, Am.e.WaterHeight) !== Dm.s && 1 === Um.getOrGenerate(mm, Hm, Am.e.IsLake)
-           }
-         }
-         const tH = 32,
-           jH = ["getPointsAroundPoint", "_getPointsSurroundingCell", "getCell", "getCellCoordFromGlobalCoord", "generateRandomPointsForCell", "getClosestPoint"];
- 
-         function ZH(mm) {
-           return 65535 & mm
-         }
- ... (63 more removed lines; see GitHub link above)
+           getBiomeOffsets(mm, xm) {
+             if (mm === this.lastBiomeOffsetAtX && xm === this.lastBiomeOffsetAtZ) return this.lastBiomeOffsets;
+             const Qm = Math.floor(this.biomeOffsetSimplex.getOctaves(mm, xm)),
+               am = Math.floor(this.biomeOffsetSimplex.getOctaves(mm + 500, xm + 860));
+             return this.lastBiomeOffsetAtX = mm, this.lastBiomeOffsetAtZ = xm, this.lastBiomeOffsets[0] = Qm, this.lastBiomeOffsets[1] = am, this.lastBiomeOffsets
```

#### 207. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8288-L8332` → after: `L6328-L6375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6328-L6375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6328-L6375) · [Before (L8288-L8332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8288-L8332)

```diff
-         }
- 
-         function uH(mm) {
-           if (!CH(mm, KH.e, ["addBiomeFloraToColumn"])) return null;
-           const Hm = mm,
-             Um = oH([Hm.grassChance, Hm.tallGrassChance, Hm.cornChance, Hm.spectralGrassChance, Hm.pineGrassChance, Hm.pineFernChance, Hm.jungleTallGrassChance, Hm.catnipChance, Hm.autumnFernChance]),
-             dm = oH([Hm.cactusChance, Hm.maxCactusHeight]),
-             Am = function(mm) {
-               const Hm = (0, HH.d)(mm.totalFlowerPatchChance);
-               if (null === Hm) return;
-               if (!mm.doFlowerGen || !(Hm > 0)) return null;
-               const Um = mm.flowerPatchPointGen,
-                 dm = CH(Um, xm.c, jH) ? (0, HH.g)(Um) : null,
-                 Am = (0, HH.d)(mm.maxPatchRadius);
-               if (null === dm || null === Am || !Array.isArray(mm.flowerInfos)) return;
-               const Dm = [];
- ... (29 more removed lines; see GitHub link above)
+           getBiomeForBiomePoint(mm) {
+             if (this.mostRecentlyAccessedBiome && mm[0] === this.mostRecentlyAccessedPtForBiome[0] && mm[1] === this.mostRecentlyAccessedPtForBiome[1]) return this.mostRecentlyAccessedBiome;
+             const xm = (0, cm.e)(mm[0], mm[1]);
+             let Qm = this.biomesByPoint.get(xm);
+             return void 0 === Qm && (Qm = this.pickBiomeForBiomePoint(mm), this.biomesByPoint.size >= 1024 && this.biomesByPoint.clear(), this.biomesByPoint.set(xm, Qm)), this.mostRecentlyAccessedBiome = Qm, this.mostRecentlyAccessedPtForBiome[0] = mm[0], this.mostRecentlyAccesse … [truncated]
+           }
+           pickBiomeForBiomePoint(mm) {
+             const xm = Math.max(Math.abs(mm[0]), Math.abs(mm[1])),
+               Qm = new Ym.h(`${mm[0]}|${mm[1]}|${this.seed}`);
+             let am = Fm(this.biomeFrequencies, this.biomesTotalFrequency, Qm),
+               Xm = this.zx[am].biome;
+             if (xm < Xm.minDistanceFromOrigin) {
+               Xm = this.zx[am].altBiome;
+               for (let mm = 0; mm < this.zx.length; mm++)
+                 if (this.zx[mm].biome === Xm) {
+                   am = mm;
+ ... (32 more added lines; see GitHub link above)
```

#### 208. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8337-L8400` → after: `L6380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6380) · [Before (L8337-L8400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8337-L8400)

```diff
-           const {
-             biomeSelector: Hm,
-             surfaceGenerator: Um,
-             caveDecorationGenerator: dm,
-             chunkFiller: xm
-           } = mm, Am = xm.oreGenerator;
-           if (mm.Bb !== tH || !CH(Hm, UH.b, ["getBiomeFromId"]) || !CH(Um, XH, ["getInfoForChunkColumn", "isInsideWater", "isBesideLake", "isLakeWater"]) || Um.Bb !== tH || Um.biomeSelector !== Hm || "string" !== typeof Um.seed || Am.seed !== Um.seed || dm.seed !== Um.seed) retur … [truncated]
-           const Dm = function(mm) {
-               if (!CH(mm, cH, ["getOreBlocksForChunk"]) || mm.Bb !== tH) return null;
-               const Hm = [];
-               for (const Um of mm.gH) {
-                 const mm = zH(Um.pointGenerator),
-                   dm = oH([Um.radius, Um.kH, Um.RH, Um.VH]);
-                 if (null === mm || null === dm) return null;
-                 const [xm, Am, Dm, Bm] = dm;
-                 Hm.push({
- ... (48 more removed lines; see GitHub link above)
+           let xm = 0;
```

#### 209. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8402-L8416` → after: `L6382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6382) · [Before (L8402-L8416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8402-L8416)

```diff
-           for (const {
-               biome: am
-             }
-             of Hm.JH) {
-             const mm = am.wastelandTables(),
-               Hm = null === mm ? Fm(am.floraGenerator) : (0, QH.j)(mm),
-               Um = (0, HH.d)(am.maxFloraHeight);
-             if (am.oreGenerator !== Am || -1 === Hm || null === Hm || null === Um) return null;
-             bm.push({
-               topwaterBlock: nH(am.topwaterBlockType),
-               hasScatteredLakes: Boolean(am.hasScatteredLakes),
-               maxFloraHeight: Um,
-               flora: Hm
-             })
-           }
+           for (const am of mm) xm += am.frequency, Qm.push(am.frequency);
```

#### 210. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8418-L8424` → after: `L6384-L6386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6384-L6386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6384-L6386) · [Before (L8418-L8424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8418-L8424)

```diff
-             seed: Um.seed,
-             gH: Dm,
-             KH: Bm,
-             floras: Lm,
-             JH: bm,
-             baseFlora: hm,
-             lilyPadId: nH(Um.lilyPadId)
+             Hx: mm,
+             stoneFrequencies: Qm,
+             stonesTotalFrequency: xm
```

#### 211. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8427-L8478` → after: `L6389-L6570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6389-L6570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6389-L6570) · [Before (L8427-L8478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8427-L8478)

```diff
-         var eH = Um(66892);
-         let SH = null;
-         class rH {
-           constructor(mm, Hm, Um, Am, Dm, Bm, Pm, Lm) {
-             this.biomeSelector = mm, this.noWaterHeightmapGenerator = Hm, this.hydrology = Um, this.lakeRadiusNoiseModifier = Am, this.seed = Dm, this.needOutsideWaterDist = Pm, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, thi … [truncated]
-           }
-           getWaterGenInfo(mm, Hm, Um) {
-             const xm = this.maxRadius + Um,
-               Am = xm * xm;
-             let Dm, Bm = null,
-               Pm = 0,
-               Lm = 0,
-               Fm = 1e4;
-             for (const hm of this.pointGenerator.getPointsAroundPoint(mm, Hm)) {
-               if ((0, dm.Q)(hm, mm, Hm) > Am) continue;
-               const Um = this.getLakeAtOrigin(hm);
- ... (36 more removed lines; see GitHub link above)
+ 
+         function em(mm) {
+           return ym(function(mm) {
+             return [{
+               stoneId: mm.Stone.id,
+               frequency: 100
+             }, {
+               stoneId: mm.Andesite.id,
+               frequency: 4
+             }, {
+               stoneId: mm.Diorite.id,
+               frequency: 2
+             }, {
+               stoneId: mm.Granite.id,
+               frequency: 1
+             }]
+ ... (166 more added lines; see GitHub link above)
```

#### 212. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8480-L8483` → after: `L6572-L6575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6572-L6575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6572-L6575) · [Before (L8480-L8483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8480-L8483)

```diff
-               origin: [mm[0], mm[1]],
-               radius: Pm,
-               waterHeight: Fm,
-               bedHeight: Math.floor(Fm - (4 + .35 * Pm))
+               biome: xm,
+               frequency: mm.frequency,
+               altBiome: null,
+               ...ym(cm)
```

#### 213. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8485` → after: `L6577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6577) · [Before (L8485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8485)

```diff
-           }
+           }))
```

#### 214. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8487-L8489` → after: `L6579-L6601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6579-L6601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6579-L6601) · [Before (L8487-L8489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8487-L8489)

```diff
-         class gH {
-           constructor() {
-             this.hasLake = !1, this.lakeCreationHasBeenAttempted = !1, this.lakeWaterHeight = 0, this.lakeRadius = 0, this.lakeBedHeight = 0
+       },
+       66693: (mm, xm, Qm) => {
+         Qm.d(xm, {
+           c: () => um
+         });
+         var am = Qm(66663),
+           Xm = Qm(66600),
+           Om = Qm(2229),
+           nm = Qm.n(Om),
+           gm = Qm(447),
+           Ym = Qm(66553),
+           cm = Qm.n(Ym),
+           Km = Qm(43708),
+           ym = Qm(66666),
+           em = Qm(66670),
+           Fm = Qm(66677);
+ ... (7 more added lines; see GitHub link above)
```

#### 215. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8492-L8511` → after: `L6609-L6618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6609-L6618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6609-L6618) · [Before (L8492-L8511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8492-L8511)

```diff
-         let yH = null;
-         class EH {
-           constructor(mm, Hm, Um, xm, Am, Dm, Bm, Pm) {
-             this.biomeSelector = mm, this.noWaterHeightmapGenerator = Hm, this.needOutsideWaterBodyDist = Dm, this.IH = Pm, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
-               width: 23,
-               atFlux: 800
-             }, this.lakeSettings = {
-               minRadius: 15,
-               maxRadius: 60,
-               maxRadiusAtFlux: 1700,
-               noLakeFluxCutoff: 50
-             }, this.widthOffset = 2, this.seed = void 0, this.lakeRadiusNoiseModifier = void 0, this.lakeRadiusNoiseAmplitude = void 0, this.lastReadInfo = {
-               cellX: NaN,
-               cellZ: NaN,
-               info: null
-             }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, yH || (yH = new hm.e("water cells", Bm ? 800 : 60, 6e4)), this.waterBodyInfos = yH.partition();
- ... (4 more removed lines; see GitHub link above)
+         const Vm = {
+             platformStone: bm("platformStone", {
+               x: 41,
+               y: 14,
+               z: 41
+             }, [{
+               chunkX: 0,
+               chunkY: 0,
+               chunkZ: 0,
+               rle: (0, Fm.b)("EAABgQEHHAGBARcAAR8HAAEf1wcAAYEBBxwBgQEXAAGBAQIcASIDHAEiAYEBFwABHwcAAR+1BwADgQEHHAOBARMAA4EBBxwDgQETAAGIAQKBAQEcAiICHAIiA4EBEwABiAECgQEHAAOBARMAA4EBBwADgQETAAMfBwADHxMAAxwHAAMcEwADHAcAAxwTAAMdBwABHAIdFQABHQcAAh3KBQANgQEHHAiBAQQAAYgBAR0BiAEKgQEHHAiBAQ … [truncated]
```

#### 216. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8513-L8525` → after: `L6620-L6666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6620-L6666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6620-L6666) · [Before (L8513-L8525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8513-L8525)

```diff
-               amplitude: 4,
-               frequency: .04
-             }], `${Um}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, dm.E)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new rH(mm, Hm, this, this.lakeRadiusNoiseModifier, Um, xm, Dm, Bm)
-           }
-           getInfoNeededForWaterGen(mm, Hm) {
-             let Um = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-             if (!this.IH) return WH(this.needOutsideWaterBodyDist);
-             const dm = this.getHydrologyWaterGenInfo(mm, Hm);
-             if (!Um) return dm;
-             const xm = this.scatteredLakes.getWaterGenInfo(mm, Hm, this.needOutsideWaterBodyDist);
-             return null === xm || VH(dm) <= VH(xm) ? dm : xm
-           }
-           columnMayHaveScatteredLakes(mm, Hm, Um) {
+               chunkX: 0,
+               chunkY: 0,
+               chunkZ: 1,
+               rle: (0, Fm.b)("gBgABIEBAYgBGwAEgQEBHRsABIEBAYgBGwABiAEEgQEcAAEdAx/7BgAEAgKBARoABAIBgQEBiAEaAAQCAoEBGgAEBAKBARwAApYBAh/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR0AAZYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHwABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHAAB1QgCAAEfHA … [truncated]
+             }, {
+               chunkX: 1,
+               chunkY: 0,
+               chunkZ: 0,
+               rle: (0, Fm.b)("AwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwCIgEcAR8GBAMAAR8BlgEHAAGWAQ4AAZYB5wYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBCwQBHwYcAiIBHAEfBgQDAAEfAdUIAZYBBQABlgECAAGWAQ0AAZYBBwAB1gjeBgABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAw … [truncated]
+             }, {
+               chunkX: 1,
+               chunkY: 0,
+               chunkZ: 1,
+               rle: (0, Fm.b)("BQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAA5YBAR/6BgAEAgKBARoABAIBgQEBiAEaAAQCAYEBAR0aAAQEAoEBGwABlgEB1QgBlgECHxwAAd … [truncated]
+             }]),
+             smp2SpawnHub: bm("smp2SpawnHub", {
+ ... (31 more added lines; see GitHub link above)
```

#### 217. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8527` → after: `L6668-L6671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6668-L6671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6668-L6671) · [Before (L8527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8527)

```diff
-                 biome: dm
+                 Dx: Xm,
+                 x: Om,
+                 y: nm,
+                 z: gm
```

#### 218. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8529-L8562` → after: `L6673-L6675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6673-L6675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6673-L6675) · [Before (L8529-L8562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8529-L8562)

```diff
-               of mm)
-               if (dm.hasScatteredLakes) return !0;
-             return this.biomeSelector.regionMayHaveScatteredLakes(Hm, Um)
-           }
-           getDistToScatteredLakeEdge(mm, Hm, Um) {
-             const dm = this.scatteredLakes.getWaterGenInfo(mm, Hm, Um);
-             return null === dm ? 1e4 : VH(dm)
-           }
-           getHydrologyWaterGenInfo(mm, Hm) {
-             const Um = [mm, Hm],
-               xm = this.getWaterInfo(mm, Hm, !0);
-             let Am = 1e4,
-               Dm = 0,
-               Bm = 0,
-               Pm = 0,
-               Lm = 0,
- ... (18 more removed lines; see GitHub link above)
+               of mm) {
+               const mm = Vm[Xm];
+               if (void 0 === mm) throw new Error(`Fixed-point prefab "${Xm}" has not been inlined into the build using the BloxdSchematicInliner tool.`);
```

#### 219. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8564-L8610` → after: `L6677-L6690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6677-L6690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6677-L6690) · [Before (L8564-L8610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8564-L8610)

```diff
-                 EB: mm,
-                 fracAlong: Hm,
-                 lineSegmentLength: am
-               } = (0, dm.A)(Um, bm.origin, xm.origin), km = Math.floor(mm);
-               let Rm = bm.incomingFlux;
-               Rm += Hm * bm.selfFlux;
-               const lm = Math.min(1, Rm / this.maxRiverSettings.atFlux),
-                 Im = Math.max(1, Math.ceil(lm * this.maxRiverSettings.width)),
-                 Nm = km - Im / 2;
-               if (Nm < Am)
-                 if (Am = Nm, Dm = km, Pm = lm, Bm = Im, Fm = bm.originNoWaterHeight + -3, xm.lakeInfo.hasLake) {
-                   hm = xm.lakeInfo.lakeWaterHeight;
-                   const mm = am - xm.lakeInfo.lakeRadius,
-                     Um = am * Hm;
-                   Lm = Math.min(1, Um / mm)
-                 } else hm = xm.originNoWaterHeight + -3, Lm = Hm
- ... (31 more removed lines; see GitHub link above)
+                 dimensions: Ym
+               } = mm, cm = Ym.x, Km = Ym.y, ym = Ym.z, em = Om - (cm >> 1), Fm = gm - (ym >> 1), bm = em + cm - 1, Dm = Fm + ym - 1, um = {
+                 schematic: mm,
+                 bottomLeftX: em,
+                 bottomLeftZ: Fm,
+                 floorY: nm,
+                 ceilingY: nm + Km - 1,
+                 topRightX: bm,
+                 topRightZ: Dm
+               }, Pm = em - am, tm = bm + am, Jm = Fm - am, Am = Dm + am, Zm = Math.floor(Pm / xm) * xm, km = Math.floor(Jm / xm) * xm;
+               for (let am = Zm; am <= tm; am += xm)
+                 for (let mm = km; mm <= Am; mm += xm) {
+                   const xm = this.getKeyForChunk(am, mm);
+                   Qm[xm] ??= [], Qm[xm].push(um)
```

#### 220. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8614` → after: `L6693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6693) · [Before (L8614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8614)

```diff
-             return WH(this.needOutsideWaterBodyDist)
+             this.chunkToFixedPointPrefabs = Qm
```

#### 221. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8616-L8622` → after: `L6695-L6709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6695-L6709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6695-L6709) · [Before (L8616-L8622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8616-L8622)

```diff
-           getWaterInfo(mm, Hm, Um) {
-             const dm = Math.floor(mm / this.gridSize),
-               xm = Math.floor(Hm / this.gridSize),
-               Am = this.getCellInfo(dm, xm);
-             if (Am.uphills || this.fillInUphillInfo(dm, xm, Am), Am.downhill || Am.lakeInfo.lakeCreationHasBeenAttempted || (this.fillInLakeInfo(Am), Am.lakeInfo.lakeCreationHasBeenAttempted = !0), Um && Am.downhill) {
-               const mm = this.getWaterInfo(Am.downhill.origin[0], Am.downhill.origin[1], !1);
-               Am.downhill.lakeInfo = mm.lakeInfo
+           fixedPointPrefabsForChunk(mm, xm) {
+             var Qm;
+             return null !== (Qm = this.chunkToFixedPointPrefabs[this.getKeyForChunk(mm, xm)]) && void 0 !== Qm ? Qm : Dm
+           }
+           getFixedPointPrefabInfoForChunk(mm, xm) {
+             const Qm = this.getKeyForChunk(mm, xm),
+               Om = this.chunkToFixedPointPrefabs[Qm];
+             if (void 0 === Om) return {
+               fixedPointPrefabsForChunk: Dm,
+               nearestFixedPrefabInfoForChunk: null
+             };
+             const nm = new Pm(Om);
+             return {
+               fixedPointPrefabsForChunk: Om,
+               nearestFixedPrefabInfoForChunk: Xm.r.create(this.vy, [mm, xm], am.f.NumFields, nm)
```

#### 222. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8626-L8642` → after: `L6712-L6719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6712-L6719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6712-L6719) · [Before (L8626-L8642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8626-L8642)

```diff
-           getCellInfo(mm, Hm) {
-             if (mm === this.lastReadInfo.cellX && Hm === this.lastReadInfo.cellZ) return this.lastReadInfo.info;
-             const Um = this.waterBodyInfos.get(mm, Hm);
-             if (!(0, Pm.L)(Um)) return this.lastReadInfo.cellX = mm, this.lastReadInfo.cellZ = Hm, this.lastReadInfo.info = Um, Um;
-             const dm = this.getCellOrigin(mm, Hm),
-               xm = this.biomeSelector.generate(dm[0], dm[1]),
-               Am = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(dm[0], dm[1], xm),
-               Dm = {
-                 origin: dm,
-                 originNoWaterHeight: Am,
-                 downhill: this.getDownhillFromCell(mm, Hm, Am),
-                 uphills: null,
-                 incomingFlux: null,
-                 selfFlux: this.getRainfall(dm[0], dm[1]),
-                 lakeInfo: new gH
-               };
- ... (1 more removed lines; see GitHub link above)
+           static smoothHeightmapForFixedPointPrefab(mm, xm, Qm, Xm) {
+             if (null === Xm) return null;
+             const Om = Xm.getOrGenerate(mm, xm, am.f.DistanceToNearestFixedPrefab);
+             if (Om > tm) return null;
+             let nm = Om / tm;
+             nm *= nm;
+             const gm = Xm.getOrGenerate(mm, xm, am.f.HeightOfNearestFixedPrefab);
+             return Math.floor(Qm * nm + (1 - nm) * gm)
```

#### 223. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8644-L8646` → after: `L6721-L6945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6721-L6945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6721-L6945) · [Before (L8644-L8646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8644-L8646)

```diff
-           fillInUphillInfo(mm, Hm, Um) {
-             const dm = this.getUphillsFromCell(mm, Hm);
-             let xm = 0;
+           static isNearFixedPointPrefab(mm, xm, Qm) {
+             if (null === Qm) return !1;
+             return Qm.getOrGenerate(mm, xm, am.f.DistanceToNearestFixedPrefab) <= tm
+           }
+           static isWithinFixedPointPrefab(mm, xm, Qm) {
+             if (null === Qm) return !1;
+             return 0 === Qm.getOrGenerate(mm, xm, am.f.DistanceToNearestFixedPrefab)
+           }
+           static getBlockFromFixedPointPrefab(mm, xm, Qm, am, Xm) {
+             const {
+               bottomLeftX: Om,
+               bottomLeftZ: nm,
+               floorY: gm,
+               ceilingY: Ym,
+               topRightX: cm,
+               topRightZ: Km
+ ... (209 more added lines; see GitHub link above)
```

#### 224. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8648-L8669` → after: `L6947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6947) · [Before (L8648-L8669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8648-L8669)

```diff
-                 incomingFlux: Am,
-                 selfFlux: Dm
-               }
-               of dm) xm += Am + Dm;
-             Um.uphills = dm, Um.incomingFlux = xm
-           }
-           getUphillsFromCell(mm, Hm) {
-             const Um = [];
-             for (let Am = -1; Am <= 1; Am++)
-               for (let Dm = -1; Dm <= 1; Dm++) {
-                 var dm, xm;
-                 const Bm = mm + Am,
-                   Pm = Hm + Dm,
-                   Lm = Math.abs(Am) + Math.abs(Dm);
-                 if (2 === Lm || 0 === Lm) continue;
-                 const Fm = this.getCellInfo(Bm, Pm);
- ... (6 more removed lines; see GitHub link above)
+                 patchRadius: Xm
```

#### 225. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8671-L8691` → after: `L6949-L6952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6949-L6952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6949-L6952) · [Before (L8671-L8691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8671-L8691)

```diff
-             return Um
-           }
-           getDownhillFromCell(mm, Hm, Um) {
-             const dm = {
-               cell: [0, 0],
-               origin: null,
-               originNoWaterHeight: 0,
-               lakeInfo: new gH
-             };
-             let xm = -1;
-             for (let Am = -1; Am <= 1; Am++)
-               for (let Dm = -1; Dm <= 1; Dm++) {
-                 const Bm = mm + Am,
-                   Pm = Hm + Dm,
-                   Lm = Math.abs(Am) + Math.abs(Dm);
-                 if (2 === Lm || 0 === Lm) continue;
- ... (5 more removed lines; see GitHub link above)
+               of this.flowerInfos) this.maxPatchRadius = Math.max(this.maxPatchRadius, Xm);
+             this.totalFlowerPatchChance = 0;
+             for (const {
+                 patchChance: Xm
```

#### 226. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8693-L8826` → after: `L6954-L6955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6954-L6955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6954-L6955) · [Before (L8693-L8826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8693-L8826)

```diff
-             return -1 !== xm ? dm : null
-           }
-           getCellOrigin(mm, Hm) {
-             const Um = mm * this.gridSize + this.gridSize / 2,
-               dm = Hm * this.gridSize + this.gridSize / 2,
-               xm = new Lm.i(`${mm}${Hm}${this.seed}riverCell`);
-             return [Um + Math.floor(xm.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset), dm + Math.floor(xm.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset)]
-           }
-           fillInLakeInfo(mm) {
-             const Hm = mm.lakeInfo,
-               Um = mm.incomingFlux + mm.selfFlux;
-             if (Um < this.lakeSettings.noLakeFluxCutoff) return;
-             Hm.hasLake = !0;
-             const dm = Um / this.lakeSettings.maxRadiusAtFlux,
-               xm = this.lakeSettings.minRadius + Math.ceil(dm * (this.lakeSettings.maxRadius - this.lakeSettings.minRadius));
-             Hm.lakeRadius = xm, Hm.lakeWaterHeight = Math.floor(mm.originNoWaterHeight - 7);
- ... (118 more removed lines; see GitHub link above)
+               of this.flowerInfos) this.totalFlowerPatchChance += Xm;
+             this.doFlowerGen = null !== Vm.flowerPatchDistApart, this.doFlowerGen && (this.flowerPatchPointGen = new Xm.d("flwrPtch", Vm.flowerPatchDistApart, !1, !0, Qm, 4, xm)), this.grassId = mm.Grass.id, this.tallGrassId = mm["Tall Grass"].id, this.tallGrassTopId = mm["Tall G … [truncated]
```

#### 227. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8828-L8873` → after: `L6957-L7014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6957-L7014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6957-L7014) · [Before (L8828-L8873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8828-L8873)

```diff
-           const sm = [],
-             pm = [],
-             Mm = mm => {
-               let Hm = sm.indexOf(mm);
-               if (-1 === Hm) {
-                 const Um = "object" === typeof mm && null !== mm ? function(mm) {
-                   const Hm = [(0, HH.d)(mm.dimensionX), (0, HH.d)(mm.dimensionY), (0, HH.d)(mm.dimensionZ)],
-                     Um = (0, HH.d)(mm.groundingRadius),
-                     dm = (0, HH.d)(mm.yOffset),
-                     xm = (0, HH.d)(mm.clearingRadiusSquared);
-                   if (Hm.includes(null) || null === Um || null === dm || null === xm) return null;
-                   const Am = "centre" === mm.groundingPoints,
-                     Dm = [];
-                   if (!Am) {
-                     if (!Array.isArray(mm.groundingPoints)) return null;
-                     for (const Hm of mm.groundingPoints) {
- ... (30 more removed lines; see GitHub link above)
+           addBiomeFloraToColumn(mm, xm, Qm, Xm, Om, nm, gm) {
+             if (gm + 3 >= Om && gm + 1 < Om + this.vy) {
+               const Ym = this.columnRandom;
+               Ym.reseed(`${Xm}${nm}${this.seed}flora`);
+               const cm = Ym.next();
+               if (cm < this.grassChance) {
+                 const am = gm + 1 - Om;
+                 0 <= am && am < this.vy && mm.set(Xm - xm, am, nm - Qm, this.grassId)
+               } else {
+                 if (cm < this.grassChance + this.tallGrassChance) {
+                   {
+                     const am = gm + 1 - Om;
+                     0 <= am && am < this.vy && mm.set(Xm - xm, am, nm - Qm, this.tallGrassId)
+                   } {
+                     const am = gm + 2 - Om;
+                     0 <= am && am < this.vy && mm.set(Xm - xm, am, nm - Qm, this.tallGrassTopId)
+ ... (42 more added lines; see GitHub link above)
```

#### 228. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8923-L8954` → after: `L7018-L7032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7018-L7032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7018-L7032) · [Before (L8923-L8954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8923-L8954)

```diff
-               return dm
-             }(hm);
-           null === Xm && (Km = !1);
-           const tm = [];
-           for (const {
-               biome: xm
-             }
-             of Dm.JH) {
-             const Hm = (0, QH.e)(xm);
-             if (xm.getRandomPrefab !== eH.j.prototype.getRandomPrefab || xm.hasPrefabs !== eH.j.prototype.hasPrefabs || !Hm && xm.allowsPrefab !== eH.j.prototype.allowsPrefab) return null;
-             let Um = null;
-             if (xm.canPlaceSurfacePrefab !== eH.j.prototype.canPlaceSurfacePrefab) {
-               const Hm = xm;
-               if (Um = (0, HH.d)(Hm.maxPrefabDistFromLakeEdge), !(xm instanceof eH.H) || xm.canPlaceSurfacePrefab !== eH.H.prototype.canPlaceSurfacePrefab || Hm.worldGenerator !== mm || null === Um) return null
-             }
-             const dm = xm.prefabDataPerType,
- ... (16 more removed lines; see GitHub link above)
+               if (this.doFlowerGen && this.totalFlowerPatchChance > 0 && gm + 1 >= Om) {
+                 const cm = this.flowerPatchPointGen.getClosestPoint(Xm, nm),
+                   Km = (0, am.C)(cm, Xm, nm);
+                 if (Km < this.maxPatchRadius) {
+                   const am = this.flowerPatchRandom;
+                   am.reseed(`${cm[0]}${cm[1]}${this.seed}flowerpatch`);
+                   const ym = Math.floor(am.next() * this.totalFlowerPatchChance);
+                   let em = 0,
+                     Fm = 0;
+                   for (; em <= ym;) em += this.flowerInfos[Fm].patchChance, Fm++;
+                   const bm = this.flowerInfos[Fm - 1];
+                   if (Km < bm.patchRadius && Ym.next() < bm.insidePatchSpawnChance) {
+                     const am = bm.flower;
+                     mm.set(Xm - xm, gm + 1 - Om, nm - Qm, this.blockMetadata[am].id)
+                   }
```

#### 229. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9093-L9158` → after: `L7036-L7060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7036-L7060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7036-L7060) · [Before (L9093-L9158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9093-L9158)

```diff
-             Bm.push({
-               numItems: mm,
-               EB: Um.spec,
-               items: dm
-             })
-           }
-           return {
-             categories: Bm,
-             enchantProbability: Am,
-             tier: HU(xm),
-             enchantments: Dm
-           }
-         }
- 
-         function AU() {
-           const mm = FU();
- ... (50 more removed lines; see GitHub link above)
+             if (0 !== this.cactusChance) {
+               const am = this.cactusRandom;
+               am.reseed(`${Xm}${nm}${this.seed}cactus`);
+               const Ym = am.next();
+               if (Ym < this.cactusChance) {
+                 const cm = Math.floor(am.next() * (this.maxCactusHeight - 1)) + 1,
+                   Km = Math.min(gm + cm + 1, Om + this.vy),
+                   ym = Ym < this.cactusChance * (2 / 3);
+                 for (let am = Math.max(gm + 1, Om); am < Km; am++) mm.set(Xm - xm, am - Om, nm - Qm, ym ? this.fatCactusId : this.cactusId)
+               }
+             }
+           }
+         }
+       },
+       66686: (mm, xm, Qm) => {
+         Qm.d(xm, {
+ ... (9 more added lines; see GitHub link above)
```

#### 230. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9160-L9161` → after: `L7062-L7069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7062-L7069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7062-L7069) · [Before (L9160-L9161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9160-L9161)

```diff
-         function FU() {
-           return PU
+         function Ym(mm) {
+           return new am.g([{
+             amplitude: 11,
+             frequency: 1 / 4e3
+           }, {
+             amplitude: 4,
+             frequency: .001
+           }], `${mm}GlobalHeightmapOffset`)
```

#### 231. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9169` → after: `L7073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7073) · [Before (L9169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9169)

```diff
-             this.mobType = mm
+             this.globalHeightmap = mm
```

#### 232. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9171-L9178` → after: `L7075-L7081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7075-L7081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7075-L7081) · [Before (L9171-L9178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9171-L9178)

```diff
-           sample(mm) {
-             const Hm = `${hU.sample(mm)} ${this.mobType}`;
-             return {
-               customDisplayName: Hm,
-               customAttributes: {
-                 mobSettings: {
-                   name: Hm
-                 }
+           getNoWaterHeightmapVal(mm, xm, Qm) {
+             const am = mm,
+               Xm = xm;
+             let Om = 0;
+             for (const {
+                 biome: gm,
+                 weight: Ym
```

#### 233. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9180` → after: `L7083-L7085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7083-L7085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7083-L7085) · [Before (L9180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9180)

```diff
-             }
+               of Qm) Om += gm.getHeightmapVal(am, Xm) * Ym;
+             const nm = this.globalHeightmap.getOctaves(am, Xm);
+             return Math.floor(Om) + Math.floor(nm)
```

#### 234. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9184-L9209` → after: `L7089-L7090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7089-L7090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7089-L7090) · [Before (L9184-L9209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9184-L9209)

```diff
-           constructor(mm) {
-             this.itemCategoryDistributions = void 0, this.shouldEnchantDistribution = void 0, this.enchantmentTier = void 0;
-             const Hm = [];
-             for (const dm of mm.itemCategories) {
-               const mm = new Lm.m(dm.minItems, dm.maxItems + 1),
-                 xm = [];
-               for (const Hm of dm.items) {
-                 var Um;
-                 const mm = Hm.amount ? new Lm.m(Hm.amount.min, Hm.amount.max + 1) : null,
-                   dm = null !== (Um = Hm.itemAttributesDistribution) && void 0 !== Um ? Um : null;
-                 xm.push({
-                   weight: Hm.frequency,
-                   value: {
-                     name: Hm.name,
-                     amountDistribution: mm,
-                     attributesDistribution: dm
- ... (10 more removed lines; see GitHub link above)
+           constructor(mm, xm, Qm, am, Xm, Om) {
+             this.closestBiomesForChunk = mm, this.nearestFixedPrefabInfoForChunk = xm, this.noWaterHeightmapGenerator = Qm, this.heightmapPerturb = am, this.waterBodyGenerator = Xm, this.caveFree = Om
```

#### 235. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9211-L9233` → after: `L7092-L7135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7092-L7135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7092-L7135) · [Before (L9211-L9233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9211-L9233)

```diff
-           sample(mm, Hm) {
-             const Um = Array(Pm.i).fill(null);
-             let dm = 0;
-             for (const Pm of this.itemCategoryDistributions) {
-               const Lm = Pm.numItemsDistribution.sample(mm);
-               for (let bm = 0; bm < Lm; bm++, dm++) {
-                 var xm, Am, Dm, Bm, Fm, hm;
-                 const Lm = Pm.itemDistribution.sample(mm),
-                   bm = Lm.name,
-                   am = null !== (xm = null === (Am = Lm.amountDistribution) || void 0 === Am ? void 0 : Am.sample(mm)) && void 0 !== xm ? xm : null,
-                   km = null !== (Dm = null === (Bm = Lm.attributesDistribution) || void 0 === Bm ? void 0 : Bm.sample(mm)) && void 0 !== Dm ? Dm : {},
-                   Rm = null !== (Fm = this.getEnchantmentAttributesForItem(mm, Hm, bm)) && void 0 !== Fm ? Fm : {};
-                 Um[dm] = {
-                   name: bm,
-                   amount: am,
-                   attributes: {
- ... (7 more removed lines; see GitHub link above)
+           generateAndSet(mm, xm, Qm) {
+             const am = this.closestBiomesForChunk.getOrGenerate(mm, xm),
+               Xm = Math.floor(this.heightmapPerturb.getOctaves(mm, xm)),
+               nm = Math.floor(this.heightmapPerturb.getOctaves(mm + 200, xm + 778)),
+               gm = this.waterBodyGenerator.columnMayHaveScatteredLakes(am, mm, xm),
+               Ym = this.getWithWaterHeightmapVal(mm + Xm, xm + nm, am, gm);
+             let {
+               groundHeight: cm,
+               waterHeight: Km,
+               cavesAllowedBelowY: ym,
+               isLake: em
+             } = Ym;
+             const Fm = am[0].biome.carveGround(mm, xm, cm);
+             null !== Fm && (cm = Fm, Km = Om.m, ym = Fm - Om.f, em = 0), this.setHeightmapValuesWithFixedPrefabSmoothing(mm, xm, Xm, nm, Qm, cm, Km, ym, em)
+           }
+           getWithWaterHeightmapVal(mm, xm, Qm, am) {
+ ... (28 more added lines; see GitHub link above)
```

#### 236. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9238-L9241` → after: `L7146-L7151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7146-L7151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7146-L7151) · [Before (L9238-L9241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9238-L9241)

```diff
-           getEnchantmentAttributesForItem(mm, Hm, Um) {
-             if (!this.shouldEnchantDistribution.sample(mm)) return null;
-             const dm = PU.getPossibleEnchantmentsForItem(Um);
-             return 0 === dm.length ? null : PU.chooseRandomEnchantmentAttributes(mm, this.enchantmentTier, dm, Hm())
+           setHeightmapValuesWithFixedPrefabSmoothing(mm, xm, Qm, am, gm, Ym, cm, Km, ym) {
+             const em = nm.c.smoothHeightmapForFixedPointPrefab(Math.round(mm + Qm / 4), Math.round(xm + am / 4), Ym, this.nearestFixedPrefabInfoForChunk);
+             null !== em && cm > (Ym = em) && (cm = Om.m, ym = 0), gm.set(mm, xm, Xm.d.GroundHeight, Ym), gm.set(mm, xm, Xm.d.WaterHeight, cm), gm.set(mm, xm, Xm.d.CavesAllowedBelowY, Km), gm.set(mm, xm, Xm.d.IsLake, ym), this.shouldCurtailCave(mm, xm, null !== em) && gm.set(mm, x … [truncated]
+           }
+           shouldCurtailCave(mm, xm, Qm) {
+             return Qm || (0, gm.g)(this.caveFree, mm, xm)
```

#### 237. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9244-L9322` → after: `L7154-L7176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7154-L7176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7154-L7176) · [Before (L9244-L9322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9244-L9322)

```diff
- 
-         function kU(mm, Hm) {
-           let Um = 0;
-           for (const Am of mm) Um += Am.frequency;
-           const dm = Hm / Um,
-             xm = [];
-           for (const Am of mm) xm.push({
-             ...Am,
-             frequency: Am.frequency * dm
-           });
-           return xm
-         }
-         var RU = function(mm) {
-           return mm.WOOD = "Wood", mm.STONE = "Stone", mm.IRON = "Iron", mm.GOLD = "Gold", mm.DIAMOND = "Diamond", mm
-         }(RU || {});
-         const lU = {
- ... (63 more removed lines; see GitHub link above)
+       },
+       66596: (mm, xm, Qm) => {
+         Qm.d(xm, {
+           d: () => Km
+         });
+         var am = Qm(66600),
+           Xm = Qm(66613),
+           Om = Qm.n(Xm),
+           nm = Qm(4808),
+           gm = Qm(66648),
+           Ym = Qm(66604);
+         const cm = new gm.c("point cells", 500, 6e4);
+         class Km {
+           constructor(mm, xm, Qm, am, Xm, Om, nm) {
+             let gm = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+               Km = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+ ... (7 more added lines; see GitHub link above)
```

#### 238. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9324-L9329` → after: `L7178-L7199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7178-L7199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7178-L7199) · [Before (L9324-L9329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9324-L9329)

```diff
-           }, {
-             name: "Bone Meal",
-             frequency: 1,
-             amount: {
-               min: 4,
-               max: 9
+             this.useIsPoint = Qm, this.useKthClosestPoint = am
+           }
+           assertReachableFromChunkCentre(mm, xm) {
+             const Qm = mm / 2 + xm - 1;
+             if (this.gridSize < Qm) throw new Error(`PointsGenerator "${this.name}" has gridSize=${this.gridSize} but needs >= ${Qm} (chunkSize=${mm}, halfBox=${xm}). Points near chunk edges would be missed.`)
+           }
+           isPoint(mm, xm) {
+             const Qm = this.getCellCoordFromGlobalCoord(mm, xm),
+               {
+                 pointsSet: am
+               } = this.getCell(Qm[0], Qm[1]);
+             return !!am.has((0, gm.e)(mm, xm))
+           }
+           getClosestPoint(mm, xm) {
+             const Qm = this.getCellCoordFromGlobalCoord(mm, xm),
+               Xm = this.getCell(Qm[0], Qm[1]),
+ ... (6 more added lines; see GitHub link above)
```

#### 239. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9331-L9336` → after: `L7201-L7218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7201-L7218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7201-L7218) · [Before (L9331-L9336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9331-L9336)

```diff
-           }], 4), ...kU([{
-             name: "Leather",
-             frequency: 2,
-             amount: {
-               min: 2,
-               max: 4
+             return nm
+           }
+           getKClosestPointsWithWeights(mm, xm, Qm) {
+             const am = this.getCellCoordFromGlobalCoord(mm, xm),
+               Xm = this.getCell(am[0], am[1]);
+             return this._getPointsSurroundingCell(am, Xm), this._getClosestPointsForGeneratedCell(Xm, mm, xm, Qm)
+           }
+           getPointsAroundPoint(mm, xm) {
+             const Qm = this.getCellCoordFromGlobalCoord(mm, xm),
+               am = this.getCell(Qm[0], Qm[1]);
+             return this._getPointsSurroundingCell(Qm, am)
+           }
+           _getPointsSurroundingCell(mm, xm) {
+             if (!xm.surroundingPoints) {
+               const Om = [...xm.points];
+               for (let xm = mm[0] - 1; xm <= mm[0] + 1; xm++)
+ ... (2 more added lines; see GitHub link above)
```

#### 240. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9338-L9343` → after: `L7220-L7228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7220-L7228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7220-L7228) · [Before (L9338-L9343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9338-L9343)

```diff
-           }, {
-             name: "Rotten Flesh",
-             frequency: 1,
-             amount: {
-               min: 2,
-               max: 4
+             var Qm, am, Xm;
+             return xm.surroundingPoints
+           }
+           _getClosestPointsForGeneratedCell(mm, xm, Qm, Xm) {
+             let Om = [0, 0],
+               nm = 1e5;
+             for (const cm of mm.surroundingPoints) {
+               const mm = (0, am.I)(cm, xm, Qm);
+               mm < nm && (Om = cm, nm = mm)
```

#### 241. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9345-L9350` → after: `L7230-L7244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7230-L7244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7230-L7244) · [Before (L9345-L9350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9345-L9350)

```diff
-           }, {
-             name: "Rotten Brain",
-             frequency: 1,
-             amount: {
-               min: 1,
-               max: 3
+             const gm = [{
+               pt: Om,
+               distDiffFromFirstPt: 0,
+               weight: 0
+             }];
+             let Ym = Xm;
+             for (let cm = 0; cm < mm.surroundingPoints.length; cm++) {
+               const Km = mm.surroundingPoints[cm];
+               if (Km[0] === Om[0] && Km[1] === Om[1]) continue;
+               const ym = (0, am.I)(Km, xm, Qm) - nm;
+               ym < Xm && (gm.push({
+                 pt: Km,
+                 distDiffFromFirstPt: ym,
+                 weight: 0
+               }), Ym += Xm - ym)
```

#### 242. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9352-L9357` → after: `L7246-L7307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7246-L7307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7246-L7307) · [Before (L9352-L9357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9352-L9357)

```diff
-           }], 2), ...kU([{
-             name: "Firecracker",
-             frequency: 1,
-             amount: {
-               min: 10,
-               max: 20
+             for (const am of gm) am.weight = (Xm - am.distDiffFromFirstPt) / Ym;
+             return gm
+           }
+           getCellCoordFromGlobalCoord(mm, xm) {
+             return this._tempCellCoord[0] = Math.floor(mm / this.gridSize), this._tempCellCoord[1] = Math.floor(xm / this.gridSize), this._tempCellCoord
+           }
+           getCell(mm, xm) {
+             if (this.mostRecentlyAccessedCell && this.mostRecentlyAccessedCell.coord[0] === mm && this.mostRecentlyAccessedCell.coord[1] === xm) return this.mostRecentlyAccessedCell;
+             const Qm = this.cachedCells.get(mm, xm);
+             if (Qm) return this.mostRecentlyAccessedCell = Qm, Qm;
+             const {
+               points: am,
+               pointsSet: Xm
+             } = this.generateRandomPointsForCell(mm, xm), Om = {
+               coord: [mm, xm],
+               points: am,
+ ... (46 more added lines; see GitHub link above)
```

#### 243. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9359-L9364` → after: `L7309-L7312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7309-L7312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7309-L7312) · [Before (L9359-L9364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9359-L9364)

```diff
-           }, {
-             name: "Firecracker Pebble",
-             frequency: 1,
-             amount: {
-               min: 10,
-               max: 20
+             let Km;
+             if (this.useIsPoint) {
+               Km = new Set;
+               for (const mm of Xm) Km.add((0, gm.e)(mm[0], mm[1]))
```

#### 244. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9366-L9371` → after: `L7314-L7316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7314-L7316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7314-L7316) · [Before (L9366-L9371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9366-L9371)

```diff
-           }, {
-             name: "Net",
-             frequency: 2,
-             amount: {
-               min: 4,
-               max: 9
+             return {
+               pointsSet: Km,
+               points: this.useKthClosestPoint ? Xm : null
```

#### 245. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9373-L9393` → after: `L7318-L7350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7318-L7350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7318-L7350) · [Before (L9373-L9393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9373-L9393)

```diff
-           }], 1), ...kU([{
-             name: "Saddle",
-             frequency: 4,
-             amount: null
-           }, {
-             name: "Mob Catcher",
-             frequency: 4,
-             amount: null
-           }, {
-             name: "Name Tag",
-             frequency: 2,
-             amount: null
-           }, {
-             name: "Bucket",
-             frequency: 1,
-             amount: null
- ... (5 more removed lines; see GitHub link above)
+           }
+           poissonCell(mm, xm, Qm, am) {
+             const Xm = `${mm}${xm}${this.seed}pts`,
+               Om = this.gridSize - (this.customCellGap || this.minDist);
+             if (null === this.variableDensitySettings) return {
+               seed: Xm,
+               shapeSize: Om,
+               variable: null
+             };
+             const {
+               func: nm,
+               min: gm,
+               max: Ym
+             } = this.variableDensitySettings, cm = Ym - gm;
+             return {
+               seed: Xm,
+ ... (17 more added lines; see GitHub link above)
```

#### 246. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9395-L9450` → after: `L7352-L7413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7352-L7413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7352-L7413) · [Before (L9395-L9450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9395-L9450)

```diff
- 
-         function QU(mm) {
-           const Hm = {
-               min: 2,
-               max: 4
-             },
-             Um = [{
-               name: "Carrot",
-               frequency: 1,
-               amount: Hm
-             }, {
-               name: "Raw Potato",
-               frequency: 1,
-               amount: Hm
-             }, {
-               name: "Beetroot",
- ... (40 more removed lines; see GitHub link above)
+       },
+       66713: (mm, xm, Qm) => {
+         Qm.r(xm), Qm.d(xm, {
+           WorldGenerator: () => Ta
+         });
+         var am = Qm(66600),
+           Xm = Qm(66596),
+           Om = Qm(66663),
+           nm = Qm(66576),
+           gm = Qm(43708),
+           Ym = Qm(447),
+           cm = Qm(4808);
+         class Km {
+           constructor(mm, xm, Qm, am) {
+             this.vy = mm, this.pointsGenerator = xm, this.seed = am, this.tempChunkCoord = [0, 0], this.chunkSearchRadius = void 0, this.chunkSearchRadius = Math.floor(.5 * Qm / this.vy) + 1
+           }
+ ... (46 more added lines; see GitHub link above)
```

#### 247. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9454-L9459` → after: `L7417-L7438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7417-L7438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7417-L7438) · [Before (L9454-L9459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9454-L9459)

```diff
-           return kU([{
-             name: "Stone",
-             frequency: 1,
-             amount: {
-               min: 40,
-               max: 80
+           const xm = mm.high - mm.low;
+           return {
+             low: mm.low,
+             high: mm.high,
+             midpoint: (mm.low + mm.high) / 2,
+             width: xm,
+             halfWidth: xm / 2
+           }
+         }
+         const um = new Float64Array(2 * Ym.t * Ym.t);
+         class Pm {
+           constructor(mm, xm, Qm, am) {
+             this.vy = xm, this.caveMetadataForChunkCache = void 0, this.native = void 0, this.caveMetadataForChunkCache = new km(mm, xm, Qm, am), this.native = xm === Ym.t && 16 === this.caveMetadataForChunkCache.numCaveTypes ? (0, em.$)(mm) : null
+           }
+           get nativeCaves() {
+             return this.native
+ ... (6 more added lines; see GitHub link above)
```

#### 248. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9461-L9466` → after: `L7440-L7546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7440-L7546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7440-L7546) · [Before (L9461-L9466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9461-L9466)

```diff
-           }, {
-             name: "Maple Log",
-             frequency: 1,
-             amount: {
-               min: 10,
-               max: 20
+             return !1
+           }
+           static addCavesToChunk(mm, xm, Qm, am, Xm, gm) {
+             const Ym = new cm.h(`caveBlocks${xm}|${Qm}|${am}`);
+             for (let cm = xm; cm < xm + gm.vy; cm++)
+               for (let Km = am; Km < am + gm.vy; Km++) {
+                 const ym = Xm.get(cm, Km, Om.d.GroundHeight);
+                 for (const Xm of gm.caveTypePrioritization) {
+                   const em = gm.getOrGenerate(cm, Km, Xm, Om.c.FloorY);
+                   if (em === nm.k) continue;
+                   const Fm = gm.getOrGenerate(cm, Km, Xm, Om.c.CeilingY),
+                     bm = Math.min(Fm + 1, Qm + gm.vy, ym + 1),
+                     Vm = gm.caveTypeToBlockIds[Xm];
+                   for (let Xm = Math.max(em, Qm); Xm < bm; Xm++) {
+                     const Om = "number" === typeof Vm ? Vm : Vm.sample(Ym);
+                     mm.set(cm - xm, Xm - Qm, Km - am, Om)
+ ... (91 more added lines; see GitHub link above)
```

#### 249. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9468-L9473` → after: `L7548-L7574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7548-L7574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7548-L7574) · [Before (L9468-L9473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9468-L9473)

```diff
-           }, {
-             name: "Bricks",
-             frequency: .5,
-             amount: {
-               min: 15,
-               max: 40
+           }
+           generateAndSetPitCaves(mm, xm, Qm) {
+             for (const am of this.pitCaveMetadataForChunk) {
+               const Xm = am.pitMinX,
+                 nm = am.pitMaxX,
+                 gm = am.pitMinZ,
+                 Ym = am.pitMaxZ;
+               if (mm < am.reachMinX || mm > am.reachMaxX || xm < am.reachMinZ || xm > am.reachMaxZ) continue;
+               const cm = mm + am.pitXZPerturbNoiseGenerator.getOctaves(mm, xm),
+                 Km = xm + am.pitXZPerturbNoiseGenerator.getOctaves(mm + 430, xm - 330);
+               if (cm < Xm || cm > nm || Km < gm || Km > Ym) continue;
+               const ym = null === am.pitHeightPerturbNoiseGenerator,
+                 em = am.pitFloorYPerturbNoiseGenerator.getOctaves(mm, xm),
+                 Fm = ym ? 0 : am.pitHeightPerturbNoiseGenerator.getOctaves(mm, xm);
+               let bm = am.pitFloorY + em,
+                 Vm = am.pitFloorY + am.pitHeight + Fm;
+ ... (11 more added lines; see GitHub link above)
```

#### 250. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9475-L9480` → after: `L7576-L8065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7576-L8065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7576-L8065) · [Before (L9475-L9480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9475-L9480)

```diff
-           }, {
-             name: "Chalk",
-             frequency: .5,
-             amount: {
-               min: 15,
-               max: 40
+           }
+           generateAndSetRavineCaves(mm, xm, Qm) {
+             for (const Xm of this.ravineCaveMetadataForChunk) {
+               const nm = Xm.ravineCentre,
+                 gm = Xm.ravineWidth,
+                 Ym = Xm.ravineLength,
+                 cm = mm - nm[0],
+                 Km = xm - nm[1];
+               if (cm * cm + Km * Km > Xm.reachDistanceSquared) continue;
+               if (Math.abs(cm * Xm.axisNormalX + Km * Xm.axisNormalZ) > Xm.reachFromAxis) continue;
+               const ym = mm + Xm.ravineXZPerturbNoiseGenerator.getOctaves(mm, xm),
+                 em = xm + Xm.ravineXZPerturbNoiseGenerator.getOctaves(mm + 430, xm - 330),
+                 Fm = (0, am.I)(nm, ym, em);
+               if (Fm > Ym) continue;
+               const bm = [ym, em],
+                 Vm = nm,
+ ... (474 more added lines; see GitHub link above)
```

#### 251. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9482-L9496` → after: `L8067-L8095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8067-L8095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8067-L8095) · [Before (L9482-L9496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9482-L9496)

```diff
-           }], mm)
-         }
- 
-         function cU(mm) {
-           const Hm = [
-               ["White Concrete", "Orange Concrete", "Magenta Concrete", "Light Blue Concrete", "Yellow Concrete", "Lime Concrete", "Pink Concrete", "Gray Concrete", "Light Gray Concrete", "Cyan Concrete", "Purple Concrete", "Blue Concrete", "Brown Concrete", "Green Concrete", "Re … [truncated]
-               ["Green Glass", "White Glass", "Light Gray Glass", "Gray Glass", "Black Glass", "Brown Glass", "Red Glass", "Orange Glass", "Yellow Glass", "Lime Glass", "Cyan Glass", "Light Blue Glass", "Blue Glass", "Purple Glass", "Magenta Glass", "Pink Glass"],
-               ["Patterned Green Glass", "Patterned White Glass", "Patterned Light Gray Glass", "Patterned Gray Glass", "Patterned Black Glass", "Patterned Brown Glass", "Patterned Red Glass", "Patterned Orange Glass", "Patterned Yellow Glass", "Patterned Lime Glass", "Patterned C … [truncated]
-               ["White Baked Clay", "Orange Baked Clay", "Magenta Baked Clay", "Light Blue Baked Clay", "Yellow Baked Clay", "Lime Baked Clay", "Pink Baked Clay", "Gray Baked Clay", "Light Gray Baked Clay", "Cyan Baked Clay", "Purple Baked Clay", "Blue Baked Clay", "Brown Baked Cl … [truncated]
-               ["White Ceramic", "Orange Ceramic", "Magenta Ceramic", "Light Blue Ceramic", "Yellow Ceramic", "Lime Ceramic", "Pink Ceramic", "Gray Ceramic", "Light Gray Ceramic", "Cyan Ceramic", "Purple Ceramic", "Blue Ceramic", "Brown Ceramic", "Green Ceramic", "Red Ceramic", "B … [truncated]
-               ["Stone Bricks", "Engraved Stone", "Mossy Stone Bricks", "Cracked Stone Bricks", "Mossy Messy Stone", "Compressed Messy Stone", "Extra Compressed Messy Stone", "Smooth Sandstone", "Engraved Sandstone", "Marked Sandstone", "Sandstone Bricks", "Smooth Red Sandstone",  … [truncated]
-               ["White Chalk", "Orange Chalk", "Magenta Chalk", "Light Blue Chalk", "Yellow Chalk", "Lime Chalk", "Pink Chalk", "Gray Chalk", "Light Gray Chalk", "Cyan Chalk", "Purple Chalk", "Blue Chalk", "Brown Chalk", "Green Chalk", "Red Chalk", "Black Chalk"]
-             ],
-             Um = [];
-           for (const Am of Hm) {
+             this.numCaveTypes = nm;
+             for (let am = 0; am < this.numCaveTypes; am++) void 0 === gm[am] && (gm[am] = 0), void 0 === ym[am] && (ym[am] = 0);
+             this.caveTypeToBlockId = gm, this.caveTypePrioritization = ym.map(((mm, xm) => ({
+               caveType: xm,
+               priority: mm
+             }))).sort(((mm, xm) => mm.priority - xm.priority)).map((mm => {
+               let {
+                 caveType: xm
+               } = mm;
+               return xm
+             }))
+           }
+           getOrCreateCaveGeneratorForChunk(mm, xm, Qm) {
+             const am = this.getOrBuildCaveMetadataForChunk(mm, xm);
+             return new Am(Qm, am.spaghettiCaveMetadataForChunk, am.pitCaveMetadataForChunk, am.ravineCaveMetadataForChunk, am.sphereCaveMetadataForChunk, this.numCaveTypes)
+           }
+ ... (13 more added lines; see GitHub link above)
```

#### 252. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9498-L9503` → after: `L8097-L8134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8097-L8134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8097-L8134) · [Before (L9498-L9503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9498-L9503)

```diff
-             for (const Hm of Am) mm.push({
-               name: Hm,
-               frequency: 1,
-               amount: {
-                 min: 10,
-                 max: 25
+             for (let Xm = 0; Xm < this.pitCaveMetadata.length; Xm++) {
+               const Om = this.pitCaveMetadata[Xm],
+                 nm = Om.pitPointGenerator.getSurroundingFeatures(mm[0], mm[1]);
+               for (const mm of nm) {
+                 var Qm, am;
+                 const nm = mm[0],
+                   gm = mm[1],
+                   Ym = new cm.h(`pit${nm}|${gm}|${Xm}${this.seed}`),
+                   Km = Om.pitWidthDistribution.sample(Ym) >> 1,
+                   ym = Om.pitLengthDistribution.sample(Ym) >> 1,
+                   em = nm - Km,
+                   Fm = nm + Km,
+                   bm = gm - ym,
+                   Vm = gm + ym,
+                   Dm = Om.pitXZPerturbNoiseGenerator.maxMagnitude(),
+                   um = Om.pitFloorYDistribution.sample(Ym),
+ ... (22 more added lines; see GitHub link above)
```

#### 253. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9517-L9548` → after: `L8137-L8171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8137-L8171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8137-L8171) · [Before (L9517-L9548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9517-L9548)

```diff
-           });
-           return [...kU(Um, .999 * mm), ...kU(xm, .001 * mm)]
-         }
- 
-         function vU(mm, Hm) {
-           return kU([{
-             name: `${mm} Pickaxe`,
-             frequency: 1,
-             amount: null
-           }, {
-             name: `${mm} Axe`,
-             frequency: .9,
-             amount: null
-           }, {
-             name: `${mm} Spade`,
-             frequency: .7,
- ... (16 more removed lines; see GitHub link above)
+             return xm
+           }
+           buildRavineCaveMetadataForChunk(mm) {
+             const xm = [];
+             for (let Qm = 0; Qm < this.ravineCaveMetadata.length; Qm++) {
+               const Xm = this.ravineCaveMetadata[Qm],
+                 Om = Xm.ravinePointGenerator.getSurroundingFeatures(mm[0], mm[1]);
+               for (const mm of Om) {
+                 const Om = mm[0],
+                   nm = mm[1],
+                   gm = new cm.h(`rav${Om}|${nm}|${Qm}${this.seed}`),
+                   Ym = Xm.ravineWidthDistribution.sample(gm),
+                   Km = Xm.ravineLengthDistribution.sample(gm),
+                   ym = Xm.ravineFloorYDistribution.sample(gm),
+                   em = Xm.ravineHeightDistribution.sample(gm),
+                   Fm = [Xm.ravineXZDirectionDistribution.sample(gm), Xm.ravineXZDirectionDistribution.sample(gm)];
+ ... (19 more added lines; see GitHub link above)
```

#### 254. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9560-L9784` → after: `L8174-L8383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8174-L8383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8174-L8383) · [Before (L9560-L9784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9560-L9784)

```diff
-           });
-           return Um.push(...kU(xm, Hm)), kU(Um, mm)
-         }
- 
-         function tU(mm, Hm) {
-           return kU([{
-             name: `${mm} Sword`,
-             frequency: .75,
-             amount: null
-           }, {
-             name: `${mm} Bow`,
-             frequency: .6,
-             amount: null
-           }, {
-             name: `${mm} Crossbow`,
-             frequency: .15,
- ... (209 more removed lines; see GitHub link above)
+             return xm
+           }
+           buildSphereCaveMetadataForChunk(mm) {
+             const xm = [];
+             for (let Qm = 0; Qm < this.sphereCaveMetadata.length; Qm++) {
+               const am = this.sphereCaveMetadata[Qm],
+                 Xm = am.spherePointGenerator.getSurroundingFeatures(mm[0], mm[1]);
+               for (const mm of Xm) {
+                 const Xm = mm[0],
+                   Om = mm[1],
+                   nm = new cm.h(`sph${Xm}|${Om}|${Qm}${this.seed}`),
+                   gm = am.sphereRadiusDistribution.sample(nm),
+                   Ym = gm * gm,
+                   Km = am.sphereCentreYDistribution.sample(nm),
+                   ym = gm + Math.SQRT2 * am.sphereXZPerturbNoiseGenerator.maxMagnitude();
+                 xm.push({
+ ... (194 more added lines; see GitHub link above)
```

#### 255. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9786-L9815` → after: `L8385-L8493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8385-L8493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8385-L8493) · [Before (L9786-L9815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9786-L9815)

```diff
-               }, pU]
-             }, {
-               minItems: 1,
-               maxItems: 1,
-               items: (CU = 1, kU([{
-                 name: "Caught Mob Spirit_Golem Default",
-                 frequency: 1,
-                 amount: null,
-                 itemAttributesDistribution: new bU("Spirit Golem")
-               }, {
-                 name: "Caught Mob Spirit_Wolf Default",
-                 frequency: 1,
-                 amount: null,
-                 itemAttributesDistribution: new bU("Spirit Wolf")
-               }, {
-                 name: "Caught Mob Spirit_Bear Default",
- ... (14 more removed lines; see GitHub link above)
+                 const [, cm = "z", Km] = null !== (Om = Mm.exec(xm)) && void 0 !== Om ? Om : [], ym = nm(cm);
+                 if (lm.test(mm)) return "z" === ym ? mm : `${mm}|meta|x`;
+                 const em = null !== Km && void 0 !== Km ? Km : Wm[cm],
+                   Fm = "none" === em ? "" : Em(em, Qm, am);
+                 return "z" === ym && Fm === Wm.z ? mm : `${mm}|meta|${ym}|${""===Fm?"none":Fm}`
+               }(Fm, bm, cm, am)]) || void 0 === om ? void 0 : om.id) && void 0 !== km ? km : Km
+             } else if (void 0 !== Pm) {
+               var Sm, Tm;
+               Vm = null !== (Sm = null === (Tm = Ym[`${Fm}|meta|conn|${Em(Pm,cm,am)}`]) || void 0 === Tm ? void 0 : Tm.id) && void 0 !== Sm ? Sm : Km
+             } else if (void 0 !== Dm) {
+               var rm, dm;
+               Vm = null !== (rm = null === (dm = Ym[`${Fm}|meta|${[hm.split("").filter(((mm,xm)=>Dm.split("").some((mm=>{const Qm=hm.indexOf(mm);return((am?3-Qm:Qm)+cm)%4===xm})))).join(""),um].filter(Boolean).join("|")}`]) || void 0 === dm ? void 0 : dm.id) && void 0 !== rm ? rm … [truncated]
+             } else if (null === em) Vm = Km;
+             else {
+               var sm, Gm, Nm;
+               const mm = Qm[em - 1] + 1;
+ ... (93 more added lines; see GitHub link above)
```

#### 256. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9817-L9849` → after: `L8495-L8504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8495-L8504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8495-L8504) · [Before (L9817-L9849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9817-L9849)

```diff
-               minItems: 2,
-               maxItems: 3,
-               items: function(mm) {
-                 return kU([{
-                   name: "Moonstone Explosive",
-                   frequency: 2,
-                   amount: {
-                     min: 2,
-                     max: 4
-                   }
-                 }, {
-                   name: "Fireball",
-                   frequency: 1,
-                   amount: {
-                     min: 4,
-                     max: 9
- ... (17 more removed lines; see GitHub link above)
+               seedPrefix: "mushroom",
+               anchorOptions: cx(mm, "Glowing Mushroom", {
+                 Nx: !0,
+                 wx: !0,
+                 Ix: !1
+               }),
+               clusterBoxSize: 4,
+               Bx: .7,
+               lx: 2,
+               Ex: .58
```

#### 257. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9852-L9853` → after: `L8551-L8742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8551-L8742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8551-L8742) · [Before (L9852-L9853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9852-L9853)

```diff
-         };
-         var CU;
+         }
+         class bx {
+           constructor(mm) {
+             this.caveHeightmapVals = mm
+           }
+           generate(mm, xm) {
+             return ex(mm, xm, this.caveHeightmapVals, !1)
+           }
+         }
+         class Vx {
+           constructor(mm, xm, Qm, am) {
+             this.caveHeightmapVals = mm, this.heightmapVals = xm, this.surfaceMargin = Qm, this.minCaveHeight = am
+           }
+           generate(mm, xm) {
+             const Qm = ex(mm, xm, this.caveHeightmapVals, !0);
+             if (0 === Qm.length) return Qm;
+ ... (176 more added lines; see GitHub link above)
```

#### 258. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9855-L9856` → after: `L8744-L8756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8744-L8756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8744-L8756) · [Before (L9855-L9856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9855-L9856)

```diff
-           constructor(mm, Hm, Um, dm, xm, Am, Dm) {
-             this.lootChestBlockId = mm, this.seed = Hm, this.x = Um, this.y = dm, this.z = xm, this.chestQuality = Am, this.nativeLoot = Dm, this.lootChestInventoryDistribution = void 0, this.lootChestInventoryDistribution = ZU[Am]
+           constructor(mm, xm, Qm, am) {
+             this.seed = xm, this.vy = Qm, this.xQ = void 0, this.xQ = am.map((am => {
+               const Om = new Xm.d("ore", am.aQ, !1, !0, `${xm}${am.blockName}`, 20, Qm, null, !0);
+               return Om.assertReachableFromChunkCentre(Qm, am.radius), {
+                 qY: (0, Ym.B)(am.blockName, mm),
+                 radius: am.radius,
+                 aQ: am.aQ,
+                 Ax: am.Ax,
+                 Zx: am.Zx,
+                 OQ: am.OQ,
+                 pointGenerator: Om
+               }
+             }))
```

#### 259. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9858-L9859` → after: `L8758-L8781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8758-L8781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8758-L8781) · [Before (L9858-L9859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9858-L9859)

```diff
-           getBlockId() {
-             return this.lootChestBlockId
+           getOreBlocksForChunk(mm, xm) {
+             const Qm = [],
+               Xm = new cm.h(`${mm}${xm}${this.seed}oreExists`);
+             for (const Om of this.xQ) {
+               const nm = Om.pointGenerator.getPointsAroundPoint(mm + this.vy / 2, xm + this.vy / 2),
+                 gm = mm + this.vy + Om.radius,
+                 Ym = mm - Om.radius - 1,
+                 Km = xm + this.vy + Om.radius,
+                 ym = xm - Om.radius - 1;
+               for (const em of nm) {
+                 if (em[0] >= gm || em[0] <= Ym || em[1] >= Km || em[1] <= ym) continue;
+                 const nm = new cm.h(`${em[0]}${em[1]}${this.seed}ore`),
+                   Fm = Math.floor(nm.next() * (Om.Zx + 1 - Om.Ax)) + Om.Ax,
+                   bm = Math.max(mm, em[0] - Om.radius),
+                   Vm = Math.min(mm + this.vy - 1, em[0] + Om.radius),
+                   Dm = Math.max(xm, em[1] - Om.radius),
+ ... (8 more added lines; see GitHub link above)
```

#### 260. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9861-L9870` → after: `L8783-L8794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8783-L8794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8783-L8794) · [Before (L9861-L9870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9861-L9870)

```diff
-           generate() {
-             var mm, Hm;
-             return {
-               data: {
-                 persisted: {
-                   chestStr: null !== (mm = null === (Hm = this.nativeLoot) || void 0 === Hm ? void 0 : Hm.chest(this.x, this.y, this.z, this.chestQuality)) && void 0 !== mm ? mm : this.jsChestStr(),
-                   lootQuality: this.chestQuality
-                 }
-               },
-               persisted: !0
+           addOresToChunk(mm, xm, Qm, am, Xm, nm, gm) {
+             const Ym = Qm + this.vy,
+               cm = gm.length;
+             for (let Km = 0; Km < cm; Km += 4) {
+               const cm = gm[Km + 1];
+               if (cm < Qm || cm >= Ym) continue;
+               const ym = gm[Km],
+                 em = gm[Km + 2];
+               if (cm < nm.get(ym, em, Om.d.GroundHeight) - Xm) {
+                 const Xm = gm[Km + 3];
+                 mm.set(ym - xm, cm - Qm, em - am, Xm)
+               }
```

#### 261. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9873-L9880` → after: `L8797-L8803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8797-L8803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8797-L8803) · [Before (L9873-L9880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9873-L9880)

```diff
-           jsChestStr() {
-             const mm = `${this.seed}|${this.x}|${this.y}|${this.z}`,
-               Hm = new Lm.i(`${mm}|lootChestIds`),
-               Um = Ym(im, 21, (mm => Uint8Array.from({
-                 length: mm
-               }, (() => Math.floor(256 * Hm.next()))))),
-               dm = this.lootChestInventoryDistribution.sample(new Lm.i(`${mm}|lootChest`), Um);
-             return (0, Pm.D)(dm)
+         }
+         class Sx {
+           constructor() {
+             this.blocks = [], this.startY = 0
+           }
+           set(mm, xm, Qm, am) {
+             return this.blocks.push(mm, this.startY + xm, Qm, am), am
```

#### 262. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9884-L9922` → after: `L8807-L8828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8807-L8828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8807-L8828) · [Before (L9884-L9922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9884-L9922)

```diff
-           constructor(mm) {
-             this.seed = void 0, this.Bb = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.nativeLoot … [truncated]
-             const {
-               seed: Hm,
-               Bb: Um,
-               blockMetadata: dm,
-               itemMetadata: Dm,
-               prefabSize: Bm,
-               typeSettings: Pm
-             } = mm;
-             oU.BLOCK_ID_MAPPINGS || (oU.BLOCK_ID_MAPPINGS = new fm(dm)), PU || (PU = new Xm(Dm)), this.seed = Hm, this.Bb = Um, this.nativeLoot = bm.A ? (0, bm.Y)((() => function(mm) {
-               const Hm = AU();
-               return null === Hm ? null : {
-                 seed: mm,
-                 ...Hm
-               }
- ... (23 more removed lines; see GitHub link above)
+           constructor(mm, xm, Qm, am) {
+             this.vy = mm, this.biomeSelector = xm, this.seed = Qm, this.random = new cm.h(""), this.lilyPadId = void 0, this.lilyPadId = am["Lily Pad"].id
+           }
+           getInfoForChunkColumn(mm, xm, Qm, am, Xm, gm) {
+             const Ym = [],
+               cm = [],
+               Km = [],
+               ym = new Sx;
+             let em = 1 / 0,
+               Fm = -1 / 0,
+               bm = !1;
+             for (let Vm = mm; Vm < mm + this.vy; Vm++)
+               for (let Dm = xm; Dm < xm + this.vy; Dm++) {
+                 const um = this.biomeSelector.getBiomeFromId(Xm.biomeIds.get(Vm, Dm)),
+                   tm = Qm.getOrGenerate(Vm, Dm, Om.d.GroundHeight),
+                   Jm = Qm.getOrGenerate(Vm, Dm, Om.d.WaterHeight);
+ ... (6 more added lines; see GitHub link above)
```

#### 263. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9924` → after: `L8830-L8832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8830-L8832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8830-L8832) · [Before (L9924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9924)

```diff
-                 Fm[mm][Dm] = Pm
+                 let km = um.floraGenerator;
+                 if (um.hasScatteredLakes && this.isBesideLake(Vm, Dm, Qm) && (this.random.reseed(`${Vm}|${Dm}|${this.seed}oasisShore`), this.random.next() < .85 && (cm.push(Am, tm, Zm), km = this.biomeSelector.baseBiome.floraGenerator)), !Pm.isInCave(Vm, tm, Dm, am) && !mx.c.isWi … [truncated]
+                   for (let Qm = tm + 1; Qm <= tm + um.maxFloraHeight; Qm += this.vy) ym.startY = Qm, km.addBiomeFloraToColumn(ym, mm, xm, Vm, Qm, Dm, tm)
```

#### 264. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9929-L9932` → after: `L8844-L8849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8844-L8849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8844-L8849) · [Before (L9929-L9932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9929-L9932)

```diff
-           static isWithinPrefabClearing(mm, Hm, Um) {
-             for (const dm of Um) {
-               if ((mm - dm.centreX) ** 2 + (Hm - dm.centreZ) ** 2 < dm.prefab.clearingRadiusSquared) return !0
-             }
+           static hasFloraAt(mm, xm, Qm, am) {
+             let {
+               flora: Xm
+             } = mm;
+             for (let Om = 0; Om < Xm.length; Om += 4)
+               if (Xm[Om] === xm && Xm[Om + 2] === Qm && am.has(Xm[Om + 3])) return !0;
```

#### 265. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9935-L9936` → after: `L8852-L8853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8852-L8853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8852-L8853) · [Before (L9935-L9936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9935-L9936)

```diff
-           prefabRandomAt(mm, Hm) {
-             return new Lm.i(`${mm}|${Hm}|${this.seed}|prefabGenerator`)
+           isInsideWater(mm, xm, Qm) {
+             return Qm.getOrGenerate(mm + 1, xm, Om.d.WaterHeight) !== nm.m && Qm.getOrGenerate(mm - 1, xm, Om.d.WaterHeight) !== nm.m && Qm.getOrGenerate(mm, xm + 1, Om.d.WaterHeight) !== nm.m && Qm.getOrGenerate(mm, xm - 1, Om.d.WaterHeight) !== nm.m
```

#### 266. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9938-L9961` → after: `L8855-L8856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8855-L8856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8855-L8856) · [Before (L9938-L9961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9938-L9961)

```diff
-           getLootPrefabCentres(mm, Hm, Um, dm, xm) {
-             const Am = [];
-             for (const Dm in this.prefabCentrePointGeneratorPerDensityPerType) {
-               const Bm = Number(Dm),
-                 Pm = this.prefabCentrePointGeneratorPerDensityPerType[Bm];
-               for (const Dm in Pm) {
-                 const Lm = Number(Dm),
-                   Fm = Pm[Lm];
-                 if (null === Fm) continue;
-                 const hm = Fm.gridSize;
-                 for (let Dm = Math.floor(mm / hm); Dm <= Math.floor((Um - 1) / hm); Dm++)
-                   for (let Pm = Math.floor(Hm / hm); Pm <= Math.floor((dm - 1) / hm); Pm++)
-                     for (const [hm, bm] of Fm.getCell(Dm, Pm).points) {
-                       if (hm < mm || hm >= Um || bm < Hm || bm >= dm) continue;
-                       const Dm = xm.generate(hm, bm)[0].biome.getRandomPrefab(this.prefabRandomAt(hm, bm), Bm, Lm);
-                       null !== Dm && Dm.chestLocations.length > 0 && Am.push({
- ... (8 more removed lines; see GitHub link above)
+           isBesideLake(mm, xm, Qm) {
+             return this.isLakeWater(mm + 1, xm, Qm) || this.isLakeWater(mm - 1, xm, Qm) || this.isLakeWater(mm, xm + 1, Qm) || this.isLakeWater(mm, xm - 1, Qm)
```

#### 267. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9963-L10011` → after: `L8858-L8922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8858-L8922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8858-L8922) · [Before (L9963-L10011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9963-L10011)

```diff
-           getPrefabsForChunk(mm, Hm, Um, dm, xm, Dm, Bm) {
-             const Pm = [],
-               Lm = this.Bb >> 1,
-               Fm = mm - this.prefabRadius,
-               hm = mm + this.Bb + this.prefabRadius,
-               bm = Hm - this.prefabRadius,
-               am = Hm + this.Bb + this.prefabRadius;
-             for (const km in this.prefabCentrePointGeneratorPerDensityPerType) {
-               const Rm = Number(km),
-                 lm = this.prefabCentrePointGeneratorPerDensityPerType[Rm];
-               for (const km in lm) {
-                 const Im = Number(km),
-                   Nm = lm[Im];
-                 if (null === Nm) continue;
-                 if (Rm === Am.j.SURFACE && Im === Am.i.VERY_HIGH && !Bm.regionMayHaveVeryHighSurfacePrefabs(Fm, bm, hm, am)) continue;
-                 const sm = Nm.getPointsAroundPoint(mm + Lm, Hm + Lm);
- ... (33 more removed lines; see GitHub link above)
+           isLakeWater(mm, xm, Qm) {
+             return Qm.getOrGenerate(mm, xm, Om.d.WaterHeight) !== nm.m && 1 === Qm.getOrGenerate(mm, xm, Om.d.IsLake)
+           }
+         }
+         const rx = 32,
+           dx = ["getPointsAroundPoint", "_getPointsSurroundingCell", "getCell", "getCellCoordFromGlobalCoord", "generateRandomPointsForCell", "getClosestPoint"];
+ 
+         function sx(mm) {
+           return 65535 & mm
+         }
+ 
+         function Gx(mm, xm, Qm) {
+           return "object" === typeof mm && null !== mm && mm.constructor === xm && Qm.every((Qm => mm[Qm] === xm.prototype[Qm]))
+         }
+ 
+         function fx(mm) {
+ ... (49 more added lines; see GitHub link above)
```

#### 268. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10013-L10040` → after: `L8924-L8930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8924-L8930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8924-L8930) · [Before (L10013-L10040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10013-L10040)

```diff
-           prefabAtPoint(mm, Hm, Um, dm, xm, Am) {
-             const Dm = mm.prefab,
-               Bm = new cm.d;
-             for (let Fm = 0; Fm < Dm.chestLocations.length; Fm++) {
-               const Hm = Dm.chestLocations[Fm],
-                 Um = eU(mm, Hm.localX, Hm.localZ),
-                 Am = SU(mm, Hm.localX, Hm.localZ),
-                 Pm = dm + Hm.localY;
-               Bm.set(Um, Pm, Am, xm[Fm])
-             }
-             const Pm = new cm.d;
-             for (let Fm = 0; Fm < Dm.spawnerBlockLocations.length; Fm++) {
-               const Hm = Dm.spawnerBlockLocations[Fm],
-                 Um = eU(mm, Hm.localX, Hm.localZ),
-                 xm = SU(mm, Hm.localX, Hm.localZ),
-                 Bm = dm + Hm.localY,
- ... (12 more removed lines; see GitHub link above)
+           return {
+             anchors: xm,
+             clusterBoxSize: am,
+             Bx: Xm,
+             lx: Om,
+             Ex: nm,
+             ramp: Km
```

#### 269. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10042-L10050` → after: `L8932-L8959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8932-L8959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8932-L8959) · [Before (L10042-L10050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10042-L10050)

```diff
-           static footprintRelief(mm, Hm, Um, dm, xm) {
-             let Dm = 1 / 0,
-               Bm = -1 / 0;
-             const Pm = Um >> 1,
-               Lm = dm >> 1;
-             for (let Fm = -Pm; Fm <= Pm; Fm += Math.max(1, Pm))
-               for (let Um = -Lm; Um <= Lm; Um += Math.max(1, Lm)) {
-                 const dm = xm.getOrGenerate(mm + Fm, Hm + Um, Am.e.GroundHeight);
-                 Dm = Math.min(Dm, dm), Bm = Math.max(Bm, dm)
+         }
+ 
+         function wx(mm) {
+           if (!Gx(mm, Ax.d, ["addBiomeFloraToColumn"])) return null;
+           const xm = mm,
+             Qm = hx([xm.grassChance, xm.tallGrassChance, xm.cornChance, xm.spectralGrassChance, xm.pineGrassChance, xm.pineFernChance, xm.jungleTallGrassChance, xm.catnipChance, xm.autumnFernChance]),
+             am = hx([xm.cactusChance, xm.maxCactusHeight]),
+             Om = function(mm) {
+               const xm = (0, xx.c)(mm.totalFlowerPatchChance);
+               if (null === xm) return;
+               if (!mm.doFlowerGen || !(xm > 0)) return null;
+               const Qm = mm.flowerPatchPointGen,
+                 am = Gx(Qm, Xm.d, dx) ? (0, xx.i)(Qm) : null,
+                 Om = (0, xx.c)(mm.maxPatchRadius);
+               if (null === am || null === Om || !Array.isArray(mm.flowerInfos)) return;
+               const nm = [];
+ ... (12 more added lines; see GitHub link above)
```

#### 270. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10052-L10064` → after: `L8961-L8965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8961-L8965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8961-L8965) · [Before (L10052-L10064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10052-L10064)

```diff
-             return Bm - Dm
-           }
-           getPrefabGroundingInfo(mm, Hm, Um, dm, xm) {
-             const Am = mm.prefab,
-               Dm = mm.centreX,
-               Bm = mm.centreZ,
-               Pm = [];
-             if ("centre" === Am.groundingPoints) Pm.push([Dm, Bm]);
-             else
-               for (const hm of Am.groundingPoints) {
-                 const Hm = eU(mm, hm.localX, hm.localZ),
-                   Um = SU(mm, hm.localX, hm.localZ);
-                 Pm.push([Hm, Um])
+               return {
+                 points: am,
+                 flowers: nm,
+                 maxPatchRadius: Om,
+                 totalPatchChance: xm
```

#### 271. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10066-L10103` → after: `L8967-L8976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8967-L8976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8967-L8976) · [Before (L10066-L10103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10066-L10103)

```diff
-             let Lm;
-             const Fm = Am.undergroundYInterval;
-             if (null !== Fm) {
-               const {
-                 kH: mm,
-                 RH: Um
-               } = Fm;
-               Lm = this.getCaveGroundingInfoFromGroundingPoints(Pm, Am.groundingRadius, Hm, mm, Um, dm)
-             } else Lm = this.getSurfaceGroundingInfoFromGroundingPoints(Pm, Am.groundingRadius, Um, dm, xm);
-             return Lm.anchorY += Am.yOffset, Lm
-           }
-           getSurfaceGroundingInfoFromGroundingPoints(mm, Hm, Um, dm, xm) {
-             let Bm = 1e4;
-             for (const Pm of mm) {
-               const mm = Pm[0],
-                 Lm = Pm[1];
- ... (22 more removed lines; see GitHub link above)
+             }(xm);
+           if (xm.vy !== rx || "string" !== typeof xm.seed || null === Qm || null === am || void 0 === Om) return null;
+           const nm = [xm.grassId, xm.tallGrassId, xm.tallGrassTopId, xm.cornSeedsId, xm.cornPlantId, xm.spectralGrassId, xm.pineGrassId, xm.pineFernId, xm.jungleTallGrassId, xm.jungleTallGrassTopId, xm.catnipId, xm.autumnFernId, xm.cactusId, xm.fatCactusId].map(fx);
+           return {
+             seed: xm.seed,
+             chances: Qm,
+             ids: nm,
+             cactusChance: am[0],
+             maxCactusHeight: am[1],
+             flowers: Om
```

#### 272. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10105-L10112` → after: `L8978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8978) · [Before (L10105-L10112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10105-L10112)

```diff
-           getCaveGroundingInfoFromGroundingPoints(mm, Hm, Um, dm, xm, Am) {
-             const Dm = [];
-             for (const Pm of mm) {
-               const mm = Pm[0],
-                 Um = Pm[1];
-               for (let dm = mm - Hm; dm < mm + Hm; dm++)
-                 for (let mm = Um - Hm; mm < Um + Hm; mm++) bH(dm, mm, Am, !1, Dm)
-             }
+         }
```

#### 273. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10114-L10132` → after: `L8980-L9047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8980-L9047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8980-L9047) · [Before (L10114-L10132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10114-L10132)

```diff
-             function Bm(mm, Hm) {
-               return Math.floor(Um.next() * (Hm - mm + 1)) + mm
-             }
-             if (0 === Dm.length) return {
-               anchorY: Bm(dm, xm),
-               isOnSolidGround: !0
-             };
-             if (function(mm, Hm, Um) {
-                 for (let dm = 0; dm < mm.length; dm++) {
-                   const xm = mm[dm];
-                   (xm.floorY < Hm || xm.floorY > Um) && (mm.splice(dm, 1), dm--)
-                 }
-               }(Dm, dm, xm), 0 === Dm.length) return {
-               anchorY: -1e4,
-               isOnSolidGround: !1
-             };
- ... (3 more removed lines; see GitHub link above)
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
+                 const [Xm, Om, nm, gm] = am;
+ ... (52 more added lines; see GitHub link above)
```

#### 274. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10135-L10139` → after: `L9061-L9068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9061-L9068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9061-L9068) · [Before (L10135-L10139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10135-L10139)

```diff
-           specialBlockIds() {
-             return [this.invisibleSolidBlockId, this.emptySpawnerBlockId, this.defaultSpawnerBlockId, ...this.chestToLootChestBlockId.entries().flat()]
-           }
-           isLootChest(mm) {
-             return void 0 !== this.chestToLootChestBlockId.reverseGet(mm)
+           return {
+             seed: Qm.seed,
+             xQ: nm,
+             hx: gm,
+             floras: cm,
+             zx: em,
+             baseFlora: ym,
+             lilyPadId: fx(Qm.lilyPadId)
```

#### 275. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10141-L10142` → after: `L9070-L9075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9070-L9075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9070-L9075) · [Before (L10141-L10142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10141-L10142)

```diff
-           lootChestData(mm, Hm, Um, dm) {
-             return new nU(0, this.seed, mm, Hm, Um, dm, this.nativeLoot).generate()
+         }
+         var Ex = Qm(66655);
+         let Bx = null;
+         class px {
+           constructor(mm, xm, Qm, Om, nm, gm, Ym, cm) {
+             this.biomeSelector = mm, this.noWaterHeightmapGenerator = xm, this.hydrology = Qm, this.lakeRadiusNoiseModifier = Om, this.seed = nm, this.needOutsideWaterDist = Ym, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, thi … [truncated]
```

#### 276. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10144-L10154` → after: `L9077-L9101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9077-L9101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9077-L9101) · [Before (L10144-L10154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10144-L10154)

```diff
-           getBlockFromPrefabAtPoint(mm, Hm, Um, dm, xm, Am) {
-             var Dm, Bm;
-             let Pm = this.getPrefabBlock(mm, Hm, Um, dm, xm);
-             if (0 === Pm) return Pm;
-             var Lm;
-             if (Pm === this.emptySpawnerBlockId && (Pm = null !== (Lm = dm.spawnerBlockLocationToBlockId.get(mm, Hm, Um)) && void 0 !== Lm ? Lm : this.defaultSpawnerBlockId), Pm < 0) return Pm;
-             if (Pm = null !== (Dm = null === (Bm = dm.blockIdMapping) || void 0 === Bm ? void 0 : Bm[Pm]) && void 0 !== Dm ? Dm : Pm, this.isLootChest(Pm)) {
-               var Fm;
-               const xm = null !== (Fm = dm.chestLocationToQuality.get(mm, Hm, Um)) && void 0 !== Fm ? Fm : oU.DEFAULT_CHEST_QUALITY,
-                 Dm = new nU(Pm, this.seed, mm, Hm, Um, xm, this.nativeLoot);
-               Am.set(mm, Hm, Um, Dm)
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
+ ... (9 more added lines; see GitHub link above)
```

#### 277. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10158-L10170` → after: `L9104-L9110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9104-L9110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9104-L9110) · [Before (L10158-L10170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10158-L10170)

```diff
-           getPrefabBlock(mm, Hm, Um, dm, xm) {
-             const Am = dm.prefab,
-               Dm = Hm - dm.anchorY;
-             if (Dm < 0 || Dm >= Am.dimensionY) return 0;
-             const Bm = function(mm, Hm, Um) {
-                 if (mm.shouldSwapXZ) return JU(mm, Um);
-                 return zU(mm, Hm)
-               }(dm, mm, Um),
-               Pm = function(mm, Hm, Um) {
-                 if (mm.shouldSwapXZ) return zU(mm, Hm);
-                 return JU(mm, Um)
-               }(dm, mm, Um);
-             return Bm < 0 || Bm >= Am.dimensionX || Pm < 0 || Pm >= Am.dimensionZ ? 0 : xm.get(Bm, Dm, Pm)
+           getLakeAtOrigin(mm) {
+             const xm = this.lakes.get(mm[0], mm[1]);
+             if (!(0, Ym.F)(xm)) return xm.lake;
+             const Qm = this.buildLake(mm);
+             return this.lakes.set(mm[0], mm[1], {
+               lake: Qm
+             }), Qm
```

#### 278. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10172-L10174` → after: `L9112-L9114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9112-L9114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9112-L9114) · [Before (L10172-L10174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10172-L10174)

```diff
-           getDecodedPrefabSchematic(mm) {
-             const Hm = oU.DECODED_PREFAB_SCHEMATIC_CACHE.get(mm.schematic);
-             if (void 0 !== Hm) return Hm;
+           buildLake(mm) {
+             const xm = this.biomeSelector.generate(mm[0], mm[1]);
+             if (!xm[0].biome.hasScatteredLakes) return null;
```

#### 279. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10176-L10208` → after: `L9116-L9128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9116-L9128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9116-L9128) · [Before (L10176-L10208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10176-L10208)

```diff
-               dimensionX: Um,
-               dimensionY: dm,
-               dimensionZ: xm
-             } = mm, Am = wm()(new Int32Array(Um * dm * xm), [Um, dm, xm]), Dm = new cm.d;
-             for (const Bm of mm.chestLocations) Dm.set(Bm.localX, Bm.localY, Bm.localZ, !0);
-             const Lm = new cm.d;
-             for (const Bm of mm.spawnerBlockLocations) Lm.set(Bm.localX, Bm.localY, Bm.localZ, !0);
-             for (let Fm = 0; Fm < Um; Fm += Pm.z)
-               for (let Hm = 0; Hm < dm; Hm += Pm.z)
-                 for (let hm = 0; hm < xm; hm += Pm.z) {
-                   const bm = wm()(new Uint16Array(Pm.z * Pm.z * Pm.z), [Pm.z, Pm.z, Pm.z]),
-                     am = mm.schematic.getRLEChunk((0, Pm.Q)(Fm), (0, Pm.Q)(Hm), (0, Pm.Q)(hm));
-                   Bm.decode(am, bm.data);
-                   const km = Math.min(Pm.z, Um - Fm),
-                     Rm = Math.min(Pm.z, dm - Hm),
-                     lm = Math.min(Pm.z, xm - hm);
- ... (17 more removed lines; see GitHub link above)
+               minRadius: Qm,
+               maxRadius: am,
+               minGapFromHydrologyWater: Xm
+             } = this, Om = new cm.h(`${mm[0]}|${mm[1]}${this.seed}oasisLake`), nm = this.hydrology.getHydrologyWaterGenInfo(mm[0], mm[1]), gm = Math.floor(nm.distFromWater - nm.waterRadius - Xm);
+             if (gm < Qm) return null;
+             const Ym = Math.min(Qm + Math.floor(Om.next() * (am - Qm + 1)), gm),
+               Km = Math.floor(this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(mm[0], mm[1], xm) - 7);
+             return {
+               origin: [mm[0], mm[1]],
+               radius: Ym,
+               waterHeight: Km,
+               bedHeight: Math.floor(Km - (4 + .35 * Ym))
+             }
```

#### 280. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10211-L10219` → after: `L9131-L9134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9131-L9134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9131-L9134) · [Before (L10211-L10219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10211-L10219)

```diff
- 
-         function zU(mm, Hm) {
-           let Um = Hm - mm.anchorX;
-           return null !== mm.xRotationOffset && (Um = mm.xRotationOffset - Um), Um
-         }
- 
-         function JU(mm, Hm) {
-           let Um = Hm - mm.anchorZ;
-           return null !== mm.zRotationOffset && (Um = mm.zRotationOffset - Um), Um
+         class lx {
+           constructor() {
+             this.hasLake = !1, this.lakeCreationHasBeenAttempted = !1, this.lakeWaterHeight = 0, this.lakeRadius = 0, this.lakeBedHeight = 0
+           }
```

#### 281. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10221-L10239` → after: `L9136-L9159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9136-L9159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9136-L9159) · [Before (L10221-L10239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10221-L10239)

```diff
- 
-         function uU(mm, Hm, Um, dm, xm) {
-           let Am = null,
-             Dm = null,
-             Bm = xm;
-           switch (dm) {
-             case 0:
-               break;
-             case 90:
-               Am = mm.dimensionX - 1, Bm = !Bm;
-               break;
-             case 180:
-               Am = mm.dimensionX - 1, Dm = mm.dimensionZ - 1;
-               break;
-             case 270:
-               Dm = mm.dimensionZ - 1, Bm = !Bm;
- ... (3 more removed lines; see GitHub link above)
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
+             }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, Mx || (Mx = new ym.c("water cells", gm ? 800 : 60, 6e4)), this.waterBodyInfos = Mx.partition();
+ ... (8 more added lines; see GitHub link above)
```

#### 282. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10241-L10249` → after: `L9161-L9167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9161-L9167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9161-L9167) · [Before (L10241-L10249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10241-L10249)

```diff
-           return {
-             centreX: Hm,
-             centreZ: Um,
-             anchorX: Hm - (mm.dimensionX >> 1),
-             anchorZ: Um - (mm.dimensionZ >> 1),
-             prefab: mm,
-             xRotationOffset: Am,
-             zRotationOffset: Dm,
-             shouldSwapXZ: Bm
+           getInfoNeededForWaterGen(mm, xm) {
+             let Qm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+             if (!this.ox) return jx(this.needOutsideWaterBodyDist);
+             const am = this.getHydrologyWaterGenInfo(mm, xm);
+             if (!Qm) return am;
+             const Xm = this.scatteredLakes.getWaterGenInfo(mm, xm, this.needOutsideWaterBodyDist);
+             return null === Xm || Wx(am) <= Wx(Xm) ? am : Xm
```

#### 283. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10251-L10263` → after: `L9169-L9175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9169-L9175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9169-L9175) · [Before (L10251-L10263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10251-L10263)

```diff
-         }
- 
-         function TU(mm, Hm) {
-           const {
-             prefab: Um
-           } = mm, dm = Um.dimensionX - 1, xm = Um.dimensionZ - 1, Am = eU(mm, 0, 0), Dm = eU(mm, dm, xm), Bm = SU(mm, 0, 0), Pm = SU(mm, dm, xm);
-           return {
-             minX: Math.min(Am, Dm),
-             maxX: Math.max(Am, Dm),
-             kH: Hm,
-             RH: Hm + Um.dimensionY - 1,
-             minZ: Math.min(Bm, Pm),
-             maxZ: Math.max(Bm, Pm)
+           columnMayHaveScatteredLakes(mm, xm, Qm) {
+             for (const {
+                 biome: am
+               }
+               of mm)
+               if (am.hasScatteredLakes) return !0;
+             return this.biomeSelector.regionMayHaveScatteredLakes(xm, Qm)
```

#### 284. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10265-L10298` → after: `L9177-L9179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9177-L9179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9177-L9179) · [Before (L10265-L10298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10265-L10298)

```diff
-         }
- 
-         function eU(mm, Hm, Um) {
-           return function(mm, Hm) {
-             null !== mm.xRotationOffset && (Hm = mm.xRotationOffset - Hm);
-             return Hm + mm.anchorX
-           }(mm, mm.shouldSwapXZ ? Um : Hm)
-         }
- 
-         function SU(mm, Hm, Um) {
-           return function(mm, Hm) {
-             null !== mm.zRotationOffset && (Hm = mm.zRotationOffset - Hm);
-             return Hm + mm.anchorZ
-           }(mm, mm.shouldSwapXZ ? Hm : Um)
-         }
-         oU.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, oU.BLOCK_ID_MAPPINGS = void 0, oU.DEFAULT_MOB_TYPE = "Draugr Zombie", oU.DEFAULT_CHEST_QUALITY = Pm.e.COMMON;
- ... (18 more removed lines; see GitHub link above)
+           getDistToScatteredLakeEdge(mm, xm, Qm) {
+             const am = this.scatteredLakes.getWaterGenInfo(mm, xm, Qm);
+             return null === am ? 1e4 : Wx(am)
```

#### 285. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10300-L10305` → after: `L9181-L9255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9181-L9255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9181-L9255) · [Before (L10300-L10305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10300-L10305)

```diff
-           static initCanopyGenerationSchemaByFunction(mm, Hm) {
-             const Um = new dm.h(2 * mm + 1, [-mm, -mm]);
-             for (let dm = -mm; dm <= mm; dm++)
-               for (let xm = -mm; xm <= mm; xm++) {
-                 const mm = Hm(dm, xm);
-                 Um.set(dm, xm, mm)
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
+ ... (59 more added lines; see GitHub link above)
```

#### 286. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10309-L10523` → after: `L9270-L9313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9270-L9313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9270-L9313) · [Before (L10309-L10523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10309-L10523)

```diff
-           constructor(mm, Hm, Um, dm, Am) {
-             this.Bb = Um, this.seed = dm, this.blockMetadata = Am, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
-             const Dm = 1 / 30;
-             if (this.treeInfos = {
-                 [Pm.w.Maple]: {
-                   trunkBlockId: Am["Maple Log"].id,
-                   trunkBaseId: Am["Maple Log|TreeBase|Maple"].id,
-                   canopyLeavesId: Am["Maple Leaves|TreeCanopy"].id,
-                   canopyLeavesWithDropId: Am["Fruity Maple Leaves"].id,
-                   canopyType: rU.STANDARD,
-                   vineProbability: Dm
-                 },
-                 [Pm.w.Pine]: {
-                   trunkBlockId: Am["Pine Log"].id,
-                   trunkBaseId: Am["Pine Log|TreeBase|Pine"].id,
-                   canopyLeavesId: Am["Pine Leaves|TreeCanopy"].id,
- ... (199 more removed lines; see GitHub link above)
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
+ ... (28 more added lines; see GitHub link above)
```

#### 287. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10526-L10528` → after: `L9324-L9469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9324-L9469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9324-L9469) · [Before (L10526-L10528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10526-L10528)

```diff
-             for (const xm in this.canopyInfos) {
-               const mm = this.canopyInfos[xm];
-               if (mm.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${mm.radius} for canopy type "${xm}" is larger than tree radius ${this.maxTreeRadius}`)
+             let Xm = -1;
+             for (let Om = -1; Om <= 1; Om++)
+               for (let nm = -1; nm <= 1; nm++) {
+                 const gm = mm + Om,
+                   Ym = xm + nm,
+                   cm = Math.abs(Om) + Math.abs(nm);
+                 if (2 === cm || 0 === cm) continue;
+                 const Km = this.getCellOrigin(gm, Ym),
+                   ym = this.biomeSelector.generate(Km[0], Km[1]),
+                   em = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(Km[0], Km[1], ym),
+                   Fm = Qm - em;
+                 Fm > 0 && Fm > Xm && (Xm = Fm, am.cell[0] = gm, am.cell[1] = Ym, am.origin = Km, am.originNoWaterHeight = em)
+               }
+             return -1 !== Xm ? am : null
+           }
+           getCellOrigin(mm, xm) {
+ ... (130 more added lines; see GitHub link above)
```

#### 288. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10539-L10563` → after: `L9472-L9491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9472-L9491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9472-L9491) · [Before (L10539-L10563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10539-L10563)

```diff
-           getTreesForChunk(mm, Hm, Um, dm, xm, Bm, Fm) {
-             const hm = [];
-             for (let bm = mm - this.maxTreeRadius; bm < mm + this.Bb + this.maxTreeRadius; bm++)
-               for (let mm = Hm - this.maxTreeRadius; mm < Hm + this.Bb + this.maxTreeRadius; mm++) {
-                 if (!this.treePointGen.isPoint(bm, mm)) continue;
-                 const Hm = dm.biome(bm, mm);
-                 if (null !== Hm.treeMinDist) {
-                   if (Hm.getTotalTreeChance() <= 0 && console.error("Biome", Hm, "has 0 total tree chance"), Um.getOrGenerate(bm, mm, Am.e.WaterHeight) !== Dm.s) continue;
-                   const dm = Um.getOrGenerate(bm, mm, Am.e.GroundHeight);
-                   if (Nm.isInCave(bm, dm, mm, xm)) continue;
-                   if (oU.isWithinPrefabClearing(bm, mm, Bm)) continue;
-                   if (mH.d.isNearFixedPointPrefab(bm, mm, Fm)) continue;
-                   const am = new Lm.i(`${bm}${mm}${this.seed}treeHeight`),
-                     km = VU.getTreeTypeFromBiome(Hm, am);
-                   let {
-                     height: Rm,
- ... (9 more removed lines; see GitHub link above)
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
+ ... (4 more added lines; see GitHub link above)
```

#### 289. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10566-L10573` → after: `L9494-L9598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9494-L9598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9494-L9598) · [Before (L10566-L10573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10566-L10573)

```diff
-                   hm.push({
-                     treeX: bm,
-                     treeZ: mm,
-                     trunkBase: dm + 1,
-                     height: Rm,
-                     vineDir: lm,
-                     treeType: km
-                   })
+                   const gm = mm.undergroundYInterval;
+                   let Ym = null;
+                   if (null !== gm) {
+                     if ("object" !== typeof gm || void 0 === gm) return null;
+                     const {
+                       Ax: mm,
+                       Zx: xm
+                     } = gm, Qm = (0, xx.c)(mm), am = (0, xx.c)(xm);
+                     if (null === Qm || null === am) return null;
+                     Ym = [Qm, am]
+                   }
+                   const cm = Cx(mm.chestLocations, "qualityDistribution"),
+                     Km = Cx(mm.spawnerBlockLocations, "mobTypeDistribution");
+                   return null === cm || null === Km ? null : {
+                     dims: xm,
+                     centreGrounding: Om,
+ ... (89 more added lines; see GitHub link above)
```

#### 290. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10576` → after: `L9602-L9613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9602-L9613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9602-L9613) · [Before (L10576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10576)

```diff
-             return hm
+               null === cm || null !== mm && Number.isFinite(mm) && mm > 0 || (Zm = !1)
+             } else Zm = !1;
+             rm.push({
+               tables: [nm, gm],
+               lakeEdgeMax: Qm,
+               maxRelief: Ym,
+               clearsSinkholes: xm,
+               treeMinDist: null !== cm && void 0 !== cm ? cm : null,
+               densityDist: (null !== cm && void 0 !== cm ? cm : 0) || Sm,
+               treeChances: Km,
+               totalTreeChance: ym
+             })
```

#### 291. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10578-L10586` → after: `L9615-L9650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9615-L9650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9615-L9650) · [Before (L10578-L10586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10578-L10586)

```diff
-           getRandTreeInfo(mm, Hm) {
-             var Um, dm;
-             const xm = this.treeInfos[Hm],
-               Am = null !== (Um = xm.minHeight) && void 0 !== Um ? Um : this.minTreeHeight,
-               Dm = null !== (dm = xm.maxHeight) && void 0 !== dm ? dm : this.maxTreeHeight;
-             return {
-               height: Math.floor(mm.next() * (Dm - Am)) + Am,
-               vineDir: mm.next() < xm.vineProbability ? Math.floor(4 * mm.next()) : -1
-             }
+           const dm = {
+               seed: Fm,
+               prefabRadius: bm,
+               wG: um,
+               rotation: Vm.spec,
+               mirror: Dm.spec,
+               rotationValues: Vm.values,
+               mirrorValues: Dm.values,
+               prefabs: Jm,
+               zx: rm,
+               treePoints: null !== (Qm = null === km || void 0 === km ? void 0 : km.cells) && void 0 !== Qm ? Qm : {
+                 seed: Fm,
+                 gridSize: 128,
+                 minDistance: 6,
+                 shapeSize: 126
+               },
+ ... (20 more added lines; see GitHub link above)
```

#### 292. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10588-L10593` → after: `L9652-L9664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9652-L9664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9652-L9664) · [Before (L10588-L10593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10588-L10593)

```diff
-           static getTreeTypeFromBiome(mm, Hm) {
-             const Um = Math.floor(Hm.next() * mm.getTotalTreeChance());
-             let dm = 0,
-               xm = 0;
-             for (; dm <= Um;) dm += mm.treeChances[xm].chance, xm++;
-             return mm.treeChances[xm - 1].treeType
+         }
+ 
+         function mQ(mm) {
+           const xm = [];
+           if (null === mm) return xm;
+           const Qm = Math.max(-1, ...Object.keys(mm).map(Number));
+           for (let Xm = 0; Xm <= Qm; Xm++) {
+             var am;
+             xm.push(null !== (am = mm[Xm]) && void 0 !== am ? am : {
+               minHeight: 0,
+               maxHeight: 0,
+               vineProbability: 0
+             })
```

#### 293. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10595-L10604` → after: `L9666-L9702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9666-L9702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9666-L9702) · [Before (L10595-L10604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10595-L10604)

```diff
-           addTreesToChunk(mm, Hm, Um, dm, xm) {
-             for (const Am of xm) {
-               const xm = new Lm.i(`${Am.treeX}|${Am.treeZ}|${Am.trunkBase}|tree`);
-               if (Am.treeType === Pm.w.Dead || Am.treeType === Pm.w.FallenLog) {
-                 this.addDeadTreeToChunk(mm, Hm, Um, dm, Am, xm);
-                 continue
-               }
-               const Dm = this.addTreeCanopyToChunk(mm, Hm, Um, dm, Am, xm);
-               this.addTreeTrunkToChunk(mm, Hm, Um, dm, Am, Dm)
-             }
+           return xm
+         }
+ 
+         function xQ(mm) {
+           return JSON.stringify(mm).slice(1, -1)
+         }
+ 
+         function QQ(mm) {
+           if (!Gx(mm, cm.k, ["sample"])) return null;
+           const xm = mm.uniformRealDistribution;
+           if (!Gx(xm, cm.m, ["sample"])) return null;
+           const {
+             multiplier: Qm,
+             offset: am
+           } = xm, Xm = (0, xx.c)(Qm), Om = (0, xx.c)(am);
+           return null !== Xm && null !== Om && Number.isFinite(Xm) && Number.isFinite(Om) ? {
+ ... (21 more added lines; see GitHub link above)
```

#### 294. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10606-L10630` → after: `L9704-L9735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9704-L9735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9704-L9735) · [Before (L10606-L10630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10606-L10630)

```diff
-           addDeadTreeToChunk(mm, Hm, Um, dm, xm, Am) {
-             const Dm = this.deadWoodIds[Math.floor(Am.next() * this.deadWoodIds.length)],
-               {
-                 treeX: Bm,
-                 treeZ: Lm,
-                 trunkBase: Fm,
-                 height: hm
-               } = xm,
-               bm = (xm, Am, Bm) => {
-                 xm >= Hm && xm < Hm + this.Bb && Am >= Um && Am < Um + this.Bb && Bm >= dm && Bm < dm + this.Bb && mm.set(xm - Hm, Am - Um, Bm - dm, Dm)
-               };
-             if (xm.treeType === Pm.w.FallenLog) {
-               if (hm <= 1) return void bm(Bm, Fm, Lm);
-               for (let mm = -1; mm < hm - 1; mm++) bm(0 === xm.vineDir ? Bm + mm : Bm, Fm, 0 === xm.vineDir ? Lm : Lm + mm);
-               return
-             }
- ... (9 more removed lines; see GitHub link above)
+           const gm = xm.getPossibleEnchantmentsForItem(Qm);
+           return Array.isArray(gm) && new Set(gm).size === gm.length && gm.every((mm => "string" === typeof mm && ! function(mm) {
+             return /^(0|[1-9][0-9]*)$/.test(mm) && Number(mm) < 2 ** 32 - 1
+           }(mm))) ? {
+             name: xQ(Qm),
+             amount: Om,
+             mob: nm,
+             perks: gm.map(xQ)
+           } : null
+         }
+ 
+         function XQ(mm, xm) {
+           if (!Gx(mm, eQ, ["sample", "getEnchantmentAttributesForItem"])) return null;
+           const {
+             itemCategoryDistributions: Qm,
+             shouldEnchantDistribution: am,
+ ... (16 more added lines; see GitHub link above)
```

#### 295. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10632` → after: `L9737-L9741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9737-L9741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9737-L9741) · [Before (L10632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10632)

```diff
-             Am.next() < .35 && bm(Bm, Fm + hm, Lm)
+             gm.push({
+               numItems: mm,
+               Ig: Qm.spec,
+               items: am
+             })
```

#### 296. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10634-L10654` → after: `L9743-L9813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9743-L9813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9743-L9813) · [Before (L10634-L10654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10634-L10654)

```diff
-           addTreeCanopyToChunk(mm, Hm, Um, dm, xm, Am) {
-             const Dm = xm.treeX,
-               Bm = xm.treeZ,
-               Pm = xm.trunkBase,
-               Lm = Pm + xm.height - 1,
-               Fm = this.treeInfos[xm.treeType],
-               hm = this.canopyInfos[Fm.canopyType],
-               bm = Pm + xm.height + hm.canopyBottomOffset,
-               am = Pm + xm.height + hm.canopyTopOffset,
-               km = Math.max(bm, Um),
-               Rm = Math.min(am, Um + this.Bb - 1);
-             if (Rm < km) return bm;
-             const lm = Math.max(Dm - hm.radius, Hm),
-               Im = Math.min(Dm + hm.radius, Hm + this.Bb - 1);
-             if (lm > Im) return bm;
-             const Nm = Math.max(Bm - hm.radius, dm),
- ... (5 more removed lines; see GitHub link above)
+           return {
+             categories: gm,
+             enchantProbability: Om,
+             tier: xQ(Xm),
+             enchantments: nm
+           }
+         }
+ 
+         function OQ() {
+           const mm = cQ();
+           if (void 0 === mm || !Gx(mm, Tm, ["getPossibleEnchantmentsForItem", "chooseRandomEnchantmentAttributes"]) || 3 !== sm || ! function() {
+               let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Rm;
+               const xm = [],
+                 Qm = Uint8Array.from({
+                   length: 34
+                 }, ((mm, xm) => 7 * xm + 3)),
+ ... (55 more added lines; see GitHub link above)
```

#### 297. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10656-L10665` → after: `L9815-L9821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9815-L9821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9815-L9821) · [Before (L10656-L10665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10656-L10665)

```diff
-           addStandardCanopyToChunk(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm, hm, bm, am, km, Rm, lm, Im) {
-             for (let Nm = Dm; Nm <= Bm; Nm++) {
-               const Dm = Nm - xm;
-               for (let xm = am; xm <= km; xm++) {
-                 let Bm;
-                 Bm = xm === Rm ? gU.TOP : xm === Rm - 1 ? gU.MIDDLE : gU.BOTTOM;
-                 const am = lm[Bm];
-                 for (let km = Pm; km <= Lm; km++) {
-                   const Bm = km - Am;
-                   this.applyCanopyGenerationSchema(mm, Hm, Um, dm, Nm, xm, km, Fm, hm, bm, Dm, Bm, am, Im)
+           sample(mm) {
+             const xm = `${KQ.sample(mm)} ${this.mobType}`;
+             return {
+               customDisplayName: xm,
+               customAttributes: {
+                 mobSettings: {
+                   name: xm
```

#### 298. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10670-L10685` → after: `L9826-L9876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9826-L9876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9826-L9876) · [Before (L10670-L10685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10670-L10685)

```diff
-           addFrilledCanopyToChunk(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm, hm, bm, am, km, Rm, lm, Im) {
-             const Nm = Im.next() < .7;
-             for (let sm = Dm; sm <= Bm; sm++) {
-               const Dm = sm - xm;
-               for (let xm = am; xm <= km; xm++) {
-                 const Bm = Rm - xm;
-                 let am;
-                 if (0 === Bm) am = gU.TOP;
-                 else if (2 === Bm) {
-                   if (!Nm) continue;
-                   am = gU.LOWER_MIDDLE
-                 } else am = 4 === Bm ? gU.BOTTOM : gU.UPPER_MIDDLE;
-                 const km = lm[am];
-                 for (let Rm = Pm; Rm <= Lm; Rm++) {
-                   const Bm = Rm - Am;
-                   this.applyCanopyGenerationSchema(mm, Hm, Um, dm, sm, xm, Rm, Fm, hm, bm, Dm, Bm, km, Im)
+         }
+         class eQ {
+           constructor(mm) {
+             this.itemCategoryDistributions = void 0, this.shouldEnchantDistribution = void 0, this.enchantmentTier = void 0;
+             const xm = [];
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
+ ... (35 more added lines; see GitHub link above)
```

#### 299. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10689-L10701` → after: `L9880-L10110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9880-L10110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9880-L10110) · [Before (L10689-L10701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10689-L10701)

```diff
-           }
-           addTallOrDroopyCanopyToChunk(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm, hm, bm, am, km, Rm, lm, Im) {
-             for (let Nm = Dm; Nm <= Bm; Nm++) {
-               const Dm = Nm - xm;
-               for (let xm = am; xm <= km; xm++) {
-                 let Bm;
-                 Bm = xm === Rm ? gU.TOP : xm === Rm - 1 ? gU.UPPER_MIDDLE : xm === Rm - 2 ? gU.LOWER_MIDDLE : gU.BOTTOM;
-                 const am = lm[Bm];
-                 for (let km = Pm; km <= Lm; km++) {
-                   const Bm = km - Am;
-                   this.applyCanopyGenerationSchema(mm, Hm, Um, dm, Nm, xm, km, Fm, hm, bm, Dm, Bm, am, Im)
-                 }
-               }
+             return (0, cm.q)(Qm, mm), Qm
+           }
+           getEnchantmentAttributesForItem(mm, xm, Qm) {
+             if (!this.shouldEnchantDistribution.sample(mm)) return null;
+             const am = YQ.getPossibleEnchantmentsForItem(Qm);
+             return 0 === am.length ? null : YQ.chooseRandomEnchantmentAttributes(mm, this.enchantmentTier, am, xm())
+           }
+         }
+ 
+         function FQ(mm, xm) {
+           let Qm = 0;
+           for (const Om of mm) Qm += Om.frequency;
+           const am = xm / Qm,
+             Xm = [];
+           for (const Om of mm) Xm.push({
+             ...Om,
+ ... (215 more added lines; see GitHub link above)
```

#### 300. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10703-L10715` → after: `L10112-L10117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10112-L10117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10112-L10117) · [Before (L10703-L10715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10703-L10715)

```diff
-           }
-           addFlatCanopyToChunk(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm, hm, bm, am, km, Rm, lm, Im) {
-             for (let Nm = Dm; Nm <= Bm; Nm++) {
-               const Dm = Nm - xm;
-               for (let xm = am; xm <= km; xm++) {
-                 let Bm;
-                 xm === Rm ? Bm = gU.TOP : xm === Rm - 1 && (Bm = gU.UPPER_MIDDLE);
-                 const am = lm[Bm];
-                 for (let km = Pm; km <= Lm; km++) {
-                   const Bm = km - Am;
-                   this.applyCanopyGenerationSchema(mm, Hm, Um, dm, Nm, xm, km, Fm, hm, bm, Dm, Bm, am, Im)
-                 }
-               }
+           }, {
+             name: "Bricks",
+             frequency: .5,
+             amount: {
+               min: 15,
+               max: 40
```

#### 301. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10717-L10727` → after: `L10119-L10124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10119-L10124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10119-L10124) · [Before (L10717-L10727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10717-L10727)

```diff
-           }
-           applyCanopyGenerationSchema(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm, hm, bm, am) {
-             if (Am <= Bm && 0 === Fm && 0 === hm) return;
-             let km;
-             const Rm = bm.get(Fm, hm);
-             if (Rm === EU.ALWAYS) km = Pm;
-             else {
-               if (Rm === EU.NEVER) return;
-               if (Rm !== EU.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${Rm}`);
-               if (!(am.next() < .8)) return;
-               km = Pm
+           }, {
+             name: "Chalk",
+             frequency: .5,
+             amount: {
+               min: 15,
+               max: 40
```

#### 302. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10729` → after: `L10126-L10150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10126-L10150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10126-L10150) · [Before (L10729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10729)

```diff
-             null !== Lm && am.next() < 1 / 15 && (km = Lm), mm.set(xm - Hm, Am - Um, Dm - dm, km)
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
+ ... (9 more added lines; see GitHub link above)
```

#### 303. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10731-L10745` → after: `L10152-L10159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10152-L10159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10152-L10159) · [Before (L10731-L10745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10731-L10745)

```diff
-           addTreeTrunkToChunk(mm, Hm, Um, dm, xm, Am) {
-             const Dm = Hm + this.Bb,
-               Bm = Um + this.Bb,
-               Pm = dm + this.Bb,
-               Lm = xm.treeX,
-               Fm = xm.trunkBase,
-               hm = xm.treeZ,
-               bm = this.treeInfos[xm.treeType],
-               am = Hm <= Lm && Lm < Dm && dm <= hm && hm < Pm,
-               km = Um <= Fm && Fm < Bm,
-               Rm = Math.max(Fm + 1, Um),
-               lm = Math.min(Fm + xm.height, Bm) - 1;
-             if (Am = Math.min(Am, Bm), am) {
-               km && mm.set(Lm - Hm, Fm - Um, hm - dm, bm.trunkBaseId);
-               for (let xm = Rm; xm <= lm; xm++) mm.set(Lm - Hm, xm - Um, hm - dm, bm.trunkBlockId)
+           const am = ["Super Compressed Messy Stone", "Hyper Compressed Messy Stone", "Ultra Compressed Messy Stone"],
+             Xm = [];
+           for (const Om of am) Xm.push({
+             name: Om,
+             frequency: 1,
+             amount: {
+               min: 1,
+               max: 1
```

#### 304. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10747-L10756` → after: `L10161-L10202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10161-L10202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10161-L10202) · [Before (L10747-L10756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10747-L10756)

```diff
-             const Im = xm.vineDir;
-             if (-1 === Im) return;
-             let Nm, sm = 0,
-               pm = 0;
-             0 === Im ? (sm = -1, Nm = this.blockMetadata["Vines|meta|rot4"].id) : 1 === Im ? (pm = 1, Nm = this.blockMetadata.Vines.id) : 2 === Im ? (sm = 1, Nm = this.blockMetadata["Vines|meta|rot2"].id) : 3 === Im && (pm = -1, Nm = this.blockMetadata["Vines|meta|rot3"].id);
-             const Mm = Lm + sm,
-               Km = hm + pm;
-             if (!(Mm < Hm || Mm >= Dm || Km < dm || Km >= Pm)) {
-               km && mm.set(Mm - Hm, Fm - Um, Km - dm, Nm);
-               for (let xm = Rm; xm < Am; xm++) mm.set(Mm - Hm, xm - Um, Km - dm, Nm)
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
+ ... (26 more added lines; see GitHub link above)
```

#### 305. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10758-L10767` → after: `L10204-L10205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10204-L10205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10204-L10205) · [Before (L10758-L10767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10758-L10767)

```diff
-           }
-           getAllBlocksForTree(mm) {
-             const Hm = this.Bb >> 1,
-               Um = mm.treeX - Hm,
-               dm = mm.trunkBase,
-               xm = mm.treeZ - Hm,
-               Am = [],
-               Dm = new WU(Am, Um, dm, xm);
-             return this.addTreesToChunk(Dm, Um, dm, xm, [mm]), Am
-           }
+           });
+           return Qm.push(...FQ(Xm, xm)), FQ(Qm, mm)
```
