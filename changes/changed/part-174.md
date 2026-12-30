# Changed — Bundle Modifications Report (Part 174 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `174 / 182` (**261** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 173](part-173.md) · [Part 175 →](part-175.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (787 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed)

#### 17. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L238-L258` → after: `L401-L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L401-L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L401-L433) · [Before (L238-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L238-L258)

```diff
-         class qh extends Nh.d {
-           constructor(hh, bh, Bh, xh, Vh, kh) {
-             super(hh, bh, Bh, xh, Vh, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null), this.noise = kh, this.key = void 0, this.grassChance = 0, this.tallGrassChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.mapleTreeCh … [truncated]
-             const Oh = {};
-             for (const vh of ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange B … [truncated]
-             this.ids = Oh, this.lowsoilBlockType = Oh.Dirt
-           }
-           init() {
-             super.init();
-             const hh = new sh(this.blockMetadata, this.KW, this.noise, this.seed, this.floraChances, ((hh, bh) => this.mound(hh, bh)));
-             this.floraGenerator = hh, this.floraSalt = hh.salt
-           }
-           wastelandTables() {
-             return {
-               shared: this.noise.shared,
-               look: this.key,
- ... (5 more removed lines; see GitHub link above)
+ 
+         function gm(mm, xm) {
+           if ("function" !== typeof mm.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the variable density implementation without a distanceFunction");
+           this.shape = mm.shape, this.minDistance = mm.minDistance, this.maxDistance = mm.maxDistance || 2 * mm.minDistance, this.maxTries = Math.ceil(Math.max(1, mm.tries || 30)), this.distanceFunction = mm.distanceFunction, this.bias = Math.max(0, Math.min(1, mm.bias || 0)), th … [truncated]
+           for (var Qm = 0; Qm < this.dimension; Qm++) this.gridShape.push(Math.ceil(this.shape[Qm] / this.cellSize));
+           this.grid = am(this.gridShape)
+         }
+         gm.prototype.shape = null, gm.prototype.dimension = null, gm.prototype.minDistance = null, gm.prototype.maxDistance = null, gm.prototype.minDistancePlusEpsilon = null, gm.prototype.deltaDistance = null, gm.prototype.cellSize = null, gm.prototype.maxTries = null, gm.protot … [truncated]
+           for (var mm = new Array(this.dimension), xm = 0; xm < this.dimension; xm++) mm[xm] = this.rng() * this.shape[xm];
+           return this.directAddPoint(mm)
+         }, gm.prototype.addPoint = function(mm) {
+           var xm, Qm = !0;
+           if (mm.length === this.dimension)
+             for (xm = 0; xm < this.dimension && Qm; xm++) Qm = mm[xm] >= 0 && mm[xm] <= this.shape[xm];
+           else Qm = !1;
+           return Qm ? this.directAddPoint(mm) : null
+ ... (17 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L261-L263` → after: `L443-L454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L443-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L443-L454) · [Before (L261-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L261-L263)

```diff
-           getHeightmapVal(hh, bh) {
-             const Bh = this.getGroundHeight(hh, bh);
-             return this.canyonStrength > 0 ? Bh - this.canyonStrength * this.canyonDepth * this.noise.canyonDepth(hh, bh) : Bh
+           return !1
+         }, gm.prototype.next = function() {
+           for (var mm, xm, Qm, am, Om, nm, gm, Ym; this.processList.length > 0;) {
+             if (null === this.currentPoint) {
+               var cm = this.processList.shift();
+               this.currentPoint = this.samplePoints[cm], this.currentDistance = this.sampleDistance[cm]
+             }
+             for (am = this.currentPoint, Om = this.currentDistance, mm = 0; mm < this.maxTries; mm++) {
+               for (gm = !0, Qm = this.minDistancePlusEpsilon + this.deltaDistance * (Om + (1 - Om) * this.bias), 2 === this.dimension ? (xm = this.rng() * Math.PI * 2, nm = [Math.cos(xm), Math.sin(xm)]) : nm = Xm(this.dimension, this.rng), Ym = 0; gm && Ym < this.dimension; Ym++) … [truncated]
+               if (gm && !this.inNeighbourhood(nm)) return this.directAddPoint(nm)
+             }
+             mm === this.maxTries && (this.currentPoint = null)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L265-L266` → after: `L456-L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L456-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L456-L468) · [Before (L265-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L265-L266)

```diff
-           carveGround(hh, bh, Bh) {
-             return this.noise.sinkholes.carveGround(hh, bh, Bh)
+           return null
+         }, gm.prototype.fill = function() {
+           for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
+           return this.samplePoints
+         }, gm.prototype.getAllPoints = function() {
+           return this.samplePoints
+         }, gm.prototype.getAllPointsWithDistance = function() {
+           var mm, xm = new Array(this.samplePoints.length),
+             Qm = 0,
+             am = 0;
+           for (Qm = 0; Qm < this.samplePoints.length; Qm++) {
+             for (mm = new Array(this.dimension + 1), am = 0; am < this.dimension; am++) mm[am] = this.samplePoints[Qm][am];
+             mm[this.dimension] = this.sampleDistance[Qm], xm[Qm] = mm
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L268-L269` → after: `L470-L529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L470-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L470-L529) · [Before (L268-L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L268-L269)

```diff
-           allowsPrefab(hh, bh, Bh, xh, Vh) {
-             return this.noise.sinkholes.clearsPrefab(hh, bh, Bh, xh, Vh)
+           return xm
+         }, gm.prototype.reset = function() {
+           var mm = this.grid.data,
+             xm = 0;
+           for (xm = 0; xm < mm.length; xm++) mm[xm] = [];
+           this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
+         }, mm.exports = gm
+       },
+       66629: (mm, xm, Qm) => {
+         var am = Qm(66631);
+         var Xm = {};
+         mm.exports = function(mm) {
+           return Xm[mm] || (Xm[mm] = function(mm) {
+             var xm, Qm = am(2, mm),
+               Xm = [];
+             for (Qm = Qm.filter((function(xm) {
+ ... (44 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L271-L275` → after: `L531-L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L531-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L531-L557) · [Before (L271-L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L271-L275)

```diff
-           getTopsoilBlock(hh, bh, Bh) {
-             const xh = this.noise.sinkholes.wallBlock(hh, bh, Bh, bh);
-             return xh || (this.outcropDistance(hh, Bh) <= 2 ? function(hh, bh, Bh, xh) {
-               return Zh(hh, bh, Bh, xh ^ oh) < .85
-             }(hh, bh, Bh, this.noise.salt) ? this.ids["Copper Ore"] : this.ids.Andesite : this.soilTop(hh, bh, Bh))
+           for (Om = 1 / Math.sqrt(cm), nm = 0; nm < mm; ++nm) gm[nm] *= Om;
+           return gm
+         }
+       },
+       66624: mm => {
+         mm.exports = {
+           integer: function(mm) {
+             var xm, Qm = mm.length,
+               am = 1,
+               Xm = new Array(Qm);
+             for (xm = Qm; xm > 0; xm--) Xm[xm - 1] = am, am *= mm[xm - 1];
+             return {
+               stride: Xm,
+               data: new Uint32Array(am)
+             }
+           },
+ ... (11 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L277-L278` → after: `L559-L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L559-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L559-L567) · [Before (L277-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L277-L278)

```diff
-           soilTop(hh, bh, Bh) {
-             return this.topsoilBlockType
+         }
+       },
+       43708: (mm, xm, Qm) => {
+         var am = Qm(43712);
+ 
+         function Xm(mm) {
+           for (var xm, Qm, Xm = 0, Om = mm.length, nm = 0; nm < mm.length;) {
+             for (xm = mm[nm], Qm = 0; nm < Om && mm[nm] === xm;) ++nm, ++Qm;
+             Xm += am.log2(Qm) / 7 | 0, Xm += am.log2(xm >>> 0) / 7 | 0, Xm += 2
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L280-L282` → after: `L569-L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L569-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L569-L579) · [Before (L280-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L280-L282)

```diff
-           getLowsoilBlockType(hh, bh, Bh, xh) {
-             const Vh = this.noise.sinkholes.wallBlock(hh, bh, Bh, xh);
-             return Vh || (bh >= xh - 2 && this.outcropDistance(hh, Bh) <= 1 ? this.ids["Copper Ore"] : this.soilBelow(hh, bh, Bh, xh))
+           return Xm
+         }
+         xm.size = Xm, xm.encode = function(mm, xm) {
+           xm || (xm = new Uint8Array(Xm(mm)));
+           for (var Qm, am, Om = 0, nm = xm.length, gm = 0; gm < mm.length;) {
+             for (Qm = mm[gm], am = 0; gm < mm.length && mm[gm] === Qm;) ++gm, ++am;
+             for (; Om < nm && am >= 128;) xm[Om++] = 128 + (127 & am), am >>>= 7;
+             if (Om >= nm) throw new Error("RLE buffer overflow");
+             for (xm[Om++] = am, Qm >>>= 0; Om < nm && Qm >= 128;) xm[Om++] = 128 + (127 & Qm), Qm >>>= 7;
+             if (Om >= nm) throw new Error("RLE buffer overflow");
+             xm[Om++] = Qm
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L284-L314` → after: `L581-L589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L581-L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L581-L589) · [Before (L284-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L284-L314)

```diff
-           soilBelow(hh, bh, Bh, xh) {
-             return this.copperSeam(hh, bh, Bh) || this.lowsoilBlockType
-           }
-           outcropDistance(hh, bh) {
-             const Bh = function(hh, bh, Bh, xh) {
-               const Vh = Math.floor(hh / 36),
-                 kh = Math.floor(bh / 36);
-               return Th(Vh, kh, Bh) >= xh ? 1 / 0 : Math.abs(hh - Hh(Vh, kh, Bh, 1)) + Math.abs(bh - Hh(Vh, kh, Bh, 2))
-             }(hh, bh, this.noise.salt, this.outcropChance);
-             return Bh <= 2 && this.noise.sinkholes.taking(hh, bh) ? 1 / 0 : Bh
-           }
-           mound(hh, bh) {
-             const Bh = function(hh, bh, Bh, xh) {
-               return 0 === xh || 1 === xh && vh(hh, bh, Bh ^ oh ^ 3) < .5 ? 2 - xh : 0
-             }(hh, bh, this.noise.salt, this.outcropDistance(hh, bh));
-             return Bh > 0 ? {
- ... (15 more removed lines; see GitHub link above)
+           return xm
+         }, xm.decode = function(mm, xm) {
+           for (var Qm, am, Xm, Om, nm = xm.length, gm = mm.length, Ym = 0, cm = 0; cm < gm;) {
+             for (Qm = 0, am = 0; cm < gm && mm[cm] >= 128;) Qm += (127 & mm[cm++]) << am, am += 7;
+             if (Qm += mm[cm++] << am, cm >= gm) throw new Error("RLE buffer underrun");
+             if (Ym + Qm > nm) throw new Error("Chunk buffer overflow");
+             for (Xm = 0, am = 0; cm < gm && mm[cm] >= 128;) Xm += (127 & mm[cm++]) << am, am += 7;
+             if (cm >= gm) throw new Error("RLE buffer underrun");
+             for (Xm += mm[cm++] << am, Om = 0; Om < Qm; ++Om) xm[Ym++] = Xm
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L317-L318` → after: `L593-L594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L593-L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L593-L594) · [Before (L317-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L317-L318)

```diff
-         var zh = Bh(66953);
- 
+       },
+       43712: (mm, xm) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L320` → after: `L596-L597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L596-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L596-L597) · [Before (L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L320)

```diff
-           return hh < 0 ? 0 : hh > 1 ? 1 : hh
+           var xm = 32;
+           return (mm &= -mm) && xm--, 65535 & mm && (xm -= 16), 16711935 & mm && (xm -= 8), 252645135 & mm && (xm -= 4), 858993459 & mm && (xm -= 2), 1431655765 & mm && (xm -= 1), xm
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L322-L383` → after: `L599-L631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L599-L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L599-L631) · [Before (L322-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L322-L383)

```diff
-         class Dh {
-           constructor(hh, bh, Bh) {
-             this.salt = void 0, this.sinkholes = void 0, this.canyon = void 0, this.canyonWarp = void 0, this.canyonMask = void 0, this.patchNoise = void 0, this.fineNoise = void 0, this.shared = void 0, this.canyonAtX = NaN, this.canyonAtZ = NaN, this.canyonAt = 0, this.salt = f … [truncated]
-               return Oh(`${hh}Wasteland`)
-             }(hh);
-             const xh = (0, zh.f)(hh);
-             this.sinkholes = new ah({
-               salt: this.salt,
-               globalHeight: xh
-             }, bh, ((hh, bh) => this.fine(hh, bh)), ((hh, bh) => {
-               return xh = Bh(hh, bh), Object.hasOwn(Rh, xh.key) ? xh.key : null;
-               var xh
-             })), this.canyon = new Vh.l([{
-               amplitude: 1,
-               frequency: 1 / 260
-             }], `${hh}WastelandCanyon`), this.canyonWarp = new Vh.l([{
- ... (46 more removed lines; see GitHub link above)
+         xm.INT_BITS = 32, xm.INT_MAX = 2147483647, xm.INT_MIN = -1 << 31, xm.sign = function(mm) {
+           return (mm > 0) - (mm < 0)
+         }, xm.abs = function(mm) {
+           var xm = mm >> 31;
+           return (mm ^ xm) - xm
+         }, xm.min = function(mm, xm) {
+           return xm ^ (mm ^ xm) & -(mm < xm)
+         }, xm.max = function(mm, xm) {
+           return mm ^ (mm ^ xm) & -(mm < xm)
+         }, xm.isPow2 = function(mm) {
+           return !(mm & mm - 1) && !!mm
+         }, xm.log2 = function(mm) {
+           var xm, Qm;
+           return xm = (mm > 65535) << 4, xm |= Qm = ((mm >>>= xm) > 255) << 3, xm |= Qm = ((mm >>>= Qm) > 15) << 2, (xm |= Qm = ((mm >>>= Qm) > 3) << 1) | (mm >>>= Qm) >> 1
+         }, xm.log10 = function(mm) {
+           return mm >= 1e9 ? 9 : mm >= 1e8 ? 8 : mm >= 1e7 ? 7 : mm >= 1e6 ? 6 : mm >= 1e5 ? 5 : mm >= 1e4 ? 4 : mm >= 1e3 ? 3 : mm >= 100 ? 2 : mm >= 10 ? 1 : 0
+ ... (17 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L386-L390` → after: `L647-L654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L647-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L647-L654) · [Before (L386-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L386-L390)

```diff
-         var jh = Bh(4618),
-           eh = Bh(419),
-           Gh = Bh(66939),
-           yh = Bh(66935);
-         const Ph = "oldWorks";
+       },
+       66568: (mm, xm, Qm) => {
+         Qm.d(xm, {
+           e: () => Yx
+         });
+         var am = Qm(66663),
+           Xm = Qm(66600),
+           Om = Qm(66708);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L393` → after: `L657-L659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L657-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L657-L659) · [Before (L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L393)

```diff
-           return Uint8Array.from(atob(hh), (hh => hh.charCodeAt(0)))
+           let xm = 2166136261;
+           for (let Qm = 0; Qm < mm.length; Qm++) xm = Math.imul(xm ^ mm.charCodeAt(Qm), 16777619);
+           return xm
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L397-L409` → after: `L662-L664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L662-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L662-L664) · [Before (L397-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L397-L409)

```diff
-         function Ah() {
-           return Uh ??= function() {
-             const hh = new Gh.c;
-             return hh.set(0, 0, 0, rh("5BMAAh0CiAEBHQGIAQEdA4gBBB0BiAECHQ8AAoEBAYgBAYEBBIgBAYEBBYgBA4EBDwAFgQEBiAEFfwOBAQOIAQ8AAYIBBYABBX8BgAEBggEBgAEBggEBgAEBggEPAAGCAQWAAQV/AYIBBIABAYIBDwABggEFgAEFfwGAAQEAA4ABAYIBDwABggEFgAEFfwWAAQGCAQ8AAYIBAYABAQAMgAECggEPAAGCAQWAAQKCAQiAAQGCA … [truncated]
-               x: 0,
-               y: 0,
-               z: 0
-             }, {
-               x: 29,
-               y: 40,
-               z: 29
-             }, hh)
-           }(), Uh
+         function gm(mm, xm, Qm) {
+           let am = Math.imul(mm, 668265261) ^ Math.imul(xm, 374761393) ^ Qm;
+           return am = Math.imul(am ^ am >>> 15, 2246822507), am = Math.imul(am ^ am >>> 13, 3266489909), am ^= am >>> 16, (am >>> 0) / 4294967296
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L411-L412` → after: `L666-L679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L666-L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L666-L679) · [Before (L411-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L411-L412)

```diff
-         const Mh = 3,
-           Eh = 6,
+ 
+         function Ym(mm, xm, Qm, am) {
+           return gm(mm, Qm, am ^ Math.imul(xm, 1540483477))
+         }
+         const cm = {
+           dustFlats: 30,
+           scorchedMesa: 18,
+           shatteredHighlands: 14,
+           ruinFields: 12,
+           saltFlats: 7,
+           survivorGrove: 5
+         };
+         const Km = .3,
+           ym = 528734635,
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L414-L459` → after: `L681-L686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L681-L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L681-L686) · [Before (L414-L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L414-L459)

```diff
-             name: Ph,
-             get schematic() {
-               return Ah()
-             },
-             groundingPoints: [{
-               localX: 5,
-               localZ: 5
-             }, {
-               localX: 5,
-               localZ: 23
-             }, {
-               localX: 23,
-               localZ: 5
-             }, {
-               localX: 23,
-               localZ: 23
- ... (30 more removed lines; see GitHub link above)
+             dustFlats: .75,
+             scorchedMesa: Km,
+             shatteredHighlands: Km,
+             ruinFields: Km,
+             saltFlats: Km,
+             survivorGrove: 0
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L463-L469` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L690) · [Before (L463-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L463-L469)

```diff
-           return (0, Nh.$)(hh, [{
-             prefab: uh,
-             frequency: Bh
-           }, ...Nh.c.map((hh => ({
-             prefab: hh,
-             frequency: bh
-           })))])
+           return gm(mm, xm, Qm ^ ym)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L471-L497` → after: `L692-L694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L692-L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L692-L694) · [Before (L471-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L471-L497)

```diff
-         class bb extends qh {
-           constructor(hh, bh, Bh, kh, Oh, vh) {
-             super(hh, bh, Bh, `${kh}DustFlats`, Oh, vh, hb(xh.h.MEDIUM, 1.25, Mh)), this.key = "dustFlats", this.floraChances = {
-               deadBush: .012,
-               rock: .0015,
-               bone: 2e-4
-             }, this.deadTreeChance = 3, this.fallenLogChance = 1, this.outcropChance = Wh.dustFlats, this.height = void 0, this.treeMinDist = 20, this.topsoilBlockType = this.ids["Dry Grass Block"], this.height = new Vh.l([{
-               amplitude: 5,
-               frequency: 1 / 90
-             }, {
-               amplitude: 2,
-               frequency: 1 / 30
-             }], `${kh}DustFlatsHeight`)
-           }
-           heightNoises() {
-             return [this.height]
- ... (11 more removed lines; see GitHub link above)
+ 
+         function bm(mm, xm, Qm, am) {
+           return 36 * (1 === am ? mm : xm) + 2 + Math.floor(32 * gm(mm, xm, Qm ^ ym ^ am))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L499-L538` → after: `L696-L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L696-L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L696-L739) · [Before (L499-L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L499-L538)

```diff
-         class Bb extends qh {
-           constructor(hh, bh, Bh, xh, kh, Oh) {
-             super(hh, bh, Bh, `${xh}ScorchedMesa`, kh, Oh), this.key = "scorchedMesa", this.floraChances = {
-               deadBush: .015,
-               dryCactus: .0012,
-               rock: 8e-4
-             }, this.outcropChance = Wh.scorchedMesa, this.deadTreeChance = 1, this.strataDepth = 90, this.canyonStrength = 1.3, this.height = void 0, this.bandPalette = void 0, this.treeMinDist = 45, this.topsoilBlockType = this.ids["Red Sand"], this.lowsoilBlockType = this.ids[" … [truncated]
-               amplitude: 40,
-               frequency: 1 / 300
-             }, {
-               amplitude: 12,
-               frequency: 1 / 80
-             }], `${xh}ScorchedMesaHeight`);
-             const vh = this.ids;
-             this.bandPalette = [vh["Orange Baked Clay"], vh["Baked Clay"], vh["Orange Baked Clay"], vh["Brown Baked Clay"], vh["Red Baked Clay"], vh["Orange Baked Clay"], vh["Yellow Baked Clay"], vh["Baked Clay"], vh["Light Gray Baked Clay"], vh["Red Baked Clay"], vh["White Baked … [truncated]
-           }
- ... (24 more removed lines; see GitHub link above)
+         var Vm = Qm(66576);
+         const Dm = 160,
+           um = 10,
+           Pm = 3 * (Math.ceil(50 / 6) + 1) + 2 + um,
+           tm = .9238795325112867,
+           Jm = .7071067811865476,
+           Am = .3826834323650898,
+           Zm = [
+             [1, 0],
+             [tm, Am],
+             [Jm, Jm],
+             [Am, tm]
+           ].flatMap((mm => {
+             let [xm, Qm] = mm;
+             return [
+               [xm, Qm],
+ ... (28 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L540-L541` → after: `L741-L762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L741-L762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L741-L762) · [Before (L540-L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L540-L541)

```diff
-           getDryBedBlock(hh, bh, Bh) {
-             return this.ids["Red Sand"]
+         }
+ 
+         function om(mm, xm, Qm, am) {
+           const Xm = km(mm, xm, Qm);
+           if (!Xm || "saltFlats" !== am(Xm.x, Xm.z)) return null;
+           const Om = Xm.radius + um + 2;
+           for (const [nm, gm] of Zm)
+             for (const mm of [Om, Om / 2])
+               if ("saltFlats" !== am(Math.round(Xm.x + nm * mm), Math.round(Xm.z + gm * mm))) return null;
+           return Xm
+         }
+ 
+         function Sm(mm, xm, Qm, am) {
+           const Xm = xm - mm.x,
+             Om = Qm - mm.z,
+             nm = Math.sqrt(Xm * Xm + Om * Om);
+ ... (6 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L544-L558` → after: `L779-L795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L779-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L779-L795) · [Before (L544-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L544-L558)

```diff
-         class xb extends qh {
-           constructor(hh, bh, Bh, xh, kh, Oh) {
-             super(hh, bh, Bh, `${xh}ShatteredHighlands`, kh, Oh), this.key = "shatteredHighlands", this.floraChances = {
-               deadBush: .006,
-               rock: .004
-             }, this.outcropChance = Wh.shatteredHighlands, this.deadTreeChance = 2, this.fallenLogChance = 1, this.strataDepth = 24, this.canyonStrength = .3, this.ridge1 = void 0, this.ridge2 = void 0, this.bumps = void 0, this.treeMinDist = 30, this.topsoilBlockType = this.ids[ … [truncated]
-               amplitude: 60,
-               frequency: 1 / 240
-             }], `${xh}HighlandsRidge1`), this.ridge2 = new Vh.l([{
-               amplitude: 25,
-               frequency: 1 / 110
-             }], `${xh}HighlandsRidge2`), this.bumps = new Vh.l([{
-               amplitude: 6,
-               frequency: .02
-             }], `${xh}HighlandsBumps`)
+ 
+         function Tm(mm, xm, Qm) {
+           const am = mm.radius + um,
+             Xm = xm - mm.x,
+             Om = Qm - mm.z;
+           return Xm * Xm + Om * Om < am * am
+         }
+         const rm = ["White Baked Clay", "Clay", "Sand", "Light Gray Baked Clay", "Clay", "White Baked Clay", "Andesite", "Light Gray Baked Clay", "Stone", "Andesite", "Stone"],
+           dm = ["Chalk", "Sand", "Clay"],
+           sm = -40,
+           Gm = -20,
+           fm = .05;
+         class hm {
+           constructor(mm, xm, Qm, am) {
+             this.source = mm, this.fine = Qm, this.lookAt = am, this.cells = new Map, this.lastCellX = NaN, this.lastCellZ = NaN, this.lastHole = null, this.upperBandIds = void 0, this.bandIds = void 0, this.copperId = void 0, this.clayId = void 0, this.gravelId = void 0;
+             const Xm = mm => xm[mm].id;
+ ... (1 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L560-L561` → after: `L797-L799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L797-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L797-L799) · [Before (L560-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L560-L561)

```diff
-           heightNoises() {
-             return [this.ridge1, this.ridge2, this.bumps]
+           carveGround(mm, xm, Qm) {
+             const am = this.cellHole(mm, xm);
+             return am ? Sm(am, mm, xm, Qm) : null
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L563-L564` → after: `L801-L803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L801-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L801-L803) · [Before (L563-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L563-L564)

```diff
-           getGroundHeight(hh, bh) {
-             return 1.2 * (85 - Math.abs(this.ridge1.getOctaves(hh, bh)) - Math.abs(this.ridge2.getOctaves(hh, bh))) - 25 + this.bumps.getOctaves(hh, bh)
+           taking(mm, xm) {
+             const Qm = this.cellHole(mm, xm);
+             return Qm && Tm(Qm, mm, xm) ? Qm : null
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L566-L568` → after: `L805-L815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L805-L815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L805-L815) · [Before (L566-L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L566-L568)

```diff
-           soilTop(hh, bh, Bh) {
-             const xh = this.noise.fine(hh, Bh);
-             return bh > 58 ? xh > .35 ? this.ids.Gravel : xh < -.4 ? this.ids.Andesite : this.ids.Stone : bh > 36 ? xh > .25 ? this.ids.Gravel : xh < -.45 ? this.ids.Stone : this.ids["Rocky Dirt"] : xh > .3 ? this.ids["Messy Dirt"] : xh < -.5 ? this.ids["Rocky Dirt"] : this.ids[" … [truncated]
+           clearsPrefab(mm, xm, Qm, am, Xm) {
+             const Om = Qm + Pm;
+             for (let nm = Math.floor((mm - Om) / Dm); nm <= Math.floor((mm + Om) / Dm); nm++)
+               for (let gm = Math.floor((xm - Om) / Dm); gm <= Math.floor((xm + Om) / Dm); gm++) {
+                 const Om = this.holeIn(nm, gm);
+                 if (Om && Xm >= Om.floorY - Vm.f && am <= Om.topY + um) {
+                   const am = Om.radius + um + Qm;
+                   if ((Om.x - mm) ** 2 + (Om.z - xm) ** 2 < am * am) return !1
+                 }
+               }
+             return !0
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L570-L572` → after: `L817-L823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L817-L823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L817-L823) · [Before (L570-L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L570-L572)

```diff
-           soilBelow(hh, bh, Bh, xh) {
-             const Vh = this.peakSeam(hh, bh, Bh);
-             return 0 !== Vh ? Vh : bh > 50 ? this.ids.Stone : bh > 34 ? this.ids["Rocky Dirt"] : this.ids.Dirt
+           wallBlock(mm, xm, Qm, am) {
+             const Xm = this.taking(mm, Qm);
+             if (!Xm || am >= Xm.topY) return 0;
+             if (xm === am && xm <= Xm.floorY) return this.fine(mm, Qm) > .2 ? this.clayId : this.gravelId;
+             if (xm >= sm && xm <= Gm && Ym(mm, xm, Qm, 1779033703 ^ this.source.salt) < fm) return this.copperId;
+             const Om = Math.floor((-10 - xm - Math.round(this.fine(mm, Qm))) / 3);
+             return Om < 0 ? this.upperBandIds[-Om % this.upperBandIds.length] : this.bandIds[Math.min(Om, this.bandIds.length - 1)]
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L574-L575` → after: `L825-L826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L825-L826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L825-L826) · [Before (L574-L575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L574-L575)

```diff
-           getStrataBlock(hh, bh, Bh, xh) {
-             return this.peakSeam(hh, bh, Bh)
+           cellHole(mm, xm) {
+             return this.holeIn(Math.floor(mm / Dm), Math.floor(xm / Dm))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L577-L585` → after: `L828-L832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L828-L832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L828-L832) · [Before (L577-L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L577-L585)

```diff
-           peakSeam(hh, bh, Bh) {
-             const xh = function(hh, bh, Bh, xh) {
-               if (bh <= 40 || bh % 3 !== 0) return null;
-               const Vh = 2600822924 ^ xh,
-                 kh = vh(bh, 0, Vh),
-                 Oh = kh < .4 ? "Coal Ore" : kh < .7 ? "Iron Ore" : null;
-               return null === Oh || Zh(hh >> 2, bh, Bh >> 2, Vh) >= .25 ? null : Zh(hh, bh, Bh, Vh) < .65 ? Oh : null
-             }(hh, bh, Bh, this.noise.salt);
-             return xh ? this.ids[xh] : 0
+           holeIn(mm, xm) {
+             if (mm === this.lastCellX && xm === this.lastCellZ) return this.lastHole;
+             const Qm = 65536 * mm + xm;
+             let am = this.cells.get(Qm);
+             return void 0 === am && (this.cells.size >= 4096 && this.cells.clear(), am = om(this.source, mm, xm, this.lookAt), this.cells.set(Qm, am)), this.lastCellX = mm, this.lastCellZ = xm, this.lastHole = am, am
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L588` → after: `L835-L838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L835-L838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L835-L838) · [Before (L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L588)

```diff
-         class Vb extends qh {
+         var Um = Qm(66655),
+           Nm = Qm(66585);
+         const wm = new Set(["rock", "rubble", "dryCactus", "bone"]);
+         class Im {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L590-L604` → after: `L840-L855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L840-L855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L840-L855) · [Before (L590-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L590-L604)

```diff
-             super(hh, bh, Bh, `${kh}RuinFields`, Oh, vh, hb(xh.h.HIGH, 2.25, Eh)), this.key = "ruinFields", this.floraChances = {
-               deadBush: .02,
-               rubble: .008,
-               rock: .001,
-               bone: 3e-4
-             }, this.outcropChance = Wh.ruinFields, this.deadTreeChance = 3, this.fallenLogChance = 2, this.canyonStrength = .45, this.height = void 0, this.treeMinDist = 12, this.topsoilBlockType = this.ids["Overgrown Dry Grass Block"], this.height = new Vh.l([{
-               amplitude: 3,
-               frequency: 1 / 80
-             }, {
-               amplitude: 1.5,
-               frequency: .04
-             }], `${kh}RuinFieldsHeight`)
-           }
-           heightNoises() {
-             return [this.height]
+             this.vy = xm, this.chances = Xm, this.mound = Om, this.ids = void 0, this.salt = void 0, this.sinkholes = void 0, this.salt = Qm.salt ^ nm(am), this.sinkholes = Qm.sinkholes;
+             const gm = xm => mm[xm].id;
+             this.ids = {
+               deadBush: gm("Dead Bush"),
+               rock1: gm("Andesite"),
+               rock2: gm("Stone"),
+               rock3: gm("Messy Stone"),
+               rubble1: gm("Mossy Messy Stone"),
+               rubble2: gm("Cracked Stone Bricks"),
+               rubble3: gm("Messy Stone"),
+               dryCactus: gm("Dry Fat Cactus"),
+               bone: gm("Bone Block"),
+               grass: gm("Grass"),
+               tallGrass: gm("Tall Grass"),
+               tallGrassTop: gm("Tall Grass|Top")
+             }
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L606-L607` → after: `L857-L869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L857-L869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L857-L869) · [Before (L606-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L606-L607)

```diff
-           getGroundHeight(hh, bh) {
-             return -3 + this.height.getOctaves(hh, bh)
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

#### 47. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L609-L611` → after: `L871-L879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L871-L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L871-L879) · [Before (L609-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L609-L611)

```diff
-           soilTop(hh, bh, Bh) {
-             const xh = vh(hh, Bh, 461845907 ^ this.noise.salt);
-             return xh < .05 ? this.ids["Mossy Messy Stone"] : xh < .08 ? this.ids["Messy Stone"] : xh < .09 ? this.ids["Cracked Stone Bricks"] : this.noise.fine(hh, Bh) > -.1 ? this.ids["Overgrown Dry Grass Block"] : this.ids["Dry Grass Block"]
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

#### 48. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L614` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L882) · [Before (L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L614)

```diff
-         class kb extends qh {
+         class Em extends Um.h {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L616-L625` → after: `L884-L887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L884-L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L884-L887) · [Before (L616-L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L616-L625)

```diff
-             super(hh, bh, Bh, `${xh}SaltFlats`, kh, Oh), this.key = "saltFlats", this.floraChances = {
-               deadBush: .002,
-               bone: 6e-4
-             }, this.outcropChance = Wh.saltFlats, this.canyonStrength = 0, this.strataDepth = 6, this.height = void 0, this.treeMinDist = null, this.topsoilBlockType = this.ids.Chalk, this.lowsoilBlockType = this.ids.Sand, this.height = new Vh.l([{
-               amplitude: 1.5,
-               frequency: 1 / 120
-             }, {
-               amplitude: .6,
-               frequency: .05
-             }], `${xh}SaltFlatsHeight`)
+             super(mm, xm, Qm, am, Xm, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null), this.noise = Om, this.key = void 0, this.grassChance = 0, this.tallGrassChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.mapleTreeCh … [truncated]
+             const nm = {};
+             for (const gm of ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange B … [truncated]
+             this.ids = nm, this.lowsoilBlockType = nm.Dirt
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L627-L635` → after: `L889-L892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L889-L892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L889-L892) · [Before (L627-L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L627-L635)

```diff
-           heightNoises() {
-             return [this.height]
-           }
-           getGroundHeight(hh, bh) {
-             return -8 + this.height.getOctaves(hh, bh)
-           }
-           soilTop(hh, bh, Bh) {
-             const xh = this.noise.patch(hh, Bh);
-             return xh > .5 ? this.ids.Sand : xh < -.55 ? this.ids.Clay : this.ids.Chalk
+           init() {
+             super.init();
+             const mm = new Im(this.blockMetadata, this.vy, this.noise, this.seed, this.floraChances, ((mm, xm) => this.mound(mm, xm)));
+             this.floraGenerator = mm, this.floraSalt = mm.salt
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L637-L638` → after: `L894-L903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L894-L903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L894-L903) · [Before (L637-L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L637-L638)

```diff
-           soilBelow(hh, bh, Bh, xh) {
-             return bh >= xh - 2 ? this.ids.Sand : this.ids.Clay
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

#### 52. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L640-L641` → after: `L905-L907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L905-L907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L905-L907) · [Before (L640-L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L640-L641)

```diff
-           getStrataBlock(hh, bh, Bh, xh) {
-             return this.noise.sinkholes.wallBlock(hh, bh, Bh, xh)
+           getHeightmapVal(mm, xm) {
+             const Qm = this.getGroundHeight(mm, xm);
+             return this.canyonStrength > 0 ? Qm - this.canyonStrength * this.canyonDepth * this.noise.canyonDepth(mm, xm) : Qm
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L643-L656` → after: `L909-L910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L909-L910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L909-L910) · [Before (L643-L656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L643-L656)

```diff
-         }
-         class Ob extends qh {
-           constructor(hh, bh, Bh, xh, kh, Oh) {
-             super(hh, bh, Bh, `${xh}SurvivorGrove`, kh, Oh), this.key = "survivorGrove", this.floraChances = {
-               grass: .12,
-               tallGrass: .015,
-               deadBush: .004
-             }, this.mapleTreeChance = 6, this.deadTreeChance = 1, this.canyonStrength = .3, this.outcropChance = Wh.survivorGrove, this.height = void 0, this.treeMinDist = 9, this.topsoilBlockType = this.ids["Grass Block"], this.height = new Vh.l([{
-               amplitude: 4,
-               frequency: 1 / 70
-             }, {
-               amplitude: 2,
-               frequency: 1 / 30
-             }], `${xh}SurvivorGroveHeight`)
+           carveGround(mm, xm, Qm) {
+             return this.noise.sinkholes.carveGround(mm, xm, Qm)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L658-L659` → after: `L912-L913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L912-L913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L912-L913) · [Before (L658-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L658-L659)

```diff
-           heightNoises() {
-             return [this.height]
+           allowsPrefab(mm, xm, Qm, am, Xm) {
+             return this.noise.sinkholes.clearsPrefab(mm, xm, Qm, am, Xm)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L661-L662` → after: `L915-L919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L915-L919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L915-L919) · [Before (L661-L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L661-L662)

```diff
-           getGroundHeight(hh, bh) {
-             return -3 + this.height.getOctaves(hh, bh)
+           getTopsoilBlock(mm, xm, Qm) {
+             const am = this.noise.sinkholes.wallBlock(mm, xm, Qm, xm);
+             return am || (this.outcropDistance(mm, Qm) <= 2 ? function(mm, xm, Qm, am) {
+               return Ym(mm, xm, Qm, am ^ ym) < .85
+             }(mm, xm, Qm, this.noise.salt) ? this.ids["Copper Ore"] : this.ids.Andesite : this.soilTop(mm, xm, Qm))
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L665` → after: `L922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L922) · [Before (L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L665)

```diff
-             return this.noise.fine(hh, Bh) < -.6 ? this.ids["Dry Grass Block"] : this.ids["Grass Block"]
+             return this.topsoilBlockType
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L667-L668` → after: `L924-L926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L924-L926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L924-L926) · [Before (L667-L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L667-L668)

```diff
-           getDryBedBlock(hh, bh, Bh) {
-             return this.ids.Dirt
+           getLowsoilBlockType(mm, xm, Qm, am) {
+             const Xm = this.noise.sinkholes.wallBlock(mm, xm, Qm, am);
+             return Xm || (xm >= am - 2 && this.outcropDistance(mm, Qm) <= 1 ? this.ids["Copper Ore"] : this.soilBelow(mm, xm, Qm, am))
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L670-L696` → after: `L928-L929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L928-L929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L928-L929) · [Before (L670-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L670-L696)

```diff
-         }
-         const vb = {
-           buildBiomes: function(hh) {
-             let {
-               KW: bh,
-               blockMetadata: Bh,
-               worldGenerator: xh,
-               seed: Vh,
-               biomeOpts: Oh,
-               biomeAt: vh
-             } = hh;
-             const Zh = [bh, Bh, xh, Vh, Oh, new Dh(Vh, Bh, vh)],
-               nh = {
-                 dustFlats: new bb(...Zh),
-                 scorchedMesa: new Bb(...Zh),
-                 shatteredHighlands: new xb(...Zh),
- ... (11 more removed lines; see GitHub link above)
+           soilBelow(mm, xm, Qm, am) {
+             return this.copperSeam(mm, xm, Qm) || this.lowsoilBlockType
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L698-L713` → after: `L931-L937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L931-L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L931-L937) · [Before (L698-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L698-L713)

```diff
-         }
-       },
-       384: (hh, bh, Bh) => {
-         Bh.d(bh, {
-           b: () => xh
-         });
-         class xh {
-           constructor(hh, bh) {
-             this.keyToValueTable = hh, this.valueToKeyTable = void 0;
-             const Bh = {};
-             for (const xh in this.keyToValueTable) {
-               const hh = this.keyToValueTable[xh];
-               if (void 0 !== Bh[hh]) throw new Error(`Duplicate value found in bi-directional table: ${String(hh)}`);
-               Bh[hh] = "string" === bh ? xh : Number(xh)
-             }
-             this.valueToKeyTable = Bh
+           outcropDistance(mm, xm) {
+             const Qm = function(mm, xm, Qm, am) {
+               const Xm = Math.floor(mm / 36),
+                 Om = Math.floor(xm / 36);
+               return Fm(Xm, Om, Qm) >= am ? 1 / 0 : Math.abs(mm - bm(Xm, Om, Qm, 1)) + Math.abs(xm - bm(Xm, Om, Qm, 2))
+             }(mm, xm, this.noise.salt, this.outcropChance);
+             return Qm <= 2 && this.noise.sinkholes.taking(mm, xm) ? 1 / 0 : Qm
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L715-L716` → after: `L939-L946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L939-L946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L939-L946) · [Before (L715-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L715-L716)

```diff
-           get(hh) {
-             return this.keyToValueTable[hh]
+           mound(mm, xm) {
+             const Qm = function(mm, xm, Qm, am) {
+               return 0 === am || 1 === am && gm(mm, xm, Qm ^ ym ^ 3) < .5 ? 2 - am : 0
+             }(mm, xm, this.noise.salt, this.outcropDistance(mm, xm));
+             return Qm > 0 ? {
+               block: this.ids["Copper Ore"],
+               height: Qm
+             } : null
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L718-L722` → after: `L948-L954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L948-L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L948-L954) · [Before (L718-L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L718-L722)

```diff
-           entries() {
-             return Object.keys(this.keyToValueTable).map((hh => {
-               const bh = this.keyToValueTable[hh];
-               return [this.valueToKeyTable[bh], bh]
-             }))
+           copperSeam(mm, xm, Qm) {
+             return function(mm, xm, Qm, am, Xm) {
+               const Om = 1013904242 ^ am;
+               if ((7 & xm) !== (7 & Om) || Ym(mm >> 3, xm, Qm >> 3, Om) >= .5) return !1;
+               const nm = Xm(mm, Qm);
+               return nm > .05 && nm < .95 && Ym(mm, xm, Qm, Om) < .75
+             }(mm, xm, Qm, this.noise.salt, ((mm, xm) => this.noise.canyonDepth(mm, xm))) ? this.ids["Copper Ore"] : 0
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L724-L725` → after: `L956-L958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L956-L958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L956-L958) · [Before (L724-L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L724-L725)

```diff
-           reverseGet(hh) {
-             return this.valueToKeyTable[hh]
+           getDryBedBlock(mm, xm, Qm) {
+             const am = this.noise.patch(mm + 900, Qm);
+             return am > .45 ? this.ids.Sand : am < -.6 ? this.ids.Clay : this.ids.Gravel
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L728-L759` → after: `L961-L964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L961-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L961-L964) · [Before (L728-L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L728-L759)

```diff
-       },
-       66935: (hh, bh, Bh) => {
-         Bh.d(bh, {
-           d: () => Vh
-         });
-         var xh = Bh(66939);
-         class Vh {
-           constructor(hh, bh, Bh, Vh) {
-             let kh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new xh.c,
-               Oh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {
-                 x: 0,
-                 y: 0,
-                 z: 0
-               },
-               vh = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
-               Zh = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
- ... (16 more removed lines; see GitHub link above)
+         var Bm = Qm(66686);
+ 
+         function pm(mm) {
+           return mm < 0 ? 0 : mm > 1 ? 1 : mm
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L767-L776` → after: `L967-L1006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L967-L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L967-L1006) · [Before (L767-L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L767-L776)

```diff
-           constructor() {
-             this.storage = new Map, this.zeroStorage = new Map, this.mutationCountMask = 2147483647, this.mutationCount = 0, this.itemCount = 0, this.hasBoxes = !1
-           }
-           set(hh, bh, Bh, xh) {
-             this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
-             const Vh = 1023 & hh | (1023 & bh) << 10 | (1023 & Bh) << 20;
-             let kh = xh;
-             if (Zh(hh) && Zh(bh) && Zh(Bh) || (kh = new Rh(hh, bh, Bh, xh), this.hasBoxes = !0), Math.abs(hh) < 512 && Math.abs(bh) < 512 && Math.abs(Bh) < 512) {
-               const hh = this.unbox(this.zeroStorage.get(Vh));
-               return this.zeroStorage.has(Vh) || this.itemCount++, this.zeroStorage.set(Vh, kh), hh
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

#### 65. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L799-L804` → after: `L1009-L1018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1009-L1018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1009-L1018) · [Before (L799-L804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L799-L804)

```diff
-           removeBy(hh) {
-             for (const {
-                 x: bh,
-                 y: Bh,
-                 z: xh,
-                 val: Vh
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

#### 66. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L810-L874` → after: `L1023-L1024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1023-L1024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1023-L1024) · [Before (L810-L874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L810-L874)

```diff
-           unbox(hh) {
-             return this.hasBoxes && oh(hh) ? hh.val : hh
-           }* iterate(hh) {
-             let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Th;
-             const Bh = this.mutationCount;
-             for (const xh of bh(this.zeroStorage)) {
-               if (!this.zeroStorage.has(xh)) continue;
-               const bh = this.zeroStorage.get(xh);
-               if (this.hasBoxes && oh(bh) ? yield {
-                   x: bh.x,
-                   y: bh.y,
-                   z: bh.z,
-                   val: bh.val
-                 } : yield {
-                   x: Vh(xh),
-                   y: kh(xh),
- ... (49 more removed lines; see GitHub link above)
+           patch(mm, xm) {
+             return this.patchNoise.getOctaves(mm, xm)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L876-L879` → after: `L1026-L1027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1026-L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1026-L1027) · [Before (L876-L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L876-L879)

```diff
-           getNumItemsVerySlowly() {
-             let hh = 0;
-             for (const bh of this.storage.values()) hh += bh.size;
-             return hh += this.zeroStorage.size, hh
+           fine(mm, xm) {
+             return this.fineNoise.getOctaves(mm, xm)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L884-L888` → after: `L1037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1037) · [Before (L884-L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L884-L888)

```diff
-           return hh << 22 >> 22
-         }
- 
-         function kh(hh) {
-           return hh << 12 >> 22
+           return Uint8Array.from(atob(mm), (mm => mm.charCodeAt(0)))
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L891-L892` → after: `L1041-L1053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1041-L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1041-L1053) · [Before (L891-L892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L891-L892)

```diff
-         function Oh(hh) {
-           return hh << 2 >> 22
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

#### 70. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L896-L918` → after: `L1107-L1113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1107-L1113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1107-L1113) · [Before (L896-L918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L896-L918)

```diff
-           return ((hh >> Bh & 1023) << 10 | bh >> Bh & 1023) << 12 >> 12
-         }
- 
-         function Zh(hh) {
-           return hh << 12 >> 12 === hh && (0 !== hh || 1 / hh > 0)
-         }
-         class Rh {
-           constructor(hh, bh, Bh, xh) {
-             this.x = hh, this.y = bh, this.z = Bh, this.val = xh, nh.add(this)
-           }
-         }
-         const nh = new WeakSet;
- 
-         function oh(hh) {
-           return "object" === typeof hh && null !== hh && nh.has(hh)
-         }
- ... (7 more removed lines; see GitHub link above)
+           return (0, Um.$)(mm, [{
+             prefab: mx,
+             frequency: Qm
+           }, ...Um.e.map((mm => ({
+             prefab: mm,
+             frequency: xm
+           })))])
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L920-L922` → after: `L1115-L1127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1115-L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1115-L1127) · [Before (L920-L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L920-L922)

```diff
-         class Hh extends Error {
-           constructor() {
-             super(`${xh.name} has been mutated during iteration`)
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

#### 72. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L924-L938` → after: `L1129-L1130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1129-L1130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1129-L1130) · [Before (L924-L938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L924-L938)

```diff
-         }
-       },
-       66907: (hh, bh, Bh) => {
-         Bh.d(bh, {
-           b: () => xh,
-           f: () => Oh
-         });
-         class xh {
-           constructor(hh, bh, Bh) {
-             var xh;
-             this.name = hh, this.max = bh, this.mD = Bh, this.head = new vh(0, null, null), this.size = 0, this.epoch = 0, this.epochStartMs = Date.now(), this.hits = 0, this.misses = 0;
-             const Vh = setInterval((() => {
-               this.dropIdleEntriesIfDue(Date.now())
-             }), Bh);
-             null === (xh = Vh.unref) || void 0 === xh || xh.call(Vh)
+           heightNoises() {
+             return [this.height]
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L940-L941` → after: `L1132-L1133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1132-L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1132-L1133) · [Before (L940-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L940-L941)

```diff
-           setMax(hh) {
-             for (this.max = hh; this.size > hh;) this.drop(this.head.prev)
+           getGroundHeight(mm, xm) {
+             return -2 + this.height.getOctaves(mm, xm)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L943-L944` → after: `L1135-L1140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1135-L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1135-L1140) · [Before (L943-L944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L943-L944)

```diff
-           partition() {
-             return new Vh(this)
+           soilTop(mm, xm, Qm) {
+             const am = this.noise.patch(mm, Qm);
+             if (am > .45) return this.ids.Gravel;
+             if (am < -.55) return this.ids.Sand;
+             const Xm = this.noise.fine(mm, Qm);
+             return Xm > .3 ? this.ids["Messy Dirt"] : Xm < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L946-L953` → after: `L1142-L1157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1142-L1157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1142-L1157) · [Before (L946-L953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L946-L953)

```diff
-           stats() {
-             return {
-               name: this.name,
-               size: this.size,
-               max: this.max,
-               hits: this.hits,
-               misses: this.misses
-             }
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

#### 76. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L955-L957` → after: `L1159-L1160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1159-L1160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1159-L1160) · [Before (L955-L957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L955-L957)

```diff
-           recordLookup(hh) {
-             if (void 0 !== hh) return this.hits++, hh.epoch = this.epoch, this.head.next !== hh && (Zh(hh), this.linkFirst(hh)), hh.value;
-             this.misses++
+           heightNoises() {
+             return [this.height]
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L959-L960` → after: `L1162-L1167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1162-L1167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1162-L1167) · [Before (L959-L960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L959-L960)

```diff
-           add(hh) {
-             this.dropIdleEntriesIfDue(Date.now()), hh.epoch = this.epoch, this.linkFirst(hh), this.size++, this.size > this.max && this.drop(this.head.prev)
+           getGroundHeight(mm, xm) {
+             const Qm = this.height.getOctaves(mm, xm) + 8;
+             if (Qm <= 6) return .6 * Qm;
+             const am = (Qm - 6) / 9,
+               Xm = Math.floor(am);
+             return 3.6 + 9 * (Xm + pm((am - Xm - .7) / .3)) * 1.5
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L962-L963` → after: `L1169-L1170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1169-L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1169-L1170) · [Before (L962-L963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L962-L963)

```diff
-           replace(hh, bh) {
-             Zh(hh), this.size--, this.add(bh)
+           soilTop(mm, xm, Qm) {
+             return xm >= 12 ? this.ids["Red Sand"] : this.noise.fine(mm, Qm) > .45 ? this.ids["Messy Dirt"] : this.ids["Red Sand"]
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L965-L966` → after: `L1172-L1173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1172-L1173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1172-L1173) · [Before (L965-L966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L965-L966)

```diff
-           dropIdleEntriesIfDue(hh) {
-             hh - this.epochStartMs >= this.mD && (this.dropEntriesIdleSince(this.epoch - 1), this.epoch++, this.epochStartMs = hh)
+           soilBelow(mm, xm, Qm, am) {
+             return xm >= am - 1 ? this.ids["Red Sand"] : this.getStrataBlock(mm, xm, Qm, am) || this.lowsoilBlockType
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L968-L969` → after: `L1175-L1182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1175-L1182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1175-L1182) · [Before (L968-L969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L968-L969)

```diff
-           dropEntriesIdleSince(hh) {
-             for (; this.size > 0 && this.head.prev.epoch < hh;) this.drop(this.head.prev)
+           getStrataBlock(mm, xm, Qm, am) {
+             if (xm < -8) return 0;
+             const Xm = this.noise.patch(.25 * mm, .25 * Qm),
+               Om = Math.floor((xm + 4 * Xm) / 3);
+             return function(mm, xm, Qm, am, Xm, Om, nm) {
+               const cm = 1541459225 ^ am;
+               return Xm > .15 && xm >= nm - 16 && gm(Om, 1, cm) < .25 && Ym(mm, xm, Qm, cm) < .06
+             }(mm, xm, Qm, this.noise.salt, Xm, Om, am) ? this.ids["Gold Ore"] : this.bandPalette[Math.floor(gm(Om, 0, this.noise.salt) * this.bandPalette.length)]
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L971-L972` → after: `L1184-L1185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1184-L1185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1184-L1185) · [Before (L971-L972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L971-L972)

```diff
-           drop(hh) {
-             Zh(hh), hh.entries.delete(hh.key), this.size--
+           getDryBedBlock(mm, xm, Qm) {
+             return this.ids["Red Sand"]
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L974-L976` → after: `L1187-L1229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1187-L1229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1187-L1229) · [Before (L974-L976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L974-L976)

```diff
-           linkFirst(hh) {
-             const bh = this.head.next;
-             hh.prev = this.head, hh.next = bh, bh.prev = hh, this.head.next = hh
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
+ ... (27 more added lines; see GitHub link above)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L979-L981` → after: `L1232-L1245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1232-L1245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1232-L1245) · [Before (L979-L981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L979-L981)

```diff
-         class Vh {
-           constructor(hh) {
-             this.partitioner = hh, this.entries = new Map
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

#### 84. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L983-L984` → after: `L1247-L1248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1247-L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1247-L1248) · [Before (L983-L984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L983-L984)

```diff
-           get(hh, bh) {
-             return this.partitioner.recordLookup(this.entries.get(Oh(hh, bh)))
+           heightNoises() {
+             return [this.height]
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L986-L990` → after: `L1250-L1255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1250-L1255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1250-L1255) · [Before (L986-L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L986-L990)

```diff
-           set(hh, bh, Bh) {
-             const xh = Oh(hh, bh),
-               Vh = new vh(xh, Bh, this.entries),
-               kh = this.entries.get(xh);
-             this.entries.set(xh, Vh), void 0 === kh ? this.partitioner.add(Vh) : this.partitioner.replace(kh, Vh)
+           getGroundHeight(mm, xm) {
+             return -3 + this.height.getOctaves(mm, xm)
+           }
+           soilTop(mm, xm, Qm) {
+             const am = gm(mm, Qm, 461845907 ^ this.noise.salt);
+             return am < .05 ? this.ids["Mossy Messy Stone"] : am < .08 ? this.ids["Messy Stone"] : am < .09 ? this.ids["Cracked Stone Bricks"] : this.noise.fine(mm, Qm) > -.1 ? this.ids["Overgrown Dry Grass Block"] : this.ids["Dry Grass Block"]
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L993-L996` → after: `L1258-L1286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1258-L1286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1258-L1286) · [Before (L993-L996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L993-L996)

```diff
-         const kh = 2 ** 25;
- 
-         function Oh(hh, bh) {
-           return hh > -kh && hh < kh && bh > -kh && bh < kh ? hh * (2 * kh) + bh : `${hh}|${bh}`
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

#### 87. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L998-L1000` → after: `L1288-L1312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1288-L1312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1288-L1312) · [Before (L998-L1000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L998-L1000)

```diff
-         class vh {
-           constructor(hh, bh, Bh) {
-             this.key = hh, this.value = bh, this.entries = Bh, this.prev = this, this.next = this, this.epoch = 0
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

#### 88. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1003-L1005` → after: `L1315-L1341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1315-L1341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1315-L1341) · [Before (L1003-L1005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1003-L1005)

```diff
- 
-         function Zh(hh) {
-           hh.prev.next = hh.next, hh.next.prev = hh.prev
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

#### 89. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1008-L1014` → after: `L1344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1344) · [Before (L1008-L1014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1008-L1014)

```diff
-       66946: (hh, bh, Bh) => {
-         function xh(hh) {
-           const bh = atob(hh),
-             Bh = new Uint8Array(bh.length);
-           for (let xh = 0; xh < bh.length; xh++) Bh[xh] = bh.charCodeAt(xh);
-           return Bh
-         }
+       422: (mm, xm, Qm) => {
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1016-L1017` → after: `L1346-L1371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1346-L1371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1346-L1371) · [Before (L1016-L1017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1016-L1017)

```diff
-           c: () => xh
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

#### 91. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1019` → after: `L1373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1373) · [Before (L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1019)

```diff
-       66909: (hh, bh, Bh) => {
+       66666: (mm, xm, Qm) => {
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1021-L1045` → after: `L1375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1375) · [Before (L1021-L1045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1021-L1045)

```diff
-           b: () => Dh,
-           c: () => Qh,
-           d: () => dh,
-           e: () => yh,
-           g: () => Ph,
-           i: () => Eh,
-           j: () => Ih,
-           l: () => qh,
-           n: () => Mh,
-           p: () => Ah,
-           r: () => jh,
-           t: () => Jh,
-           w: () => Fh,
-           y: () => Sh,
-           z: () => ch,
-           A: () => eh,
- ... (9 more removed lines; see GitHub link above)
+           e: () => Xm
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1047-L1060` → after: `L1377-L1402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1377-L1402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1377-L1402) · [Before (L1047-L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1047-L1060)

```diff
-         var xh = Bh(66848),
-           Vh = Bh(419),
-           kh = Bh(66918),
-           Oh = Bh(66926),
-           vh = Bh(66935),
-           Zh = Bh(66939),
-           Rh = Bh(66946);
- 
-         function nh(hh, bh, Bh) {
-           const xh = new Zh.c;
-           for (const kh of Bh) {
-             const hh = xh.get(kh.chunkX, kh.chunkY, kh.chunkZ);
-             if (!(0, Vh.K)(hh)) throw new Error(`Duplicate chunk at ${kh.chunkX}, ${kh.chunkY}, ${kh.chunkZ}`);
-             xh.set(kh.chunkX, kh.chunkY, kh.chunkZ, kh.rle)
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

#### 94. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1068-L1271` → after: `L1405-L1412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1405-L1412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1405-L1412) · [Before (L1068-L1271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1068-L1271)

```diff
-         const oh = {
-           treeJungleLarge1: nh("treeJungleLarge1", {
-             x: 31,
-             y: 33,
-             z: 31
-           }, [{
-             chunkX: 0,
-             chunkY: 0,
-             chunkZ: 0,
-             rle: (0, Rh.c)("8BsAAtMBHgAB0wG/BwAB0wEeAAXTARsABdMBoAYAAeAPHwAB4A8fAAHgDx8AAeAPGwAB0wEDAAHgDxsABtMBGQAH0wEZAAbTAdsCAAPTAR0ABNMBGwAF0wGcBAAH0wEYAArTARcAAdMBAwAE0wH4AQAB4A8fAAHgDx8AAeAPAtMBHAAF0wEaAAjTARkAB9MBHQAC0wE6AAEYoQMABNMBAgAB0wEYAAnTARYACtMBFwAC0wEEAALTAbYBAAHg … [truncated]
-           }, {
-             chunkX: 0,
-             chunkY: 1,
-             chunkZ: 0,
-             rle: (0, Rh.c)("gIACAA==")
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

#### 95. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1273-L1480` → after: `L1414-L1537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1414-L1537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1414-L1537) · [Before (L1273-L1480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1273-L1480)

```diff
-           return new vh.d(hh, {
-             x: 0,
-             y: 0,
-             z: 0
-           }, bh, xh)
-         }
-         const Th = {
-           rockJungleLarge1: Wh("rockJungleLarge1", {
-             x: 30,
-             y: 19,
-             z: 30
-           }, [{
-             chunkX: 0,
-             chunkY: 0,
-             chunkZ: 0,
-             rle: (0, Rh.c)("xgEAAWcDAAFnGwAFZwwAAWcDAAFnCwADZwMAAWcDAAFnBQAFZwcAAWcDAAFnBQAFZwYAA2cIAAVnBgADZxMAA2fhBgABZxcAAWcDAAFnAQAFZw4AAWcGAAVnAQAFZwQAAWcHAAVnBQADZwEAAWcBAANnAQABZwEABWcFAAVnBwAJZwEABWcGAANnCAAIZwMAA2cTAANnLAAD7QPNBAAXHAkABRwBAhEcCQABAgQcAQIPHAICCQACAgEcAgIB … [truncated]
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

#### 96. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1483-L1487` → after: `L1540-L1548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1540-L1548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1540-L1548) · [Before (L1483-L1487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1483-L1487)

```diff
-           const xh = new Zh.c;
-           for (const kh of Bh) {
-             const hh = xh.get(kh.chunkX, kh.chunkY, kh.chunkZ);
-             if (!(0, Vh.K)(hh)) throw new Error(`Duplicate chunk at ${kh.chunkX}, ${kh.chunkY}, ${kh.chunkZ}`);
-             xh.set(kh.chunkX, kh.chunkY, kh.chunkZ, kh.rle)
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

#### 97. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1495-L1544` → after: `L1551-L1716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1551-L1716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1551-L1716) · [Before (L1495-L1544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1495-L1544)

```diff
-         const th = {
-           ruinSnowLarge1: Hh("ruinSnowLarge1", {
-             x: 37,
-             y: 40,
-             z: 38
-           }, [{
-             chunkX: 0,
-             chunkY: 0,
-             chunkZ: 0,
-             rle: (0, Rh.c)("UgADIhwABSIbAAUiGwABIgH6CQEiAfoJASI7AAEiAQABIgEAASIaAAciGAAJIhYACyIVAAsiFQAKIhYACiIXAAMiAQABIgEAAyIXAAMiAwADIhYABCIDAAMiEwAIIgEAByIQABEiDwARIg8ABd0MByIF3QwVAAUiGwAFIhoAByIZAAgiFgANIg8AEyINABMiDQAB3QwRIgHdDA4AAd0MECIQAAHdDA8iEQAB3QwNIgHdDBYAAyIHAAPdDBIA … [truncated]
-           }, {
-             chunkX: 0,
-             chunkY: 0,
-             chunkZ: 1,
-             rle: (0, Rh.c)("gBAAAd0M/wcAAR0B3QweAAEdHwAB+gm/BwABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAdUMAd0MHAACHAEdHQAB1QwBHQHdDB0AAh0eAALdDP4GAAMcAR0cAAIcAh0cAAIcAR0B3QwcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0M/wQAASIfAAEiHwABIh8AASIfAAEiHwABIh8ABBwBHRsABBwB3QwbAAMcAR0cAAIc … [truncated]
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

#### 98. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1549-L1554` → after: `L1721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1721) · [Before (L1549-L1554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1549-L1554)

```diff
-             rle: (0, Rh.c)("AgAFHBsABRwbAAUcGwABHQMcAdUMGwAB1QwDHAEdGwAB3QwDHAHdDBwAAxwdAAMcHQADHB0AAxwdAAMcHQABHQEcAR0dAAEdARwBHR0AAd0MAdUMAd0MHgABHR8AAd0MnAQABxwDAAH6CQYcAR0OAAccBAABHAEdBBwB1QwOAAccBAABHQHVDAQcAd0MDgABHQUcAR0EAAHVDAHdDAHVDAIcAR0PAAEdBRwBHQQAAd0MAQABHQIcAR0PAAHd … [truncated]
-           }, {
-             chunkX: 0,
-             chunkY: 0,
-             chunkZ: 1,
-             rle: (0, Rh.c)("gEgAARwfAAHVDB8AAR0fAAHdDJ8HAAIcHgACHB4AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BAACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwAB … [truncated]
+             rle: (0, cm.b)("8BsAAtMBHgAB0wG/BwAB0wEeAAXTARsABdMBoAYAAeAPHwAB4A8fAAHgDx8AAeAPGwAB0wEDAAHgDxsABtMBGQAH0wEZAAbTAdsCAAPTAR0ABNMBGwAF0wGcBAAH0wEYAArTARcAAdMBAwAE0wH4AQAB4A8fAAHgDx8AAeAPAtMBHAAF0wEaAAjTARkAB9MBHQAC0wE6AAEYoQMABNMBAgAB0wEYAAnTARYACtMBFwAC0wEEAALTAbYBAAHg … [truncated]
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1559-L1560` → after: `L1726-L1732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1726-L1732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1726-L1732) · [Before (L1559-L1560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1559-L1560)

```diff
-             rle: (0, Rh.c)("hBAAAR0fAAHVDB8AAd0MvgcAAR0BHAEdHQAB+gkBHAEdHgABHQHdDB4AAR0fAAH6Cf8GAAHdDIQwAAYiAd0MGQAC3QwEIhwABN0MtwcABiIDAAEiAt0MFAAC3QwHIgHdDBgAAt0MBSIbAAXdDJYHAAMiCQAC3QwSAAUiGwAB3QwKIhYAAt0MCCIYAAjdDPMGAAQiCwACIg8AAd0MBCIKAALdDBAACCIYAALdDAoiFgAC3QwIIhgACN0M0gYA … [truncated]
-           }, {
+             rle: (0, cm.b)("gIACAA==")
+           }]),
+           treeJungleLarge2: Km("treeJungleLarge2", {
+             x: 28,
+             y: 35,
+             z: 26
+           }, [{
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1569-L1574` → after: `L1736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1736) · [Before (L1569-L1574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1569-L1574)

```diff
-             rle: (0, Rh.c)("BQABHQccAd0MAfoJAQALHAHdDAkAAd0MBxwDAAHVDAkcAR0LAAccAwABHQkcAdUMCwAHHAMAAd0MCRwB3QwLAAccBAAJHAwABxwEAAgcAR0MAAccBAAIHAHVDAwABxwEAAgcAd0MDAAHHAQAAR0HHA0ABxwEAAHVDAccDQAB1QwGHAQAAd0MBxwNAAEdBRwBHQUABxwNAAHdDAUcAR0FAAccDgAFHAHdDAUABhwBHQ4ABRwGAAHVDAUcAdUM … [truncated]
-           }, {
-             chunkX: 1,
-             chunkY: 0,
-             chunkZ: 1,
-             rle: (0, Rh.c)("gIACAA==")
+             rle: (0, cm.b)("lAQAAdMBHAAB0wEBAAPTARoABtMB2QIAA9MBHQAG0wGTAwAB0wEeAALTAR4AAtMBKAAB4A8bAAHTAQMAAeAPBQAB0wEVAAXTAQQAAtMBFQAC0wEBAAbTARoABtMB2QIABNMBGwAI0wEaAALTAQIAAdMB0QIAAtMBHQAG0wEaAAbTARsABNMBYwAE0wEFAALTARUACtMBFgAK0wEWAAnTAbcCAArTARYACtMBFwAH0wHQAgAB0wEDAAHTARoA … [truncated]
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1576` → after: `L1738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1738) · [Before (L1576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1576)

```diff
-             chunkX: 1,
+             chunkX: 0,
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1579-L1584` → after: `L1741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1741) · [Before (L1579-L1584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1579-L1584)

```diff
-             rle: (0, Rh.c)("iQgAAd0MAR0fAAEdHwAB3Qy19wEA")
-           }, {
-             chunkX: 1,
-             chunkY: 1,
-             chunkZ: 1,
-             rle: (0, Rh.c)("gIACAA==")
+             rle: (0, cm.b)("gIACAA==")
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1586-L1589` → after: `L1743-L1746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1743-L1746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1743-L1746) · [Before (L1586-L1589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1586-L1589)

```diff
-           ruinSnowMedium1: Hh("ruinSnowMedium1", {
-             x: 13,
-             y: 19,
-             z: 29
+           treeMapleLarge1: Km("treeMapleLarge1", {
+             x: 24,
+             y: 27,
+             z: 24
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1594` → after: `L1751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1751) · [Before (L1594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1594)

```diff
-             rle: (0, Rh.c)("AQAB3QwGHQHdDAEdAdUMAx0B3QwBAAXdDAMdBd0MBQAB3QwEHQHdDAEAAd0MAtUMAR0B3QwHAAHdDAEdAd0MCwAB3QwBHQHVDAH6CQMAAR0B+gkB3QwJAAHdDA0AAfoJAd0MBAAB+gmWBwAB3QwBHQHVDAEdBRwBHQHVDAQdAdUMBB0FHAHdDAH6CQHdDAUAAh0C1QwFHQHVDAMdA9UMCB0IAAHVDAEdAdUMAh0B1QwKHQPdDAHVDAIdAdUM … [truncated]
+             rle: (0, cm.b)("7wMAAdIBGAAB0gEBAAHSAQQAAtIBFQAB0gECAAHSAQMAAdIBAQAB0gEBAAHSARoAAdIBuwYAAdIBHgAC0gEdAAHSAQEAAtIBHQAC0gEFAAHSAQEAAtIBGwAB0gEBAATSARQAAdIBHgAB0gECAAHSAQIAAeMPAwAC0gEVAAHSAQYAAtIBHAAB0gEBAAHSAQIAAdIB1wUAAtIBGwAC0gEhAALSAR0AAtIBBAAC0gEB4w8EAAHSAQ8ABdIBAwAB … [truncated]
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1596-L1599` → after: `L1753-L1756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1753-L1756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1753-L1756) · [Before (L1596-L1599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1596-L1599)

```diff
-           ruinSnowMedium2: Hh("ruinSnowMedium2", {
-             x: 34,
-             y: 21,
-             z: 17
+           treeMapleLarge2: Km("treeMapleLarge2", {
+             x: 32,
+             y: 34,
+             z: 32
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1604` → after: `L1761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1761) · [Before (L1604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1604)

```diff
-             rle: (0, Rh.c)("CwABHB8AASMfAAEdHwABGh8AARoZAAEaBQABGhkAAYEBBQABgQG8AQABgQEfAAGBAdkEAAHdDAMAARwBIgUcAd0MHAABHQEaAR0eAAEaAYEBGwADgQEBGgGBARoAAdUMAd4MAh0BGgGBARYAAoEBBxoCgQEVAAKBAQHgDAWBAQHgDAKBARYAAoEBAgABgQECAAKBARgAAoEBAQABgQEBAAKBAQHdDBkABYEBHAADgQEeAAGBAR8AAYEB+QQA … [truncated]
+             rle: (0, cm.b)("iB4AAdIBAgAB0gEdAAHSAQEAAdIBHAAB0gGeBwAB0gEeAATSAQIAAdIBGQAB4w8BAALSAQIAAdIBGQAG0gEeAAHSAeoFAAHSAQIAAeMPAQAC0gEaAAHSAQIAAdIBAQAB0gEZAAHSARkAAdIBBAAB4w8B0gEZAAHSAQQAAdIBEQAB0gEDAAHSARwABdIBGQAB0gEBAAXSARoACNIBGQAB0gEBAAHSAQEAAtIBHAAB0gEBAAHSAY0FAALSAR0A … [truncated]
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1617` → after: `L1764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1764) · [Before (L1617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1617)

```diff
-             chunkY: 0,
+             chunkY: 1,
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1619` → after: `L1766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1766) · [Before (L1619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1619)

```diff
-             rle: (0, Rh.c)("gQgAASIBhgEGAAEiGAAB3gzeBwABjAUBIgEABd0MAQABIgGMBRUAASMJAAEjFQABgQEJAAGBAR8AAYYBHwAB3gz2BgABIgXdDAECAd0MGgAF3QwdAAHfDLsHAAPdDAECAd0MAwIB3QwYAALdDAGMBQHdDAGMBQLdDBwAAdAFugcAAd0MAgIBzgEC3QwEAgHdDBYAAt0MAYwFAt0MAowFAt0MGgABzwUBjAUBzQUBAAHfDBwAAdEFmgcAAd0M … [truncated]
+             rle: (0, cm.b)("gIACAA==")
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1621-L1624` → after: `L1768-L1771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1768-L1771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1768-L1771) · [Before (L1621-L1624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1621-L1624)

```diff
-           ruinSnowSmall2: Hh("ruinSnowSmall2", {
-             x: 14,
-             y: 19,
-             z: 14
+           treePalmLarge1: Km("treePalmLarge1", {
+             x: 11,
+             y: 14,
+             z: 11
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1629` → after: `L1776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1776) · [Before (L1629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1629)

```diff
-             rle: (0, Rh.c)("gQgABd0MAx0F3QwYAAHdDAHVDAH6CR4AAd0MuQcAAt0MAx0FHAPdDBUACB0CAAHfDBUAAfoJAt0MAdUMAx0B1QwbAAEdA90MAR0bAAGIAQEAAdEMAd8MAYEBGwABgQEDAAGIARsAAYEBAwABiAEbAAGIAQMAAYEBGwABiAEDAAGBARsAAoEBAQACgQEcAAKIAQGBAbcFAAHdDAEdCRwC3QwUAAHdDAMdBBwCHRcAAx0C1QwEHRcAA90MAR0C … [truncated]
+             rle: (0, cm.b)("xQoAAeYP/gcAA/ADnQgAA/AD2wcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AOdBQAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMbAAHmDwHwAwIAAfYDAgAB8AMB5g8ZAAXwAx0AAfADvAcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AP8BwAD8APdBwAD8AP+BwAB5g+6tQEA")
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1631` → after: `L1778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1778) · [Before (L1631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1631)

```diff
-           ruinSnowSmall3: Hh("ruinSnowSmall3", {
+           treePalmLarge2: Km("treePalmLarge2", {
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1633-L1634` → after: `L1780-L1781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1780-L1781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1780-L1781) · [Before (L1633-L1634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1633-L1634)

```diff
-             y: 14,
-             z: 12
+             y: 16,
+             z: 13
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1639` → after: `L1786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1786) · [Before (L1639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1639)

```diff
-             rle: (0, Rh.c)("BAAC3Qz7BwAD3QwB1QwDHQLVDBoAAfoJBd0M1gcAAt0MAdUMBR0C1QwBHQHdDBYAAh0B1QwBHQXdDBcAAfoJA90MugcAAt0MAdUMAR0DAgHVDAEdAdUMAh0WAAEdAdUMAwIDHQLdDBYAAt0MAR0BLgHVDAHdDAH6CQHdDBsAAYEBHwABiAEfAAGBAR8AAYYBHgABgQECiAEeAAGIAfoFAAHdDAHVDAMCAdUMAwIB1QwBHQHVDBUAAd0MAwIB … [truncated]
+             rle: (0, cm.b)("hgsAAeYP/gcAA/ADnQgAA/AD/QcAA/AD2gcAAfADBwAB8AMYAALwAwEAAfADAQAC8APcBAAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDGgAB5g8B8AMDAAH2AwMAAfADAeYPFwAH8AMcAAHwA7sHAAHwAwcAAfADGAAC8AMBAAHwAwEAAvAD+wcAA/AD/QcAA/AD3QcAA/AD/gcA … [truncated]
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1641-L1644` → after: `L1788-L1791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1788-L1791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1788-L1791) · [Before (L1641-L1644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1641-L1644)

```diff
-           ruinSnowSmall4: Hh("ruinSnowSmall4", {
-             x: 11,
-             y: 9,
-             z: 12
+           treePineLarge1: Km("treePineLarge1", {
+             x: 30,
+             y: 40,
+             z: 30
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1649` → after: `L1796-L1801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1796-L1801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1796-L1801) · [Before (L1649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1649)

```diff
-             rle: (0, Rh.c)("AwAH3Qz5BwABHAPdDAEdARwC3QwYAAEcAwAB3QwBHRoAARwEAAEdGgABHAQAAd0MGgABHP4GAAUdAxwBHQHdDBYAASID3QwCHQHVDAIdFwABIgMAAd0MAx0B3QwXAAEiBAAD3QwYAAEiBgABHfcGAAEiAdUMBB0CHAEdARwB3QwVAAEiAtUMBx0WAAEiBd0MAR0B1QwB3QwBHRYAASICAAHQBQIAAt0MAQIB3QwdAAEdAYwFAdUMHwAB0wXV … [truncated]
+             rle: (0, cm.b)("jAIABNABHQAC0AEB5A8B0AHbBwAB5A8F0AEBqA0ZAAHQAQHkDwPQAQHkDwHQARsAAtABnwcAAtABGgABqA0I0AEXAAXQAQEAA9ABEgAC0AEFAALQAQYAAdABAeQPAdABtQEAA9ABHgAB0AG9BQAC0AEB5A8E0AEXAATQAQLkDwHQAQHkDwPQARIAAtABAeQPBNABAwAF0AEPAAXQAQoAAeQPAtABAeQPAdABDQAC0AEOAALQAZQBAAHQAQHk … [truncated]
+           }, {
+             chunkX: 0,
+             chunkY: 1,
+             chunkZ: 0,
+             rle: (0, cm.b)("zUgAA9AB/AcAAdABAagNBNABGwAD0AGdBwAB0AEgAALQARsAAeQPBtABGgAD0AEBCgHQAR0AAtABHgAC0AEfAAHkD7wGAALQAQIKHQAB0AECCgHQARsAAtABAgoC0AEBqA0ZAAHQAQMKAtABGwAC0AEBCgHQAR0AAdABAQoB0AEdAAPQAR4AAeQPnQYAAdABAgoB0AEbAAHQAQHkDwIKAtABGQAD0AECCgPQARkAAtABAwoB0AEcAAPQAR4A … [truncated]
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1651-L1654` → after: `L1803-L1806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1803-L1806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1803-L1806) · [Before (L1651-L1654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1651-L1654)

```diff
-           ruinStoneLarge1: Hh("ruinStoneLarge1", {
-             x: 26,
-             y: 33,
-             z: 26
+           treePineLarge2: Km("treePineLarge2", {
+             x: 30,
+             y: 40,
+             z: 30
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1659` → after: `L1811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1811) · [Before (L1659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1659)

```diff
-             rle: (0, Rh.c)("gQgAAQIWAAECCAABCgFkAWYBAAEKAWQBZgFkAQoBVAQAAVQBCgFkAWYBZAQAAQroBwABZKkDAAEcHgABiAGhBAABHBQAAWYSAAFkAwABZhsAAt4BHwAB3gEfAAHeAR8AAd4B9QEAARwfAAEcAYgBHQABiAEBVB0AAYgBHwABgQGoAQABMx4AAVQBMwFUHQABVAEzAVQdAAFUATMBVBsAAYEBAQABVAEzAVQbAAGBAQEAAVQBMwFUGwAFExsA … [truncated]
+             rle: (0, cm.b)("qwIAAdABAagNAtABHAAE0AG7BwAD0AEB5A8B0AEB5A8aAAHkDwbQARkABdABuwcABtABFgAL0AEUAAHQAQHkDwPQAQkAAdABsgcABtABAeQPBNABFAAM0AEB5A8C0AEPAAPQAQHkDwLQAQQAAtABAgAF0AEOAAHQAQIAAdABCwAC0AGVAQAC0AEB5A8eAAHQAbwFAAHQAQGoDQTQAQGoDRYAAagNC9ABEwAQ0AEOAAHQAQEKBtABAgAB5A8B … [truncated]
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1664` → after: `L1816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1816) · [Before (L1664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1664)

```diff
-             rle: (0, Rh.c)("gIACAA==")
+             rle: (0, cm.b)("y1AAA9ABvAcAAtABAagNPAABqA0F0AEbAAHkDwLQAZwHAAPQAQHkDx4AAtABGwAG0AEbAAHQAQHkDwHQAQEKAdABHAAD0AH7BgAD0AECCh0AAdABAgoB0AEaAAHkDwLQAQIKAtABGgAB0AEDCgLQARoAAtABAgoB0AEcAAPQAR4AAdABHwAB0AGcBgAB0AEB5A8B0AECCgHQAQGoDRsAAdABAgoB0AEaAAPQAQIKA9ABGQAC0AEDCgHQARoA … [truncated]
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1666-L1669` → after: `L1818-L1821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1818-L1821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1818-L1821) · [Before (L1666-L1669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1666-L1669)

```diff
-           ruinStoneLarge2: Hh("ruinStoneLarge2", {
-             x: 38,
-             y: 31,
-             z: 38
+           treeSpectralLarge1: Km("treeSpectralLarge1", {
+             x: 37,
+             y: 40,
+             z: 37
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1674` → after: `L1826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1826) · [Before (L1674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1674)

```diff
-             rle: (0, Rh.c)("lwgAAQIBAAQCGgABIwWzBwEjGQABIwGzBwEcAR0CswcBIxkAASMBhwEBswcBhwEBHQEcASMZAAEjAR0BhwEB5AcCHQEjGQABIwGBAQEdAeQHAbMHAYcBASMZAAEjAYEBAbMHAYEBAhwBIxkAASMCgQEBhwEBHAGHAQEjGQABIwKBAQGzBwGHAQEcASMZAAEjA4EBAYcBARwBIxkAASMDgQEChwEBIxkAASMBgQEBiAECgQEBhwEBIxkAASMB … [truncated]
+             rle: (0, cm.b)("1AQAAv8MHwAB/wz3AQAC/wwdAAH/DALgDAMAAf8MGQAB/wwCAAH/DAIAAf8MHwAB/wwfAAH/DOMDAAH/DB8AAf8MHwAB/wweAAL/DB4AAeAMAf8MHAAD/wwB3QwcAAH/DALdDHYAAf8MHwAB/wwfAAH/DB8AAuAMHwAB4AweAAH/DAHgDAkAAf8MFQAB/wwJAAL/DBoAAf8MAwAB/wz6AwAB/wwfAAH/DB8AAv8MAQAB4AwCAAH/DBkAAv8M … [truncated]
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1679` → after: `L1831-L1841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1831-L1841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1831-L1841) · [Before (L1679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1679)

```diff
-             rle: (0, Rh.c)("gJUBAAGBAR8AAR0fAAEjHwABiAGfAgACAh4AA7MHAYEBHAABHQGzBwGHAR0AAh0BswcdAAGBAQEdAYcBHQABhwEBHR4AAocBHgABhwEBgQEeAAKBAR4AAoEBHgACgQEeAAKIAR4AAYgBHwABgQEfAAGHAR8AAYEBHwABIx8AAYgBHwABhwEBAAJkHAABgQEBAAJkHAADgQEBZBwAA4EBHgACIx8AAYEBnQIAAQIBAAICHAABgQEBswcBgQEB … [truncated]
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

#### 122. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1684` → after: `L1846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1846) · [Before (L1684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1684)

```diff
-             rle: (0, Rh.c)("CAACAgIABQIIAAMCCwABZAGzBwEjA7MHAoEBASMBHQYAAWQDgQEBswcMAAEdASMDswcCgQEBIwGzBwYAAWQDgQEBswcMAAEcASMBHQGzBwKIAQGBAQEjCAABiAEEgQELAAHdAQEjAYcBAYgBARwCgQEBIwcAAogBA4EBAYgBCwAB3QEBIwGBAQMcAYEBASMHAAGHAQWBAQsAAd0BASMCgQEBHAGIAQGHAQEjBgABHAaBAQsAAd0BASMCgQEB … [truncated]
+             rle: (0, cm.b)("zgQAAf8MHwAB/wwfAAH/DB8AAeAMHQAC/wwB4AwFAAH/DBcAAv8MAQAB/wwEAAH/DBcAA/8MAgAE/wwYAALgDAEABf8MGQAH/wwBAALgDAEAAf8MAgAC/wwRAAb/DALgDAEAAf8MAeAMFgAB3QwE/wwBAAHgDB0AAd0MAeAMAf8MAeAM9QUAA/8MHQAC4AwB/wwdAAT/DBsAAf8MAeAMAQAB4AwcAAT/DAEAA/8MGQAB4AwB3QwB/wwBAAP/ … [truncated]
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1689-L1694` → after: `L1851-L1866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1851-L1866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1851-L1866) · [Before (L1689-L1694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1689-L1694)

```diff
-             rle: (0, Rh.c)("gIACAA==")
-           }]),
-           ruinStoneLarge3: Hh("ruinStoneLarge3", {
-             x: 38,
-             y: 39,
-             z: 38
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
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1699` → after: `L1871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1871) · [Before (L1699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1699)

```diff
-             rle: (0, Rh.c)("kBAAAgIBAAECAgABAhkAAYcBAbMHAQABHAEAAbMHARwBswcBhwEXAAGHAR8AAbMHHwABhwEfAAGHAR8AAYcBHwABgQEfAAGBAR8AAYEBHwABgQEFAAHeAQHdAQGIARcAAYEBBQAC3gEBiAEXAAGIAQQAA94BAYgBFwABgQEBFAMAAt4BARQBgQEXAAGBAQFYARoBAAHeAQHdAQEUAVgBgQEXAAEjARoBUAEaAQABFAFQARQBIxkAARoBWAEa … [truncated]
+             rle: (0, cm.b)("rgUAAv8MHgAD/wwdAAL/DAHgDJkBAAH/DB8AAf8MHAAC/wwBAAH/DBwAAuAMBP8MwQQAAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DAHgDAH/DB0AAuAMAf8MHQAB4AwC/wwdAAH/DKABAAH/DBcAAf8MAeAMAf8MAgAB4AwCAAH/DMoFAAH/DBIAA/8MCgAB/wwTAAHgDAH/DAoAAf8MEgAB/wwB4AwB/wwKAAH/DBIAAf8MDAAB/wwN … [truncated]
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1704` → after: `L1876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1876) · [Before (L1704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1704)

```diff
-             rle: (0, Rh.c)("gFEAARwfAAEcHwABhwEfAAGHAR8AAYcBHwABhwEfAAGHAb8NAAECHwABhwF/AAHbAR8AAdsBHwAB2wGhBgABAh0AAYcBArMHXQAB2wEfAAHbAR8AAdsBHwAB2wGgBgACAh0AAoEBAhwfAAEcngEAAYgBHwABHB8AARwfAAEcHwABiAEfAAGIAR8AAYgBHwABiAEfAAGIAR8AASP9AwABAgIAAQIcAAOHAQEcHQABHAKHAR0AA4cBHgABhwEf … [truncated]
+             rle: (0, cm.b)("4EcAAf8MwR4AAf8MHwAB/wwfAAH/DB8AAf8MHQAB/wwBAAH/DP0GAAL/DB4AAv8MHgAC/wweAALgDAH/DB0AAf8MHwAB4AwBAAH/DB0AAf8MAQAB/wyABgAB/wwcAAL/DAEAAf8MHAAE/wwcAAT/DBwABP8MHAAC/wwB4AwB/wwcAAPgDAH/DBwAA/8MHQAC/wyeBgAC/wweAAP/DB0AA/8MHQAD/wwdAAL/DB4AAeAMAv8MHQAB/wwCAAH/ … [truncated]
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1709` → after: `L1881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1881) · [Before (L1709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1709)

```diff
-             rle: (0, Rh.c)("nXgAAuQHART8BwAB5AcDFB0AARQBAAEUHQAB5Ae+BwAB5AcBFAGzBx8AARoBswceAAEUARoeAAHkB50HAAEUARofAAEaAbMHHwABGgHWAx8AARQfAAHkBx8AAeQH3AYAAeQHARoBswcfAAEaAbMHHgACGh4AAeQHnQcAAeQHAxodAAEaAQABFB0AAeQHvwcAAuQHARTgVwA=")
+             rle: (0, cm.b)("BwAE/wwC4AwBAAH/DBsAAf8MAQAC/wwdAAL/DB8AAf8MAeAMAQAB/wwcAAHdDAH/DAHdDPkGAAP/DAPgDAL/DBoAA+AMAQAC/wwbAAP/DAHgDAH/DBsAAf8MAQAC/wwdAAHdDPsGAAH/DAEAAf8MBOAMHAAB/wwC4AwB/wwcAAHgDAP/DBwABP8MHAAB3QwBAAH/DAHdDPkGAAL/DAEAAf8MA+AMGwAB/wwBAAH/DAHgDB0AAuAMAv8MHAAB … [truncated]
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1714` → after: `L1886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1886) · [Before (L1714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1714)

```diff
-             rle: (0, Rh.c)("gHgAAuQH/gcAAhQB5AceAAEUHwAB5Ae+BwABswcBFAHkBx0AARQfAAEUHwAB5AegBwACFB0AAbMHARQeAAEavwcAAbMHARQB5AcdAAEaHwABFB8AAeQHnwcAAhQB5AceAAEUHwAB5Ae+BwAC5Af+VwA=")
+             rle: (0, cm.b)("gEAAAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DL8HAAHgDB8AAeAMHwAB4AwfAAH/DP8GAAHgDB8AAuAMHgAB4AwfAAL/DB4AAf8M4AYAAf8MHwAB/wweAAHgDAH/DB4AAv8MHgAB/wwB3QzeBwAB/wwfAAH/DN8WAAL/DP4HAAHdDAH/DP4HAAH/DP93AA==")
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1719` → after: `L1891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1891) · [Before (L1719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1719)

```diff
-             rle: (0, Rh.c)("EgAFAgEAAQIWAAGzBwEcARMBGQUTAYcBAbMHAWQUAAGzBwEcAS8BAAQQAc4BARwXAAGzBwGSCAEABZIIAbMHFwABgQEHAAGHARcAAYEBBwABhwEXAAGHAQcAAYcBFwABgQEHAAGHARcAAYEBBwABgQEXAAGBAQcAAYEBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQcAAYEBHwABgQEeAAEUAYEBHQACGgGzBxwAAhodAAGBAQEaHgABswcf … [truncated]
+             rle: (0, cm.b)("7wMAAf8MHwAB/wwfAAH/DB8AAf8MHAAB4AwCAAH/DBsAAf8MAuAMAv8MHAAB/wwC4AwcAAT/DAHgDBsABP8MHQAD3QydBgAB/wwfAAH/DB8AAf8MHwAB/wwgAAH/DEAAAf8MHQAD/wzx8QEA")
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1724` → after: `L1896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1896) · [Before (L1724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1724)

```diff
-             rle: (0, Rh.c)("gIACAA==")
+             rle: (0, cm.b)("gIACAA==")
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1729` → after: `L1901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1901) · [Before (L1729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1729)

```diff
-             rle: (0, Rh.c)("gIACAA==")
+             rle: (0, cm.b)("gIACAA==")
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1734-L1739` → after: `L1906-L1927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1906-L1927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1906-L1927) · [Before (L1734-L1739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1734-L1739)

```diff
-             rle: (0, Rh.c)("gIACAA==")
-           }]),
-           ruinStoneMedium1: Hh("ruinStoneMedium1", {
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

#### 132. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1744` → after: `L1932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1932) · [Before (L1744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1744)

```diff
-             rle: (0, Rh.c)("BAABAgEAAgIBAAECAgABAhcAA7MHAYgBAQACswcBiAECswcBAAGHARUAArMHAYgBAwABiAEBHQGzBwEAAYcBFwABiAEDAAGBAQEAAR0BAAGIARcAAYEBAwABiAEDAAGHARcAAYcBAwABgQEDAAGBARcAAYEBBwABiAEXAAGHAQcAAYgBFwABhwH7BQAFAgEAAQICAAMCFAABiAEEIgGzBwUiArMHEwABhwEBHAMiAbMHAR0BswcDIgGzBxQA … [truncated]
+             rle: (0, cm.b)("xgEAAWcDAAFnGwAFZwwAAWcDAAFnCwADZwMAAWcDAAFnBQAFZwcAAWcDAAFnBQAFZwYAA2cIAAVnBgADZxMAA2fhBgABZxcAAWcDAAFnAQAFZw4AAWcGAAVnAQAFZwQAAWcHAAVnBQADZwEAAWcBAANnAQABZwEABWcFAAVnBwAJZwEABWcGAANnCAAIZwMAA2cTAANnLAAD7QPNBAAXHAkABRwBAhEcCQABAgQcAQIPHAICCQACAgEcAgIB … [truncated]
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1746-L1749` → after: `L1934-L1937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1934-L1937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1934-L1937) · [Before (L1746-L1749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1746-L1749)

```diff
-           ruinStoneMedium10: Hh("ruinStoneMedium10", {
-             x: 13,
-             y: 30,
-             z: 28
+           rockJungleLarge2: em("rockJungleLarge2", {
+             x: 29,
+             y: 19,
+             z: 29
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1754` → after: `L1942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1942) · [Before (L1754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1754)

```diff
-             rle: (0, Rh.c)("SwAE3gEcAAHeAQEAAd4BHQAD3gEdAAPeAR0AA94BHQAC3gEeAALeAR4AAt4BHgAC3gEeAALeAR4AAd4B+QQAAgICAAMCAQABAgIAAQICAAICDgAC3gEBHAizBwEcAbMHAhwDswcBHAwAA94BARwBiAEBgQEBHAGzBwGBAQGIAQKzBwGBAQEcArMHAogBArMHDQAB3gEBAAEcAwABiAEB7QcBeAHtBwGBAQIAAeoHAYgBARwBgQEBHAGIAQ8A … [truncated]
+             rle: (0, cm.b)("zwEAAWcDAAFnGwAFZxwAA2f3BQABow8HAgGjDxgAB6MPdAABZwMAAWcbAAVnBgABZxUAA2cFAAVnFwABZwMABWcXAAhnGQADZ7kFAAGjDwMCBhwCAgGjDxQAAaMPCQIBow8WAAKjDwYCAaMPGQAGow8aAAGWAQEAAZYBAgABDhYAAWcIAAEOFAAFZwUAAWcBDgFnEwAFZwQABWcTAANnAwABZwEABWcXAAhnGAAFZxwAA2eXBQABow8CAgsc … [truncated]
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1756-L1759` → after: `L1944-L1947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1944-L1947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1944-L1947) · [Before (L1756-L1759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1756-L1759)

```diff
-           ruinStoneMedium11: Hh("ruinStoneMedium11", {
-             x: 11,
-             y: 20,
-             z: 31
+           rockJungleLarge3: em("rockJungleLarge3", {
+             x: 29,
+             y: 22,
+             z: 29
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1764` → after: `L1952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1952) · [Before (L1764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1764)

```diff
-             rle: (0, Rh.c)("KQAB3gECAAHeAQMAAd4BATAXAALeAQEAAd4BAwAC3gEBAAHeARQAA94BAQAC3gECAALeAQEAAd4BFAAD3gEBAALeAQIAAt4BAQAB3gEUAAPeAQIAAd4BBQAB3gEVAALeAQIAAd4BBQAB3gGzBgABAgIAAQIBAAECAQABAgEAAwIBAAICAgABAgEAAgIFAAKBAQIcAQABHAEdAhwDHQIcAR0CHAEdARwCHQIcAR0BAAIdBgABgQECAAEdARwB … [truncated]
+             rle: (0, cm.b)("iwkAAWcdAAVnAgABZxMAAWcDAAtnEQAFZwEAA2cBAAVnEgADZwcAA2f5BQAIAhgAAaMPAQIBow8DAgKjDxgAAQ4Bow8BAAOjDxoAAQ4EAAEOGQABZwEOAWcDAAEOGAAFZwEAAWcBDgFnAQABZwMAAWcOAAFnAgAPZwwABWcBAANnAQAFZwEAA2cNAAVnAQAIZxMAA2cDAANn2AUADRwCAhEABwIFHAICAaMPEQANAgGjDxIAB6MPBQIBow8T … [truncated]
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1766-L1769` → after: `L1954-L1957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1954-L1957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1954-L1957) · [Before (L1766-L1769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1766-L1769)

```diff
-           ruinStoneMedium2: Hh("ruinStoneMedium2", {
-             x: 19,
-             y: 15,
-             z: 19
+           rockJungleLarge4: em("rockJungleLarge4", {
+             x: 29,
+             y: 24,
+             z: 29
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1774` → after: `L1962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1962) · [Before (L1774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1774)

```diff
-             rle: (0, Rh.c)("JgABiAEFAAGIARkAAYgBBQABiAEZAAGGAQUAAYYBGQABhwEFAAGBARkAAYcBBQABiAEZAAKHAQOBAQKIARkAAYcBAQABgQEBAAGBAQEAAYEBmgYABRwbAAMdAbMHAR0bAAKzBwEAAbMHASIbAAGzBwEiAQABIgGzBxsAAiIBAAGzBwEiGwACIgEAAiIZAAKHAQIiAhwBIgKBARcAAYcBBwABgQGXBgAJHBcAAYgBAbMHAuYHASMC5gcBHQGI … [truncated]
+             rle: (0, cm.b)("jAkAAWcDAAFnFQABZwMAAWcBAAVnAQABZxMABWcCAAhnEgADZwYABWccAANn+wUABgIaAAGjDwUCGwAFow8dAAEOGwABZwMAAQ4VAAFnAwAGZwEOAWcSAAVnAQAJZxEABWcCAAhnEgADZwcAA2chAAPtA80FAAQCBQAIAg8AAaMPAwIFAAGjDwcCEAADow8FAAEOB6MPEQABlgEBDgUAAQ4DAAGWARUAAQ4EAAFnAQ4BZxcAAWcBDgFnAgAF … [truncated]
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1776-L1779` → after: `L1964-L1967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1964-L1967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1964-L1967) · [Before (L1776-L1779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1776-L1779)

```diff
-           ruinStoneMedium3: Hh("ruinStoneMedium3", {
-             x: 16,
-             y: 18,
-             z: 29
+           rockJungleLarge5: em("rockJungleLarge5", {
+             x: 32,
+             y: 25,
+             z: 33
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1784-L1790` → after: `L1972-L1973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1972-L1973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1972-L1973) · [Before (L1784-L1790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1784-L1790)

```diff
-             rle: (0, Rh.c)("JwABZPsHAALeAQMAAmQNAALeAQEAAmQHAAHeAQcAAd4BCwAB3gELAAHeAQcAAd4BHwABZB8AAWQfAAFktwYAAS4BAgMAAgIBAAECBwACAgIAAwIJAAGIAQGzBwEcAbMHAYgBAbMHARwBswcBiAEHAAGIAQGzBwEcAbMHAYgBAbMHARwBswcBiAEBZAUAAd0BAYgBAd4BAgABgQEB3gECZAGIAQcAAYgBAwABiAEB3gEBAAFkAYgBBgAB3QEB … [truncated]
-           }]),
-           ruinStoneMedium4: Hh("ruinStoneMedium4", {
-             x: 20,
-             y: 15,
-             z: 23
-           }, [{
+             rle: (0, cm.b)("9AkAAWcDAAFnGwAFZxwAA2exBwABZwMAAWcIAAFnEgAFZwYABWcRAANnBwAFZxwAA2eyBQABow8GAgEAAQIFHAECEgABow8EAgMAAQIDHAECFAADow8EAAICARwCAhUAAZYBBQABow8DAgGjDxwAAaMPAQIBow8dAAGWAQGjDwEOHwABDhQAAWcJAAFnAQ4BZxEABWcGAAVnEAAFZwYABWcRAANnCAADZ7EFAAICBRwBAggcAQIPAAGjDwEC … [truncated]
+           }, {
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1793-L1794` → after: `L1976-L1977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1976-L1977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1976-L1977) · [Before (L1793-L1794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1793-L1794)

```diff
-             chunkZ: 0,
-             rle: (0, Rh.c)("NQABZAsAAd4BHwAB3gEfAAHeAQMAAWQbAAHeAQIAAWQcAAHeAQIAAWQcAAHeAZ8GAAECAQACAgEvAwADAgEAAwIBAAICDQAB3QEBiAEBswcBHAGzBwGIAQMAAYgBAbMHARwBswcBiAEBswcBHAGzBwGIAQEdARwBHQGIAQFkCQAB3QEBiAEDAAGBAQMAAYEBAwABiAEDAAGBAQMAAYgBCgAB3QEBgQEDAAGBAQMAAYEBAwABiAEDAAGIAQMA … [truncated]
+             chunkZ: 1,
+             rle: (0, cm.b)("gIACAA==")
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1796-L1799` → after: `L1979-L1982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1979-L1982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1979-L1982) · [Before (L1796-L1799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1796-L1799)

```diff
-           ruinStoneMedium5: Hh("ruinStoneMedium5", {
-             x: 16,
-             y: 24,
-             z: 18
+           rockJungleLarge6: em("rockJungleLarge6", {
+             x: 30,
+             y: 28,
+             z: 32
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1804` → after: `L1987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1987) · [Before (L1804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1804)

```diff
-             rle: (0, Rh.c)("JAABZAoAAWQVAAFkHwACZB4AAWT+BgABAgMcAQICHBkABLMHCAACZBIAAR0CswcdAAOzBx0AAWQBHAEiAWQcAAFkARzdBgAGHAECAQACHAEAAQIVAASzBwYAAbMHAgABZBIAAR0DswccAAEcA7MHAwACZBcAAhwCIgFkAQABZAIAAmQYAAEiAhwfAAIctwYAChwBAgEcFQAGswcFAAKzBwFkEQABHAazBwUAAh0BZBEAAhwBswcBHAKzBwEd … [truncated]
+             rle: (0, cm.b)("zhIAAWcDAAFnGwAFZxwAA2ciAAFnAwABZxsABWccAANnkgQAAQIFHAECAQABAgUcAQIRAAGjDwECAxwCAgEAAgIDHAICEgABAgMcAQIDAAECAxwBAhMAAaMPAwIBow8DAAGjDwMCAaMPDgABZwMAAWcBAAMCBQADAgGWAQ4ABWcBAAOjDwUAA6MPEAADZwQAAZYBBQABlgF7AAFnHQAFZxsABWccAANnBAABZxIAAWcDAAFnBgAFZxAABmcD … [truncated]
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1806-L1809` → after: `L1989-L1992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1989-L1992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1989-L1992) · [Before (L1806-L1809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1806-L1809)

```diff
-           ruinStoneMedium6: Hh("ruinStoneMedium6", {
-             x: 21,
-             y: 15,
-             z: 26
+           rockSnowLarge1: em("rockSnowLarge1", {
+             x: 36,
+             y: 40,
+             z: 36
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1814-L1820` → after: `L1997-L1998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR1997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L1997-L1998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1997-L1998) · [Before (L1814-L1820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1814-L1820)

```diff
-             rle: (0, Rh.c)("BwABHIAIAAEcLQABZAsAAWQfAAGWAZ8HAAMCAwACHAMAAQIBAAICAQAFAgsAAYgBAR0BHAEdAYgBA94BAYgBAR0BHAEdAYgBAR0BHAEdAYgBAR0BHAEdAYgBAWQKAAGIAQFkAt4BAYcBA94BAYEBAQAC3gEBiAEB3gECAAGBAQFkAt4BAYgBAZYBCgABgQED3gEBhwED3gEBgQEBAALeAQGIAQHeAQQAAt4BDAABgQED3gEBgQED3gEBhwEB … [truncated]
-           }]),
-           ruinStoneMedium7: Hh("ruinStoneMedium7", {
-             x: 16,
-             y: 23,
-             z: 17
-           }, [{
+             rle: (0, cm.b)("BgAB3QwBHQHVDAUcAR0YAAIdBBwBHQHdDBgAAt0MBBwBHRsAAxwBHQHdDBsABB0cAAHVDAIdAd0MHAAD3Qy4BgAB3QwCHQkcAd0MBgAC3QwMAAHdDAEdCRwWAAHdDAHVDAccAR0XAAIdBhwB1QwXAAHdDAHVDAUcAdUMAd0MGAAB3QwEHAIdGgABHQIcAh0B3QwaAAHVDAIcAR0B3QwbAAHdDAIcAd0MHQACHB4AAhweAAIdHgACHR4AAt0M … [truncated]
+           }, {
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1824-L1830` → after: `L2007-L2008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR2007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L2007-L2008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L2007-L2008) · [Before (L1824-L1830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1824-L1830)

```diff
-             rle: (0, Rh.c)("JAABZEAAAmSeBwADHAECAhwZAASzBxwAA7MHHQADswcdAAIcASIdAAGBAQEcHgACgQEeAAEcAYEBHgACHP0FAAYcAQIBAAIcFgAFswcGAAGzBxQAAR0EswcbAAEdARwDswccAAEdARwCIgFkAQABZAMAAWQYAAEiARwBHR8AARwBHVkAAoEB3AUAChwBAgEcAgITAAazBwUAArMHEgABHQazBwUAArMHAWQRAAEdARwBswcBAAOzBwUAArMH … [truncated]
-           }]),
-           ruinStoneMedium8: Hh("ruinStoneMedium8", {
-             x: 14,
-             y: 18,
-             z: 8
-           }, [{
+             rle: (0, cm.b)("jigAAd0M/AcAAd0MAR0B1QwB3QwdAAEdAd0MHgAB3Qy8BwAB1QwBHAEdAhwBHRoAAd0MBB0B3QwbAAEdAd0MAh0cAAHdDAEAAt0MmgcAAR0FHAHdDBkAAh0BHAEdAdUMAR0aAAHdDAEdAdUMAx0bAAHdDAHVDAPdDBwAAd0M/AYAAR0B1QwFHAHdDBgAAd0MAh0DHAEdGgAB3QwBHQMcAR0bAAHdDAIcAR0B3QwcAAEcAh0dAAHVDAEdAd0M … [truncated]
+           }, {
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1834-L1841` → after: `L2017-L2019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR2017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L2017-L2019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L2017-L2019) · [Before (L1834-L1841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1834-L1841)

```diff
-             rle: (0, Rh.c)("JAACZN4HAAMCHQABIgGBAQEiHwABgQG7BwABAgEAAwIaAAGBAQUiAYEBHAABIgEEASIeAAGWAZsHAAQCAQABAhkAAWQHIhkAAYgBASIBBAEiAgQBgQEbAAGWAQHRDF0AAbMHHwABswcBAAIcHAABswcBAAIcHAABswcBAAKzBxwAAbMHAQACHRwAAbMHAQACHR4AAh38BAACAgEAAwIZAAGHAQUiAYcBGgABBAIiAQQBIhsAAZYBAQAB3gEB … [truncated]
-           }]),
-           ruinStoneMedium9: Hh("ruinStoneMedium9", {
-             x: 14,
-             y: 11,
-             z: 13
-           }, [{
-             chunkX: 0,
+             rle: (0, cm.b)("AQAB3QwBHQUcAgAB3QwBHQYcAwALHAIAAd0MBRwDAAEdBhwDAAscAwAFHAMAAd0MAR0FHAMAAdUMChwDAAUcBAABHQUcAwABHQocAwAFHAQAAd0MBRwDAAHdDAocAwAFHAUABBwBHQQAChwDAAUcBQAEHAEdBAAKHAMABBwBHQUABBwB3QwEAAEdAhwBHQYcAwAEHAEdBQAEHAUAAh0BHAHVDAYcAwAEHAHdDAUAAR0DHAUAAd0MAR0B1QwB … [truncated]
+           }, {
+             chunkX: 1,
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1844` → after: `L2027-L2032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR2027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L2027-L2032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L2027-L2032) · [Before (L1844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1844)

```diff
-             rle: (0, Rh.c)("AgACAh4AA7MHHQABswcBHQGBAR0AARwB4gceAAEdHwACgQEeAAGIAQGBAQGIAR0AAoEBAYgBHQABgQEB4gf+BQACAh0AAbMHARkBEwEAAYEBGwABgQEDAAEcGwABHAMAAYgBGwABiAEDAAGBARsAAR0DAAGBARsAAYEBAhMBAAGBARsAAYEBAcwBHgABiAH/BQACAh0AAbMHARkCEwEAARMBswcZAAGzBwG9BwQAARwZAAGIAQUAAR0ZAAGB … [truncated]
+             rle: (0, cm.b)("gIACAA==")
+           }, {
+             chunkX: 1,
+             chunkY: 1,
+             chunkZ: 1,
+             rle: (0, cm.b)("gIACAA==")
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1846-L1849` → after: `L2034-L2037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR2034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L2034-L2037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L2034-L2037) · [Before (L1846-L1849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1846-L1849)

```diff
-           ruinStoneSmall1: Hh("ruinStoneSmall1", {
-             x: 11,
-             y: 9,
-             z: 11
+           rockSnowLarge2: em("rockSnowLarge2", {
+             x: 36,
+             y: 40,
+             z: 38
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1854-L1860` → after: `L2042-L2043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR2042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L2042-L2043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L2042-L2043) · [Before (L1854-L1860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1854-L1860)

```diff
-             rle: (0, Rh.c)("ghAAAQICAAGzBwEuAR0aAAGHAQMAAYgBHwABiAEfAAGBAR8AAYYBHgAChwEBgQEeAAGHAbsGAAICAbMHAYEBARwCHRkAAocBBQABiAEZAAGHAQUAAYcBHwABhwEfAAGGAR4AAYEBAYgBHwABgQG5BgABswcBzAED6AcBHAGzBxoAAYcB3QcAAR0BHAXoBwEdAQIXAAFkBwABgQF3AAGBAQcAAYcB2AYAARwF6AcBswcBAhYAAWQBiAEDAAHR … [truncated]
-           }]),
-           ruinStoneSmall2: Hh("ruinStoneSmall2", {
-             x: 11,
-             y: 8,
-             z: 12
-           }, [{
+             rle: (0, cm.b)("BgACHAHVDAHdDBwAAR0BHAEdHQABHQHVDAHdDB0AAd0MAR0fAAH6Cf4GAAUcAR0GAATdDAcAAR0CHAYABRwB3QwRAAHdDAIcBgAFHBMAAhwGAAUcEwACHAYAAR0EHBMAAdUMARwGAAIdAhwBHRMAAdUMARwGAAHdDAHVDAIcAR0TAAHdDAEdBwAB3QwBHQEcAd0MFAAB1QwIAAHVDAEcFQAB3QwIAAHdDAEdHwAB1QwfAAHdDJwFAAEdBRwE … [truncated]
+           }, {
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1864-L1870` → after: `L2052-L2053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR2052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L2052-L2053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L2052-L2053) · [Before (L1864-L1870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1864-L1870)

```diff
-             rle: (0, Rh.c)("AgACAgGzBwEdAgACAhcAAYgBAbMHAR0DAAGzBwEdAYgBAbMHFgABiAECIgMAARwBIgGIAQGzBxYAAocBBQABIgGBARcAAYYBBwABhgEfAAGBAdYGAAECBgABHQIAAbMHAS4UAAGzBwEcCQABhwEUAAEiAcwBCQABhwEUAAEiCgABgQGUBwABAgEAAR0IAAECFAABHQGzBwkAAYcBFAABswe/BwABswcEAAEd/gcAAbMHAQACHfsHAAMCAc8B … [truncated]
-           }]),
-           ruinStoneSmall3: Hh("ruinStoneSmall3", {
-             x: 12,
-             y: 9,
-             z: 13
-           }, [{
+             rle: (0, cm.b)("kYABAAHeDAHdDAH6CfsHAAHdDAIcAR0B3QwBHRsAAR0BHAEdAQAB3QwbAAEdARwB3QwBAAHeDBsAAfoJAR0CAAHeDBwAAR0CAAHeDBwAAd0MHwAB3gy9BgABHQEcAfoJARwB1QwBHRoAAd0MARwBLQEcAt0MGwAB1QwBLQEdHQABHQEtAR0dAAHdDAEtAd0MHgABLR8AAR0fAAHdDJ0GAAHdDAIcAdUMAd0MHAAB1QwBHAH6CQHeDBwAAR0B … [truncated]
+           }, {
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1874` → after: `L2072-L2077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR2072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L2072-L2077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L2072-L2077) · [Before (L1874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1874)

```diff
-             rle: (0, Rh.c)("BgADAh0AArMHAYgBHQABIgEAAYEBuAcAAQIBAAECAQABAgEdAQABswcYAAGHAQEAArMHAYcBAc0BGgABgQEBAAIiAYgBHQABIgEAAYEBnAcAAQICAAEdAbMHAR0aAAGHAQEcHgABiAEfAAGBAR8AAYYB/wYAAQIBswcCAAGzBxoAAWQBswcfAAEiwAcAAgIEAAECFgACZAKzBwEcBAABhwEBiAEXAAGzBwEiBQABhwG6BwABAgEdAwACAhcA … [truncated]
+             rle: (0, cm.b)("gIACAA==")
+           }, {
+             chunkX: 1,
+             chunkY: 1,
+             chunkZ: 1,
+             rle: (0, cm.b)("gIACAA==")
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1876-L1879` → after: `L2079-L2082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR2079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L2079-L2082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L2079-L2082) · [Before (L1876-L1879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1876-L1879)

```diff
-           ruinStoneSmall4: Hh("ruinStoneSmall4", {
-             x: 9,
-             y: 10,
-             z: 8
+           rockSnowLarge3: em("rockSnowLarge3", {
+             x: 38,
+             y: 40,
+             z: 33
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1884-L1890` → after: `L2087-L2088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR2087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L2087-L2088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L2087-L2088) · [Before (L1884-L1890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1884-L1890)

```diff
-             rle: (0, Rh.c)("AgACAh4AASIBHR4AArMHHgABIp4HAAECHwABHQEcHgABIgHRDB4AASKeBwABAgHMAR4AARwBHR8AAbMHRAABZB4AAWQeAAJkuwYAAQIfAAGIAQMAAYgBGwABiAEDAAGIARsAAYEBAwABiAEBZBoAAYEBAwABgQEBZBoAAYYBAYcBAQABgQEBhgEbAAOHAQGBAQGIAR0AAmSgBgABAh8AAR0CZB0AAR0BZB4AASI8AAFkHwACZOAGAAEcAbMH … [truncated]
-           }]),
-           ruinStoneSmall5: Hh("ruinStoneSmall5", {
-             x: 13,
-             y: 11,
-             z: 13
-           }, [{
+             rle: (0, cm.b)("AQAB1QwBHQgcFgAB3QwB1QwDHQHVDAQcFwAB3QwCHQHVDAEdBBwYAATdDAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAAEHBwAAxwBHRwAAR0CHAEdHAABHQIcAd0MHAAB3QwCHB4AAhweAAIcHgACHB4AAhweAAIcHgABHQEcHgABHQEcHgAB3QwB1QwfAAHVDB8AAd0MlwEAAh0JHBUAAd0MAx0B1QwGHBYAAd0M … [truncated]
+           }, {
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1894-L1900` → after: `L2097-L2098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR2097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L2097-L2098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L2097-L2098) · [Before (L1894-L1900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1894-L1900)

```diff
-             rle: (0, Rh.c)("JwABZBsAAd4BAwABlgEbAAHeAQYAAWQfAAFkIAABZNcGAAUCAQADAhUAAbMHAYEBAbMHAYEBA7MHAR0DswcVAAGBAQEdAoEBBB0BgQECHBUAAR0BgQEBHQGBAQEdAoEBA4gBARwBZBMAAd0BAYEBAYgBAQADgQEBiAECgQEBiAEBHRQAAd0BAYgBAwABiAEGgQEaAASBAQKIARoAAogBA4EBAYgBGwABgQEBAAGBAQEAAYEB9QUAAgIBAAMC … [truncated]
-           }]),
-           ruinStoneSmall6: Hh("ruinStoneSmall6", {
-             x: 11,
-             y: 9,
-             z: 11
-           }, [{
+             rle: (0, cm.b)("mngAAd0M/gcAAh0B3QwdAAHdDAEdHwAB3Qy/BwAB1QwfAAHdDMo3AAMcAd0MHAABHQEcAR0dAAHVDAIdHQAB3QwBHQHdDB4AAd0M/QYAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAABHQEcAR0dAAIdAdUMHQAB3QwBHQHdDB4AAd0MvQYAAR0EHBsAAd0MAxwBHRwAAxwBHRwAAxwB3QwcAAHVDAEcAR0dAAMdHQAB3QwBHQHdDB4AAd0M … [truncated]
+           }, {
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1904` → after: `L2117-L2122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR2117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L2117-L2122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L2117-L2122) · [Before (L1904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1904)

```diff
-             rle: (0, Rh.c)("JQAB3gEfAAHeAb4HAAECAQABAhwAAWQBswcBhwEBHRwAAZYBAYEBAYgBAYEBHQABgQEB4gcBiAEdAAGBAQHiBwGBAR4AAYgBAYEBHgABgQG9BgABAgMAAQIZAAHdAQGHAQGBAQEAAhQCswceAAGBAQEdHgABgQEBhgEeAAKBARwAARIBGAGBAQGIAR4AAYEBvQYAAgIBAAECGQABgQEBAAEUAhoBFAGBARgAAd4BBgABhwEYAAHeAQYAAYEB … [truncated]
+             rle: (0, cm.b)("gIACAA==")
+           }, {
+             chunkX: 1,
+             chunkY: 1,
+             chunkZ: 1,
+             rle: (0, cm.b)("gIACAA==")
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1910` → after: `L2127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR2127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L2127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L2127) · [Before (L1910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1910)

```diff
-           const xh = new Zh.c;
+           const am = new Ym.b;
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1913` → after: `L2130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR2130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L2130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L2130) · [Before (L1913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1913)

```diff
-             if (!(0, Vh.K)(hh)) throw new Error(`Duplicate chunk at ${kh.chunkX}, ${kh.chunkY}, ${kh.chunkZ}`);
+             if (!(0, Xm.F)(mm)) throw new Error(`Duplicate chunk at ${Om.chunkX}, ${Om.chunkY}, ${Om.chunkZ}`);
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1916` → after: `L2133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR2133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L2133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L2133) · [Before (L1916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1916)

```diff
-           return new vh.d(hh, {
+           return new gm.e(mm, {
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1923-L7421` → after: `L2140-L5738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR2140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L2140-L5738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L2140-L5738) · [Before (L1923-L7421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L1923-L7421)

```diff
-             dungeonDraugrLarge1: Xh("dungeonDraugrLarge1", {
-               x: 21,
-               y: 14,
-               z: 40
-             }, [{
-               chunkX: 0,
-               chunkY: 0,
-               chunkZ: 0,
-               rle: (0, Rh.c)("JAAcHAEAGBwDHQ0cAh0HHAMdBRwDHQIcAR0GAAIdAsICBQACwgIDHQMAAh0BAAUdAcICBAADHQLCAgIdAgABHQIAAsICAx0CAAkdBAACHQMABR0CAAYdAgADHQEAAR0CwgIBHQQAAR0FAAMdAgAGHQLCAgQdAgABHQLCAoYGABocAgAMHAyBARQcDIEBFBwMHwYcBAABHQEfB38BHwx/AR8DfwHNAQF/BAABHQGBAQd/AYEBDH8BgQEFfw … [truncated]
-             }, {
-               chunkX: 0,
-               chunkY: 0,
-               chunkZ: 1,
-               rle: (0, Rh.c)("IAAEHBwABxwZAAEdBxwbAAEdHgACHRwAAR0BAAIdHAAEHZwGAAIcHgAGHBoACBwYAAgcGAACfwEfAR0cAAJ/AYEBAR0cAAJ/AYEBAR0cAAJ/AR8dAAMf/QUABRwbAAccGQAIHBgAAxwBHQQcGAADfwEdHAADfwEdHAADfx0AA38dAAIcAR/9BQAGHBoABxwZAAgcGAADHAEdBBwYAAN/AR0cAAN/AR0cAAN/AR0cAAN/HQACHAEf/QUABh … [truncated]
-             }]),
-             dungeonDraugrMedium1: Xh("dungeonDraugrMedium1", {
- ... (5483 more removed lines; see GitHub link above)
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
+ ... (3583 more added lines; see GitHub link above)
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7439-L7442` → after: `L5741-L5748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR5741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L5741-L5748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L5741-L5748) · [Before (L7439-L7442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7439-L7442)

```diff
-           getOrBuildCaveMetadataForChunk(hh, bh) {
-             const Bh = this.perChunkCache.get(hh, bh);
-             if (!(0, Zh.K)(Bh)) return Bh;
-             const xh = [(0, Zh.y)(hh), (0, Zh.y)(bh)],
+         }
+         class dm {
+           constructor(mm, xm, Qm, am, Xm) {
+             let {
+               oreGenerator: Om
+             } = Xm, gm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
+             this.minDistanceFromOrigin = 0, this.offsettedHeight = -5, this.topsoilBlockType = void 0, this.lowsoilBlockType = void 0, this.topwaterBlockType = void 0, this.blockMetadata = void 0, this.vy = void 0, this.treeMinDist = 5, this.hasScatteredLakes = !1, this._heightma … [truncated]
+             const Ym = Math.ceil(Qm.prefabSize / 2),
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7444-L7447` → after: `L5750-L5751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR5750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L5750-L5751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L5750-L5751) · [Before (L7444-L7447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7444-L7447)

```diff
-                 spaghettiCaveMetadataForChunk: this.spaghettiCaveMetadata,
-                 pitCaveMetadataForChunk: this.buildPitCaveMetadataForChunk(xh),
-                 ravineCaveMetadataForChunk: this.buildRavineCaveMetadataForChunk(xh),
-                 sphereCaveMetadataForChunk: this.buildSphereCaveMetadataForChunk(xh)
+                 [nm.k.SURFACE]: gm,
+                 [nm.k.UNDERGROUND]: Tm(nm.i.MEDIUM, om)
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7449` → after: `L5753-L5793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR5753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L5753-L5793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L5753-L5793) · [Before (L7449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7449)

```diff
-             return this.perChunkCache.set(hh, bh, Vh), Vh
+             this.prefabDataPerType = Object.fromEntries(Object.values(nm.k).filter((mm => Number.isInteger(mm))).map((mm => Number(mm))).map((mm => {
+               const xm = cm[mm];
+               if (!xm || 0 === xm.frequencyParams.prefabFrequencies.length) return [mm, null];
+               const {
+                 density: am,
+                 frequencyParams: Xm
+               } = xm;
+               return [mm, {
+                 density: am,
+                 distribution: new Dm.f([...Xm.noPrefabFrequency > 0 ? [{
+                   weight: Xm.noPrefabFrequency,
+                   value: null
+                 }] : [], ...Xm.prefabFrequencies.map((mm => {
+                   let {
+                     prefab: xm,
+                     frequency: am
+ ... (25 more added lines; see GitHub link above)
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7451-L7490` → after: `L5795-L5876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR5795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L5795-L5876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L5795-L5876) · [Before (L7451-L7490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7451-L7490)

```diff
-           buildPitCaveMetadataForChunk(hh) {
-             const bh = [];
-             for (let Vh = 0; Vh < this.pitCaveMetadata.length; Vh++) {
-               const kh = this.pitCaveMetadata[Vh],
-                 Oh = kh.pitPointGenerator.getSurroundingFeatures(hh[0], hh[1]);
-               for (const hh of Oh) {
-                 var Bh, xh;
-                 const Oh = hh[0],
-                   vh = hh[1],
-                   Zh = new Rh.l(`pit${Oh}|${vh}|${Vh}${this.seed}`),
-                   nh = kh.pitWidthDistribution.sample(Zh) >> 1,
-                   oh = kh.pitLengthDistribution.sample(Zh) >> 1,
-                   Wh = Oh - nh,
-                   Th = Oh + nh,
-                   Hh = vh - oh,
-                   th = vh + oh,
- ... (24 more removed lines; see GitHub link above)
+           init() {
+             this.floraGenerator = new Om.d(this.blockMetadata, this.vy, `${this.seed}flora`, this.grassChance, this.tallGrassChance, this.cornChance, this.spectralGrassChance, this.pineGrassChance, this.pineFernChance, this.jungleTallGrassChance, this.catnipChance, this.autumnFer … [truncated]
+               cactusChance: this.cactusChance,
+               maxCactusHeight: this.maxCactusHeight
+             }, {
+               flowerPatchDistApart: this.flowerPatchDistApart,
+               defaultFlowerInsidePatchSpawnChance: this.defaultFlowerInsidePatchSpawnChance,
+               defaultFlowerPatchRadius: this.defaultFlowerPatchRadius,
+               dandelionChance: this.dandelionChance,
+               poppyChance: this.poppyChance,
+               forgetMeNotChance: this.forgetMeNotChance,
+               redTulipChance: this.redTulipChance,
+               pinkTulipChance: this.pinkTulipChance,
+               whiteTulipChance: this.whiteTulipChance,
+               orangeTulipChance: this.orangeTulipChance,
+               daisyChance: this.daisyChance,
+ ... (66 more added lines; see GitHub link above)
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7492-L7493` → after: `L5878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR5878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L5878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L5878) · [Before (L7492-L7493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7492-L7493)

```diff
-             }
-             return bh
+               of this.treeChances) this.totalTreeChance += mm
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7495-L7530` → after: `L5880-L5905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR5880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L5880-L5905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L5880-L5905) · [Before (L7495-L7530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7495-L7530)

```diff
-           buildRavineCaveMetadataForChunk(hh) {
-             const bh = [];
-             for (let Bh = 0; Bh < this.ravineCaveMetadata.length; Bh++) {
-               const Vh = this.ravineCaveMetadata[Bh],
-                 kh = Vh.ravinePointGenerator.getSurroundingFeatures(hh[0], hh[1]);
-               for (const hh of kh) {
-                 const kh = hh[0],
-                   Oh = hh[1],
-                   vh = new Rh.l(`rav${kh}|${Oh}|${Bh}${this.seed}`),
-                   Zh = Vh.ravineWidthDistribution.sample(vh),
-                   nh = Vh.ravineLengthDistribution.sample(vh),
-                   oh = Vh.ravineFloorYDistribution.sample(vh),
-                   Wh = Vh.ravineHeightDistribution.sample(vh),
-                   Th = [Vh.ravineXZDirectionDistribution.sample(vh), Vh.ravineXZDirectionDistribution.sample(vh)];
-                 (0, xh.J)(Th);
-                 const Hh = Math.SQRT2 * Vh.ravineXZPerturbNoiseGenerator.maxMagnitude(),
- ... (20 more removed lines; see GitHub link above)
+           xzId(mm, xm) {
+             return `${mm}|${xm}`
+           }
+           getHeightmapVal(mm, xm) {
+             return this.offsettedHeight + this._heightmapSimplex.getOctaves(mm, xm)
+           }
+           carveGround(mm, xm, Qm) {
+             return null
+           }
+           getTopsoilBlock(mm, xm, Qm) {
+             return this.topsoilBlockType
+           }
+           getLowsoilBlockType(mm, xm, Qm, am) {
+             return this.lowsoilBlockType
+           }
+           getStrataBlock(mm, xm, Qm, am) {
+ ... (10 more added lines; see GitHub link above)
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7532-L7556` → after: `L5907-L5909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR5907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L5907-L5909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L5907-L5909) · [Before (L7532-L7556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7532-L7556)

```diff
-           buildSphereCaveMetadataForChunk(hh) {
-             const bh = [];
-             for (let Bh = 0; Bh < this.sphereCaveMetadata.length; Bh++) {
-               const xh = this.sphereCaveMetadata[Bh],
-                 Vh = xh.spherePointGenerator.getSurroundingFeatures(hh[0], hh[1]);
-               for (const hh of Vh) {
-                 const Vh = hh[0],
-                   kh = hh[1],
-                   Oh = new Rh.l(`sph${Vh}|${kh}|${Bh}${this.seed}`),
-                   vh = xh.sphereRadiusDistribution.sample(Oh),
-                   Zh = vh * vh,
-                   nh = xh.sphereCentreYDistribution.sample(Oh),
-                   oh = vh + Math.SQRT2 * xh.sphereXZPerturbNoiseGenerator.maxMagnitude();
-                 bh.push({
-                   caveType: xh.caveType,
-                   sphereRadiusSquared: Zh,
- ... (9 more removed lines; see GitHub link above)
+           hasPrefabs(mm, xm) {
+             const Qm = this.prefabDataPerType[mm];
+             return null !== Qm && Qm.density === xm
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7558-L7563` → after: `L5911-L5912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR5911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L5911-L5912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L5911-L5912) · [Before (L7558-L7563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7558-L7563)

```diff
-         }
-         var Yh = Bh(384),
-           Qh = Bh(66939);
-         class Lh {
-           constructor(hh) {
-             this.itemMetadata = hh
+           canPlaceSurfacePrefab(mm, xm) {
+             return !0
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7565-L7569` → after: `L5914-L5915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR5914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L5914-L5915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L5914-L5915) · [Before (L7565-L7569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7565-L7569)

```diff
-           getPossibleEnchantmentsForItem(hh) {
-             var bh, Bh;
-             if (!Object.hasOwn(this.itemMetadata, hh)) return [];
-             const xh = this.itemMetadata[hh].name;
-             return null !== (bh = null !== (Bh = ph[xh]) && void 0 !== Bh ? Bh : ph[xh.slice(xh.lastIndexOf(" ") + 1)]) && void 0 !== bh ? bh : []
+           allowsPrefab(mm, xm, Qm, am, Xm) {
+             return !0
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7571-L7590` → after: `L5917-L5919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR5917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L5917-L5919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L5917-L5919) · [Before (L7571-L7590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7571-L7590)

```diff
-           chooseRandomEnchantmentAttributes(hh, bh, Bh, xh) {
-             const Vh = [...Bh],
-               kh = {
-                 enchantments: {},
-                 enchantmentTier: bh,
-                 id: xh
-               },
-               Oh = dh[bh];
-             for (let Zh = 0; Zh < Oh; Zh++) {
-               var vh;
-               if (0 === Vh.length) {
-                 console.warn("Ran out of enchantments to choose from");
-                 break
-               }
-               const {
-                 enchantments: bh
- ... (4 more removed lines; see GitHub link above)
+           getRandomPrefab(mm, xm, Qm) {
+             const am = this.prefabDataPerType[xm];
+             return null === am || am.density !== Qm ? null : am.distribution.sample(mm)
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7593-L7675` → after: `L5922-L5930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR5922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L5922-L5930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L5922-L5930) · [Before (L7593-L7675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7593-L7675)

```diff
-         const ph = {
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
-             Pickaxe: ["Break Speed", "Momentum", "Mining Yield", "Mining Aura"],
-             Spade: ["Break Speed", "Momentum", "Digging Aura"],
-             Axe: ["Break Speed", "Momentum", "Lumber Aura"],
- ... (67 more removed lines; see GitHub link above)
+         class sm extends dm {
+           constructor(mm, xm, Qm, Xm, Om) {
+             super(mm, xm, Qm, `${Xm}Desert`, Om, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null), this.key = "desert", this.grassChance = 0, this.tallGrassChance = 0, this.cactusChance = 6e-4, this.flowerPatchDistApart = 200, this.chiliPepperChance = 30, th … [truncated]
+               amplitude: 2,
+               frequency: 1 / 70
+             }, {
+               amplitude: 1,
+               frequency: 1 / 30
+             }], `${Xm}DesertBiomeHeightMap`)
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7677-L7679` → after: `L5932-L5935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR5932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L5932-L5935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L5932-L5935) · [Before (L7677-L7679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7677-L7679)

```diff
-           static
-           for (hh) {
-             return Ph(hh)
+         }
+         class Gm extends sm {
+           constructor() {
+             super(...arguments), this.key = "manyCactusDesert", this.cactusChance = .05
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7681-L7684` → after: `L5937-L5952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR5937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L5937-L5952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L5937-L5952) · [Before (L7681-L7684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7681-L7684)

```diff
-           getBlockIdMapping(hh, bh) {
-             const Bh = this.getBlockIdMappingKey(hh, bh);
-             let xh = this.blockIdMappings.get(Bh);
-             return void 0 === xh && Jh.includes(hh) && (xh = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, hh, bh), this.blockIdMappings.set(Bh, xh)), xh
+         }
+         class fm extends sm {
+           constructor(mm, xm, Qm, Om, gm) {
+             super(mm, xm, Qm, Om, gm, Tm(nm.i.VERY_HIGH, [{
+               Dx: "treePalmLarge1",
+               frequency: 45
+             }, {
+               Dx: "treePalmLarge2",
+               frequency: 45
+             }])), this.key = "oasis", this.hasScatteredLakes = !0, this.maxPrefabDistFromLakeEdge = 18, this.tags.push(Xm.b.OASIS), this._heightmapSimplex = new am.g([{
+               amplitude: 1,
+               frequency: 1 / 90
+             }, {
+               amplitude: .5,
+               frequency: 1 / 35
+             }], `${Om}OasisBiomeHeightMap`)
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7686-L7687` → after: `L5954-L5955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR5954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L5954-L5955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L5954-L5955) · [Before (L7686-L7687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7686-L7687)

```diff
-           turnBlockId(hh, bh, Bh) {
-             return this.mapBlockId(this.blockMetadata[hh], bh, this.getRotationMapping(bh, Bh), Bh)
+           canPlaceSurfacePrefab(mm, xm) {
+             return !(this.worldGenerator.getDistToLakeEdge(mm, xm, this.maxPrefabDistFromLakeEdge) > this.maxPrefabDistFromLakeEdge)
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7689-L7690` → after: `L5957-L5960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR5957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L5957-L5960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L5957-L5960) · [Before (L7689-L7690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7689-L7690)

```diff
-           getBlockIdMappingKey(hh, bh) {
-             return `r${hh}|m${Number(bh)}`
+         }
+         class hm extends sm {
+           constructor(mm, xm, Qm, am, Xm) {
+             super(mm, xm, Qm, `${am}RedDesert`, Xm), this.key = "redDesert", this.chiliPepperChance = 30, this.lavaChiliPepperChance = 30, this.topsoilBlockType = xm["Red Sand"].id, this.lowsoilBlockType = xm["Red Sand"].id
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7692-L7699` → after: `L5962-L5971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR5962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L5962-L5971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L5962-L5971) · [Before (L7692-L7699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7692-L7699)

```diff
-           createBlockIdMapping(hh, bh, Bh, xh) {
-             const Vh = new Uint16Array(bh + 1),
-               kh = this.getRotationMapping(Bh, xh);
-             for (const Oh in hh) {
-               const bh = hh[Oh];
-               Vh[bh.id] = this.mapBlockId(bh, Bh, kh, xh)
-             }
-             return Vh
+         }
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

#### 177. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7701-L7709` → after: `L5973-L5976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR5973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L5973-L5976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L5973-L5976) · [Before (L7701-L7709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7701-L7709)

```diff
-           getRotationMapping(hh, bh) {
-             const Bh = Math.round(hh / 90),
-               xh = new Uint8Array(4);
-             for (let Vh = 0; Vh < 4; Vh++) xh[Vh] = (4 + Vh - Bh) % 4;
-             if (bh) {
-               let hh = xh[0];
-               xh[0] = xh[1], xh[1] = hh, hh = xh[2], xh[2] = xh[3], xh[3] = hh
-             }
-             return xh
+         }
+         class Nm extends Um {
+           constructor() {
+             super(...arguments), this.key = "tallGrassPlains", this.grassChance = .06, this.tallGrassChance = .12
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7711-L7770` → after: `L5978-L5987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR5978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L5978-L5987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L5978-L5987) · [Before (L7711-L7770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7711-L7770)

```diff
-           mapBlockId(hh, bh, Bh, xh) {
-             var Vh, kh, Oh, vh;
-             const {
-               blockMetadata: Zh
-             } = this, Rh = Math.round(bh / 90), {
-               id: nh,
-               meta: oh
-             } = hh, {
-               rot: Wh,
-               rootName: Th,
-               metaStr: Hh
-             } = oh;
-             let th;
-             const [, fh, Xh] = null !== (Vh = Nh.exec(Hh)) && void 0 !== Vh ? Vh : [], Kh = !0 === (null === (kh = Zh[Th]) || void 0 === kh ? void 0 : kh.connectedTexture) ? null === (Oh = sh.exec(Hh)) || void 0 === Oh ? void 0 : Oh[1] : void 0, mh = !0 === (null === (vh = Zh[Th] … [truncated]
-             if (null !== mh) {
-               var wh, lh, Ch;
- ... (44 more removed lines; see GitHub link above)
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

#### 179. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7773-L7831` → after: `L5990-L5993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR5990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L5990-L5993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L5990-L5993) · [Before (L7773-L7831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7773-L7831)

```diff
-         var Uh = Bh(66803),
-           Ah = Bh.n(Uh);
-         let Mh = (hh, bh, Bh) => {
-             let xh = (2 << Math.log(hh.length - 1) / Math.LN2) - 1,
-               Vh = -~(1.6 * xh * bh / hh.length);
-             return function() {
-               let kh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bh,
-                 Oh = "";
-               for (;;) {
-                 let bh = Bh(Vh),
-                   vh = 0 | Vh;
-                 for (; vh--;)
-                   if (Oh += hh[bh[vh] & xh] || "", Oh.length === kh) return Oh
-               }
-             }
-           },
- ... (43 more removed lines; see GitHub link above)
+         class Im extends Um {
+           constructor(mm, xm, Qm, am, Xm) {
+             super(mm, xm, Qm, am, Xm, Tm(nm.i.MEDIUM, Am)), this.key = "snowyPlains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 9e-4, this.tallGrassChance = 1e-4, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTuli … [truncated]
+           }
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7833-L7849` → after: `L5995-L5999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR5995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L5995-L5999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L5995-L5999) · [Before (L7833-L7849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7833-L7849)

```diff
- 
-         function nb(hh, bh) {
-           return null === bh ? function(hh) {
-             return [{
-               seedPrefix: "crystal",
-               anchorOptions: Rb(hh, "Crystal", {
-                 Yb: !0,
-                 Qb: !0,
-                 Lb: !0
-               }),
-               clusterBoxSize: 4,
-               Ib: .8,
-               Jb: 0,
-               pb: .12,
-               Nb: .25,
-               shallowClusterY: -20,
- ... (1 more removed lines; see GitHub link above)
+         class Em extends dm {
+           constructor(mm, xm, Qm, Xm, Om) {
+             super(mm, xm, Qm, `${Xm}Forest`, Om, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Tm(nm.i.MEDIUM, Zm.ruins, Zm.trees)), this.key = "forest", this.mapleTreeChance = 15, this.aspenTreeChance = 1, this.flowerPatchDistApart = 28, this.redMushroomChance … [truncated]
+               amplitude: 4,
+               frequency: 1 / 70
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7851-L7879` → after: `L6001-L6004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6001-L6004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6001-L6004) · [Before (L7851-L7879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7851-L7879)

```diff
-               seedPrefix: "mushroom",
-               anchorOptions: Rb(hh, "Glowing Mushroom", {
-                 Yb: !0,
-                 Qb: !0,
-                 Lb: !1
-               }),
-               clusterBoxSize: 4,
-               Ib: .7,
-               Jb: 2,
-               pb: .58
-             }]
-           }(hh) : bh.map((bh => function(hh, bh) {
-             const Bh = bh.Sb;
-             return {
-               seedPrefix: bh.blockName,
-               anchorOptions: Rb(hh, bh.blockName, {
- ... (13 more removed lines; see GitHub link above)
+               amplitude: 2,
+               frequency: 1 / 30
+             }], `${Xm}ForestBiomeHeightMap`)
+           }
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7881-L7887` → after: `L6006-L6008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6006-L6008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6006-L6008) · [Before (L7881-L7887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7881-L7887)

```diff
- 
-         function ob(hh, bh, Bh, xh, Vh) {
-           for (let vh = 0; vh < Bh.numCaveTypes; vh++) {
-             if (xh && 0 !== Bh.caveTypeToBlockIds[vh]) continue;
-             const Zh = Bh.getOrGenerate(hh, bh, vh, kh.b.FloorY);
-             if (Zh === Oh.q) continue;
-             Tb(Vh, Zh, Bh.getOrGenerate(hh, bh, vh, kh.b.CeilingY))
+         class Bm extends Em {
+           constructor() {
+             super(...arguments), this.key = "plumForest", this.pumpkinChance = 30, this.melonChance = 0, this.aspenTreeChance = 0, this.plumTreeChance = 1
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7890-L7893` → after: `L6011-L6014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6011-L6014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6011-L6014) · [Before (L7890-L7893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7890-L7893)

```diff
- 
-         function Wb(hh, bh, Bh, xh) {
-           const Vh = [];
-           return ob(hh, bh, Bh, xh, Vh), Vh
+         class pm extends Em {
+           constructor() {
+             super(...arguments), this.key = "pearForest", this.melonChance = 30, this.aspenTreeChance = 0, this.pearTreeChance = 1
+           }
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7895-L7901` → after: `L6016-L6018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6016-L6018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6016-L6018) · [Before (L7895-L7901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7895-L7901)

```diff
- 
-         function Tb(hh, bh, Bh) {
-           let xh = 0;
-           for (; xh < hh.length;) {
-             const Vh = hh[xh];
-             if (bh > Vh.ceilingY) break;
-             Bh < Vh.floorY ? xh++ : (bh = Math.min(Vh.floorY, bh), Bh = Math.max(Vh.ceilingY, Bh), hh.splice(xh, 1))
+         class lm extends Em {
+           constructor(mm, xm, Qm, am, Om) {
+             super(mm, xm, Qm, am, Om, Tm(nm.i.MEDIUM, Zm.ruins)), this.key = "autumnForest", this.flowerPatchDistApart = 13, this.fallenMapleLeavesChance = 800, this.pumpkinChance = 30, this.melonChance = 0, this.autumnFernChance = .01, this.autumnMapleTreeChance = 15, this.autum … [truncated]
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7908-L7910` → after: `L6021-L6047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6021-L6047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6021-L6047) · [Before (L7908-L7910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7908-L7910)

```diff
-         class Hb {
-           constructor(hh) {
-             this.caveHeightmapVals = hh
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
+               Dx: "rockJungleLarge3",
+ ... (11 more added lines; see GitHub link above)
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7912-L7913` → after: `L6049-L6052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6049-L6052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6049-L6052) · [Before (L7912-L7913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7912-L7913)

```diff
-           generate(hh, bh) {
-             return Wb(hh, bh, this.caveHeightmapVals, !1)
+         }
+         class im extends Em {
+           constructor(mm, xm, Qm, am, Xm) {
+             super(mm, xm, Qm, am, Xm, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Tm(nm.i.MEDIUM, km.ruins, km.trees)), this.key = "pineForest", this.minDistanceFromOrigin = 200, this.grassChance = 0, this.tallGrassChance = 0, this.pineGrassChance = .02, this … [truncated]
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7916-L7918` → after: `L6055-L6057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6055-L6057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6055-L6057) · [Before (L7916-L7918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7916-L7918)

```diff
-         class tb {
-           constructor(hh, bh, Bh, xh) {
-             this.caveHeightmapVals = hh, this.heightmapVals = bh, this.surfaceMargin = Bh, this.minCaveHeight = xh
+         class Wm extends im {
+           constructor(mm, xm, Qm, am, Xm) {
+             super(mm, xm, Qm, am, Xm), this.key = "snowyPineForest", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cranberryChanc … [truncated]
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7920-L7935` → after: `L6059-L6062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6059-L6062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6059-L6062) · [Before (L7920-L7935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7920-L7935)

```diff
-           generate(hh, bh) {
-             const Bh = Wb(hh, bh, this.caveHeightmapVals, !0);
-             if (0 === Bh.length) return Bh;
-             const xh = this.heightmapVals.getOrGenerate(hh, bh, kh.d.GroundHeight) - this.surfaceMargin,
-               {
-                 minCaveHeight: Vh
-               } = this,
-               Oh = [];
-             for (const kh of Bh) {
-               const hh = Math.min(kh.ceilingY, xh);
-               hh - kh.floorY + 1 < Vh || Oh.push(hh === kh.ceilingY ? kh : {
-                 floorY: kh.floorY,
-                 ceilingY: hh
-               })
-             }
-             return Oh
+         }
+         class jm extends Em {
+           constructor(mm, xm, Qm, am, Xm) {
+             super(mm, xm, Qm, `${am}Blue`, Xm), this.key = "bluebellForest", this.bluebellChance = 10, this.melonChance = 0, this.flowerPatchDistApart = 12, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance … [truncated]
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7938-L7940` → after: `L6065-L6067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6065-L6067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6065-L6067) · [Before (L7938-L7940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7938-L7940)

```diff
-         class fb {
-           constructor(hh, bh, Bh, Vh) {
-             this.heightmapVals = hh, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new xh.q(new Hb(bh)), this.decoratableCavesCache = new xh.q(new tb(bh, hh, Bh, Vh))
+         class qm extends Em {
+           constructor(mm, xm, Qm, am, Xm) {
+             super(mm, xm, Qm, am, Xm, Tm(nm.i.MEDIUM, Zm.trees)), this.key = "cherryForest", this.mapleTreeChance = 1, this.aspenTreeChance = 1, this.cherryTreeChance = 15, this.flowerPatchDistApart = 12, this.defaultFlowerInsidePatchSpawnChance = .4, this.defaultFlowerPatchRadiu … [truncated]
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7942-L7943` → after: `L6069-L6078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6069-L6078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6069-L6078) · [Before (L7942-L7943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7942-L7943)

```diff
-           getAllCaves(hh, bh) {
-             return this.allCavesCache.getOrGenerate(hh, bh)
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

#### 191. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7945-L7946` → after: `L6080-L6092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6080-L6092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6080-L6092) · [Before (L7945-L7946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7945-L7946)

```diff
-           getGroundHeight(hh, bh) {
-             return this.heightmapVals.getOrGenerate(hh, bh, kh.d.GroundHeight)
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

#### 192. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7948-L7949` → after: `L6094-L6202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6094-L6202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6094-L6202) · [Before (L7948-L7949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7948-L7949)

```diff
-           getDecoratableCaves(hh, bh) {
-             return this.decoratableCavesCache.getOrGenerate(hh, bh)
+           getHeightmapVal(mm, xm) {
+             const Qm = this.ridgedNoiseAmplitude - Math.abs(this.ridgedNoiseOctave1.getOctaves(mm, xm)) - Math.abs(this.ridgedNoiseOctave2.getOctaves(mm, xm));
+             return this.offsettedHeight + Qm + this.nonRidgedNoise.getOctaves(mm, xm)
+           }
+           getTopsoilBlock(mm, xm, Qm) {
+             return xm > 80 ? this.blockMetadata.Snow.id : xm > 60 ? this.blockMetadata.Stone.id : this.blockMetadata["Grass Block"].id
+           }
+           getLowsoilBlockType(mm, xm, Qm, am) {
+             return xm > 85 && xm >= am - 2 ? this.blockMetadata.Snow.id : xm > 57 ? this.blockMetadata.Stone.id : xm > 53 ? this.blockMetadata["Rocky Dirt"].id : this.blockMetadata.Dirt.id
+           }
+         }
+         class Cm extends Um {
+           constructor(mm, xm, Qm, Xm, Om) {
+             super(mm, xm, Qm, Xm, Om, Tm(nm.i.HIGH, [{
+               Dx: "treeSpectralLarge1",
+               frequency: 4
+ ... (93 more added lines; see GitHub link above)
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7952-L7965` → after: `L6205-L6213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6205-L6213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6205-L6213) · [Before (L7952-L7965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7952-L7965)

```diff
- 
-         function Xb(hh, bh, Bh, xh) {
-           if (bh > xh.getGroundHeight(hh, Bh)) return !1;
-           const Vh = xh.getAllCaves(hh, Bh);
-           for (const kh of Vh)
-             if (bh >= kh.floorY && bh <= kh.ceilingY) return !1;
-           return !0
-         }
- 
-         function Kb(hh, bh, Bh, xh, Vh, kh) {
-           let Oh = null;
-           const vh = [];
-           for (const Zh of xh) {
-             Xb(hh + Zh.offset[0], bh + Zh.offset[1], Bh + Zh.offset[2], kh) && (Zh.offset === Bb ? Oh = Zh : vh.push(Zh))
+         class Hm extends dm {
+           constructor(mm, xm, Qm, Om, nm, gm) {
+             super(mm, xm, Qm, `${Om}Custom_${gm.Cx}_${gm.Rx}`, nm), this.key = "custom", this.grassChance = 0, this.tallGrassChance = 0, this.mapleTreeChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.flowerPatchDistApart = null, this.treeMinD … [truncated]
+               amplitude: 4,
+               frequency: 1 / 70
+             }, {
+               amplitude: 2,
+               frequency: 1 / 30
+             }], `${Om}CustomBiomeHeightMap`)
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7970-L7980` → after: `L6232-L6263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6232-L6263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6232-L6263) · [Before (L7970-L7980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7970-L7980)

```diff
-           constructor(hh, bh, Bh) {
-             let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-             this.KW = bh, this.seed = Bh, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
-             const kh = nb(hh, xh);
-             let Oh = 0,
-               vh = 0;
-             for (const Vh of kh) {
-               var Zh;
-               if (!Number.isInteger(Vh.clusterBoxSize) || Vh.clusterBoxSize < 2 || Vh.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${Vh.seedPrefix}" has invalid clusterBoxSize (${Vh.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs … [truncated]
-               const hh = Vh.clusterBoxSize >> 1;
-               hh > Oh && (Oh = hh), vh += Math.max(Vh.pb, null !== (Zh = Vh.Nb) && void 0 !== Zh ? Zh : Vh.pb)
+           constructor(mm, xm, Qm, Xm, nm, Ym) {
+             this.biomePointGen = void 0, this.biomeOffsetSimplex = void 0, this.biomeOffsetBound = void 0, this.veryHighSurfacePrefabCells = new WeakMap, this.baseBiome = void 0, this.biomesTotalFrequency = void 0, this.zx = void 0, this.anyStrata = void 0, this.biomeFrequencies  … [truncated]
+               amplitude: 1,
+               frequency: .2
+             }, {
+               amplitude: 5,
+               frequency: 1 / 70
+             }], `${Qm}BiomeOffsetSimplex`), this.biomeOffsetBound = Math.ceil((0, Om.y)(this.biomeOffsetSimplex)), this.baseBiome = new am.h(Xm, nm, mm, Qm, {
+               oreGenerator: xm
+             }), this.baseBiome.init(), this.zx = Ym, this.anyStrata = Ym.some((mm => {
+               let {
+                 biome: xm
+               } = mm;
+               return xm.strataDepth > 0
+             })), this.biomesTotalFrequency = 0, this.biomeFrequencies = new Array(this.zx.length);
+             for (let am = 0; am < this.zx.length; am++) {
+ ... (16 more added lines; see GitHub link above)
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7985-L7998` → after: `L6266-L6280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6266-L6280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6266-L6280) · [Before (L7985-L7998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7985-L7998)

```diff
-           getDecorationsForChunkColumn(hh, bh, Bh, xh) {
-             const Vh = [],
-               kh = this.KW,
-               Oh = hh + kh,
-               vh = bh + kh,
-               Zh = new fb(Bh, xh, 4, 3),
-               Rh = hh + (kh >> 1),
-               nh = bh + (kh >> 1),
-               oh = this.pointsGen.getPointsAroundPoint(Rh, nh),
-               Wh = this.maxHalfBox;
-             for (const Th of oh) {
-               const Bh = Th[0],
-                 xh = Th[1];
-               Bh + Wh <= hh || Bh - Wh >= Oh || xh + Wh <= bh || xh - Wh >= vh || this.collectClusterPlacements(Bh, xh, hh, Oh, bh, vh, Zh, Vh)
+           generate(mm, xm) {
+             const [Qm, am] = this.getBiomeOffsets(mm, xm), Xm = this.biomePointGen.getKClosestPointsWithWeights(mm + Qm, xm + am, 60), Om = [];
+             for (let nm = 0; nm < Xm.length; nm++) {
+               const mm = Xm[nm],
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

#### 196. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8002-L8004` → after: `L6284-L6286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6284-L6286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6284-L6286) · [Before (L8002-L8004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8002-L8004)

```diff
-           static addCaveDecorationsToChunk(hh, bh, Bh, xh, Vh, kh) {
-             const Oh = Bh + Vh;
-             for (const vh of kh) vh.y >= Bh && vh.y < Oh && hh.set(vh.x - bh, vh.y - Bh, vh.z - xh, vh.iZ)
+           getBiome(mm, xm) {
+             const [Qm, am] = this.getBiomeOffsets(mm, xm), Xm = this.biomePointGen.getClosestPoint(mm + Qm, xm + am);
+             return this.getBiomeForBiomePoint(Xm)
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8006-L8019` → after: `L6288-L6296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6288-L6296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6288-L6296) · [Before (L8006-L8019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8006-L8019)

```diff
-           collectClusterPlacements(hh, bh, Bh, xh, Vh, kh, Oh, vh) {
-             const Zh = Oh.getDecoratableCaves(hh, bh);
-             if (0 === Zh.length) return;
-             const nh = new Rh.l(`${this.seed}|${hh}|${bh}|cluster`),
-               oh = nh.next(),
-               Wh = nh.next(),
-               Th = nh.next(),
-               Hh = Zh[Math.floor(oh * Zh.length)],
-               th = Hh.floorY + Math.floor(Wh * (Hh.ceilingY - Hh.floorY + 1));
-             let fh = 0,
-               Xh = null;
-             for (const Rh of this.configs)
-               if (fh += Zb(Rh, th), Th < fh) {
-                 Xh = Rh;
+           regionMayHaveScatteredLakes(mm, xm) {
+             const Qm = this.biomePointGen.gridSize;
+             if (mm >= this.lastScatteredLakeCellX * Qm + this.biomeOffsetBound && mm < (this.lastScatteredLakeCellX + 1) * Qm - this.biomeOffsetBound && xm >= this.lastScatteredLakeCellZ * Qm + this.biomeOffsetBound && xm < (this.lastScatteredLakeCellZ + 1) * Qm - this.biomeOffse … [truncated]
+             const [am, Xm] = this.getBiomeOffsets(mm, xm), Om = mm + am, nm = xm + Xm, gm = this.biomePointGen.getCellCoordFromGlobalCoord(Om, nm), Ym = gm[0], cm = gm[1];
+             if (Ym === this.lastScatteredLakeCellX && cm === this.lastScatteredLakeCellZ) return this.lastScatteredLakeCellResult;
+             let Km = !1;
+             for (const ym of this.biomePointGen.getPointsAroundPoint(Om, nm))
+               if (this.getBiomeForBiomePoint(ym).biome.hasScatteredLakes) {
+                 Km = !0;
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8021-L8024` → after: `L6298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6298) · [Before (L8021-L8024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8021-L8024)

```diff
-               } if (null === Xh) return;
-             const Kh = [];
-             if (this.scatterClusterCells(hh, th, bh, Xh, Oh, nh, Kh), !(Kh.length < Xh.Jb))
-               for (const Rh of Kh) Rh.x >= Bh && Rh.x < xh && Rh.z >= Vh && Rh.z < kh && vh.push(Rh)
+               } return this.lastScatteredLakeCellX = Ym, this.lastScatteredLakeCellZ = cm, this.lastScatteredLakeCellResult = Km, Km
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8026-L8050` → after: `L6300-L6316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6300-L6316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6300-L6316) · [Before (L8026-L8050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8026-L8050)

```diff
-           scatterClusterCells(hh, bh, Bh, xh, Vh, kh, Oh) {
-             const {
-               clusterBoxSize: vh,
-               Ib: Zh,
-               anchorOptions: Rh
-             } = xh, nh = vh >> 1, oh = hh - nh, Wh = bh - nh, Th = Bh - nh;
-             for (let Hh = 0; Hh < nh; Hh++)
-               for (let hh = 0; hh < nh; hh++)
-                 for (let bh = 0; bh < nh; bh++) {
-                   const Bh = kh.next(),
-                     xh = kh.next(),
-                     vh = kh.next();
-                   if (Bh >= Zh) continue;
-                   const nh = Math.floor(8 * xh),
-                     th = oh + 2 * Hh + (1 & nh),
-                     fh = Wh + 2 * hh + (nh >> 1 & 1),
- ... (9 more removed lines; see GitHub link above)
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

#### 200. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8052-L8149` → after: `L6318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6318) · [Before (L8052-L8149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8052-L8149)

```diff
-           }
-         }
- 
-         function wb(hh, bh, Bh, xh) {
-           const Vh = xh.getDecoratableCaves(hh, Bh);
-           for (const kh of Vh)
-             if (bh >= kh.floorY && bh <= kh.ceilingY) return !0;
-           return !1
-         }
-         var lb = Bh(66918),
-           Cb = Bh(66826);
-         const ib = [{
-           blockName: "Moonstone Ore",
-           radius: 2,
-           yb: 40,
-           tb: -85,
- ... (82 more removed lines; see GitHub link above)
+                 if (Qm) return !0
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8151-L8156` → after: `L6320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6320) · [Before (L8151-L8156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8151-L8156)

```diff
-             }
-           }
-         }
-         class Qb {
-           constructor() {
-             this.blocks = [], this.startY = 0
+             return !1
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8158-L8159` → after: `L6322-L6326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6322-L6326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6322-L6326) · [Before (L8158-L8159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8158-L8159)

```diff
-           set(hh, bh, Bh, xh) {
-             return this.blocks.push(hh, this.startY + bh, Bh, xh), xh
+           getBiomeOffsets(mm, xm) {
+             if (mm === this.lastBiomeOffsetAtX && xm === this.lastBiomeOffsetAtZ) return this.lastBiomeOffsets;
+             const Qm = Math.floor(this.biomeOffsetSimplex.getOctaves(mm, xm)),
+               am = Math.floor(this.biomeOffsetSimplex.getOctaves(mm + 500, xm + 860));
+             return this.lastBiomeOffsetAtX = mm, this.lastBiomeOffsetAtZ = xm, this.lastBiomeOffsets[0] = Qm, this.lastBiomeOffsets[1] = am, this.lastBiomeOffsets
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8161-L8164` → after: `L6328-L6332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6328-L6332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6328-L6332) · [Before (L8161-L8164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8161-L8164)

```diff
-         }
-         class Lb {
-           constructor(hh, bh, Bh, xh) {
-             this.KW = hh, this.biomeSelector = bh, this.seed = Bh, this.random = new Rh.l(""), this.lilyPadId = void 0, this.lilyPadId = xh["Lily Pad"].id
+           getBiomeForBiomePoint(mm) {
+             if (this.mostRecentlyAccessedBiome && mm[0] === this.mostRecentlyAccessedPtForBiome[0] && mm[1] === this.mostRecentlyAccessedPtForBiome[1]) return this.mostRecentlyAccessedBiome;
+             const xm = (0, cm.e)(mm[0], mm[1]);
+             let Qm = this.biomesByPoint.get(xm);
+             return void 0 === Qm && (Qm = this.pickBiomeForBiomePoint(mm), this.biomesByPoint.size >= 1024 && this.biomesByPoint.clear(), this.biomesByPoint.set(xm, Qm)), this.mostRecentlyAccessedBiome = Qm, this.mostRecentlyAccessedPtForBiome[0] = mm[0], this.mostRecentlyAccesse … [truncated]
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8166-L8184` → after: `L6334-L6344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6334-L6344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6334-L6344) · [Before (L8166-L8184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8166-L8184)

```diff
-           getInfoForChunkColumn(hh, bh, Bh, xh, Vh, vh) {
-             const Zh = [],
-               Rh = [],
-               nh = [],
-               oh = new Qb;
-             let Wh = 1 / 0,
-               Th = -1 / 0,
-               Hh = !1;
-             for (let th = hh; th < hh + this.KW; th++)
-               for (let fh = bh; fh < bh + this.KW; fh++) {
-                 const Xh = this.biomeSelector.getBiomeFromId(Vh.biomeIds.get(th, fh)),
-                   mh = Bh.getOrGenerate(th, fh, kh.d.GroundHeight),
-                   wh = Bh.getOrGenerate(th, fh, kh.d.WaterHeight);
-                 Wh = Math.min(Wh, mh), Th = Math.max(Th, mh);
-                 const lh = th - hh,
-                   Ch = fh - bh;
- ... (3 more removed lines; see GitHub link above)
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
+                   break
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8186-L8189` → after: `L6346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6346) · [Before (L8186-L8189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8186-L8189)

```diff
-                 let ih = Xh.floraGenerator;
-                 if (Xh.hasScatteredLakes && this.isBesideLake(th, fh, Bh) && (this.random.reseed(`${th}|${fh}|${this.seed}oasisShore`), this.random.next() < .85 && (Rh.push(lh, mh, Ch), ih = this.biomeSelector.baseBiome.floraGenerator)), !Kh.isInCave(th, mh, fh, xh) && !uh.e.isWi … [truncated]
-                   for (let Bh = mh + 1; Bh <= mh + Xh.maxFloraHeight; Bh += this.KW) oh.startY = Bh, ih.addBiomeFloraToColumn(oh, hh, bh, th, Bh, fh, mh)
-               }
+             }
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8191-L8197` → after: `L6348-L6349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6348-L6349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6348-L6349) · [Before (L8191-L8197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8191-L8197)

```diff
-               minTerrainHeight: Wh,
-               maxTerrainHeight: Th,
-               hasWater: Hh,
-               water: new Int32Array(Zh),
-               banks: new Int32Array(Rh),
-               flora: new Int32Array(oh.blocks),
-               lilyPads: new Int32Array(nh)
+               biome: Xm,
+               biomeId: am
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8200-L8209` → after: `L6352-L6363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6352-L6363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6352-L6363) · [Before (L8200-L8209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8200-L8209)

```diff
-           static hasFloraAt(hh, bh, Bh, xh) {
-             let {
-               flora: Vh
-             } = hh;
-             for (let kh = 0; kh < Vh.length; kh += 4)
-               if (Vh[kh] === bh && Vh[kh + 2] === Bh && xh.has(Vh[kh + 3])) return !0;
-             return !1
-           }
-           isInsideWater(hh, bh, Bh) {
-             return Bh.getOrGenerate(hh + 1, bh, kh.d.WaterHeight) !== Oh.u && Bh.getOrGenerate(hh - 1, bh, kh.d.WaterHeight) !== Oh.u && Bh.getOrGenerate(hh, bh + 1, kh.d.WaterHeight) !== Oh.u && Bh.getOrGenerate(hh, bh - 1, kh.d.WaterHeight) !== Oh.u
+           getBiomeModifiersForBiomePoint(mm) {
+             if (this.mostRecentlyAccessedModifier && mm[0] === this.mostRecentlyAccessedModifierPt[0] && mm[1] === this.mostRecentlyAccessedModifierPt[1]) return this.mostRecentlyAccessedModifier;
+             const {
+               biomeId: xm
+             } = this.getBiomeForBiomePoint(mm), {
+               Hx: Qm,
+               stoneFrequencies: am,
+               stonesTotalFrequency: Xm
+             } = this.zx[xm], Om = {
+               stoneTypeId: Qm[Fm(am, Xm, new Ym.h(`${mm[0]}|${mm[1]}|${this.seed}Modifiers`))].stoneId
+             };
+             return this.mostRecentlyAccessedModifier = Om, this.mostRecentlyAccessedModifierPt[0] = mm[0], this.mostRecentlyAccessedModifierPt[1] = mm[1], Om
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8211-L8212` → after: `L6365-L6372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6365-L6372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6365-L6372) · [Before (L8211-L8212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8211-L8212)

```diff
-           isBesideLake(hh, bh, Bh) {
-             return this.isLakeWater(hh + 1, bh, Bh) || this.isLakeWater(hh - 1, bh, Bh) || this.isLakeWater(hh, bh + 1, Bh) || this.isLakeWater(hh, bh - 1, Bh)
+           getBiomeInfoForChunkFill(mm, xm, Qm) {
+             const am = {
+               biomeIds: new Om.f(this.vy, [mm, xm]),
+               stoneTypeIds: new Om.f(this.vy, [mm, xm])
+             };
+             for (let Xm = mm; Xm < mm + this.vy; Xm++)
+               for (let mm = xm; mm < xm + this.vy; mm++) am.biomeIds.set(Xm, mm, Qm.biomeId(Xm, mm)), am.stoneTypeIds.set(Xm, mm, Qm.stoneTypeId(Xm, mm));
+             return am
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8214-L8215` → after: `L6374-L6375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6374-L6375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6374-L6375) · [Before (L8214-L8215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8214-L8215)

```diff
-           isLakeWater(hh, bh, Bh) {
-             return Bh.getOrGenerate(hh, bh, kh.d.WaterHeight) !== Oh.u && 1 === Bh.getOrGenerate(hh, bh, kh.d.IsLake)
+           getBiomeFromId(mm) {
+             return this.zx[mm].biome
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8235-L8238` → after: `L6382-L6386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6382-L6386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6382-L6386) · [Before (L8235-L8238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8235-L8238)

```diff
-           for (const Bh of hh) {
-             const hh = (0, hb.e)(Bh);
-             if (null === hh) return null;
-             bh.push(hh)
+           for (const am of mm) xm += am.frequency, Qm.push(am.frequency);
+           return {
+             Hx: mm,
+             stoneFrequencies: Qm,
+             stonesTotalFrequency: xm
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8244-L8252` → after: `L6391-L6405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6391-L6405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6391-L6405) · [Before (L8244-L8252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8244-L8252)

```diff
-           if (!Jb(hh, Vh.d, db)) return null;
-           const bh = hh,
-             Bh = (0, hb.e)(bh.gridSize),
-             xh = (0, hb.e)(bh.minDist);
-           return bh.useJitteredGrid && bh.useKthClosestPoint && "string" === typeof bh.seed && null !== Bh && null !== xh ? {
-             seed: bh.seed,
-             gridSize: Bh,
-             minDistance: xh
-           } : null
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
+           }(mm))
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8255-L8287` → after: `L6408-L6413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6408-L6413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6408-L6413) · [Before (L8255-L8287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8255-L8287)

```diff
-         function gb(hh) {
-           const bh = [];
-           for (const oh of hh.anchorOptions) {
-             const hh = ab([oh.offset[0], oh.offset[1], oh.offset[2], oh.iZ]);
-             if (null === hh) return null;
-             const [Bh, xh, Vh, kh] = hh;
-             bh.push({
-               offset: [Bh, xh, Vh],
-               iZ: kh,
-               below: oh.offset === Bb
-             })
-           }
-           const Bh = ab([hh.clusterBoxSize, hh.Ib, hh.Jb, hh.pb]);
-           if (null === Bh) return null;
-           const [xh, Vh, kh, Oh] = Bh, {
-             Nb: vh,
- ... (17 more removed lines; see GitHub link above)
+         function Fm(mm, xm, Qm) {
+           const am = Qm.next() * xm;
+           let Xm = 0,
+             Om = 0;
+           for (; Xm <= am;) Xm += mm[Om], Om++;
+           return Om - 1
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8291-L8333` → after: `L6417-L6553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6417-L6553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6417-L6553) · [Before (L8291-L8333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8291-L8333)

```diff
-           if (!Jb(hh, lb.b, ["addBiomeFloraToColumn"])) return null;
-           const bh = hh,
-             Bh = ab([bh.grassChance, bh.tallGrassChance, bh.cornChance, bh.spectralGrassChance, bh.pineGrassChance, bh.pineFernChance, bh.jungleTallGrassChance, bh.catnipChance, bh.autumnFernChance]),
-             xh = ab([bh.cactusChance, bh.maxCactusHeight]),
-             kh = function(hh) {
-               const bh = (0, hb.e)(hh.totalFlowerPatchChance);
-               if (null === bh) return;
-               if (!hh.doFlowerGen || !(bh > 0)) return null;
-               const Bh = hh.flowerPatchPointGen,
-                 xh = Jb(Bh, Vh.d, db) ? (0, hb.m)(Bh) : null,
-                 kh = (0, hb.e)(hh.maxPatchRadius);
-               if (null === xh || null === kh || !Array.isArray(hh.flowerInfos)) return;
-               const Oh = [];
-               for (const Vh of hh.flowerInfos) {
-                 var vh, Zh;
-                 const bh = ab([null === Vh || void 0 === Vh ? void 0 : Vh.patchChance, null === Vh || void 0 === Vh ? void 0 : Vh.insidePatchSpawnChance, null === Vh || void 0 === Vh ? void 0 : Vh.patchRadius]),
- ... (27 more removed lines; see GitHub link above)
+           let {
+             vy: xm,
+             blockMetadata: Qm,
+             worldGenerator: Xm,
+             seed: Om,
+             biomeOpts: nm
+           } = mm;
+           const gm = new am.r(xm, Qm, Xm, Om, nm),
+             Ym = new am.x(xm, Qm, Xm, Om, nm),
+             cm = new am.C(xm, Qm, Xm, Om, nm),
+             Km = new am.S(xm, Qm, Xm, Om, nm),
+             ym = new am.K(xm, Qm, Xm, Om, nm),
+             Fm = new am.t(xm, Qm, Xm, Om, nm),
+             bm = new am.O(xm, Qm, Xm, Om, nm),
+             Vm = new am.D(xm, Qm, Xm, Om, nm),
+             Dm = new am.H(xm, Qm, Xm, Om, nm),
+ ... (121 more added lines; see GitHub link above)
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8336-L8478` → after: `L6556-L6570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6556-L6570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6556-L6570) · [Before (L8336-L8478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8336-L8478)

```diff
-         function sb(hh) {
-           const {
-             biomeSelector: bh,
-             surfaceGenerator: Bh,
-             caveDecorationGenerator: xh,
-             chunkFiller: Vh
-           } = hh, kh = Vh.oreGenerator;
-           if (hh.KW !== pb || !Jb(bh, bb.c, ["getBiomeFromId"]) || !Jb(Bh, Lb, ["getInfoForChunkColumn", "isInsideWater", "isBesideLake", "isLakeWater"]) || Bh.KW !== pb || Bh.biomeSelector !== bh || "string" !== typeof Bh.seed || kh.seed !== Bh.seed || xh.seed !== Bh.seed) retur … [truncated]
-           const Oh = function(hh) {
-               if (!Jb(hh, Yb, ["getOreBlocksForChunk"]) || hh.KW !== pb) return null;
-               const bh = [];
-               for (const Bh of hh.eb) {
-                 const hh = Nb(Bh.pointGenerator),
-                   xh = ab([Bh.radius, Bh.tb, Bh.fb, Bh.Pb]);
-                 if (null === hh || null === xh) return null;
-                 const [Vh, kh, Oh, vh] = xh;
- ... (127 more removed lines; see GitHub link above)
+         function Vm(mm, xm) {
+           let {
+             vy: Qm,
+             blockMetadata: Xm,
+             worldGenerator: Om,
+             seed: gm,
+             biomeOpts: Ym
+           } = xm;
+           if (0 === mm.length) throw new Error("buildCustomBiomes requires at least one custom biome");
+           return mm.map((mm => {
+             const xm = new am.n(Qm, Xm, Om, gm, Ym, mm),
+               cm = mm.Hx.map((mm => ({
+                 stoneId: (0, nm.B)(mm.blockName, Xm),
+                 frequency: mm.frequency
+               })));
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8480-L8483` → after: `L6572-L6575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6572-L6575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6572-L6575) · [Before (L8480-L8483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8480-L8483)

```diff
-               origin: [hh[0], hh[1]],
-               radius: Zh,
-               waterHeight: nh,
-               bedHeight: Math.floor(nh - (4 + .35 * Zh))
+               biome: xm,
+               frequency: mm.frequency,
+               altBiome: null,
+               ...ym(cm)
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8485` → after: `L6577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6577) · [Before (L8485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8485)

```diff
-           }
+           }))
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8487-L8489` → after: `L6579-L6601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6579-L6601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6579-L6601) · [Before (L8487-L8489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8487-L8489)

```diff
-         class Db {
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

#### 218. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8492-L8511` → after: `L6609-L6618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6609-L6618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6609-L6618) · [Before (L8492-L8511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8492-L8511)

```diff
-         let jb = null;
-         class eb {
-           constructor(hh, bh, Bh, Vh, kh, Oh, vh, Zh) {
-             this.biomeSelector = hh, this.noWaterHeightmapGenerator = bh, this.needOutsideWaterBodyDist = Oh, this.Kb = Zh, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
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
-             }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, jb || (jb = new oh.b("water cells", vh ? 800 : 60, 6e4)), this.waterBodyInfos = jb.partition();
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

#### 219. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8513-L8525` → after: `L6620-L6666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6620-L6666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6620-L6666) · [Before (L8513-L8525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8513-L8525)

```diff
-               amplitude: 4,
-               frequency: .04
-             }], `${Bh}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, xh.G)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new cb(hh, bh, this, this.lakeRadiusNoiseModifier, Bh, Vh, Oh, vh)
-           }
-           getInfoNeededForWaterGen(hh, bh) {
-             let Bh = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-             if (!this.Kb) return yb(this.needOutsideWaterBodyDist);
-             const xh = this.getHydrologyWaterGenInfo(hh, bh);
-             if (!Bh) return xh;
-             const Vh = this.scatteredLakes.getWaterGenInfo(hh, bh, this.needOutsideWaterBodyDist);
-             return null === Vh || Gb(xh) <= Gb(Vh) ? xh : Vh
-           }
-           columnMayHaveScatteredLakes(hh, bh, Bh) {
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

#### 220. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8527` → after: `L6668-L6671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6668-L6671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6668-L6671) · [Before (L8527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8527)

```diff
-                 biome: xh
+                 Dx: Xm,
+                 x: Om,
+                 y: nm,
+                 z: gm
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8529-L8562` → after: `L6673-L6675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6673-L6675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6673-L6675) · [Before (L8529-L8562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8529-L8562)

```diff
-               of hh)
-               if (xh.hasScatteredLakes) return !0;
-             return this.biomeSelector.regionMayHaveScatteredLakes(bh, Bh)
-           }
-           getDistToScatteredLakeEdge(hh, bh, Bh) {
-             const xh = this.scatteredLakes.getWaterGenInfo(hh, bh, Bh);
-             return null === xh ? 1e4 : Gb(xh)
-           }
-           getHydrologyWaterGenInfo(hh, bh) {
-             const Bh = [hh, bh],
-               Vh = this.getWaterInfo(hh, bh, !0);
-             let kh = 1e4,
-               Oh = 0,
-               vh = 0,
-               Zh = 0,
-               Rh = 0,
- ... (18 more removed lines; see GitHub link above)
+               of mm) {
+               const mm = Vm[Xm];
+               if (void 0 === mm) throw new Error(`Fixed-point prefab "${Xm}" has not been inlined into the build using the BloxdSchematicInliner tool.`);
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8564-L8610` → after: `L6677-L6690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6677-L6690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6677-L6690) · [Before (L8564-L8610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8564-L8610)

```diff
-                 cv: hh,
-                 fracAlong: bh,
-                 lineSegmentLength: Th
-               } = (0, xh.C)(Bh, Wh.origin, Vh.origin), Hh = Math.floor(hh);
-               let th = Wh.incomingFlux;
-               th += bh * Wh.selfFlux;
-               const fh = Math.min(1, th / this.maxRiverSettings.atFlux),
-                 Xh = Math.max(1, Math.ceil(fh * this.maxRiverSettings.width)),
-                 Kh = Hh - Xh / 2;
-               if (Kh < kh)
-                 if (kh = Kh, Oh = Hh, Zh = fh, vh = Xh, nh = Wh.originNoWaterHeight + -3, Vh.lakeInfo.hasLake) {
-                   oh = Vh.lakeInfo.lakeWaterHeight;
-                   const hh = Th - Vh.lakeInfo.lakeRadius,
-                     Bh = Th * bh;
-                   Rh = Math.min(1, Bh / hh)
-                 } else oh = Vh.originNoWaterHeight + -3, Rh = bh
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

#### 223. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8624-L8652` → after: `L6693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6693) · [Before (L8624-L8652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8624-L8652)

```diff
-             return kh
-           }
-           getCellInfo(hh, bh) {
-             if (hh === this.lastReadInfo.cellX && bh === this.lastReadInfo.cellZ) return this.lastReadInfo.info;
-             const Bh = this.waterBodyInfos.get(hh, bh);
-             if (!(0, Zh.K)(Bh)) return this.lastReadInfo.cellX = hh, this.lastReadInfo.cellZ = bh, this.lastReadInfo.info = Bh, Bh;
-             const xh = this.getCellOrigin(hh, bh),
-               Vh = this.biomeSelector.generate(xh[0], xh[1]),
-               kh = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(xh[0], xh[1], Vh),
-               Oh = {
-                 origin: xh,
-                 originNoWaterHeight: kh,
-                 downhill: this.getDownhillFromCell(hh, bh, kh),
-                 uphills: null,
-                 incomingFlux: null,
-                 selfFlux: this.getRainfall(xh[0], xh[1]),
- ... (13 more removed lines; see GitHub link above)
+             this.chunkToFixedPointPrefabs = Qm
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8654-L8671` → after: `L6695-L6697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6695-L6697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6695-L6697) · [Before (L8654-L8671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8654-L8671)

```diff
-           getUphillsFromCell(hh, bh) {
-             const Bh = [];
-             for (let kh = -1; kh <= 1; kh++)
-               for (let Oh = -1; Oh <= 1; Oh++) {
-                 var xh, Vh;
-                 const vh = hh + kh,
-                   Zh = bh + Oh,
-                   Rh = Math.abs(kh) + Math.abs(Oh);
-                 if (2 === Rh || 0 === Rh) continue;
-                 const nh = this.getCellInfo(vh, Zh);
-                 (null === (xh = nh.downhill) || void 0 === xh ? void 0 : xh.cell[0]) === hh && (null === (Vh = nh.downhill) || void 0 === Vh ? void 0 : Vh.cell[1]) === bh && (nh.uphills || this.fillInUphillInfo(vh, Zh, nh), Bh.push({
-                   incomingFlux: nh.incomingFlux,
-                   selfFlux: nh.selfFlux,
-                   origin: nh.origin,
-                   originNoWaterHeight: nh.originNoWaterHeight
-                 }))
- ... (2 more removed lines; see GitHub link above)
+           fixedPointPrefabsForChunk(mm, xm) {
+             var Qm;
+             return null !== (Qm = this.chunkToFixedPointPrefabs[this.getKeyForChunk(mm, xm)]) && void 0 !== Qm ? Qm : Dm
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8673-L8678` → after: `L6699-L6704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6699-L6704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6699-L6704) · [Before (L8673-L8678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8673-L8678)

```diff
-           getDownhillFromCell(hh, bh, Bh) {
-             const xh = {
-               cell: [0, 0],
-               origin: null,
-               originNoWaterHeight: 0,
-               lakeInfo: new Db
+           getFixedPointPrefabInfoForChunk(mm, xm) {
+             const Qm = this.getKeyForChunk(mm, xm),
+               Om = this.chunkToFixedPointPrefabs[Qm];
+             if (void 0 === Om) return {
+               fixedPointPrefabsForChunk: Dm,
+               nearestFixedPrefabInfoForChunk: null
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8680-L8732` → after: `L6706-L6710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6706-L6710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6706-L6710) · [Before (L8680-L8732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8680-L8732)

```diff
-             let Vh = -1;
-             for (let kh = -1; kh <= 1; kh++)
-               for (let Oh = -1; Oh <= 1; Oh++) {
-                 const vh = hh + kh,
-                   Zh = bh + Oh,
-                   Rh = Math.abs(kh) + Math.abs(Oh);
-                 if (2 === Rh || 0 === Rh) continue;
-                 const nh = this.getCellOrigin(vh, Zh),
-                   oh = this.biomeSelector.generate(nh[0], nh[1]),
-                   Wh = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(nh[0], nh[1], oh),
-                   Th = Bh - Wh;
-                 Th > 0 && Th > Vh && (Vh = Th, xh.cell[0] = vh, xh.cell[1] = Zh, xh.origin = nh, xh.originNoWaterHeight = Wh)
-               }
-             return -1 !== Vh ? xh : null
-           }
-           getCellOrigin(hh, bh) {
- ... (37 more removed lines; see GitHub link above)
+             const nm = new Pm(Om);
+             return {
+               fixedPointPrefabsForChunk: Om,
+               nearestFixedPrefabInfoForChunk: Xm.r.create(this.vy, [mm, xm], am.f.NumFields, nm)
+             }
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8734-L8749` → after: `L6712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6712) · [Before (L8734-L8749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8734-L8749)

```diff
-         }
-         const Pb = [0, 90, 180, 270];
- 
-         function rb(hh) {
-           var bh;
-           return null === hh ? null : null !== (bh = (0, hb.e)(hh)) && void 0 !== bh ? bh : void 0
-         }
- 
-         function Ub(hh) {
-           if (!Jb(hh, Rh.i, ["sample"])) return null;
-           const bh = hh.distribution;
-           if (!Array.isArray(bh) || 0 === bh.length) return null;
-           const Bh = [],
-             xh = [];
-           for (const Vh of bh) {
-             const hh = (0, hb.e)(Vh.cumulativeProbability);
+           static smoothHeightmapForFixedPointPrefab(mm, xm, Qm, Xm) {
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8751` → after: `L6714-L6719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6714-L6719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6714-L6719) · [Before (L8751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8751)

```diff
-             Bh.push(hh), xh.push(Vh.value)
+             const Om = Xm.getOrGenerate(mm, xm, am.f.DistanceToNearestFixedPrefab);
+             if (Om > tm) return null;
+             let nm = Om / tm;
+             nm *= nm;
+             const gm = Xm.getOrGenerate(mm, xm, am.f.HeightOfNearestFixedPrefab);
+             return Math.floor(Qm * nm + (1 - nm) * gm)
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8753-L8757` → after: `L6721-L6727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6721-L6727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6721-L6727) · [Before (L8753-L8757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8753-L8757)

```diff
-           return {
-             spec: {
-               cumulative: Bh
-             },
-             values: xh
+           static isNearFixedPointPrefab(mm, xm, Qm) {
+             if (null === Qm) return !1;
+             return Qm.getOrGenerate(mm, xm, am.f.DistanceToNearestFixedPrefab) <= tm
+           }
+           static isWithinFixedPointPrefab(mm, xm, Qm) {
+             if (null === Qm) return !1;
+             return 0 === Qm.getOrGenerate(mm, xm, am.f.DistanceToNearestFixedPrefab)
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8759-L8773` → after: `L6729-L6742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6729-L6742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6729-L6742) · [Before (L8759-L8773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8759-L8773)

```diff
-         }
- 
-         function Ab(hh, bh) {
-           if (!Array.isArray(hh)) return null;
-           const Bh = [];
-           for (const xh of hh) {
-             const hh = (0, hb.e)(xh.localX),
-               Vh = (0, hb.e)(xh.localY),
-               kh = (0, hb.e)(xh.localZ),
-               Oh = Ub(xh[bh]);
-             if (null === hh || null === Vh || null === kh || null === Oh) return null;
-             Bh.push({
-               local: [hh, Vh, kh],
-               cv: Oh.spec
-             })
+           static getBlockFromFixedPointPrefab(mm, xm, Qm, am, Xm) {
+             const {
+               bottomLeftX: Om,
+               bottomLeftZ: nm,
+               floorY: gm,
+               ceilingY: Ym,
+               topRightX: cm,
+               topRightZ: Km
+             } = am;
+             if (mm < Om || cm < mm || xm < gm || Ym < xm || Qm < nm || Km < Qm) return 0;
+             const ym = mm - Om,
+               em = xm - gm,
+               Fm = Qm - nm;
+             return Xm.get(ym, em, Fm)
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8775-L8790` → after: `L6744-L6745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6744-L6745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6744-L6745) · [Before (L8775-L8790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8775-L8790)

```diff
-           return Bh
-         }
- 
-         function Mb(hh, bh) {
-           if (null === hh) return null;
-           if ("object" !== typeof hh || void 0 === hh) return;
-           const {
-             density: Bh,
-             distribution: xh
-           } = hh, Vh = (0, hb.e)(Bh), kh = Ub(xh);
-           if (null === Vh || null === kh) return;
-           const Oh = [];
-           for (const vh of kh.values) {
-             const hh = null === vh ? -1 : bh(vh);
-             if (-2 === hh) return;
-             Oh.push(hh)
+           getKeyForChunk(mm, xm) {
+             return `${mm}|${xm}`
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8792-L8795` → after: `L6747-L6773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6747-L6773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6747-L6773) · [Before (L8792-L8795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8792-L8795)

```diff
-           return {
-             density: Vh,
-             cv: kh.spec,
-             prefabs: Oh
+           static getDecodedPrefabSchematic(mm) {
+             const xm = mm.name,
+               Qm = um.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.get(xm);
+             if (!(0, gm.F)(Qm)) return Qm;
+             const {
+               dimensions: am
+             } = mm, Xm = cm()(new Uint16Array(am.x * am.y * am.z), [am.x, am.y, am.z]);
+             for (let Om = 0; Om < am.x; Om += gm.t)
+               for (let xm = 0; xm < am.y; xm += gm.t)
+                 for (let Qm = 0; Qm < am.z; Qm += gm.t) {
+                   const nm = cm()(new Uint16Array(gm.t * gm.t * gm.t), [gm.t, gm.t, gm.t]),
+                     Ym = mm.getRLEChunk((0, gm.M)(Om), (0, gm.M)(xm), (0, gm.M)(Qm));
+                   Km.decode(Ym, nm.data);
+                   const ym = Math.min(gm.t, am.x - Om),
+                     em = Math.min(gm.t, am.y - xm),
+                     Fm = Math.min(gm.t, am.z - Qm);
+ ... (11 more added lines; see GitHub link above)
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8798-L8825` → after: `L6776-L6795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6776-L6795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6776-L6795) · [Before (L8798-L8825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8798-L8825)

```diff
- 
-         function Eb(hh) {
-           var bh, Bh, xh;
-           const {
-             biomeSelector: Oh,
-             treeGenerator: vh,
-             prefabGenerator: Rh
-           } = hh, nh = Rh, oh = vh;
-           if (32 !== hh.KW || 32 !== nh.KW || !Jb(hh, Lx, ["getDistToLakeEdge"]) || !Jb(hh.waterBodyGenerator, eb, ["getDistToScatteredLakeEdge"]) || !Jb(Rh, aB, ["getPrefabsForChunk", "prefabRandomAt", "getPrefabGroundingInfo", "getSurfaceGroundingInfoFromGroundingPoints", "getC … [truncated]
-           const Th = nh.seed,
-             Hh = (0, hb.e)(nh.prefabRadius),
-             th = Ub(kB),
-             fh = Ub(OB);
-           if (null === Hh || null === th || null === fh || !th.values.every((hh => Pb.includes(hh))) || !fh.values.every((hh => "boolean" === typeof hh))) return null;
-           const Xh = [],
-             Kh = nh.prefabCentrePointGeneratorPerDensityPerType;
- ... (12 more removed lines; see GitHub link above)
+         um.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE = new(nm())({
+           max: 100,
+           ttl: 6e4,
+           updateAgeOnGet: !0
+         });
+         class Pm {
+           constructor(mm) {
+             this.fixedPointPrefabsForChunk = mm
+           }
+           generateAndSet(mm, xm, Qm) {
+             let Xm = tm + 1,
+               Om = 0;
+             for (const am of this.fixedPointPrefabsForChunk) {
+               const {
+                 bottomLeftX: Qm,
+                 bottomLeftZ: nm,
+ ... (4 more added lines; see GitHub link above)
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8828-L8877` → after: `L6799-L6947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6799-L6947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6799-L6947) · [Before (L8828-L8877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8828-L8877)

```diff
-           const mh = [],
-             wh = [],
-             lh = hh => {
-               let bh = mh.indexOf(hh);
-               if (-1 === bh) {
-                 const Bh = "object" === typeof hh && null !== hh ? function(hh) {
-                   const bh = [(0, hb.e)(hh.dimensionX), (0, hb.e)(hh.dimensionY), (0, hb.e)(hh.dimensionZ)],
-                     Bh = (0, hb.e)(hh.groundingRadius),
-                     xh = (0, hb.e)(hh.yOffset),
-                     Vh = (0, hb.e)(hh.clearingRadiusSquared);
-                   if (bh.includes(null) || null === Bh || null === xh || null === Vh) return null;
-                   const kh = "centre" === hh.groundingPoints,
-                     Oh = [];
-                   if (!kh) {
-                     if (!Array.isArray(hh.groundingPoints)) return null;
-                     for (const bh of hh.groundingPoints) {
- ... (34 more removed lines; see GitHub link above)
+         }
+         const tm = 12
+       },
+       66657: (mm, xm, Qm) => {
+         Qm.d(xm, {
+           d: () => nm
+         });
+         var am = Qm(66600),
+           Xm = Qm(66596),
+           Om = Qm(4808);
+         class nm {
+           constructor(mm, xm, Qm, am, nm, gm, Ym, cm, Km, ym, em, Fm, bm, Vm) {
+             let {
+               cactusChance: Dm,
+               maxCactusHeight: um
+             } = bm;
+ ... (133 more added lines; see GitHub link above)
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8879-L8898` → after: `L6949-L6952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6949-L6952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6949-L6952) · [Before (L8879-L8898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8879-L8898)

```diff
-               return bh
-             };
-           let Ch = !0;
-           const ih = Jb(vh, GB, ["getTreesForChunk", "getRandTreeInfo"]) && oh.seed === Th ? function(hh) {
-               const bh = hh.variableDensitySettings;
-               if (!Jb(hh, Vh.d, [...db, "isPoint", "poissonCell", "backendPoints"]) || hh.useJitteredGrid || !hh.useIsPoint || null === bh || "string" !== typeof hh.seed) return null;
-               const Bh = (0, hb.e)(hh.gridSize),
-                 xh = (0, hb.e)(hh.minDist),
-                 kh = (0, hb.e)(hh.gridSize - (hh.customCellGap || hh.minDist)),
-                 Oh = (0, hb.e)(bh.min),
-                 vh = (0, hb.e)(bh.max);
-               return null === Bh || null === xh || null === kh || null === Oh || null === vh ? null : {
-                 cells: {
-                   seed: hh.seed,
-                   gridSize: Bh,
-                   minDistance: xh,
- ... (4 more removed lines; see GitHub link above)
+               of this.flowerInfos) this.maxPatchRadius = Math.max(this.maxPatchRadius, Xm);
+             this.totalFlowerPatchChance = 0;
+             for (const {
+                 patchChance: Xm
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8900-L8920` → after: `L6954-L6974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6954-L6974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6954-L6974) · [Before (L8900-L8920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8900-L8920)

```diff
-             }(oh.treePointGen) : null,
-             Yh = (0, hb.e)(oh.maxTreeRadius);
-           null !== ih && null !== Yh || (Ch = !1);
-           const Qh = null !== (bh = null === ih || void 0 === ih ? void 0 : ih.max) && void 0 !== bh ? bh : 0,
-             Lh = function(hh) {
-               const bh = (0, hb.e)(hh.minTreeHeight),
-                 Bh = (0, hb.e)(hh.maxTreeHeight);
-               if (null === bh || null === Bh || "object" !== typeof hh.treeInfos || null === hh.treeInfos) return null;
-               const xh = {};
-               for (const Vh of Object.keys(hh.treeInfos)) {
-                 const kh = hh.treeInfos[Vh],
-                   Oh = Number(Vh);
-                 if (void 0 === kh || !Number.isInteger(Oh) || Oh < 0 || Oh > 255) return null;
-                 const vh = void 0 === kh.minHeight || null === kh.minHeight ? bh : (0, hb.e)(kh.minHeight),
-                   Zh = void 0 === kh.maxHeight || null === kh.maxHeight ? Bh : (0, hb.e)(kh.maxHeight),
-                   Rh = (0, hb.e)(kh.vineProbability);
- ... (5 more removed lines; see GitHub link above)
+               of this.flowerInfos) this.totalFlowerPatchChance += Xm;
+             this.doFlowerGen = null !== Vm.flowerPatchDistApart, this.doFlowerGen && (this.flowerPatchPointGen = new Xm.d("flwrPtch", Vm.flowerPatchDistApart, !1, !0, Qm, 4, xm)), this.grassId = mm.Grass.id, this.tallGrassId = mm["Tall Grass"].id, this.tallGrassTopId = mm["Tall G … [truncated]
+           }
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
+ ... (5 more added lines; see GitHub link above)
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8922-L8954` → after: `L6976-L6987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6976-L6987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6976-L6987) · [Before (L8922-L8954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8922-L8954)

```diff
-               }
-               return xh
-             }(oh);
-           null === Lh && (Ch = !1);
-           const ph = [];
-           for (const {
-               biome: Vh
-             }
-             of Oh.sb) {
-             const bh = (0, Cb.d)(Vh);
-             if (Vh.getRandomPrefab !== qb.d.prototype.getRandomPrefab || Vh.hasPrefabs !== qb.d.prototype.hasPrefabs || !bh && Vh.allowsPrefab !== qb.d.prototype.allowsPrefab) return null;
-             let Bh = null;
-             if (Vh.canPlaceSurfacePrefab !== qb.d.prototype.canPlaceSurfacePrefab) {
-               const bh = Vh;
-               if (Bh = (0, hb.e)(bh.maxPrefabDistFromLakeEdge), !(Vh instanceof qb.y) || Vh.canPlaceSurfacePrefab !== qb.y.prototype.canPlaceSurfacePrefab || bh.worldGenerator !== hh || null === Bh) return null
-             }
- ... (17 more removed lines; see GitHub link above)
+                 if (cm < this.grassChance + this.tallGrassChance + this.cornChance) {
+                   {
+                     const am = gm + 1 - Om;
+                     0 <= am && am < this.vy && mm.set(Xm - xm, am, nm - Qm, this.cornSeedsId)
+                   } {
+                     const am = gm + 2 - Om;
+                     0 <= am && am < this.vy && mm.set(Xm - xm, am, nm - Qm, this.cornPlantId)
+                   } {
+                     const am = gm + 3 - Om;
+                     0 <= am && am < this.vy && mm.set(Xm - xm, am, nm - Qm, this.cornPlantId)
+                   }
+                   return
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8956-L9091` → after: `L6989-L7045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6989-L7045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6989-L7045) · [Before (L8956-L9091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8956-L9091)

```diff
-                 nh.push([hh, Bh])
-               }
-               null === Rh || null !== hh && Number.isFinite(hh) && hh > 0 || (Ch = !1)
-             } else Ch = !1;
-             ph.push({
-               tables: [Oh, vh],
-               lakeEdgeMax: Bh,
-               maxRelief: Zh,
-               clearsSinkholes: bh,
-               treeMinDist: null !== Rh && void 0 !== Rh ? Rh : null,
-               densityDist: (null !== Rh && void 0 !== Rh ? Rh : 0) || Qh,
-               treeChances: nh,
-               totalTreeChance: oh
-             })
-           }
-           const dh = {
- ... (120 more removed lines; see GitHub link above)
+                 if (cm < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance) {
+                   const am = gm + 1 - Om;
+                   0 <= am && am < this.vy && mm.set(Xm - xm, am, nm - Qm, this.spectralGrassId)
+                 } else if (cm < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance) {
+                   const am = gm + 1 - Om;
+                   0 <= am && am < this.vy && mm.set(Xm - xm, am, nm - Qm, this.pineGrassId)
+                 } else if (cm < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance) {
+                   const am = gm + 1 - Om;
+                   0 <= am && am < this.vy && mm.set(Xm - xm, am, nm - Qm, this.pineFernId)
+                 } else {
+                   if (cm < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance) {
+                     {
+                       const am = gm + 1 - Om;
+                       0 <= am && am < this.vy && mm.set(Xm - xm, am, nm - Qm, this.jungleTallGrassId)
+                     } {
+                       const am = gm + 2 - Om;
+ ... (41 more added lines; see GitHub link above)
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9107-L9151` → after: `L7062-L7065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7062-L7065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7062-L7065) · [Before (L9107-L9151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9107-L9151)

```diff
-         function VB() {
-           const hh = RB();
-           if (void 0 === hh || !Jb(hh, Lh, ["getPossibleEnchantmentsForItem", "chooseRandomEnchantmentAttributes"]) || 3 !== Ih || ! function() {
-               let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Mh;
-               const bh = [],
-                 Bh = Uint8Array.from({
-                   length: 34
-                 }, ((hh, bh) => 7 * bh + 3)),
-                 xh = hh(Eh, 21, (hh => (bh.push(hh), Bh.slice(0, hh))))();
-               let Vh = "";
-               for (let kh = 33; kh >= 13; kh--) Vh += Eh[63 & Bh[kh]];
-               return 1 === bh.length && 34 === bh[0] && xh === Vh
-             }()) return null;
-           const bh = [];
-           for (const xh of [Zh.i.COMMON, Zh.i.UNCOMMON, Zh.i.RARE, Zh.i.EPIC, Zh.i.LEGENDARY]) {
-             if (xh !== bh.length) return null;
- ... (29 more removed lines; see GitHub link above)
+         function Ym(mm) {
+           return new am.g([{
+             amplitude: 11,
+             frequency: 1 / 4e3
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9153-L9161` → after: `L7067-L7069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7067-L7069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7067-L7069) · [Before (L9153-L9161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9153-L9161)

```diff
-             value: !0,
-             weight: 1
-           }]);
-         let vB, ZB = function(hh) {
-           return hh[hh.GUARANTEED_AIR = -1] = "GUARANTEED_AIR", hh
-         }({});
- 
-         function RB() {
-           return vB
+             amplitude: 4,
+             frequency: .001
+           }], `${mm}GlobalHeightmapOffset`)
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9169` → after: `L7073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7073) · [Before (L9169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9169)

```diff
-             this.mobType = hh
+             this.globalHeightmap = mm
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9171-L9178` → after: `L7075-L7081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7075-L7081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7075-L7081) · [Before (L9171-L9178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9171-L9178)

```diff
-           sample(hh) {
-             const bh = `${nB.sample(hh)} ${this.mobType}`;
-             return {
-               customDisplayName: bh,
-               customAttributes: {
-                 mobSettings: {
-                   name: bh
-                 }
+           getNoWaterHeightmapVal(mm, xm, Qm) {
+             const am = mm,
+               Xm = xm;
+             let Om = 0;
+             for (const {
+                 biome: gm,
+                 weight: Ym
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9180` → after: `L7083-L7085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7083-L7085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7083-L7085) · [Before (L9180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9180)

```diff
-             }
+               of Qm) Om += gm.getHeightmapVal(am, Xm) * Ym;
+             const nm = this.globalHeightmap.getOctaves(am, Xm);
+             return Math.floor(Om) + Math.floor(nm)
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9184-L9236` → after: `L7089-L7090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7089-L7090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7089-L7090) · [Before (L9184-L9236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9184-L9236)

```diff
-           constructor(hh) {
-             this.itemCategoryDistributions = void 0, this.shouldEnchantDistribution = void 0, this.enchantmentTier = void 0;
-             const bh = [];
-             for (const xh of hh.itemCategories) {
-               const hh = new Rh.m(xh.minItems, xh.maxItems + 1),
-                 Vh = [];
-               for (const bh of xh.items) {
-                 var Bh;
-                 const hh = bh.amount ? new Rh.m(bh.amount.min, bh.amount.max + 1) : null,
-                   xh = null !== (Bh = bh.itemAttributesDistribution) && void 0 !== Bh ? Bh : null;
-                 Vh.push({
-                   weight: bh.frequency,
-                   value: {
-                     name: bh.name,
-                     amountDistribution: hh,
-                     attributesDistribution: xh
- ... (37 more removed lines; see GitHub link above)
+           constructor(mm, xm, Qm, am, Xm, Om) {
+             this.closestBiomesForChunk = mm, this.nearestFixedPrefabInfoForChunk = xm, this.noWaterHeightmapGenerator = Qm, this.heightmapPerturb = am, this.waterBodyGenerator = Xm, this.caveFree = Om
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9238-L9241` → after: `L7092-L7105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7092-L7105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7092-L7105) · [Before (L9238-L9241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9238-L9241)

```diff
-           getEnchantmentAttributesForItem(hh, bh, Bh) {
-             if (!this.shouldEnchantDistribution.sample(hh)) return null;
-             const xh = vB.getPossibleEnchantmentsForItem(Bh);
-             return 0 === xh.length ? null : vB.chooseRandomEnchantmentAttributes(hh, this.enchantmentTier, xh, bh())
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
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9243-L9288` → after: `L7107-L7143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7107-L7143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7107-L7143) · [Before (L9243-L9288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9243-L9288)

```diff
-         }
- 
-         function TB(hh, bh) {
-           let Bh = 0;
-           for (const kh of hh) Bh += kh.frequency;
-           const xh = bh / Bh,
-             Vh = [];
-           for (const kh of hh) Vh.push({
-             ...kh,
-             frequency: kh.frequency * xh
-           });
-           return Vh
-         }
-         var HB = function(hh) {
-           return hh.WOOD = "Wood", hh.STONE = "Stone", hh.IRON = "Iron", hh.GOLD = "Gold", hh.DIAMOND = "Diamond", hh
-         }(HB || {});
- ... (30 more removed lines; see GitHub link above)
+           getWithWaterHeightmapVal(mm, xm, Qm, am) {
+             const Xm = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(mm, xm, Qm),
+               {
+                 distFromWater: nm,
+                 waterRadius: gm,
+                 waterHeight: Ym,
+                 waterbedHeight: cm,
+                 isLake: Km,
+                 needOutsideWaterDist: ym
+               } = this.waterBodyGenerator.getInfoNeededForWaterGen(mm, xm, am);
+             let em = 0,
+               Fm = Om.m,
+               bm = Om.j,
+               Vm = 0;
+             const Dm = gm + ym;
+             if (nm <= Dm) {
+ ... (21 more added lines; see GitHub link above)
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9290-L9306` → after: `L7145-L7152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7145-L7152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7145-L7152) · [Before (L9290-L9306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9290-L9306)

```diff
-           },
-           mB = {
-             name: "Spirit Saddle",
-             frequency: .5,
-             amount: null
-           };
- 
-         function wB(hh) {
-           return TB([{
-             name: "Aura XP Potion",
-             frequency: 4,
-             amount: null
-           }, {
-             name: "Aura XP Potion II",
-             frequency: 1,
-             amount: null
- ... (1 more removed lines; see GitHub link above)
+           }
+           setHeightmapValuesWithFixedPrefabSmoothing(mm, xm, Qm, am, gm, Ym, cm, Km, ym) {
+             const em = nm.c.smoothHeightmapForFixedPointPrefab(Math.round(mm + Qm / 4), Math.round(xm + am / 4), Ym, this.nearestFixedPrefabInfoForChunk);
+             null !== em && cm > (Ym = em) && (cm = Om.m, ym = 0), gm.set(mm, xm, Xm.d.GroundHeight, Ym), gm.set(mm, xm, Xm.d.WaterHeight, cm), gm.set(mm, xm, Xm.d.CavesAllowedBelowY, Km), gm.set(mm, xm, Xm.d.IsLake, ym), this.shouldCurtailCave(mm, xm, null !== em) && gm.set(mm, x … [truncated]
+           }
+           shouldCurtailCave(mm, xm, Qm) {
+             return Qm || (0, gm.g)(this.caveFree, mm, xm)
+           }
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9308-L9322` → after: `L7154-L7176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7154-L7176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7154-L7176) · [Before (L9308-L9322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9308-L9322)

```diff
- 
-         function lB(hh) {
-           return TB([...TB([{
-             name: "Wheat",
-             frequency: 1,
-             amount: {
-               min: 2,
-               max: 4
-             }
-           }, {
-             name: "Wheat Seeds",
-             frequency: 1,
-             amount: {
-               min: 2,
-               max: 4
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

#### 249. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9324-L9329` → after: `L7178-L7199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7178-L7199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7178-L7199) · [Before (L9324-L9329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9324-L9329)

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

#### 250. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9331-L9336` → after: `L7201-L7218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7201-L7218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7201-L7218) · [Before (L9331-L9336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9331-L9336)

```diff
-           }], 4), ...TB([{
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

#### 251. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9338-L9343` → after: `L7220-L7228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7220-L7228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7220-L7228) · [Before (L9338-L9343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9338-L9343)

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

#### 252. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9345-L9350` → after: `L7230-L7244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7230-L7244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7230-L7244) · [Before (L9345-L9350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9345-L9350)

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

#### 253. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9352-L9357` → after: `L7246-L7307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7246-L7307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7246-L7307) · [Before (L9352-L9357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9352-L9357)

```diff
-           }], 2), ...TB([{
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

#### 254. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9359-L9364` → after: `L7309-L7312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7309-L7312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7309-L7312) · [Before (L9359-L9364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9359-L9364)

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

#### 255. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9366-L9371` → after: `L7314-L7316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7314-L7316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7314-L7316) · [Before (L9366-L9371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9366-L9371)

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

#### 256. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9373-L9393` → after: `L7318-L7350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7318-L7350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7318-L7350) · [Before (L9373-L9393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9373-L9393)

```diff
-           }], 1), ...TB([{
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

#### 257. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9395-L9450` → after: `L7352-L7413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7352-L7413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7352-L7413) · [Before (L9395-L9450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9395-L9450)

```diff
- 
-         function CB(hh) {
-           const bh = {
-               min: 2,
-               max: 4
-             },
-             Bh = [{
-               name: "Carrot",
-               frequency: 1,
-               amount: bh
-             }, {
-               name: "Raw Potato",
-               frequency: 1,
-               amount: bh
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

#### 258. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9454-L9459` → after: `L7417-L7605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7417-L7605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7417-L7605) · [Before (L9454-L9459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9454-L9459)

```diff
-           return TB([{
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
+ ... (173 more added lines; see GitHub link above)
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9461-L9466` → after: `L7607-L7622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7607-L7622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7607-L7622) · [Before (L9461-L9466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9461-L9466)

```diff
-           }, {
-             name: "Maple Log",
-             frequency: 1,
-             amount: {
-               min: 10,
-               max: 20
+           }
+           generateAndSetSphereCaves(mm, xm, Qm) {
+             for (const am of this.sphereCaveMetadataForChunk) {
+               const Xm = mm - am.sphereCentreX,
+                 nm = xm - am.sphereCentreZ;
+               if (Xm * Xm + nm * nm > am.reachDistanceSquared) continue;
+               const gm = mm + am.sphereXZPerturbNoiseGenerator.getOctaves(mm, xm),
+                 Ym = xm + am.sphereXZPerturbNoiseGenerator.getOctaves(mm + 430, xm - 330),
+                 cm = am.sphereCentreX - gm,
+                 Km = am.sphereCentreZ - Ym,
+                 ym = cm * cm + Km * Km;
+               if (ym > am.sphereRadiusSquared) continue;
+               const em = Math.sqrt(am.sphereRadiusSquared - ym),
+                 Fm = Math.floor(am.sphereCentreY - em);
+               let bm = Math.floor(am.sphereCentreY + em);
+               bm + 1 === this.heightmapVals.getOrGenerate(mm, xm, Om.d.GroundHeight) && bm++, Qm.set(mm, xm, am.caveType, Om.c.FloorY, Fm), Qm.set(mm, xm, am.caveType, Om.c.CeilingY, bm)
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9468-L9473` → after: `L7624-L8065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7624-L8065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7624-L8065) · [Before (L9468-L9473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9468-L9473)

```diff
-           }, {
-             name: "Bricks",
-             frequency: .5,
-             amount: {
-               min: 15,
-               max: 40
+           }
+           removeCavesNearWater(mm, xm, Qm) {
+             const am = this.heightmapVals.getOrGenerate(mm, xm, Om.d.CavesAllowedBelowY);
+             if (am !== nm.j)
+               for (let Xm = 0; Xm < this.numCaveTypes; Xm++) {
+                 if (Qm.get(mm, xm, Xm, Om.c.CeilingY) <= am) continue;
+                 Qm.get(mm, xm, Xm, Om.c.FloorY) <= am ? Qm.set(mm, xm, Xm, Om.c.CeilingY, am) : (Qm.set(mm, xm, Xm, Om.c.FloorY, nm.k), Qm.set(mm, xm, Xm, Om.c.CeilingY, nm.k))
+               }
+           }
+         }
+         Am.SPAGHETTI_CAVE_EDGE_CUTOFF = .08;
+         const Zm = new ym.c("cave chunk metadata", 100, 6e4);
+         class km {
+           constructor(mm, xm, Qm, Om) {
+             this.seed = mm, this.spaghettiCaveMetadata = void 0, this.pitCaveMetadata = void 0, this.ravineCaveMetadata = void 0, this.sphereCaveMetadata = void 0, this.numCaveTypes = void 0, this.caveTypeToBlockId = void 0, this.caveTypePrioritization = void 0, this.perChunkCach … [truncated]
+             let nm = 0;
+ ... (426 more added lines; see GitHub link above)
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9475-L9480` → after: `L8067-L8135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8067-L8135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8067-L8135) · [Before (L9475-L9480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9475-L9480)

```diff
-           }, {
-             name: "Chalk",
-             frequency: .5,
-             amount: {
-               min: 15,
-               max: 40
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
+ ... (53 more added lines; see GitHub link above)
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9482-L9496` → after: `L8137-L8139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8137-L8139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8137-L8139) · [Before (L9482-L9496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9482-L9496)

```diff
-           }], hh)
-         }
- 
-         function YB(hh) {
-           const bh = [
-               ["White Concrete", "Orange Concrete", "Magenta Concrete", "Light Blue Concrete", "Yellow Concrete", "Lime Concrete", "Pink Concrete", "Gray Concrete", "Light Gray Concrete", "Cyan Concrete", "Purple Concrete", "Blue Concrete", "Brown Concrete", "Green Concrete", "Re … [truncated]
-               ["Green Glass", "White Glass", "Light Gray Glass", "Gray Glass", "Black Glass", "Brown Glass", "Red Glass", "Orange Glass", "Yellow Glass", "Lime Glass", "Cyan Glass", "Light Blue Glass", "Blue Glass", "Purple Glass", "Magenta Glass", "Pink Glass"],
-               ["Patterned Green Glass", "Patterned White Glass", "Patterned Light Gray Glass", "Patterned Gray Glass", "Patterned Black Glass", "Patterned Brown Glass", "Patterned Red Glass", "Patterned Orange Glass", "Patterned Yellow Glass", "Patterned Lime Glass", "Patterned C … [truncated]
-               ["White Baked Clay", "Orange Baked Clay", "Magenta Baked Clay", "Light Blue Baked Clay", "Yellow Baked Clay", "Lime Baked Clay", "Pink Baked Clay", "Gray Baked Clay", "Light Gray Baked Clay", "Cyan Baked Clay", "Purple Baked Clay", "Blue Baked Clay", "Brown Baked Cl … [truncated]
-               ["White Ceramic", "Orange Ceramic", "Magenta Ceramic", "Light Blue Ceramic", "Yellow Ceramic", "Lime Ceramic", "Pink Ceramic", "Gray Ceramic", "Light Gray Ceramic", "Cyan Ceramic", "Purple Ceramic", "Blue Ceramic", "Brown Ceramic", "Green Ceramic", "Red Ceramic", "B … [truncated]
-               ["Stone Bricks", "Engraved Stone", "Mossy Stone Bricks", "Cracked Stone Bricks", "Mossy Messy Stone", "Compressed Messy Stone", "Extra Compressed Messy Stone", "Smooth Sandstone", "Engraved Sandstone", "Marked Sandstone", "Sandstone Bricks", "Smooth Red Sandstone",  … [truncated]
-               ["White Chalk", "Orange Chalk", "Magenta Chalk", "Light Blue Chalk", "Yellow Chalk", "Lime Chalk", "Pink Chalk", "Gray Chalk", "Light Gray Chalk", "Cyan Chalk", "Purple Chalk", "Blue Chalk", "Brown Chalk", "Green Chalk", "Red Chalk", "Black Chalk"]
-             ],
-             Bh = [];
-           for (const kh of bh) {
+             return xm
+           }
+           buildRavineCaveMetadataForChunk(mm) {
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9498-L9503` → after: `L8141-L8171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8141-L8171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8141-L8171) · [Before (L9498-L9503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9498-L9503)

```diff
-             for (const bh of kh) hh.push({
-               name: bh,
-               frequency: 1,
-               amount: {
-                 min: 10,
-                 max: 25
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
+                 (0, am.E)(Fm);
+                 const bm = Math.SQRT2 * Xm.ravineXZPerturbNoiseGenerator.maxMagnitude(),
+                   Vm = Km + bm,
+                   Dm = Math.hypot(Fm[0], Fm[1]);
+ ... (15 more added lines; see GitHub link above)
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9505-L9506` → after: `L8173-L8174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8173-L8174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8173-L8174) · [Before (L9505-L9506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9505-L9506)

```diff
-             });
-             Bh.push(...TB(hh, 1))
+             }
+             return xm
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9508-L9515` → after: `L8176-L8198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8176-L8198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8176-L8198) · [Before (L9508-L9515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9508-L9515)

```diff
-           const xh = ["Super Compressed Messy Stone", "Hyper Compressed Messy Stone", "Ultra Compressed Messy Stone"],
-             Vh = [];
-           for (const kh of xh) Vh.push({
-             name: kh,
-             frequency: 1,
-             amount: {
-               min: 1,
-               max: 1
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
+                   caveType: am.caveType,
+                   sphereRadiusSquared: Ym,
+ ... (7 more added lines; see GitHub link above)
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9517-L9538` → after: `L8200-L8201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8200-L8201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8200-L8201) · [Before (L9517-L9538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9517-L9538)

```diff
-           });
-           return [...TB(Bh, .999 * hh), ...TB(Vh, .001 * hh)]
-         }
- 
-         function QB(hh, bh) {
-           return TB([{
-             name: `${hh} Pickaxe`,
-             frequency: 1,
-             amount: null
-           }, {
-             name: `${hh} Axe`,
-             frequency: .9,
-             amount: null
-           }, {
-             name: `${hh} Spade`,
-             frequency: .7,
- ... (6 more removed lines; see GitHub link above)
+             return xm
+           }
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9540-L9548` → after: `L8203-L8227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8203-L8227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8203-L8227) · [Before (L9540-L9548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9540-L9548)

```diff
- 
-         function LB(hh, bh) {
-           if (bh < 0 || bh > 1) throw new Error(`Special arrow chance must be between 0 and 1, but is ${bh}`);
-           const Bh = [{
-               name: "Arrow",
-               frequency: 1 - bh,
-               amount: {
-                 min: 15,
-                 max: 25
+         var om = Qm(422),
+           Sm = Qm(66670);
+         class Tm {
+           constructor(mm) {
+             this.itemMetadata = mm
+           }
+           getPossibleEnchantmentsForItem(mm) {
+             var xm, Qm;
+             if (!Object.hasOwn(this.itemMetadata, mm)) return [];
+             const am = this.itemMetadata[mm].name;
+             return null !== (xm = null !== (Qm = rm[am]) && void 0 !== Qm ? Qm : rm[am.slice(am.lastIndexOf(" ") + 1)]) && void 0 !== xm ? xm : []
+           }
+           chooseRandomEnchantmentAttributes(mm, xm, Qm, am) {
+             const Xm = [...Qm],
+               Om = {
+                 enchantments: {},
+ ... (9 more added lines; see GitHub link above)
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9550-L9558` → after: `L8229-L8232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8229-L8232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8229-L8232) · [Before (L9550-L9558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9550-L9558)

```diff
-             }],
-             xh = ["Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Instant Damage"],
-             Vh = [];
-           for (const kh of xh) Vh.push({
-             name: kh,
-             frequency: 1,
-             amount: {
-               min: 10,
-               max: 15
+               const {
+                 enchantments: xm
+               } = Om, Qm = Xm[Math.floor(mm.next() * Xm.length)];
+               xm[Qm] = (null !== (gm = xm[Qm]) && void 0 !== gm ? gm : 0) + 1, xm[Qm] >= sm && Xm.splice(Xm.indexOf(Qm), 1)
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9560-L9583` → after: `L8234-L8235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8234-L8235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8234-L8235) · [Before (L9560-L9583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9560-L9583)

```diff
-           });
-           return Bh.push(...TB(Vh, bh)), TB(Bh, hh)
-         }
- 
-         function pB(hh, bh) {
-           return TB([{
-             name: `${hh} Sword`,
-             frequency: .75,
-             amount: null
-           }, {
-             name: `${hh} Bow`,
-             frequency: .6,
-             amount: null
-           }, {
-             name: `${hh} Crossbow`,
-             frequency: .15,
- ... (8 more removed lines; see GitHub link above)
+             return Om
+           }
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9586-L9610` → after: `L8284-L8292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8284-L8292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8284-L8292) · [Before (L9586-L9610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9586-L9610)

```diff
-         function dB(hh, bh) {
-           if (hh === HB.STONE) throw new Error(`${hh} armour is not supported`);
-           const Bh = [{
-               name: `${hh} Helmet`,
-               frequency: 1,
-               amount: null
-             }, {
-               name: `${hh} Chestplate`,
-               frequency: 1,
-               amount: null
-             }, {
-               name: `${hh} Gauntlets`,
-               frequency: 1,
-               amount: null
-             }, {
-               name: `${hh} Leggings`,
- ... (9 more removed lines; see GitHub link above)
+         function Em(mm, xm, Qm) {
+           const am = new Set(mm.split("_").map((mm => {
+             const [am, Xm, Om] = wm[Nm.indexOf(mm)];
+             let [nm, gm] = [am, Om];
+             Qm && ([nm, gm] = [gm, nm]);
+             for (let Qm = 0; Qm < xm; Qm++)[nm, gm] = [-gm, nm];
+             return wm.findIndex((mm => mm[0] === nm && mm[1] === Xm && mm[2] === gm))
+           })));
+           return Nm.filter(((mm, xm) => am.has(xm))).join("_")
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9612-L9784` → after: `L8294-L8383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8294-L8383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8294-L8383) · [Before (L9612-L9784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9612-L9784)

```diff
-         const IB = {
-           [Zh.i.COMMON]: new WB({
-             enchantmentTier: "Tier 1",
-             enchantmentProbability: 1,
-             itemCategories: [{
-               minItems: 1,
-               maxItems: 2,
-               items: wB(1)
-             }, {
-               minItems: 2,
-               maxItems: 3,
-               items: lB(1)
-             }, {
-               minItems: 2,
-               maxItems: 3,
-               items: CB(1)
- ... (157 more removed lines; see GitHub link above)
+         const Bm = /^(meta\|rot\d(?:\|Up|\|Down)?)\|conn\|([a-z_]+)$/,
+           pm = /(?:^| )Glass Pane$/,
+           lm = /^Patterned .+ Glass Pane$/,
+           Mm = /^meta\|([xz])(?:\|([a-z_]+))?$/,
+           im = /^meta\|arms\|([a-z_]+)(?:\|([xz]))?$/,
+           Wm = {
+             x: "ny_py_nz_pz",
+             z: "nx_px_ny_py"
+           };
+ 
+         function jm(mm) {
+           const xm = mm.split("_").filter((mm => !mm.endsWith("y")));
+           return 2 !== xm.length ? void 0 : xm[0][0] === xm[1][0] ? "z" : "x"
+         }
+         const qm = function(mm) {
+           const xm = new WeakMap;
+ ... (74 more added lines; see GitHub link above)
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9786-L9815` → after: `L8385-L8493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8385-L8493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8385-L8493) · [Before (L9786-L9815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9786-L9815)

```diff
-               }, mB]
-             }, {
-               minItems: 1,
-               maxItems: 1,
-               items: (JB = 1, TB([{
-                 name: "Caught Mob Spirit_Golem Default",
-                 frequency: 1,
-                 amount: null,
-                 itemAttributesDistribution: new oB("Spirit Golem")
-               }, {
-                 name: "Caught Mob Spirit_Wolf Default",
-                 frequency: 1,
-                 amount: null,
-                 itemAttributesDistribution: new oB("Spirit Wolf")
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

#### 273. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9817-L9846` → after: `L8495-L8777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8495-L8777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8495-L8777) · [Before (L9817-L9846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9817-L9846)

```diff
-               minItems: 2,
-               maxItems: 3,
-               items: function(hh) {
-                 return TB([{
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
- ... (14 more removed lines; see GitHub link above)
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
+             }]
+           }(mm) : xm.map((xm => function(mm, xm) {
+             const Qm = xm.Mx;
+             return {
+               seedPrefix: xm.blockName,
+               anchorOptions: cx(mm, xm.blockName, {
+ ... (267 more added lines; see GitHub link above)
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9848-L9853` → after: `L8779-L8797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8779-L8797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8779-L8797) · [Before (L9848-L9853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9848-L9853)

```diff
-                 }], hh)
-               }(1)
-             }]
-           })
-         };
-         var JB;
+               }
+             }
+             return new Int32Array(Qm)
+           }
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
+ ... (3 more added lines; see GitHub link above)
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9855-L9856` → after: `L8799-L8800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8799-L8800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8799-L8800) · [Before (L9855-L9856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9855-L9856)

```diff
-           constructor(hh, bh, Bh, xh, Vh, kh, Oh) {
-             this.lootChestBlockId = hh, this.seed = bh, this.x = Bh, this.y = xh, this.z = Vh, this.chestQuality = kh, this.nativeLoot = Oh, this.lootChestInventoryDistribution = void 0, this.lootChestInventoryDistribution = IB[kh]
+           constructor() {
+             this.blocks = [], this.startY = 0
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9858-L9859` → after: `L8802-L8803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8802-L8803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8802-L8803) · [Before (L9858-L9859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9858-L9859)

```diff
-           getBlockId() {
-             return this.lootChestBlockId
+           set(mm, xm, Qm, am) {
+             return this.blocks.push(mm, this.startY + xm, Qm, am), am
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9861-L9867` → after: `L8805-L8828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8805-L8828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8805-L8828) · [Before (L9861-L9867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9861-L9867)

```diff
-           generate() {
-             var hh, bh;
-             return {
-               data: {
-                 persisted: {
-                   chestStr: null !== (hh = null === (bh = this.nativeLoot) || void 0 === bh ? void 0 : bh.chest(this.x, this.y, this.z, this.chestQuality)) && void 0 !== hh ? hh : this.jsChestStr(),
-                   lootQuality: this.chestQuality
+         }
+         class Tx {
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
+ ... (8 more added lines; see GitHub link above)
```
