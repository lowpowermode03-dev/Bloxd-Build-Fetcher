# Changed — Bundle Modifications Report (Part 133 / 140)

- **Updated at**: `2026-12-30T13:02 JST`
- **Part**: `133 / 140` (**385** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 132](part-132.md) · [Part 134 →](part-134.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/worldgenWorker.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a · continued)

- **File**: `bundles/bloxd.io/chunks/js/worldgenWorker.js` (1509 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032)

#### 766. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6799-L6802` → after: `L6799-L6802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6799-L6802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6799-L6802) · [Before (L6799-L6802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6799-L6802)

```diff
-             const Zh = new Rh.l(`caveBlocks${bh}|${Bh}|${xh}`);
-             for (let Rh = bh; Rh < bh + vh.KW; Rh++)
-               for (let nh = xh; nh < xh + vh.KW; nh++) {
-                 const oh = Vh.get(Rh, nh, kh.d.GroundHeight);
+             const rK = new QK.j(`caveBlocks${wK}|${iK}|${pK}`);
+             for (let QK = wK; QK < wK + VK.TU; QK++)
+               for (let WK = pK; WK < pK + VK.TU; WK++) {
+                 const UK = aK.get(QK, WK, AK.h.GroundHeight);
```

#### 767. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6804-L6807` → after: `L6804-L6807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6804-L6807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6804-L6807) · [Before (L6804-L6807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6804-L6807)

```diff
-                   const Wh = vh.getOrGenerate(Rh, nh, Vh, kh.b.FloorY);
-                   if (Wh === Oh.q) continue;
-                   const Th = vh.getOrGenerate(Rh, nh, Vh, kh.b.CeilingY),
-                     Hh = Math.min(Th + 1, Bh + vh.KW, oh + 1),
+                   const vK = VK.getOrGenerate(QK, WK, aK, AK.e.FloorY);
+                   if (vK === XK.l) continue;
+                   const sK = VK.getOrGenerate(QK, WK, aK, AK.e.CeilingY),
+                     jK = Math.min(sK + 1, iK + VK.TU, UK + 1),
```

#### 768. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6810` → after: `L6810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6810) · [Before (L6810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6810)

```diff
-                     const kh = "number" === typeof th ? th : th.sample(Zh);
+                     const AK = "number" === typeof tK ? tK : tK.sample(rK);
```

#### 769. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6819` → after: `L6819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6819) · [Before (L6819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6819)

```diff
-             const Oh = new wh(this.caveMetadataForChunkCache, Bh, this.KW),
+             const XK = new YK(this.caveMetadataForChunkCache, iK, this.TU),
```

#### 770. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6825-L6826` → after: `L6825-L6826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6825-L6826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6825-L6826) · [Before (L6825-L6826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6825-L6826)

```diff
-               nh = xh.d.create(this.KW, [hh, bh], vh, kh.b.NumFields, Oh);
-             return new Hh(vh, Zh, Rh, this.KW, nh)
+               WK = pK.b.create(this.TU, [KK, wK], VK, AK.e.NumFields, XK);
+             return new jK(VK, rK, QK, this.TU, WK)
```

#### 771. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6829` → after: `L6829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6829) · [Before (L6829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6829)

```diff
-             const Oh = new wh(this.caveMetadataForChunkCache, Bh, this.KW),
+             const XK = new YK(this.caveMetadataForChunkCache, iK, this.TU),
```

#### 772. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6835-L6837` → after: `L6835-L6837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6835-L6837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6835-L6837) · [Before (L6835-L6837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6835-L6837)

```diff
-               nh = null === this.native ? Oh : new mh(this.native, Bh, Oh),
-               oh = xh.d.fromInner(Vh, this.KW, [hh, bh], vh, kh.b.NumFields, nh);
-             return new Hh(vh, Zh, Rh, this.KW, oh)
+               WK = null === this.native ? XK : new uK(this.native, iK, XK),
+               UK = pK.b.fromInner(aK, this.TU, [KK, wK], VK, AK.e.NumFields, WK);
+             return new jK(VK, rK, QK, this.TU, UK)
```

#### 773. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6841` → after: `L6841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6841) · [Before (L6841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6841)

```diff
-               Oh = Zh.z * Zh.z;
+               XK = rK.y * rK.y;
```

#### 774. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6843-L6844` → after: `L6843-L6844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6843-L6844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6843-L6844) · [Before (L6843-L6844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6843-L6844)

```diff
-             for (let Rh = bh; Rh < bh + Zh.z; Rh++)
-               for (let hh = Bh; hh < Bh + Zh.z; hh++) Vh[vh] = xh.getOrGenerate(Rh, hh, kh.d.GroundHeight), Vh[Oh + vh] = xh.getOrGenerate(Rh, hh, kh.d.CavesAllowedBelowY), vh++;
+             for (let QK = wK; QK < wK + rK.y; QK++)
+               for (let KK = iK; KK < iK + rK.y; KK++) aK[VK] = pK.getOrGenerate(QK, KK, AK.h.GroundHeight), aK[XK + VK] = pK.getOrGenerate(QK, KK, AK.h.CavesAllowedBelowY), VK++;
```

#### 775. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6853-L6854` → after: `L6853-L6854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6853-L6854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6853-L6854) · [Before (L6853-L6854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6853-L6854)

```diff
-             const xh = this.heightmapVals.getOrGenerate(hh, bh, kh.d.GroundHeight),
-               Vh = this.heightmapVals.getOrGenerate(hh, bh, kh.d.CavesAllowedBelowY),
+             const pK = this.heightmapVals.getOrGenerate(KK, wK, AK.h.GroundHeight),
+               aK = this.heightmapVals.getOrGenerate(KK, wK, AK.h.CavesAllowedBelowY),
```

#### 776. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6857` → after: `L6857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6857) · [Before (L6857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6857)

```diff
-               for (let vh = 0; vh < 16; vh++) Bh.set(hh, bh, vh, kh.b.FloorY, Oh[2 * vh]), Bh.set(hh, bh, vh, kh.b.CeilingY, Oh[2 * vh + 1]);
+               for (let VK = 0; VK < 16; VK++) iK.set(KK, wK, VK, AK.e.FloorY, XK[2 * VK]), iK.set(KK, wK, VK, AK.e.CeilingY, XK[2 * VK + 1]);
```

#### 777. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6863` → after: `L6863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6863) · [Before (L6863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6863)

```diff
-             if (this.caveMetadataForChunkCache = hh, this.heightmapVals = bh, this.caveGeneratorsPerChunk = [], Bh !== Zh.z) throw new Error(`Cave generation is not supported for chunk sizes other than ${Zh.z}`)
+             if (this.caveMetadataForChunkCache = KK, this.heightmapVals = wK, this.caveGeneratorsPerChunk = [], iK !== rK.y) throw new Error(`Cave generation is not supported for chunk sizes other than ${rK.y}`)
```

#### 778. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6866-L6867` → after: `L6866-L6867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6866-L6867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6866-L6867) · [Before (L6866-L6867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6866-L6867)

```diff
-             const xh = (0, Zh.R)(hh),
-               Vh = (0, Zh.R)(bh);
+             const pK = (0, rK.S)(KK),
+               aK = (0, rK.S)(wK);
```

#### 779. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6882` → after: `L6882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6882) · [Before (L6882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6882)

```diff
-             for (let xh = 0; xh < this.numCaveTypes; xh++) Bh.set(hh, bh, xh, kh.b.FloorY, Oh.q), Bh.set(hh, bh, xh, kh.b.CeilingY, Oh.q)
+             for (let pK = 0; pK < this.numCaveTypes; pK++) iK.set(KK, wK, pK, AK.e.FloorY, XK.l), iK.set(KK, wK, pK, AK.e.CeilingY, XK.l)
```

#### 780. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6889` → after: `L6889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6889) · [Before (L6889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6889)

```diff
-               if (vh === Oh.c) continue;
+               if (VK === XK.d) continue;
```

#### 781. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6902` → after: `L6902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6902) · [Before (L6902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6902)

```diff
-               Th + 1 === this.heightmapVals.getOrGenerate(hh, bh, kh.d.GroundHeight) && Th++, Bh.set(hh, bh, xh.caveType, kh.b.FloorY, Wh), Bh.set(hh, bh, xh.caveType, kh.b.CeilingY, Th)
+               sK + 1 === this.heightmapVals.getOrGenerate(KK, wK, AK.h.GroundHeight) && sK++, iK.set(KK, wK, pK.caveType, AK.e.FloorY, vK), iK.set(KK, wK, pK.caveType, AK.e.CeilingY, sK)
```

#### 782. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6928` → after: `L6928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6928) · [Before (L6928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6928)

```diff
-               Hh = Math.floor(Hh), th = Math.floor(th), (oh || th + 1 === this.heightmapVals.getOrGenerate(hh, bh, kh.d.GroundHeight)) && th++;
+               jK = Math.floor(jK), tK = Math.floor(tK), (UK || tK + 1 === this.heightmapVals.getOrGenerate(KK, wK, AK.h.GroundHeight)) && tK++;
```

#### 783. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6930` → after: `L6930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6930) · [Before (L6930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6930)

```diff
-               null !== xh.wallType && (Xh <= .9 || Kh <= .9) ? wh = xh.wallType : xh.pitCeilingThickness > 0 && (th -= xh.pitCeilingThickness, Bh.set(hh, bh, xh.ceilingType, kh.b.FloorY, th), Bh.set(hh, bh, xh.ceilingType, kh.b.CeilingY, th + xh.pitCeilingThickness)), Bh.set(hh,  … [truncated]
+               null !== pK.wallType && (cK <= .9 || PK <= .9) ? YK = pK.wallType : pK.pitCeilingThickness > 0 && (tK -= pK.pitCeilingThickness, iK.set(KK, wK, pK.ceilingType, AK.e.FloorY, tK), iK.set(KK, wK, pK.ceilingType, AK.e.CeilingY, tK + pK.pitCeilingThickness)), iK.set(KK,  … [truncated]
```

#### 784. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6944` → after: `L6944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6944) · [Before (L6944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6944)

```diff
-                 Th = (0, xh.M)(Oh, oh, Wh);
+                 sK = (0, pK.H)(XK, UK, vK);
```

#### 785. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6949` → after: `L6949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6949) · [Before (L6949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6949)

```diff
-                 Xh = (0, xh.A)(Hh, th, fh),
+                 cK = (0, pK.x)(jK, tK, RK),
```

#### 786. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6961` → after: `L6961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6961) · [Before (L6961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6961)

```diff
-               wh = Math.floor(wh), lh = Math.floor(lh), lh + 1 === this.heightmapVals.getOrGenerate(hh, bh, kh.d.GroundHeight) && lh++, Bh.set(hh, bh, Vh.caveType, kh.b.FloorY, wh), Bh.set(hh, bh, Vh.caveType, kh.b.CeilingY, lh)
+               YK = Math.floor(YK), qK = Math.floor(qK), qK + 1 === this.heightmapVals.getOrGenerate(KK, wK, AK.h.GroundHeight) && qK++, iK.set(KK, wK, aK.caveType, AK.e.FloorY, YK), iK.set(KK, wK, aK.caveType, AK.e.CeilingY, qK)
```

#### 787. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6978` → after: `L6978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6978) · [Before (L6978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6978)

```diff
-               Hh + 1 === this.heightmapVals.getOrGenerate(hh, bh, kh.d.GroundHeight) && Hh++, Bh.set(hh, bh, xh.caveType, kh.b.FloorY, Th), Bh.set(hh, bh, xh.caveType, kh.b.CeilingY, Hh)
+               jK + 1 === this.heightmapVals.getOrGenerate(KK, wK, AK.h.GroundHeight) && jK++, iK.set(KK, wK, pK.caveType, AK.e.FloorY, sK), iK.set(KK, wK, pK.caveType, AK.e.CeilingY, jK)
```

#### 788. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6982-L6983` → after: `L6982-L6983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6982-L6983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6982-L6983) · [Before (L6982-L6983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6982-L6983)

```diff
-             const xh = this.heightmapVals.getOrGenerate(hh, bh, kh.d.CavesAllowedBelowY);
-             if (xh !== Oh.m)
+             const pK = this.heightmapVals.getOrGenerate(KK, wK, AK.h.CavesAllowedBelowY);
+             if (pK !== XK.j)
```

#### 789. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6985-L6986` → after: `L6985-L6986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6985-L6986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6985-L6986) · [Before (L6985-L6986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6985-L6986)

```diff
-                 if (Bh.get(hh, bh, Vh, kh.b.CeilingY) <= xh) continue;
-                 Bh.get(hh, bh, Vh, kh.b.FloorY) <= xh ? Bh.set(hh, bh, Vh, kh.b.CeilingY, xh) : (Bh.set(hh, bh, Vh, kh.b.FloorY, Oh.q), Bh.set(hh, bh, Vh, kh.b.CeilingY, Oh.q))
+                 if (iK.get(KK, wK, aK, AK.e.CeilingY) <= pK) continue;
+                 iK.get(KK, wK, aK, AK.e.FloorY) <= pK ? iK.set(KK, wK, aK, AK.e.CeilingY, pK) : (iK.set(KK, wK, aK, AK.e.FloorY, XK.l), iK.set(KK, wK, aK, AK.e.CeilingY, XK.l))
```

#### 790. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L6991` → after: `L6991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6991) · [Before (L6991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6991)

```diff
-         const Ch = new oh.b("cave chunk metadata", 100, 6e4);
+         const gK = new UK.c("cave chunk metadata", 100, 6e4);
```

#### 791. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7139-L7140` → after: `L7139-L7140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7139-L7140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7139-L7140) · [Before (L7139-L7140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7139-L7140)

```diff
-                     caveEdgeNoiseGenerator: new xh.l(Bh.caveEdgeNoiseParams, `${hh}CaveCutoff${Oh}${Vh}`),
-                     caveHeightNoiseGenerator: new xh.n(Bh.caveHeightNoiseParams, Bh.caveHeightNoiseThresholdParams, `${hh}Cave${Oh}${Vh}`),
+                     caveEdgeNoiseGenerator: new pK.i(iK.caveEdgeNoiseParams, `${KK}CaveCutoff${XK}${aK}`),
+                     caveHeightNoiseGenerator: new pK.m(iK.caveHeightNoiseParams, iK.caveHeightNoiseThresholdParams, `${KK}Cave${XK}${aK}`),
```

#### 792. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7144-L7145` → after: `L7144-L7145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7144-L7145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7144-L7145) · [Before (L7144-L7145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7144-L7145)

```diff
-                     caveXZPerturbNoiseGenerator: new xh.l(Bh.caveXZPerturbNoiseParams, `${hh}CaveHeightPerturb${Oh}${Vh}`),
-                     caveYPerturbNoiseGenerator: new xh.l(Bh.caveYPerturbNoiseParams, `${hh}CaveHeightNoise${Oh}${Vh}`),
+                     caveXZPerturbNoiseGenerator: new pK.i(iK.caveXZPerturbNoiseParams, `${KK}CaveHeightPerturb${XK}${aK}`),
+                     caveYPerturbNoiseGenerator: new pK.i(iK.caveYPerturbNoiseParams, `${KK}CaveHeightNoise${XK}${aK}`),
```

#### 793. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7240-L7241` → after: `L7240-L7241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7240-L7241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7240-L7241) · [Before (L7240-L7241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7240-L7241)

```diff
-                     fillBlockId: (0, Zh.E)(kh, Bh),
-                     wallBlockIds: new Rh.i([{
+                     fillBlockId: (0, rK.G)(AK, iK),
+                     wallBlockIds: new QK.h([{
```

#### 794. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7264-L7265` → after: `L7264-L7265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7264-L7265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7264-L7265) · [Before (L7264-L7265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7264-L7265)

```diff
-                       Wh = new xh.l(Zh.pitXZPerturbNoiseParams, `${hh}DistPitPerturb${kh}`),
-                       Hh = `${hh}PitGen${kh}`,
+                       vK = new pK.i(rK.pitXZPerturbNoiseParams, `${KK}DistPitPerturb${AK}`),
+                       jK = `${KK}PitGen${AK}`,
```

#### 795. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7268-L7272` → after: `L7268-L7272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7268-L7272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7268-L7272) · [Before (L7268-L7272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7268-L7272)

```diff
-                     console.assert(fh.chunkSearchRadius <= Zh.numChunksBetweenPits / 2, `Cannot have overlapping cave features (pits), ${fh.chunkSearchRadius} ${Zh.numChunksBetweenPits/2}`);
-                     const Xh = new Rh.m(Zh.pitMinWidth, Zh.pitMaxWidth),
-                       Kh = new Rh.m(Zh.pitMinFloorY, Zh.pitMaxFloorY),
-                       mh = new Rh.m(Zh.pitMinHeight, Zh.pitMaxHeight),
-                       wh = new xh.l(Zh.pitFloorYPerturbNoiseParams, `${hh}yPitPerturb${kh}`);
+                     console.assert(RK.chunkSearchRadius <= rK.numChunksBetweenPits / 2, `Cannot have overlapping cave features (pits), ${RK.chunkSearchRadius} ${rK.numChunksBetweenPits/2}`);
+                     const cK = new QK.n(rK.pitMinWidth, rK.pitMaxWidth),
+                       PK = new QK.n(rK.pitMinFloorY, rK.pitMaxFloorY),
+                       uK = new QK.n(rK.pitMinHeight, rK.pitMaxHeight),
+                       YK = new pK.i(rK.pitFloorYPerturbNoiseParams, `${KK}yPitPerturb${AK}`);
```

#### 796. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7274-L7275` → after: `L7274-L7275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7274-L7275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7274-L7275) · [Before (L7274-L7275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7274-L7275)

```diff
-                     null !== Zh.pitHeightPerturbNoiseParams && (lh = new xh.l(Zh.pitHeightPerturbNoiseParams, `${hh}heightPitPerturb${kh}`));
-                     const Ch = new xh.l(Zh.pitMidpointNoiseParams, `${hh}edgesPitPerturb${kh}`),
+                     null !== rK.pitHeightPerturbNoiseParams && (qK = new pK.i(rK.pitHeightPerturbNoiseParams, `${KK}heightPitPerturb${AK}`));
+                     const gK = new pK.i(rK.pitMidpointNoiseParams, `${KK}edgesPitPerturb${AK}`),
```

#### 797. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7282` → after: `L7282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7282) · [Before (L7282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7282)

```diff
-                     null !== Zh.ceilingParams && (Qh = Oh++, Lh = new Rh.m(Zh.ceilingParams.minThickness, Zh.ceilingParams.maxThickness), vh[Qh] = Zh.ceilingParams.blockIds), void 0 !== Zh.priority && (oh[ih] = Zh.priority, null !== Yh && (oh[Yh] = Zh.priority), null !== Qh && (o … [truncated]
+                     null !== rK.ceilingParams && (HK = XK++, hK = new QK.n(rK.ceilingParams.minThickness, rK.ceilingParams.maxThickness), VK[HK] = rK.ceilingParams.blockIds), void 0 !== rK.priority && (UK[IK] = rK.priority, null !== LK && (UK[LK] = rK.priority), null !== HK && (U … [truncated]
```

#### 798. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7345` → after: `L7345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7345) · [Before (L7345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7345)

```diff
-                     oh = new xh.l(Zh.ravineXZPerturbNoiseParams, `${hh}DistRavPerturb${vh}`);
+                     UK = new pK.i(rK.ravineXZPerturbNoiseParams, `${KK}DistRavPerturb${VK}`);
```

#### 799. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7348-L7349` → after: `L7348-L7349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7348-L7349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7348-L7349) · [Before (L7348-L7349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7348-L7349)

```diff
-                   const Th = new xh.l(Zh.ravineYPerturbNoiseParams, `${hh}yRavinePerturb${vh}`),
-                     Hh = `${hh}RavineGen${vh}`,
+                   const sK = new pK.i(rK.ravineYPerturbNoiseParams, `${KK}yRavinePerturb${VK}`),
+                     jK = `${KK}RavineGen${VK}`,
```

#### 800. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7352-L7357` → after: `L7352-L7357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7352-L7357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7352-L7357) · [Before (L7352-L7357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7352-L7357)

```diff
-                   console.assert(fh.chunkSearchRadius <= Zh.numChunksBetweenRavines / 2, `Cannot have overlapping cave features (ravines), ${fh.chunkSearchRadius} ${Zh.numChunksBetweenRavines/2}`);
-                   const Xh = new Rh.m(Zh.ravineMinWidth, Zh.ravineMaxWidth),
-                     Kh = new Rh.m(Zh.ravineMinLength, Zh.ravineMaxLength),
-                     mh = new Rh.m(Zh.ravineMinFloorY, Zh.ravineMaxFloorY, !0),
-                     wh = new Rh.m(Zh.ravineMinHeight, Zh.ravineMaxHeight),
-                     lh = new Rh.o(-1, 1);
+                   console.assert(RK.chunkSearchRadius <= rK.numChunksBetweenRavines / 2, `Cannot have overlapping cave features (ravines), ${RK.chunkSearchRadius} ${rK.numChunksBetweenRavines/2}`);
+                   const cK = new QK.n(rK.ravineMinWidth, rK.ravineMaxWidth),
+                     PK = new QK.n(rK.ravineMinLength, rK.ravineMaxLength),
+                     uK = new QK.n(rK.ravineMinFloorY, rK.ravineMaxFloorY, !0),
+                     YK = new QK.n(rK.ravineMinHeight, rK.ravineMaxHeight),
+                     qK = new QK.r(-1, 1);
```

#### 801. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7399` → after: `L7399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7399) · [Before (L7399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7399)

```diff
-                     oh = new xh.l(Zh.sphereXZPerturbNoiseParams, `${hh}DistSpherePerturb${vh}`);
+                     UK = new pK.i(rK.sphereXZPerturbNoiseParams, `${KK}DistSpherePerturb${VK}`);
```

#### 802. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7402` → after: `L7402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7402) · [Before (L7402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7402)

```diff
-                   const Th = `${hh}SphereGen${vh}`,
+                   const sK = `${KK}SphereGen${VK}`,
```

#### 803. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7405-L7407` → after: `L7405-L7407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7405-L7407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7405-L7407) · [Before (L7405-L7407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7405-L7407)

```diff
-                   console.assert(th.chunkSearchRadius <= Zh.numChunksBetweenSpheres / 2, `Cannot have overlapping cave features (spheres), ${th.chunkSearchRadius} ${Zh.numChunksBetweenSpheres/2}`);
-                   const fh = new Rh.m(Zh.sphereMinRadius, Zh.sphereMaxRadius, !0),
-                     Xh = new Rh.m(Zh.sphereMinCentreY, Zh.sphereMaxCentreY);
+                   console.assert(tK.chunkSearchRadius <= rK.numChunksBetweenSpheres / 2, `Cannot have overlapping cave features (spheres), ${tK.chunkSearchRadius} ${rK.numChunksBetweenSpheres/2}`);
+                   const RK = new QK.n(rK.sphereMinRadius, rK.sphereMaxRadius, !0),
+                     cK = new QK.n(rK.sphereMinCentreY, rK.sphereMaxCentreY);
```

#### 804. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7442` → after: `L7442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7442) · [Before (L7442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7442)

```diff
-             const xh = [(0, Zh.y)(hh), (0, Zh.y)(bh)],
+             const pK = [(0, rK.w)(KK), (0, rK.w)(wK)],
```

#### 805. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7460` → after: `L7460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7460) · [Before (L7460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7460)

```diff
-                   Zh = new Rh.l(`pit${Oh}|${vh}|${Vh}${this.seed}`),
+                   rK = new QK.j(`pit${XK}|${VK}|${aK}${this.seed}`),
```

#### 806. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7470` → after: `L7470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7470) · [Before (L7470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7470)

```diff
-                   mh = null !== (Bh = null === (xh = kh.pitCeilingThicknessDistribution) || void 0 === xh ? void 0 : xh.sample(Zh)) && void 0 !== Bh ? Bh : 0;
+                   uK = null !== (iK = null === (pK = AK.pitCeilingThicknessDistribution) || void 0 === pK ? void 0 : pK.sample(rK)) && void 0 !== iK ? iK : 0;
```

#### 807. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7503` → after: `L7503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7503) · [Before (L7503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7503)

```diff
-                   vh = new Rh.l(`rav${kh}|${Oh}|${Bh}${this.seed}`),
+                   VK = new QK.j(`rav${AK}|${XK}|${iK}${this.seed}`),
```

#### 808. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7509` → after: `L7509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7509) · [Before (L7509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7509)

```diff
-                 (0, xh.J)(Th);
+                 (0, pK.G)(sK);
```

#### 809. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7540` → after: `L7540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7540) · [Before (L7540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7540)

```diff
-                   Oh = new Rh.l(`sph${Vh}|${kh}|${Bh}${this.seed}`),
+                   XK = new QK.j(`sph${aK}|${AK}|${iK}${this.seed}`),
```

#### 810. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7559-L7560` → after: `L7559-L7560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7559-L7560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7559-L7560) · [Before (L7559-L7560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7559-L7560)

```diff
-         var Yh = Bh(384),
-           Qh = Bh(66939);
+         var LK = iK(405),
+           HK = iK(66961);
```

#### 811. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7569` → after: `L7569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7569) · [Before (L7569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7569)

```diff
-             return null !== (bh = null !== (Bh = ph[xh]) && void 0 !== Bh ? Bh : ph[xh.slice(xh.lastIndexOf(" ") + 1)]) && void 0 !== bh ? bh : []
+             return null !== (wK = null !== (iK = NK[pK]) && void 0 !== iK ? iK : NK[pK.slice(pK.lastIndexOf(" ") + 1)]) && void 0 !== wK ? wK : []
```

#### 812. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7588` → after: `L7588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7588) · [Before (L7588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7588)

```diff
-               bh[Bh] = (null !== (vh = bh[Bh]) && void 0 !== vh ? vh : 0) + 1, bh[Bh] >= Ih && Vh.splice(Vh.indexOf(Bh), 1)
+               wK[iK] = (null !== (VK = wK[iK]) && void 0 !== VK ? VK : 0) + 1, wK[iK] >= CK && aK.splice(aK.indexOf(iK), 1)
```

#### 813. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7690` → after: `L7690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7690) · [Before (L7690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7690)

```diff
-             return `r${hh}|m${Number(bh)}`
+             return `r${KK}|m${Number(wK)}`
```

#### 814. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7724` → after: `L7724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7724) · [Before (L7724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7724)

```diff
-             const [, fh, Xh] = null !== (Vh = Nh.exec(Hh)) && void 0 !== Vh ? Vh : [], Kh = !0 === (null === (kh = Zh[Th]) || void 0 === kh ? void 0 : kh.connectedTexture) ? null === (Oh = sh.exec(Hh)) || void 0 === Oh ? void 0 : Oh[1] : void 0, mh = !0 === (null === (vh = Zh[Th] … [truncated]
+             const [, RK, cK] = null !== (aK = OK.exec(jK)) && void 0 !== aK ? aK : [], PK = !0 === (null === (AK = rK[sK]) || void 0 === AK ? void 0 : AK.connectedTexture) ? null === (XK = eK.exec(jK)) || void 0 === XK ? void 0 : XK[1] : void 0, uK = !0 === (null === (VK = rK[sK] … [truncated]
```

#### 815. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7727-L7728` → after: `L7727-L7728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7727-L7728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7727-L7728) · [Before (L7727-L7728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7727-L7728)

```diff
-               const [, hh, Vh] = mh, kh = `${Th}|${hh}`, Oh = Zh[Th], vh = null !== (wh = Zh[kh]) && void 0 !== wh ? wh : Oh.rootMetaDesc === kh ? Oh : void 0, oh = void 0 === vh ? void 0 : Zh[this.mapBlockId(vh, bh, Bh, xh)], Wh = null === oh || void 0 === oh ? void 0 : oh.name;
-               th = null !== (lh = null === (Ch = Zh[`${void 0===Wh||Wh.includes("|meta|")?Wh:`${Wh}|meta|rot1`}|conn|${qh(Vh,Rh,xh)}`]) || void 0 === Ch ? void 0 : Ch.id) && void 0 !== lh ? lh : nh
+               const [, KK, aK] = uK, AK = `${sK}|${KK}`, XK = rK[sK], VK = null !== (YK = rK[AK]) && void 0 !== YK ? YK : XK.rootMetaDesc === AK ? XK : void 0, UK = void 0 === VK ? void 0 : rK[this.mapBlockId(VK, wK, iK, pK)], vK = null === UK || void 0 === UK ? void 0 : UK.name;
+               tK = null !== (qK = null === (gK = rK[`${void 0===vK||vK.includes("|meta|")?vK:`${vK}|meta|rot1`}|conn|${oK(aK,QK,pK)}`]) || void 0 === gK ? void 0 : gK.id) && void 0 !== qK ? qK : WK
```

#### 816. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7733-L7734` → after: `L7733-L7734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7733-L7734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7733-L7734) · [Before (L7733-L7734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7733-L7734)

```diff
-                 const Oh = hh => (Number(xh) + Bh) % 2 === 0 ? hh : "x" === hh ? "z" : "x",
-                   [, vh, Zh] = null !== (Vh = eh.exec(bh)) && void 0 !== Vh ? Vh : [];
+                 const XK = KK => (Number(pK) + iK) % 2 === 0 ? KK : "x" === KK ? "z" : "x",
+                   [, VK, rK] = null !== (aK = zK.exec(wK)) && void 0 !== aK ? aK : [];
```

#### 817. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7737` → after: `L7737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7737) · [Before (L7737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7737)

```diff
-                     Vh = null !== Zh && void 0 !== Zh ? Zh : yh(vh),
+                     aK = null !== rK && void 0 !== rK ? rK : mK(VK),
```

#### 818. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7739` → after: `L7739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7739) · [Before (L7739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7739)

```diff
-                   return `${hh}|meta|arms|${bh}${kh===yh(bh)?"":`|${kh}`}`
+                   return `${KK}|meta|arms|${wK}${AK===mK(wK)?"":`|${AK}`}`
```

#### 819. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7741-L7743` → after: `L7741-L7743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7741-L7743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7741-L7743) · [Before (L7741-L7743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7741-L7743)

```diff
-                 const [, Rh = "z", nh] = null !== (kh = jh.exec(bh)) && void 0 !== kh ? kh : [], oh = Oh(Rh);
-                 if (Dh.test(hh)) return "z" === oh ? hh : `${hh}|meta|x`;
-                 const Wh = null !== nh && void 0 !== nh ? nh : Gh[Rh],
+                 const [, QK = "z", WK] = null !== (AK = yK.exec(wK)) && void 0 !== AK ? AK : [], UK = XK(QK);
+                 if (xK.test(KK)) return "z" === UK ? KK : `${KK}|meta|x`;
+                 const vK = null !== WK && void 0 !== WK ? WK : SK[QK],
```

#### 820. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7745-L7746` → after: `L7745-L7746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7745-L7746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7745-L7746) · [Before (L7745-L7746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7745-L7746)

```diff
-                 return "z" === oh && Th === Gh.z ? hh : `${hh}|meta|${oh}|${""===Th?"none":Th}`
-               }(Th, Hh, Rh, xh)]) || void 0 === Yh ? void 0 : Yh.id) && void 0 !== ih ? ih : nh
+                 return "z" === UK && sK === SK.z ? KK : `${KK}|meta|${UK}|${""===sK?"none":sK}`
+               }(sK, jK, QK, pK)]) || void 0 === LK ? void 0 : LK.id) && void 0 !== IK ? IK : WK
```

#### 821. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7749` → after: `L7749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7749) · [Before (L7749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7749)

```diff
-               th = null !== (Qh = null === (Lh = Zh[`${Th}|meta|conn|${qh(Kh,Rh,xh)}`]) || void 0 === Lh ? void 0 : Lh.id) && void 0 !== Qh ? Qh : nh
+               tK = null !== (HK = null === (hK = rK[`${sK}|meta|conn|${oK(PK,QK,pK)}`]) || void 0 === hK ? void 0 : hK.id) && void 0 !== HK ? HK : WK
```

#### 822. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7752` → after: `L7752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7752) · [Before (L7752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7752)

```diff
-               th = null !== (ph = null === (dh = Zh[`${Th}|meta|${[ah.split("").filter(((hh,bh)=>fh.split("").some((hh=>{const Bh=ah.indexOf(hh);return((xh?3-Bh:Bh)+Rh)%4===bh})))).join(""),Xh].filter(Boolean).join("|")}`]) || void 0 === dh ? void 0 : dh.id) && void 0 !== ph ? ph … [truncated]
+               tK = null !== (NK = null === (bK = rK[`${sK}|meta|${[MK.split("").filter(((KK,wK)=>RK.split("").some((KK=>{const iK=MK.indexOf(KK);return((pK?3-iK:iK)+QK)%4===wK})))).join(""),cK].filter(Boolean).join("|")}`]) || void 0 === bK ? void 0 : bK.id) && void 0 !== NK ? NK … [truncated]
```

#### 823. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7757-L7758` → after: `L7757-L7758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7757-L7758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7757-L7758) · [Before (L7757-L7758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7757-L7758)

```diff
-               let bh = Hh.replace(`rot${Wh}`, `rot${hh}`);
-               xh && oh.stairsCorner && (bh = bh.replace(/(Left|Right)$/, (hh => "Left" === hh ? "Right" : "Left"))), xh && "Chest" === Th && (bh = bh.replace(/\|(left|right)$/, ((hh, bh) => "left" === bh ? "|right" : "|left"))), xh && "door" === (null === (Ih = Zh[Th]) || void 0  … [truncated]
+               let wK = jK.replace(`rot${vK}`, `rot${KK}`);
+               pK && UK.stairsCorner && (wK = wK.replace(/(Left|Right)$/, (KK => "Left" === KK ? "Right" : "Left"))), pK && "Chest" === sK && (wK = wK.replace(/\|(left|right)$/, ((KK, wK) => "left" === wK ? "|right" : "|left"))), pK && "door" === (null === (CK = rK[sK]) || void 0  … [truncated]
```

#### 824. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7762` → after: `L7762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7762) · [Before (L7762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7762)

```diff
-                 bh = `${Vh[1]}|${hh.join("")}`
+                 wK = `${aK[1]}|${KK.join("")}`
```

#### 825. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7764-L7765` → after: `L7764-L7765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7764-L7765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7764-L7765) · [Before (L7764-L7765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7764-L7765)

```diff
-               const kh = `${Th}|${bh}`;
-               if (th = null !== (Jh = null === (gh = Zh[kh]) || void 0 === gh ? void 0 : gh.id) && void 0 !== Jh ? Jh : null, null === th) {
+               const AK = `${sK}|${wK}`;
+               if (tK = null !== (DK = null === (dK = rK[AK]) || void 0 === dK ? void 0 : dK.id) && void 0 !== DK ? DK : null, null === tK) {
```

#### 826. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7773` → after: `L7773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7773) · [Before (L7773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7773)

```diff
-         var Uh = Bh(66803),
+         var EK = iK(66838),
```

#### 827. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7790-L7792` → after: `L7790-L7792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7790-L7792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7790-L7792) · [Before (L7790-L7792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7790-L7792)

```diff
-         var uh = Bh(66959),
-           hb = Bh(66830),
-           bb = Bh(66972);
+         var BK = iK(66981),
+           Kw = iK(66869),
+           ww = iK(66987);
```

#### 828. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7802-L7803` → after: `L7802-L7803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7802-L7803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7802-L7803) · [Before (L7802-L7803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7802-L7803)

```diff
-             pb: Bh,
-             Nb: xh,
+             Hw: iK,
+             Dw: pK,
```

#### 829. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7813` → after: `L7813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7813) · [Before (L7813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7813)

```diff
-           return Bh.Yb && xh.push({
+           return iK.gw && pK.push({
```

#### 830. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7815-L7816` → after: `L7815-L7816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7815-L7816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7815-L7816) · [Before (L7815-L7816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7815-L7816)

```diff
-             iZ: hh[bh].id
-           }), Bh.Qb && xh.push({
+             jr: KK[wK].id
+           }), iK.Iw && pK.push({
```

#### 831. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7818` → after: `L7818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7818) · [Before (L7818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7818)

```diff
-             iZ: hh[`${bh}|meta|rot2|side`].id
+             jr: KK[`${wK}|meta|rot2|side`].id
```

#### 832. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7821` → after: `L7821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7821) · [Before (L7821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7821)

```diff
-             iZ: hh[`${bh}|meta|rot4|side`].id
+             jr: KK[`${wK}|meta|rot4|side`].id
```

#### 833. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7824` → after: `L7824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7824) · [Before (L7824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7824)

```diff
-             iZ: hh[`${bh}|meta|rot1|side`].id
+             jr: KK[`${wK}|meta|rot1|side`].id
```

#### 834. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7827-L7828` → after: `L7827-L7828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7827-L7828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7827-L7828) · [Before (L7827-L7828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7827-L7828)

```diff
-             iZ: hh[`${bh}|meta|rot3|side`].id
-           }), Bh.Lb && xh.push({
+             jr: KK[`${wK}|meta|rot3|side`].id
+           }), iK.Lw && pK.push({
```

#### 835. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7830` → after: `L7830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7830) · [Before (L7830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7830)

```diff
-             iZ: hh[`${bh}|meta|rot1|top`].id
+             jr: KK[`${wK}|meta|rot1|top`].id
```

#### 836. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7839-L7841` → after: `L7839-L7841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7839-L7841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7839-L7841) · [Before (L7839-L7841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7839-L7841)

```diff
-                 Yb: !0,
-                 Qb: !0,
-                 Lb: !0
+                 gw: !0,
+                 Iw: !0,
+                 Lw: !0
```

#### 837. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7844-L7847` → after: `L7844-L7847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7844-L7847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7844-L7847) · [Before (L7844-L7847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7844-L7847)

```diff
-               Ib: .8,
-               Jb: 0,
-               pb: .12,
-               Nb: .25,
+               hw: .8,
+               Nw: 0,
+               Hw: .12,
+               Dw: .25,
```

#### 838. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7853-L7855` → after: `L7853-L7855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7853-L7855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7853-L7855) · [Before (L7853-L7855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7853-L7855)

```diff
-                 Yb: !0,
-                 Qb: !0,
-                 Lb: !1
+                 gw: !0,
+                 Iw: !0,
+                 Lw: !1
```

#### 839. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7858-L7860` → after: `L7858-L7860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7858-L7860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7858-L7860) · [Before (L7858-L7860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7858-L7860)

```diff
-               Ib: .7,
-               Jb: 2,
-               pb: .58
+               hw: .7,
+               Nw: 2,
+               Hw: .58
```

#### 840. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7863` → after: `L7863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7863) · [Before (L7863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7863)

```diff
-             const Bh = bh.Sb;
+             const iK = wK.bw;
```

#### 841. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7867-L7869` → after: `L7867-L7869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7867-L7869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7867-L7869) · [Before (L7867-L7869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7867-L7869)

```diff
-                 Yb: bh.Yb,
-                 Qb: bh.Qb,
-                 Lb: bh.Lb
+                 gw: wK.gw,
+                 Iw: wK.Iw,
+                 Lw: wK.Lw
```

#### 842. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7872-L7877` → after: `L7872-L7877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7872-L7877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7872-L7877) · [Before (L7872-L7877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7872-L7877)

```diff
-               Ib: bh.Ib,
-               Jb: bh.Jb,
-               pb: bh.pb,
-               Nb: null === Bh || void 0 === Bh ? void 0 : Bh.Nb,
-               shallowClusterY: null === Bh || void 0 === Bh ? void 0 : Bh.gb,
-               deepClusterY: null === Bh || void 0 === Bh ? void 0 : Bh.Fb
+               hw: wK.hw,
+               Nw: wK.Nw,
+               Hw: wK.Hw,
+               Dw: null === iK || void 0 === iK ? void 0 : iK.Dw,
+               shallowClusterY: null === iK || void 0 === iK ? void 0 : iK.Jw,
+               deepClusterY: null === iK || void 0 === iK ? void 0 : iK.Mw
```

#### 843. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7885-L7887` → after: `L7885-L7887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7885-L7887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7885-L7887) · [Before (L7885-L7887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7885-L7887)

```diff
-             const Zh = Bh.getOrGenerate(hh, bh, vh, kh.b.FloorY);
-             if (Zh === Oh.q) continue;
-             Tb(Vh, Zh, Bh.getOrGenerate(hh, bh, vh, kh.b.CeilingY))
+             const rK = iK.getOrGenerate(KK, wK, VK, AK.e.FloorY);
+             if (rK === XK.l) continue;
+             sw(aK, rK, iK.getOrGenerate(KK, wK, VK, AK.e.CeilingY))
```

#### 844. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7923` → after: `L7923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7923) · [Before (L7923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7923)

```diff
-             const xh = this.heightmapVals.getOrGenerate(hh, bh, kh.d.GroundHeight) - this.surfaceMargin,
+             const pK = this.heightmapVals.getOrGenerate(KK, wK, AK.h.GroundHeight) - this.surfaceMargin,
```

#### 845. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7930` → after: `L7930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7930) · [Before (L7930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7930)

```diff
-               hh - kh.floorY + 1 < Vh || Oh.push(hh === kh.ceilingY ? kh : {
+               KK - AK.floorY + 1 < aK || XK.push(KK === AK.ceilingY ? AK : {
```

#### 846. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7940` → after: `L7940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7940) · [Before (L7940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7940)

```diff
-             this.heightmapVals = hh, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new xh.q(new Hb(bh)), this.decoratableCavesCache = new xh.q(new tb(bh, hh, Bh, Vh))
+             this.heightmapVals = KK, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new pK.p(new jw(wK)), this.decoratableCavesCache = new pK.p(new tw(wK, KK, iK, aK))
```

#### 847. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7946` → after: `L7946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7946) · [Before (L7946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7946)

```diff
-             return this.heightmapVals.getOrGenerate(hh, bh, kh.d.GroundHeight)
+             return this.heightmapVals.getOrGenerate(KK, wK, AK.h.GroundHeight)
```

#### 848. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7965` → after: `L7965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7965) · [Before (L7965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7965)

```diff
-             Xb(hh + Zh.offset[0], bh + Zh.offset[1], Bh + Zh.offset[2], kh) && (Zh.offset === Bb ? Oh = Zh : vh.push(Zh))
+             Pw(KK + rK.offset[0], wK + rK.offset[1], iK + rK.offset[2], AK) && (rK.offset === iw ? XK = rK : VK.push(rK))
```

#### 849. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7967` → after: `L7967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7967) · [Before (L7967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7967)

```diff
-           return null !== Oh ? Oh : 0 === vh.length ? null : vh[Math.floor(Vh * vh.length)]
+           return null !== XK ? XK : 0 === VK.length ? null : VK[Math.floor(aK * VK.length)]
```

#### 850. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7972` → after: `L7972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7972) · [Before (L7972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7972)

```diff
-             this.KW = bh, this.seed = Bh, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
+             this.TU = wK, this.seed = iK, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
```

#### 851. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7978` → after: `L7978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7978) · [Before (L7978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7978)

```diff
-               if (!Number.isInteger(Vh.clusterBoxSize) || Vh.clusterBoxSize < 2 || Vh.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${Vh.seedPrefix}" has invalid clusterBoxSize (${Vh.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs … [truncated]
+               if (!Number.isInteger(aK.clusterBoxSize) || aK.clusterBoxSize < 2 || aK.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${aK.seedPrefix}" has invalid clusterBoxSize (${aK.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs … [truncated]
```

#### 852. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7980` → after: `L7980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7980) · [Before (L7980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7980)

```diff
-               hh > Oh && (Oh = hh), vh += Math.max(Vh.pb, null !== (Zh = Vh.Nb) && void 0 !== Zh ? Zh : Vh.pb)
+               KK > XK && (XK = KK), VK += Math.max(aK.Hw, null !== (rK = aK.Dw) && void 0 !== rK ? rK : aK.Hw)
```

#### 853. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7982` → after: `L7982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7982) · [Before (L7982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7982)

```diff
-             if (vh > 1) throw new Error(`Cave decoration cluster chances sum to ${vh} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
+             if (VK > 1) throw new Error(`Cave decoration cluster chances sum to ${VK} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
```

#### 854. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7987` → after: `L7987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7987) · [Before (L7987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7987)

```diff
-               kh = this.KW,
+               AK = this.TU,
```

#### 855. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8004` → after: `L8004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8004) · [Before (L8004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8004)

```diff
-             for (const vh of kh) vh.y >= Bh && vh.y < Oh && hh.set(vh.x - bh, vh.y - Bh, vh.z - xh, vh.iZ)
+             for (const VK of AK) VK.y >= iK && VK.y < XK && KK.set(VK.x - wK, VK.y - iK, VK.z - pK, VK.jr)
```

#### 856. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8009` → after: `L8009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8009) · [Before (L8009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8009)

```diff
-             const nh = new Rh.l(`${this.seed}|${hh}|${bh}|cluster`),
+             const WK = new QK.j(`${this.seed}|${KK}|${wK}|cluster`),
```

#### 857. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8023` → after: `L8023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8023) · [Before (L8023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8023)

```diff
-             if (this.scatterClusterCells(hh, th, bh, Xh, Oh, nh, Kh), !(Kh.length < Xh.Jb))
+             if (this.scatterClusterCells(KK, tK, wK, cK, XK, WK, PK), !(PK.length < cK.Nw))
```

#### 858. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8029` → after: `L8029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8029) · [Before (L8029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8029)

```diff
-               Ib: Zh,
+               hw: rK,
```

#### 859. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8049` → after: `L8049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8049) · [Before (L8049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8049)

```diff
-                     iZ: Kh.iZ
+                     jr: PK.jr
```

#### 860. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8061-L8062` → after: `L8061-L8062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8061-L8062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8061-L8062) · [Before (L8061-L8062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8061-L8062)

```diff
-         var lb = Bh(66918),
-           Cb = Bh(66826);
+         var gw = iK(66946),
+           Iw = iK(66867);
```

#### 861. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8066-L8069` → after: `L8066-L8069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8066-L8069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8066-L8069) · [Before (L8066-L8069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8066-L8069)

```diff
-           yb: 40,
-           tb: -85,
-           fb: -85,
-           Pb: .5
+           yw: 40,
+           Ww: -85,
+           Uw: -85,
+           zw: .5
```

#### 862. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8073-L8076` → after: `L8073-L8076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8073-L8076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8073-L8076) · [Before (L8073-L8076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8073-L8076)

```diff
-           yb: 13,
-           tb: -100,
-           fb: -85,
-           Pb: .28
+           yw: 13,
+           Ww: -100,
+           Uw: -85,
+           zw: .28
```

#### 863. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8080-L8083` → after: `L8080-L8083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8080-L8083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8080-L8083) · [Before (L8080-L8083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8080-L8083)

```diff
-           yb: 10,
-           tb: -100,
-           fb: -75,
-           Pb: .4
+           yw: 10,
+           Ww: -100,
+           Uw: -75,
+           zw: .4
```

#### 864. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8087-L8090` → after: `L8087-L8090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8087-L8090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8087-L8090) · [Before (L8087-L8090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8087-L8090)

```diff
-           yb: 5,
-           tb: -80,
-           fb: 15,
-           Pb: .5
+           yw: 5,
+           Ww: -80,
+           Uw: 15,
+           zw: .5
```

#### 865. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8094-L8097` → after: `L8094-L8097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8094-L8097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8094-L8097) · [Before (L8094-L8097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8094-L8097)

```diff
-           yb: 4,
-           tb: -60,
-           fb: 40,
-           Pb: .5
+           yw: 4,
+           Ww: -60,
+           Uw: 40,
+           zw: .5
```

#### 866. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8101-L8102` → after: `L8101-L8102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8101-L8102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8101-L8102) · [Before (L8101-L8102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8101-L8102)

```diff
-             this.seed = bh, this.KW = Bh, this.eb = void 0, this.eb = xh.map((xh => {
-               const kh = new Vh.d("ore", xh.yb, !1, !0, `${bh}${xh.blockName}`, 20, Bh, null, !0);
+             this.seed = wK, this.TU = iK, this.Zw = void 0, this.Zw = pK.map((pK => {
+               const AK = new aK.d("ore", pK.yw, !1, !0, `${wK}${pK.blockName}`, 20, iK, null, !0);
```

#### 867. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8104` → after: `L8104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8104) · [Before (L8104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8104)

```diff
-                 iZ: (0, Zh.E)(xh.blockName, hh),
+                 jr: (0, rK.G)(pK.blockName, KK),
```

#### 868. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8106-L8109` → after: `L8106-L8109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8106-L8109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8106-L8109) · [Before (L8106-L8109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8106-L8109)

```diff
-                 yb: xh.yb,
-                 tb: xh.tb,
-                 fb: xh.fb,
-                 Pb: xh.Pb,
+                 yw: pK.yw,
+                 Ww: pK.Ww,
+                 Uw: pK.Uw,
+                 zw: pK.zw,
```

#### 869. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8116-L8119` → after: `L8116-L8119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8116-L8119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8116-L8119) · [Before (L8116-L8119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8116-L8119)

```diff
-               Vh = new Rh.l(`${hh}${bh}${this.seed}oreExists`);
-             for (const kh of this.eb) {
-               const Oh = kh.pointGenerator.getPointsAroundPoint(hh + this.KW / 2, bh + this.KW / 2),
-                 vh = hh + this.KW + kh.radius,
+               aK = new QK.j(`${KK}${wK}${this.seed}oreExists`);
+             for (const AK of this.Zw) {
+               const XK = AK.pointGenerator.getPointsAroundPoint(KK + this.TU / 2, wK + this.TU / 2),
+                 VK = KK + this.TU + AK.radius,
```

#### 870. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8121` → after: `L8121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8121) · [Before (L8121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8121)

```diff
-                 nh = bh + this.KW + kh.radius,
+                 WK = wK + this.TU + AK.radius,
```

#### 871. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8125-L8126` → after: `L8125-L8126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8125-L8126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8125-L8126) · [Before (L8125-L8126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8125-L8126)

```diff
-                 const Oh = new Rh.l(`${Wh[0]}${Wh[1]}${this.seed}ore`),
-                   Th = Math.floor(Oh.next() * (kh.fb + 1 - kh.tb)) + kh.tb,
+                 const XK = new QK.j(`${vK[0]}${vK[1]}${this.seed}ore`),
+                   sK = Math.floor(XK.next() * (AK.Uw + 1 - AK.Ww)) + AK.Ww,
```

#### 872. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8128` → after: `L8128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8128) · [Before (L8128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8128)

```diff
-                   th = Math.min(hh + this.KW - 1, Wh[0] + kh.radius),
+                   tK = Math.min(KK + this.TU - 1, vK[0] + AK.radius),
```

#### 873. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8130` → after: `L8130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8130) · [Before (L8130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8130)

```diff
-                   Xh = Math.min(bh + this.KW - 1, Wh[1] + kh.radius);
+                   cK = Math.min(wK + this.TU - 1, vK[1] + AK.radius);
```

#### 874. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8133` → after: `L8133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8133) · [Before (L8133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8133)

```diff
-                     (0, xh.I)(Wh, hh, bh) > kh.radius || (Vh.next() >= kh.Pb || Bh.push(hh, Th, bh, kh.iZ))
+                     (0, pK.F)(vK, KK, wK) > AK.radius || (aK.next() >= AK.zw || iK.push(KK, sK, wK, AK.jr))
```

#### 875. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8140` → after: `L8140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8140) · [Before (L8140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8140)

```diff
-             const Zh = Bh + this.KW,
+             const rK = iK + this.TU,
```

#### 876. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8147` → after: `L8147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8147) · [Before (L8147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8147)

```diff
-               if (Rh < Oh.get(oh, Wh, kh.d.GroundHeight) - Vh) {
+               if (QK < XK.get(UK, vK, AK.h.GroundHeight) - aK) {
```

#### 877. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8164` → after: `L8164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8164) · [Before (L8164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8164)

```diff
-             this.KW = hh, this.biomeSelector = bh, this.seed = Bh, this.random = new Rh.l(""), this.lilyPadId = void 0, this.lilyPadId = xh["Lily Pad"].id
+             this.TU = KK, this.biomeSelector = wK, this.seed = iK, this.random = new QK.j(""), this.lilyPadId = void 0, this.lilyPadId = pK["Lily Pad"].id
```

#### 878. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8174-L8175` → after: `L8174-L8175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8174-L8175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8174-L8175) · [Before (L8174-L8175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8174-L8175)

```diff
-             for (let th = hh; th < hh + this.KW; th++)
-               for (let fh = bh; fh < bh + this.KW; fh++) {
+             for (let tK = KK; tK < KK + this.TU; tK++)
+               for (let RK = wK; RK < wK + this.TU; RK++) {
```

#### 879. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8177-L8178` → after: `L8177-L8178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8177-L8178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8177-L8178) · [Before (L8177-L8178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8177-L8178)

```diff
-                   mh = Bh.getOrGenerate(th, fh, kh.d.GroundHeight),
-                   wh = Bh.getOrGenerate(th, fh, kh.d.WaterHeight);
+                   uK = iK.getOrGenerate(tK, RK, AK.h.GroundHeight),
+                   YK = iK.getOrGenerate(tK, RK, AK.h.WaterHeight);
```

#### 880. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8182-L8183` → after: `L8182-L8183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8182-L8183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8182-L8183) · [Before (L8182-L8183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8182-L8183)

```diff
-                 if (wh !== Oh.u) {
-                   Hh = !0, mh < wh && Zh.push(lh, Ch, mh + 1, wh, Xh.topwaterBlockType), Xh.hasScatteredLakes && 1 === Bh.getOrGenerate(th, fh, kh.d.IsLake) && (this.random.reseed(`${th}|${fh}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(th, fh, Bh) && nh … [truncated]
+                 if (YK !== XK.p) {
+                   jK = !0, uK < YK && rK.push(qK, gK, uK + 1, YK, cK.topwaterBlockType), cK.hasScatteredLakes && 1 === iK.getOrGenerate(tK, RK, AK.h.IsLake) && (this.random.reseed(`${tK}|${RK}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(tK, RK, iK) && WK … [truncated]
```

#### 881. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8187-L8188` → after: `L8187-L8188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8187-L8188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8187-L8188) · [Before (L8187-L8188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8187-L8188)

```diff
-                 if (Xh.hasScatteredLakes && this.isBesideLake(th, fh, Bh) && (this.random.reseed(`${th}|${fh}|${this.seed}oasisShore`), this.random.next() < .85 && (Rh.push(lh, mh, Ch), ih = this.biomeSelector.baseBiome.floraGenerator)), !Kh.isInCave(th, mh, fh, xh) && !uh.e.isWi … [truncated]
-                   for (let Bh = mh + 1; Bh <= mh + Xh.maxFloraHeight; Bh += this.KW) oh.startY = Bh, ih.addBiomeFloraToColumn(oh, hh, bh, th, Bh, fh, mh)
+                 if (cK.hasScatteredLakes && this.isBesideLake(tK, RK, iK) && (this.random.reseed(`${tK}|${RK}|${this.seed}oasisShore`), this.random.next() < .85 && (QK.push(qK, uK, gK), IK = this.biomeSelector.baseBiome.floraGenerator)), !PK.isInCave(tK, uK, RK, pK) && !BK.e.isWi … [truncated]
+                   for (let iK = uK + 1; iK <= uK + cK.maxFloraHeight; iK += this.TU) UK.startY = iK, IK.addBiomeFloraToColumn(UK, KK, wK, tK, iK, RK, uK)
```

#### 882. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8209` → after: `L8209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8209) · [Before (L8209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8209)

```diff
-             return Bh.getOrGenerate(hh + 1, bh, kh.d.WaterHeight) !== Oh.u && Bh.getOrGenerate(hh - 1, bh, kh.d.WaterHeight) !== Oh.u && Bh.getOrGenerate(hh, bh + 1, kh.d.WaterHeight) !== Oh.u && Bh.getOrGenerate(hh, bh - 1, kh.d.WaterHeight) !== Oh.u
+             return iK.getOrGenerate(KK + 1, wK, AK.h.WaterHeight) !== XK.p && iK.getOrGenerate(KK - 1, wK, AK.h.WaterHeight) !== XK.p && iK.getOrGenerate(KK, wK + 1, AK.h.WaterHeight) !== XK.p && iK.getOrGenerate(KK, wK - 1, AK.h.WaterHeight) !== XK.p
```

#### 883. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8215` → after: `L8215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8215) · [Before (L8215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8215)

```diff
-             return Bh.getOrGenerate(hh, bh, kh.d.WaterHeight) !== Oh.u && 1 === Bh.getOrGenerate(hh, bh, kh.d.IsLake)
+             return iK.getOrGenerate(KK, wK, AK.h.WaterHeight) !== XK.p && 1 === iK.getOrGenerate(KK, wK, AK.h.IsLake)
```

#### 884. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8236` → after: `L8236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8236) · [Before (L8236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8236)

```diff
-             const hh = (0, hb.e)(Bh);
+             const KK = (0, Kw.d)(iK);
```

#### 885. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8246-L8247` → after: `L8246-L8247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8246-L8247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8246-L8247) · [Before (L8246-L8247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8246-L8247)

```diff
-             Bh = (0, hb.e)(bh.gridSize),
-             xh = (0, hb.e)(bh.minDist);
+             iK = (0, Kw.d)(wK.gridSize),
+             pK = (0, Kw.d)(wK.minDist);
```

#### 886. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8258` → after: `L8258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8258) · [Before (L8258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8258)

```diff
-             const hh = ab([oh.offset[0], oh.offset[1], oh.offset[2], oh.iZ]);
+             const KK = Ow([UK.offset[0], UK.offset[1], UK.offset[2], UK.jr]);
```

#### 887. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8263` → after: `L8263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8263) · [Before (L8263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8263)

```diff
-               iZ: kh,
+               jr: AK,
```

#### 888. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8267` → after: `L8267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8267) · [Before (L8267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8267)

```diff
-           const Bh = ab([hh.clusterBoxSize, hh.Ib, hh.Jb, hh.pb]);
+           const iK = Ow([KK.clusterBoxSize, KK.hw, KK.Nw, KK.Hw]);
```

#### 889. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8270` → after: `L8270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8270) · [Before (L8270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8270)

```diff
-             Nb: vh,
+             Dw: VK,
```

#### 890. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8283-L8285` → after: `L8283-L8285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8283-L8285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8283-L8285) · [Before (L8283-L8285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8283-L8285)

```diff
-             Ib: Vh,
-             Jb: kh,
-             pb: Oh,
+             hw: aK,
+             Nw: AK,
+             Hw: XK,
```

#### 891. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8296` → after: `L8296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8296) · [Before (L8296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8296)

```diff
-               const bh = (0, hb.e)(hh.totalFlowerPatchChance);
+               const wK = (0, Kw.d)(KK.totalFlowerPatchChance);
```

#### 892. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8300-L8301` → after: `L8300-L8301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8300-L8301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8300-L8301) · [Before (L8300-L8301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8300-L8301)

```diff
-                 xh = Jb(Bh, Vh.d, db) ? (0, hb.m)(Bh) : null,
-                 kh = (0, hb.e)(hh.maxPatchRadius);
+                 pK = Jw(iK, aK.d, Cw) ? (0, Kw.h)(iK) : null,
+                 AK = (0, Kw.d)(KK.maxPatchRadius);
```

#### 893. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8307` → after: `L8307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8307) · [Before (L8307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8307)

```diff
-                   Bh = (0, hb.e)(null === (vh = hh.blockMetadata) || void 0 === vh || null === (Zh = vh[null === Vh || void 0 === Vh ? void 0 : Vh.flower]) || void 0 === Zh ? void 0 : Zh.id);
+                   iK = (0, Kw.d)(null === (VK = KK.blockMetadata) || void 0 === VK || null === (rK = VK[null === aK || void 0 === aK ? void 0 : aK.flower]) || void 0 === rK ? void 0 : rK.id);
```

#### 894. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8314` → after: `L8314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8314) · [Before (L8314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8314)

```diff
-                   iZ: Sb(Bh)
+                   jr: Mw(iK)
```

#### 895. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8324` → after: `L8324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8324) · [Before (L8324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8324)

```diff
-           if (bh.KW !== pb || "string" !== typeof bh.seed || null === Bh || null === xh || void 0 === kh) return null;
+           if (wK.TU !== bw || "string" !== typeof wK.seed || null === iK || null === pK || void 0 === AK) return null;
```

#### 896. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8343` → after: `L8343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8343) · [Before (L8343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8343)

```diff
-           if (hh.KW !== pb || !Jb(bh, bb.c, ["getBiomeFromId"]) || !Jb(Bh, Lb, ["getInfoForChunkColumn", "isInsideWater", "isBesideLake", "isLakeWater"]) || Bh.KW !== pb || Bh.biomeSelector !== bh || "string" !== typeof Bh.seed || kh.seed !== Bh.seed || xh.seed !== Bh.seed) retur … [truncated]
+           if (KK.TU !== bw || !Jw(wK, ww.b, ["getBiomeFromId"]) || !Jw(iK, Nw, ["getInfoForChunkColumn", "isInsideWater", "isBesideLake", "isLakeWater"]) || iK.TU !== bw || iK.biomeSelector !== wK || "string" !== typeof iK.seed || AK.seed !== iK.seed || pK.seed !== iK.seed) retur … [truncated]
```

#### 897. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8345` → after: `L8345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8345) · [Before (L8345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8345)

```diff
-               if (!Jb(hh, Yb, ["getOreBlocksForChunk"]) || hh.KW !== pb) return null;
+               if (!Jw(KK, Hw, ["getOreBlocksForChunk"]) || KK.TU !== bw) return null;
```

#### 898. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8347` → after: `L8347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8347) · [Before (L8347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8347)

```diff
-               for (const Bh of hh.eb) {
+               for (const iK of KK.Zw) {
```

#### 899. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8349` → after: `L8349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8349) · [Before (L8349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8349)

```diff
-                   xh = ab([Bh.radius, Bh.tb, Bh.fb, Bh.Pb]);
+                   pK = Ow([iK.radius, iK.Ww, iK.Uw, iK.zw]);
```

#### 900. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8353` → after: `L8353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8353) · [Before (L8353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8353)

```diff
-                   iZ: Sb(Bh.iZ),
+                   jr: Mw(iK.jr),
```

#### 901. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8355-L8357` → after: `L8355-L8357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8355-L8357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8355-L8357) · [Before (L8355-L8357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8355-L8357)

```diff
-                   tb: kh,
-                   fb: Oh,
-                   Pb: vh,
+                   Ww: AK,
+                   Uw: XK,
+                   zw: VK,
```

#### 902. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8364` → after: `L8364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8364) · [Before (L8364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8364)

```diff
-               if (!Jb(hh, mb, ["getDecorationsForChunkColumn", "collectClusterPlacements", "scatterClusterCells"]) || hh.KW !== pb) return null;
+               if (!Jw(KK, Yw, ["getDecorationsForChunkColumn", "collectClusterPlacements", "scatterClusterCells"]) || KK.TU !== bw) return null;
```

#### 903. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8366` → after: `L8366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8366) · [Before (L8366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8366)

```diff
-                 xh = (0, hb.e)(hh.maxHalfBox),
+                 pK = (0, Kw.d)(KK.maxHalfBox),
```

#### 904. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8405` → after: `L8405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8405) · [Before (L8405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8405)

```diff
-             of bh.sb) {
+             of wK.Ow) {
```

#### 905. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8407-L8408` → after: `L8407-L8408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8407-L8408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8407-L8408) · [Before (L8407-L8408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8407-L8408)

```diff
-               bh = null === hh ? nh(Th.floraGenerator) : (0, Cb.i)(hh),
-               Bh = (0, hb.e)(Th.maxFloraHeight);
+               wK = null === KK ? WK(sK.floraGenerator) : (0, Iw.j)(KK),
+               iK = (0, Kw.d)(sK.maxFloraHeight);
```

#### 906. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8419-L8420` → after: `L8419-L8420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8419-L8420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8419-L8420) · [Before (L8419-L8420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8419-L8420)

```diff
-             eb: Oh,
-             Cb: vh,
+             Zw: XK,
+             Yw: VK,
```

#### 907. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8422` → after: `L8422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8422) · [Before (L8422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8422)

```diff
-             sb: Wh,
+             Ow: vK,
```

#### 908. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8427` → after: `L8427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8427) · [Before (L8427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8427)

```diff
-         var qb = Bh(66909);
+         var Fw = iK(66938);
```

#### 909. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8431` → after: `L8431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8431) · [Before (L8431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8431)

```diff
-             this.biomeSelector = hh, this.noWaterHeightmapGenerator = bh, this.hydrology = Bh, this.lakeRadiusNoiseModifier = kh, this.seed = Oh, this.needOutsideWaterDist = Zh, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, thi … [truncated]
+             this.biomeSelector = KK, this.noWaterHeightmapGenerator = wK, this.hydrology = iK, this.lakeRadiusNoiseModifier = AK, this.seed = XK, this.needOutsideWaterDist = rK, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, thi … [truncated]
```

#### 910. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8441` → after: `L8441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8441) · [Before (L8441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8441)

```diff
-               if ((0, xh.P)(oh, hh, bh) > kh) continue;
+               if ((0, pK.I)(UK, KK, wK) > AK) continue;
```

#### 911. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8445` → after: `L8445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8445) · [Before (L8445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8445)

```diff
-               const Vh = (0, xh.M)(Bh.origin, hh, bh),
+               const aK = (0, pK.H)(iK.origin, KK, wK),
```

#### 912. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8475` → after: `L8475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8475) · [Before (L8475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8475)

```diff
-             } = this, kh = new Rh.l(`${hh[0]}|${hh[1]}${this.seed}oasisLake`), Oh = this.hydrology.getHydrologyWaterGenInfo(hh[0], hh[1]), vh = Math.floor(Oh.distFromWater - Oh.waterRadius - Vh);
+             } = this, AK = new QK.j(`${KK[0]}|${KK[1]}${this.seed}oasisLake`), XK = this.hydrology.getHydrologyWaterGenInfo(KK[0], KK[1]), VK = Math.floor(XK.distFromWater - XK.waterRadius - aK);
```

#### 913. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8495` → after: `L8495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8495) · [Before (L8495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8495)

```diff
-             this.biomeSelector = hh, this.noWaterHeightmapGenerator = bh, this.needOutsideWaterBodyDist = Oh, this.Kb = Zh, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
+             this.biomeSelector = KK, this.noWaterHeightmapGenerator = wK, this.needOutsideWaterBodyDist = XK, this.tw = rK, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
```

#### 914. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8507` → after: `L8507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8507) · [Before (L8507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8507)

```diff
-             }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, jb || (jb = new oh.b("water cells", vh ? 800 : 60, 6e4)), this.waterBodyInfos = jb.partition();
+             }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, zw || (zw = new UK.c("water cells", VK ? 800 : 60, 6e4)), this.waterBodyInfos = zw.partition();
```

#### 915. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8509` → after: `L8509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8509) · [Before (L8509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8509)

```diff
-             this.cellCenterMaxOffset = this.gridSize / 2 - Rh, this.seed = Bh, this.lakeRadiusNoiseModifier = new xh.l([{
+             this.cellCenterMaxOffset = this.gridSize / 2 - QK, this.seed = iK, this.lakeRadiusNoiseModifier = new pK.i([{
```

#### 916. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8515` → after: `L8515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8515) · [Before (L8515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8515)

```diff
-             }], `${Bh}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, xh.G)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new cb(hh, bh, this, this.lakeRadiusNoiseModifier, Bh, Vh, Oh, vh)
+             }], `${iK}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, pK.D)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new xw(KK, wK, this, this.lakeRadiusNoiseModifier, iK, aK, XK, VK)
```

#### 917. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8519` → after: `L8519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8519) · [Before (L8519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8519)

```diff
-             if (!this.Kb) return yb(this.needOutsideWaterBodyDist);
+             if (!this.tw) return Tw(this.needOutsideWaterBodyDist);
```

#### 918. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8523` → after: `L8523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8523) · [Before (L8523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8523)

```diff
-             return null === Vh || Gb(xh) <= Gb(Vh) ? xh : Vh
+             return null === aK || mw(pK) <= mw(aK) ? pK : aK
```

#### 919. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8549` → after: `L8549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8549) · [Before (L8549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8549)

```diff
-                 cv: hh,
+                 DV: KK,
```

#### 920. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8552` → after: `L8552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8552) · [Before (L8552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8552)

```diff
-               } = (0, xh.C)(Bh, Vh.origin, Vh.downhill.origin);
+               } = (0, pK.z)(iK, aK.origin, aK.downhill.origin);
```

#### 921. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8564` → after: `L8564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8564) · [Before (L8564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8564)

```diff
-                 cv: hh,
+                 DV: KK,
```

#### 922. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8567` → after: `L8567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8567) · [Before (L8567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8567)

```diff
-               } = (0, xh.C)(Bh, Wh.origin, Vh.origin), Hh = Math.floor(hh);
+               } = (0, pK.z)(iK, vK.origin, aK.origin), jK = Math.floor(KK);
```

#### 923. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8588` → after: `L8588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8588) · [Before (L8588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8588)

```diff
-                 Oh *= kh.lakeRadius / this.lakeSettings.maxRadius, Wh = kh.lakeRadius - Oh, Bh = (0, xh.M)(Vh.origin, hh, bh) - Wh
+                 XK *= AK.lakeRadius / this.lakeSettings.maxRadius, vK = AK.lakeRadius - XK, iK = (0, pK.H)(aK.origin, KK, wK) - vK
```

#### 924. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8602` → after: `L8602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8602) · [Before (L8602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8602)

```diff
-                 const Bh = (0, xh.M)(Vh.origin, hh, bh),
+                 const iK = (0, pK.H)(aK.origin, KK, wK),
```

#### 925. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8693` → after: `L8693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8693) · [Before (L8693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8693)

```diff
-             return -1 !== Vh ? xh : null
+             return -1 !== aK ? pK : null
```

#### 926. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8698` → after: `L8698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8698) · [Before (L8698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8698)

```diff
-               Vh = new Rh.l(`${hh}${bh}${this.seed}riverCell`);
+               aK = new QK.j(`${KK}${wK}${this.seed}riverCell`);
```

#### 927. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8739` → after: `L8739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8739) · [Before (L8739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8739)

```diff
-           return null === hh ? null : null !== (bh = (0, hb.e)(hh)) && void 0 !== bh ? bh : void 0
+           return null === KK ? null : null !== (wK = (0, Kw.d)(KK)) && void 0 !== wK ? wK : void 0
```

#### 928. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8743` → after: `L8743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8743) · [Before (L8743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8743)

```diff
-           if (!Jb(hh, Rh.i, ["sample"])) return null;
+           if (!Jw(KK, QK.h, ["sample"])) return null;
```

#### 929. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8749` → after: `L8749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8749) · [Before (L8749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8749)

```diff
-             const hh = (0, hb.e)(Vh.cumulativeProbability);
+             const KK = (0, Kw.d)(aK.cumulativeProbability);
```

#### 930. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8765-L8767` → after: `L8765-L8767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8765-L8767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8765-L8767) · [Before (L8765-L8767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8765-L8767)

```diff
-             const hh = (0, hb.e)(xh.localX),
-               Vh = (0, hb.e)(xh.localY),
-               kh = (0, hb.e)(xh.localZ),
+             const KK = (0, Kw.d)(pK.localX),
+               aK = (0, Kw.d)(pK.localY),
+               AK = (0, Kw.d)(pK.localZ),
```

#### 931. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8772` → after: `L8772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8772) · [Before (L8772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8772)

```diff
-               cv: Oh.spec
+               DV: XK.spec
```

#### 932. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8784` → after: `L8784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8784) · [Before (L8784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8784)

```diff
-           } = hh, Vh = (0, hb.e)(Bh), kh = Ub(xh);
+           } = KK, aK = (0, Kw.d)(iK), AK = kw(pK);
```

#### 933. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8794` → after: `L8794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8794) · [Before (L8794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8794)

```diff
-             cv: kh.spec,
+             DV: AK.spec,
```

#### 934. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8806` → after: `L8806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8806) · [Before (L8806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8806)

```diff
-           if (32 !== hh.KW || 32 !== nh.KW || !Jb(hh, Lx, ["getDistToLakeEdge"]) || !Jb(hh.waterBodyGenerator, eb, ["getDistToScatteredLakeEdge"]) || !Jb(Rh, aB, ["getPrefabsForChunk", "prefabRandomAt", "getPrefabGroundingInfo", "getSurfaceGroundingInfoFromGroundingPoints", "getC … [truncated]
+           if (32 !== KK.TU || 32 !== WK.TU || !Jw(KK, Dp, ["getDistToLakeEdge"]) || !Jw(KK.waterBodyGenerator, Sw, ["getDistToScatteredLakeEdge"]) || !Jw(QK, fi, ["getPrefabsForChunk", "prefabRandomAt", "getPrefabGroundingInfo", "getSurfaceGroundingInfoFromGroundingPoints", "getC … [truncated]
```

#### 935. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8808` → after: `L8808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8808) · [Before (L8808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8808)

```diff
-             Hh = (0, hb.e)(nh.prefabRadius),
+             jK = (0, Kw.d)(WK.prefabRadius),
```

#### 936. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8834-L8837` → after: `L8834-L8837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8834-L8837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8834-L8837) · [Before (L8834-L8837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8834-L8837)

```diff
-                   const bh = [(0, hb.e)(hh.dimensionX), (0, hb.e)(hh.dimensionY), (0, hb.e)(hh.dimensionZ)],
-                     Bh = (0, hb.e)(hh.groundingRadius),
-                     xh = (0, hb.e)(hh.yOffset),
-                     Vh = (0, hb.e)(hh.clearingRadiusSquared);
+                   const wK = [(0, Kw.d)(KK.dimensionX), (0, Kw.d)(KK.dimensionY), (0, Kw.d)(KK.dimensionZ)],
+                     iK = (0, Kw.d)(KK.groundingRadius),
+                     pK = (0, Kw.d)(KK.yOffset),
+                     aK = (0, Kw.d)(KK.clearingRadiusSquared);
```

#### 937. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8844-L8845` → after: `L8844-L8845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8844-L8845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8844-L8845) · [Before (L8844-L8845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8844-L8845)

```diff
-                       const hh = (0, hb.e)(bh.localX),
-                         Bh = (0, hb.e)(bh.localZ);
+                       const KK = (0, Kw.d)(wK.localX),
+                         iK = (0, Kw.d)(wK.localZ);
```

#### 938. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8855-L8857` → after: `L8855-L8857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8855-L8857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8855-L8857) · [Before (L8855-L8857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8855-L8857)

```diff
-                       tb: hh,
-                       fb: bh
-                     } = vh, Bh = (0, hb.e)(hh), xh = (0, hb.e)(bh);
+                       Ww: KK,
+                       Uw: wK
+                     } = VK, iK = (0, Kw.d)(KK), pK = (0, Kw.d)(wK);
```

#### 939. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8885-L8889` → after: `L8885-L8889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8885-L8889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8885-L8889) · [Before (L8885-L8889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8885-L8889)

```diff
-               const Bh = (0, hb.e)(hh.gridSize),
-                 xh = (0, hb.e)(hh.minDist),
-                 kh = (0, hb.e)(hh.gridSize - (hh.customCellGap || hh.minDist)),
-                 Oh = (0, hb.e)(bh.min),
-                 vh = (0, hb.e)(bh.max);
+               const iK = (0, Kw.d)(KK.gridSize),
+                 pK = (0, Kw.d)(KK.minDist),
+                 AK = (0, Kw.d)(KK.gridSize - (KK.customCellGap || KK.minDist)),
+                 XK = (0, Kw.d)(wK.min),
+                 VK = (0, Kw.d)(wK.max);
```

#### 940. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8901` → after: `L8901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8901) · [Before (L8901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8901)

```diff
-             Yh = (0, hb.e)(oh.maxTreeRadius);
+             LK = (0, Kw.d)(UK.maxTreeRadius);
```

#### 941. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8903` → after: `L8903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8903) · [Before (L8903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8903)

```diff
-           const Qh = null !== (bh = null === ih || void 0 === ih ? void 0 : ih.max) && void 0 !== bh ? bh : 0,
+           const HK = null !== (wK = null === IK || void 0 === IK ? void 0 : IK.max) && void 0 !== wK ? wK : 0,
```

#### 942. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8905-L8906` → after: `L8905-L8906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8905-L8906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8905-L8906) · [Before (L8905-L8906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8905-L8906)

```diff
-               const bh = (0, hb.e)(hh.minTreeHeight),
-                 Bh = (0, hb.e)(hh.maxTreeHeight);
+               const wK = (0, Kw.d)(KK.minTreeHeight),
+                 iK = (0, Kw.d)(KK.maxTreeHeight);
```

#### 943. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8913-L8915` → after: `L8913-L8915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8913-L8915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8913-L8915) · [Before (L8913-L8915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8913-L8915)

```diff
-                 const vh = void 0 === kh.minHeight || null === kh.minHeight ? bh : (0, hb.e)(kh.minHeight),
-                   Zh = void 0 === kh.maxHeight || null === kh.maxHeight ? Bh : (0, hb.e)(kh.maxHeight),
-                   Rh = (0, hb.e)(kh.vineProbability);
+                 const VK = void 0 === AK.minHeight || null === AK.minHeight ? wK : (0, Kw.d)(AK.minHeight),
+                   rK = void 0 === AK.maxHeight || null === AK.maxHeight ? iK : (0, Kw.d)(AK.maxHeight),
+                   QK = (0, Kw.d)(AK.vineProbability);
```

#### 944. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8930-L8932` → after: `L8930-L8932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8930-L8932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8930-L8932) · [Before (L8930-L8932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8930-L8932)

```diff
-             of Oh.sb) {
-             const bh = (0, Cb.d)(Vh);
-             if (Vh.getRandomPrefab !== qb.d.prototype.getRandomPrefab || Vh.hasPrefabs !== qb.d.prototype.hasPrefabs || !bh && Vh.allowsPrefab !== qb.d.prototype.allowsPrefab) return null;
+             of XK.Ow) {
+             const wK = (0, Iw.h)(aK);
+             if (aK.getRandomPrefab !== Fw.g.prototype.getRandomPrefab || aK.hasPrefabs !== Fw.g.prototype.hasPrefabs || !wK && aK.allowsPrefab !== Fw.g.prototype.allowsPrefab) return null;
```

#### 945. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8934` → after: `L8934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8934) · [Before (L8934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8934)

```diff
-             if (Vh.canPlaceSurfacePrefab !== qb.d.prototype.canPlaceSurfacePrefab) {
+             if (aK.canPlaceSurfacePrefab !== Fw.g.prototype.canPlaceSurfacePrefab) {
```

#### 946. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8936` → after: `L8936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8936) · [Before (L8936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8936)

```diff
-               if (Bh = (0, hb.e)(bh.maxPrefabDistFromLakeEdge), !(Vh instanceof qb.y) || Vh.canPlaceSurfacePrefab !== qb.y.prototype.canPlaceSurfacePrefab || bh.worldGenerator !== hh || null === Bh) return null
+               if (iK = (0, Kw.d)(wK.maxPrefabDistFromLakeEdge), !(aK instanceof Fw.F) || aK.canPlaceSurfacePrefab !== Fw.F.prototype.canPlaceSurfacePrefab || wK.worldGenerator !== KK || null === iK) return null
```

#### 947. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8939-L8940` → after: `L8939-L8940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8939-L8940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8939-L8940) · [Before (L8939-L8940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8939-L8940)

```diff
-               Oh = Mb(xh[kh.i.SURFACE], lh),
-               vh = Mb(xh[kh.i.UNDERGROUND], lh),
+               XK = nw(pK[AK.q.SURFACE], qK),
+               VK = nw(pK[AK.q.UNDERGROUND], qK),
```

#### 948. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8946-L8948` → after: `L8946-L8948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8946-L8948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8946-L8948) · [Before (L8946-L8948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8946-L8948)

```diff
-             if (void 0 !== Rh && Vh.getTotalTreeChance === qb.d.prototype.getTotalTreeChance && Array.isArray(Vh.treeChances)) {
-               const hh = (0, hb.e)(Vh.getTotalTreeChance());
-               oh = null !== hh && void 0 !== hh ? hh : 0;
+             if (void 0 !== QK && aK.getTotalTreeChance === Fw.g.prototype.getTotalTreeChance && Array.isArray(aK.treeChances)) {
+               const KK = (0, Kw.d)(aK.getTotalTreeChance());
+               UK = null !== KK && void 0 !== KK ? KK : 0;
```

#### 949. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8950-L8951` → after: `L8950-L8951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8950-L8951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8950-L8951) · [Before (L8950-L8951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8950-L8951)

```diff
-                 const hh = (0, hb.e)(bh.treeType),
-                   Bh = (0, hb.e)(bh.chance);
+                 const KK = (0, Kw.d)(wK.treeType),
+                   iK = (0, Kw.d)(wK.chance);
```

#### 950. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8965-L8966` → after: `L8965-L8966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8965-L8966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8965-L8966) · [Before (L8965-L8966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8965-L8966)

```diff
-               treeMinDist: null !== Rh && void 0 !== Rh ? Rh : null,
-               densityDist: (null !== Rh && void 0 !== Rh ? Rh : 0) || Qh,
+               treeMinDist: null !== QK && void 0 !== QK ? QK : null,
+               densityDist: (null !== QK && void 0 !== QK ? QK : 0) || HK,
```

#### 951. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8974` → after: `L8974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8974) · [Before (L8974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8974)

```diff
-               hN: Xh,
+               PD: cK,
```

#### 952. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8980-L8981` → after: `L8980-L8981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8980-L8981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8980-L8981) · [Before (L8980-L8981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8980-L8981)

```diff
-               sb: ph,
-               treePoints: null !== (Bh = null === ih || void 0 === ih ? void 0 : ih.cells) && void 0 !== Bh ? Bh : {
+               Ow: NK,
+               treePoints: null !== (iK = null === IK || void 0 === IK ? void 0 : IK.cells) && void 0 !== iK ? iK : {
```

#### 953. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8987` → after: `L8987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8987) · [Before (L8987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8987)

```diff
-               treeMin: null !== (xh = null === ih || void 0 === ih ? void 0 : ih.min) && void 0 !== xh ? xh : 0,
+               treeMin: null !== (pK = null === IK || void 0 === IK ? void 0 : IK.min) && void 0 !== pK ? pK : 0,
```

#### 954. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8989` → after: `L8989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8989) · [Before (L8989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8989)

```diff
-               maxTreeRadius: null !== Yh && void 0 !== Yh ? Yh : 0,
+               maxTreeRadius: null !== LK && void 0 !== LK ? LK : 0,
```

#### 955. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8991` → after: `L8991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8991) · [Before (L8991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8991)

```diff
-               fallenLogType: Zh.w.FallenLog
+               fallenLogType: rK.s.FallenLog
```

#### 956. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9006` → after: `L9006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9006) · [Before (L9006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9006)

```diff
-             stages: Wh.K | (Ch ? Wh.M : 0)
+             stages: vK.M | (gK ? vK.P : 0)
```

#### 957. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9016` → after: `L9016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9016) · [Before (L9016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9016)

```diff
-             bh.push(null !== (xh = hh[Vh]) && void 0 !== xh ? xh : {
+             wK.push(null !== (pK = KK[aK]) && void 0 !== pK ? pK : {
```

#### 958. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9030` → after: `L9030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9030) · [Before (L9030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9030)

```diff
-           if (!Jb(hh, Rh.m, ["sample"])) return null;
+           if (!Jw(KK, QK.n, ["sample"])) return null;
```

#### 959. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9032` → after: `L9032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9032) · [Before (L9032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9032)

```diff
-           if (!Jb(bh, Rh.o, ["sample"])) return null;
+           if (!Jw(wK, QK.r, ["sample"])) return null;
```

#### 960. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9036` → after: `L9036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9036) · [Before (L9036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9036)

```diff
-           } = bh, Vh = (0, hb.e)(Bh), kh = (0, hb.e)(xh);
+           } = wK, aK = (0, Kw.d)(iK), AK = (0, Kw.d)(pK);
```

#### 961. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9079-L9080` → after: `L9079-L9080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9079-L9080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9079-L9080) · [Before (L9079-L9080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9079-L9080)

```diff
-           const kh = (0, hb.e)(xh.probability),
-             Oh = Object.hasOwn(dh, Vh) ? (0, hb.e)(dh[Vh]) : null;
+           const AK = (0, Kw.d)(pK.probability),
+             XK = Object.hasOwn(bK, aK) ? (0, Kw.d)(bK[aK]) : null;
```

#### 962. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9095` → after: `L9095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9095) · [Before (L9095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9095)

```diff
-               cv: Bh.spec,
+               DV: iK.spec,
```

#### 963. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9121` → after: `L9121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9121) · [Before (L9121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9121)

```diff
-           for (const xh of [Zh.i.COMMON, Zh.i.UNCOMMON, Zh.i.RARE, Zh.i.EPIC, Zh.i.LEGENDARY]) {
+           for (const pK of [rK.e.COMMON, rK.e.UNCOMMON, rK.e.RARE, rK.e.EPIC, rK.e.LEGENDARY]) {
```

#### 964. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9129` → after: `L9129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9129) · [Before (L9129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9129)

```diff
-             slots: Zh.m,
+             slots: rK.h,
```

#### 965. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9136` → after: `L9136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9136) · [Before (L9136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9136)

```diff
-         const kB = new Rh.i([{
+         const Vi = new QK.h([{
```

#### 966. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9149` → after: `L9149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9149) · [Before (L9149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9149)

```diff
-           OB = new Rh.i([{
+           ri = new QK.h([{
```

#### 967. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9163` → after: `L9163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9163) · [Before (L9163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9163)

```diff
-         const nB = new Rh.i(["Powerful", "Legendary", "Majestic", "Fearless", "Celestial", "Mythic", "Epic", "Ethereal", "Omniscient", "Omnipotent", "Arcane", "Enigmatic", "Formidable", "Indomitable", "Luminous", "Ferocious", "Astral", "Unyielding", "Celestine", "Ascendant", "Oth … [truncated]
+         const vi = new QK.h(["Powerful", "Legendary", "Majestic", "Fearless", "Celestial", "Mythic", "Epic", "Ethereal", "Omniscient", "Omnipotent", "Arcane", "Enigmatic", "Formidable", "Indomitable", "Luminous", "Ferocious", "Astral", "Unyielding", "Celestine", "Ascendant", "Oth … [truncated]
```

#### 968. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9172` → after: `L9172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9172) · [Before (L9172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9172)

```diff
-             const bh = `${nB.sample(hh)} ${this.mobType}`;
+             const wK = `${vi.sample(KK)} ${this.mobType}`;
```

#### 969. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9188` → after: `L9188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9188) · [Before (L9188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9188)

```diff
-               const hh = new Rh.m(xh.minItems, xh.maxItems + 1),
+               const KK = new QK.n(pK.minItems, pK.maxItems + 1),
```

#### 970. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9192-L9193` → after: `L9192-L9193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9192-L9193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9192-L9193) · [Before (L9192-L9193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9192-L9193)

```diff
-                 const hh = bh.amount ? new Rh.m(bh.amount.min, bh.amount.max + 1) : null,
-                   xh = null !== (Bh = bh.itemAttributesDistribution) && void 0 !== Bh ? Bh : null;
+                 const KK = wK.amount ? new QK.n(wK.amount.min, wK.amount.max + 1) : null,
+                   pK = null !== (iK = wK.itemAttributesDistribution) && void 0 !== iK ? iK : null;
```

#### 971. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9203` → after: `L9203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9203) · [Before (L9203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9203)

```diff
-               const kh = new Rh.i(Vh);
+               const AK = new QK.h(aK);
```

#### 972. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9212` → after: `L9212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9212) · [Before (L9212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9212)

```diff
-             const Bh = Array(Zh.m).fill(null);
+             const iK = Array(rK.h).fill(null);
```

#### 973. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9220-L9222` → after: `L9220-L9222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9220-L9222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9220-L9222) · [Before (L9220-L9222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9220-L9222)

```diff
-                   Th = null !== (Vh = null === (kh = Rh.amountDistribution) || void 0 === kh ? void 0 : kh.sample(hh)) && void 0 !== Vh ? Vh : null,
-                   Hh = null !== (Oh = null === (vh = Rh.attributesDistribution) || void 0 === vh ? void 0 : vh.sample(hh)) && void 0 !== Oh ? Oh : {},
-                   th = null !== (nh = this.getEnchantmentAttributesForItem(hh, bh, Wh)) && void 0 !== nh ? nh : {};
+                   sK = null !== (aK = null === (AK = QK.amountDistribution) || void 0 === AK ? void 0 : AK.sample(KK)) && void 0 !== aK ? aK : null,
+                   jK = null !== (XK = null === (VK = QK.attributesDistribution) || void 0 === VK ? void 0 : VK.sample(KK)) && void 0 !== XK ? XK : {},
+                   tK = null !== (WK = this.getEnchantmentAttributesForItem(KK, wK, vK)) && void 0 !== WK ? WK : {};
```

#### 974. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9229` → after: `L9229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9229) · [Before (L9229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9229)

```diff
-                       ...null !== (oh = Hh.customAttributes) && void 0 !== oh ? oh : {},
+                       ...null !== (UK = jK.customAttributes) && void 0 !== UK ? UK : {},
```

#### 975. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9236` → after: `L9236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9236) · [Before (L9236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9236)

```diff
-             return (0, Rh.p)(Bh, hh), Bh
+             return (0, QK.v)(iK, KK), iK
```

#### 976. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9523` → after: `L9523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9523) · [Before (L9523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9523)

```diff
-             name: `${hh} Pickaxe`,
+             name: `${KK} Pickaxe`,
```

#### 977. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9527` → after: `L9527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9527) · [Before (L9527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9527)

```diff
-             name: `${hh} Axe`,
+             name: `${KK} Axe`,
```

#### 978. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9531` → after: `L9531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9531) · [Before (L9531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9531)

```diff
-             name: `${hh} Spade`,
+             name: `${KK} Spade`,
```

#### 979. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9535` → after: `L9535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9535) · [Before (L9535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9535)

```diff
-             name: `${hh} Hoe`,
+             name: `${KK} Hoe`,
```

#### 980. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9542` → after: `L9542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9542) · [Before (L9542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9542)

```diff
-           if (bh < 0 || bh > 1) throw new Error(`Special arrow chance must be between 0 and 1, but is ${bh}`);
+           if (wK < 0 || wK > 1) throw new Error(`Special arrow chance must be between 0 and 1, but is ${wK}`);
```

#### 981. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9566` → after: `L9566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9566) · [Before (L9566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9566)

```diff
-             name: `${hh} Sword`,
+             name: `${KK} Sword`,
```

#### 982. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9570` → after: `L9570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9570) · [Before (L9570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9570)

```diff
-             name: `${hh} Bow`,
+             name: `${KK} Bow`,
```

#### 983. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9574` → after: `L9574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9574) · [Before (L9574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9574)

```diff
-             name: `${hh} Crossbow`,
+             name: `${KK} Crossbow`,
```

#### 984. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9587` → after: `L9587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9587) · [Before (L9587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9587)

```diff
-           if (hh === HB.STONE) throw new Error(`${hh} armour is not supported`);
+           if (KK === Ri.STONE) throw new Error(`${KK} armour is not supported`);
```

#### 985. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9589` → after: `L9589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9589) · [Before (L9589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9589)

```diff
-               name: `${hh} Helmet`,
+               name: `${KK} Helmet`,
```

#### 986. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9593` → after: `L9593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9593) · [Before (L9593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9593)

```diff
-               name: `${hh} Chestplate`,
+               name: `${KK} Chestplate`,
```

#### 987. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9597` → after: `L9597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9597) · [Before (L9597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9597)

```diff
-               name: `${hh} Gauntlets`,
+               name: `${KK} Gauntlets`,
```

#### 988. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9601` → after: `L9601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9601) · [Before (L9601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9601)

```diff
-               name: `${hh} Leggings`,
+               name: `${KK} Leggings`,
```

#### 989. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9605` → after: `L9605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9605) · [Before (L9605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9605)

```diff
-               name: `${hh} Boots`,
+               name: `${KK} Boots`,
```

#### 990. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9613` → after: `L9613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9613) · [Before (L9613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9613)

```diff
-           [Zh.i.COMMON]: new WB({
+           [rK.e.COMMON]: new ji({
```

#### 991. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9642` → after: `L9642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9642) · [Before (L9642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9642)

```diff
-           [Zh.i.UNCOMMON]: new WB({
+           [rK.e.UNCOMMON]: new ji({
```

#### 992. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9671` → after: `L9671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9671) · [Before (L9671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9671)

```diff
-           [Zh.i.RARE]: new WB({
+           [rK.e.RARE]: new ji({
```

#### 993. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9700` → after: `L9700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9700) · [Before (L9700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9700)

```diff
-           [Zh.i.EPIC]: new WB({
+           [rK.e.EPIC]: new ji({
```

#### 994. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9737` → after: `L9737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9737) · [Before (L9737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9737)

```diff
-           [Zh.i.LEGENDARY]: new WB({
+           [rK.e.LEGENDARY]: new ji({
```

#### 995. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9866` → after: `L9866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9866) · [Before (L9866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9866)

```diff
-                   chestStr: null !== (hh = null === (bh = this.nativeLoot) || void 0 === bh ? void 0 : bh.chest(this.x, this.y, this.z, this.chestQuality)) && void 0 !== hh ? hh : this.jsChestStr(),
+                   chestStr: null !== (KK = null === (wK = this.nativeLoot) || void 0 === wK ? void 0 : wK.chest(this.x, this.y, this.z, this.chestQuality)) && void 0 !== KK ? KK : this.jsChestStr(),
```

#### 996. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9875` → after: `L9875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9875) · [Before (L9875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9875)

```diff
-               bh = new Rh.l(`${hh}|lootChestIds`),
+               wK = new QK.j(`${KK}|lootChestIds`),
```

#### 997. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9879-L9880` → after: `L9879-L9880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9879-L9880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9879-L9880) · [Before (L9879-L9880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9879-L9880)

```diff
-               xh = this.lootChestInventoryDistribution.sample(new Rh.l(`${hh}|lootChest`), Bh);
-             return (0, Zh.A)(xh)
+               pK = this.lootChestInventoryDistribution.sample(new QK.j(`${KK}|lootChest`), iK);
+             return (0, rK.C)(pK)
```

#### 998. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9885` → after: `L9885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9885) · [Before (L9885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9885)

```diff
-             this.seed = void 0, this.KW = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.nativeLoot … [truncated]
+             this.seed = void 0, this.TU = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.nativeLoot … [truncated]
```

#### 999. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9888` → after: `L9888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9888) · [Before (L9888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9888)

```diff
-               KW: Bh,
+               TU: iK,
```

#### 1000. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9894` → after: `L9894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9894) · [Before (L9894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9894)

```diff
-             aB.BLOCK_ID_MAPPINGS || (aB.BLOCK_ID_MAPPINGS = new rh(xh)), vB || (vB = new Lh(Oh)), this.seed = bh, this.KW = Bh, this.nativeLoot = Wh.A ? (0, Wh.T)((() => function(hh) {
+             fi.BLOCK_ID_MAPPINGS || (fi.BLOCK_ID_MAPPINGS = new GK(pK)), Qi || (Qi = new hK(XK)), this.seed = wK, this.TU = iK, this.nativeLoot = vK.C ? (0, vK.cb)((() => function(KK) {
```

#### 1001. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9907` → after: `L9907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9907) · [Before (L9907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9907)

```diff
-             for (const Vh of kh.m) Rh[Vh] = xh[`${Vh} Spawner Block`].id;
+             for (const aK of AK.r) QK[aK] = pK[`${aK} Spawner Block`].id;
```

#### 1002. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9922` → after: `L9922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9922) · [Before (L9922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9922)

```diff
-                   Zh = new Vh.d(`prefab|${hh}|${Oh}`, vh.minDistanceBetweenPrefabs, !1, !0, bh, xh, Bh, null, !0)
+                   rK = new aK.d(`prefab|${KK}|${XK}`, VK.minDistanceBetweenPrefabs, !1, !0, wK, pK, iK, null, !0)
```

#### 1003. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9936` → after: `L9936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9936) · [Before (L9936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9936)

```diff
-             return new Rh.l(`${hh}|${bh}|${this.seed}|prefabGenerator`)
+             return new QK.j(`${KK}|${wK}|${this.seed}|prefabGenerator`)
```

#### 1004. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9965` → after: `L9965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9965) · [Before (L9965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9965)

```diff
-               Rh = this.KW >> 1,
+               QK = this.TU >> 1,
```

#### 1005. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9967` → after: `L9967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9967) · [Before (L9967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9967)

```diff
-               oh = hh + this.KW + this.prefabRadius,
+               UK = KK + this.TU + this.prefabRadius,
```

#### 1006. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9969` → after: `L9969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9969) · [Before (L9969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9969)

```diff
-               Th = bh + this.KW + this.prefabRadius;
+               sK = wK + this.TU + this.prefabRadius;
```

#### 1007. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9977` → after: `L9977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9977) · [Before (L9977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9977)

```diff
-                 if (th === kh.i.SURFACE && Xh === kh.h.VERY_HIGH && !vh.regionMayHaveVeryHighSurfacePrefabs(nh, Wh, oh, Th)) continue;
+                 if (tK === AK.q.SURFACE && cK === AK.o.VERY_HIGH && !VK.regionMayHaveVeryHighSurfacePrefabs(WK, vK, UK, sK)) continue;
```

#### 1008. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9987` → after: `L9987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9987) · [Before (L9987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9987)

```diff
-                   if (th === kh.i.SURFACE && !Rh.canPlaceSurfacePrefab(bh, vh)) continue;
+                   if (tK === AK.q.SURFACE && !QK.canPlaceSurfacePrefab(wK, VK)) continue;
```

#### 1009. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9996` → after: `L9996`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9996) · [Before (L9996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9996)

```diff
-                   if (th === kh.i.SURFACE && null !== Rh.maxSurfacePrefabRelief) {
+                   if (tK === AK.q.SURFACE && null !== QK.maxSurfacePrefabRelief) {
```

#### 1010. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10049` → after: `L10049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10049) · [Before (L10049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10049)

```diff
-                 const xh = Vh.getOrGenerate(hh + nh, bh + Bh, kh.d.GroundHeight);
+                 const pK = aK.getOrGenerate(KK + WK, wK + iK, AK.h.GroundHeight);
```

#### 1011. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10070-L10071` → after: `L10070-L10071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10070-L10071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10070-L10071) · [Before (L10070-L10071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10070-L10071)

```diff
-                 tb: hh,
-                 fb: Bh
+                 Ww: KK,
+                 Uw: iK
```

#### 1012. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10084` → after: `L10084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10084) · [Before (L10084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10084)

```diff
-                   if (Bh.getOrGenerate(Zh, hh, kh.d.WaterHeight) !== Oh.u) return {
+                   if (iK.getOrGenerate(rK, KK, AK.h.WaterHeight) !== XK.p) return {
```

#### 1013. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10088` → after: `L10088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10088) · [Before (L10088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10088)

```diff
-                   const bh = Bh.getOrGenerate(Zh, hh, kh.d.GroundHeight);
+                   const wK = iK.getOrGenerate(rK, KK, AK.h.GroundHeight);
```

#### 1014. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10149-L10150` → after: `L10149-L10150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10149-L10150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10149-L10150) · [Before (L10149-L10150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10149-L10150)

```diff
-             if (Zh === this.emptySpawnerBlockId && (Zh = null !== (Rh = xh.spawnerBlockLocationToBlockId.get(hh, bh, Bh)) && void 0 !== Rh ? Rh : this.defaultSpawnerBlockId), Zh < 0) return Zh;
-             if (Zh = null !== (Oh = null === (vh = xh.blockIdMapping) || void 0 === vh ? void 0 : vh[Zh]) && void 0 !== Oh ? Oh : Zh, this.isLootChest(Zh)) {
+             if (rK === this.emptySpawnerBlockId && (rK = null !== (QK = pK.spawnerBlockLocationToBlockId.get(KK, wK, iK)) && void 0 !== QK ? QK : this.defaultSpawnerBlockId), rK < 0) return rK;
+             if (rK = null !== (XK = null === (VK = pK.blockIdMapping) || void 0 === VK ? void 0 : VK[rK]) && void 0 !== XK ? XK : rK, this.isLootChest(rK)) {
```

#### 1015. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10152` → after: `L10152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10152) · [Before (L10152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10152)

```diff
-               const Vh = null !== (nh = xh.chestLocationToQuality.get(hh, bh, Bh)) && void 0 !== nh ? nh : aB.DEFAULT_CHEST_QUALITY,
+               const aK = null !== (WK = pK.chestLocationToQuality.get(KK, wK, iK)) && void 0 !== WK ? WK : fi.DEFAULT_CHEST_QUALITY,
```

#### 1016. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10183-L10187` → after: `L10183-L10187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10183-L10187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10183-L10187) · [Before (L10183-L10187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10183-L10187)

```diff
-             for (let nh = 0; nh < Bh; nh += Zh.z)
-               for (let bh = 0; bh < xh; bh += Zh.z)
-                 for (let oh = 0; oh < Vh; oh += Zh.z) {
-                   const Wh = Ah()(new Uint16Array(Zh.z * Zh.z * Zh.z), [Zh.z, Zh.z, Zh.z]),
-                     Th = hh.schematic.getRLEChunk((0, Zh.R)(nh), (0, Zh.R)(bh), (0, Zh.R)(oh));
+             for (let WK = 0; WK < iK; WK += rK.y)
+               for (let wK = 0; wK < pK; wK += rK.y)
+                 for (let UK = 0; UK < aK; UK += rK.y) {
+                   const vK = kK()(new Uint16Array(rK.y * rK.y * rK.y), [rK.y, rK.y, rK.y]),
+                     sK = KK.schematic.getRLEChunk((0, rK.S)(WK), (0, rK.S)(wK), (0, rK.S)(UK));
```

#### 1017. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10189-L10191` → after: `L10189-L10191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10189-L10191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10189-L10191) · [Before (L10189-L10191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10189-L10191)

```diff
-                   const Hh = Math.min(Zh.z, Bh - nh),
-                     th = Math.min(Zh.z, xh - bh),
-                     fh = Math.min(Zh.z, Vh - oh);
+                   const jK = Math.min(rK.y, iK - WK),
+                     tK = Math.min(rK.y, pK - wK),
+                     RK = Math.min(rK.y, aK - UK);
```

#### 1018. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10200` → after: `L10200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10200) · [Before (L10200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10200)

```diff
-                         else if (this.emptySpawnerBlockId === vh) Rh.get(Zh, Th, Hh) || console.error(`Empty spawner block found in prefab ${hh.schematic.name} at (${Zh}, ${Th}, ${Hh}) with no mob type specified. Defaulting to "${aB.DEFAULT_MOB_TYPE}" mob type.`);
+                         else if (this.emptySpawnerBlockId === VK) QK.get(rK, sK, jK) || console.error(`Empty spawner block found in prefab ${KK.schematic.name} at (${rK}, ${sK}, ${jK}) with no mob type specified. Defaulting to "${fi.DEFAULT_MOB_TYPE}" mob type.`);
```

#### 1019. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10203` → after: `L10203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10203) · [Before (L10203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10203)

```diff
-                           void 0 !== bh && (Oh.get(Zh, Th, Hh) || console.error(`Chest found in prefab ${hh.schematic.name} at (${Zh}, ${Th}, ${Hh}) with no quality specified. Defaulting to "${aB.DEFAULT_CHEST_QUALITY}" quality.`), vh = bh)
+                           void 0 !== wK && (XK.get(rK, sK, jK) || console.error(`Chest found in prefab ${KK.schematic.name} at (${rK}, ${sK}, ${jK}) with no quality specified. Defaulting to "${fi.DEFAULT_CHEST_QUALITY}" quality.`), VK = wK)
```

#### 1020. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10239` → after: `L10239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10239) · [Before (L10239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10239)

```diff
-               console.error(`Invalid prefab rotation: ${xh}`)
+               console.error(`Invalid prefab rotation: ${pK}`)
```

#### 1021. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10260-L10261` → after: `L10260-L10261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10260-L10261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10260-L10261) · [Before (L10260-L10261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10260-L10261)

```diff
-             tb: bh,
-             fb: bh + Bh.dimensionY - 1,
+             Ww: wK,
+             Uw: wK + iK.dimensionY - 1,
```

#### 1022. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10271` → after: `L10271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10271) · [Before (L10271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10271)

```diff
-           }(hh, hh.shouldSwapXZ ? Bh : bh)
+           }(KK, KK.shouldSwapXZ ? iK : wK)
```

#### 1023. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10278` → after: `L10278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10278) · [Before (L10278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10278)

```diff
-           }(hh, hh.shouldSwapXZ ? bh : Bh)
+           }(KK, KK.shouldSwapXZ ? wK : iK)
```

#### 1024. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10280` → after: `L10280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10280) · [Before (L10280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10280)

```diff
-         aB.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, aB.BLOCK_ID_MAPPINGS = void 0, aB.DEFAULT_MOB_TYPE = "Draugr Zombie", aB.DEFAULT_CHEST_QUALITY = Zh.i.COMMON;
+         fi.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, fi.BLOCK_ID_MAPPINGS = void 0, fi.DEFAULT_MOB_TYPE = "Draugr Zombie", fi.DEFAULT_CHEST_QUALITY = rK.e.COMMON;
```

#### 1025. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10301` → after: `L10301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10301) · [Before (L10301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10301)

```diff
-             const Bh = new xh.h(2 * hh + 1, [-hh, -hh]);
+             const iK = new pK.f(2 * KK + 1, [-KK, -KK]);
```

#### 1026. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10310` → after: `L10310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10310) · [Before (L10310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10310)

```diff
-             this.KW = Bh, this.seed = xh, this.blockMetadata = kh, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
+             this.TU = iK, this.seed = pK, this.blockMetadata = AK, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
```

#### 1027. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10313` → after: `L10313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10313) · [Before (L10313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10313)

```diff
-                 [Zh.w.Maple]: {
+                 [rK.s.Maple]: {
```

#### 1028. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10321` → after: `L10321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10321) · [Before (L10321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10321)

```diff
-                 [Zh.w.Pine]: {
+                 [rK.s.Pine]: {
```

#### 1029. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10331` → after: `L10331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10331) · [Before (L10331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10331)

```diff
-                 [Zh.w.Plum]: {
+                 [rK.s.Plum]: {
```

#### 1030. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10339` → after: `L10339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10339) · [Before (L10339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10339)

```diff
-                 [Zh.w.Cedar]: {
+                 [rK.s.Cedar]: {
```

#### 1031. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10347` → after: `L10347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10347) · [Before (L10347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10347)

```diff
-                 [Zh.w.Aspen]: {
+                 [rK.s.Aspen]: {
```

#### 1032. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10357` → after: `L10357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10357) · [Before (L10357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10357)

```diff
-                 [Zh.w.Jungle]: {
+                 [rK.s.Jungle]: {
```

#### 1033. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10367` → after: `L10367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10367) · [Before (L10367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10367)

```diff
-                 [Zh.w.Palm]: {
+                 [rK.s.Palm]: {
```

#### 1034. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10377` → after: `L10377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10377) · [Before (L10377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10377)

```diff
-                 [Zh.w.AutumnMaple]: {
+                 [rK.s.AutumnMaple]: {
```

#### 1035. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10385` → after: `L10385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10385) · [Before (L10385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10385)

```diff
-                 [Zh.w.Pear]: {
+                 [rK.s.Pear]: {
```

#### 1036. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10395` → after: `L10395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10395) · [Before (L10395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10395)

```diff
-                 [Zh.w.Cherry]: {
+                 [rK.s.Cherry]: {
```

#### 1037. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10405` → after: `L10405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10405) · [Before (L10405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10405)

```diff
-                 [Zh.w.Spectral]: {
+                 [rK.s.Spectral]: {
```

#### 1038. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10413` → after: `L10413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10413) · [Before (L10413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10413)

```diff
-                 [Zh.w.Mango]: {
+                 [rK.s.Mango]: {
```

#### 1039. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10423` → after: `L10423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10423) · [Before (L10423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10423)

```diff
-                 [Zh.w.AutumnAspen]: {
+                 [rK.s.AutumnAspen]: {
```

#### 1040. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10433` → after: `L10433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10433) · [Before (L10433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10433)

```diff
-                 [Zh.w.Dead]: {
+                 [rK.s.Dead]: {
```

#### 1041. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10443` → after: `L10443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10443) · [Before (L10443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10443)

```diff
-                 [Zh.w.FallenLog]: {
+                 [rK.s.FallenLog]: {
```

#### 1042. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10453-L10454` → after: `L10453-L10454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10453-L10454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10453-L10454) · [Before (L10453-L10454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10453-L10454)

```diff
-               }, this.deadWoodIds = ["Barkless Maple Log", "Barkless Maple Log", "Barkless Pine Log", "Barkless Cedar Log"].map((hh => kh[hh].id)), this.maxTreeRadius = hh.maxTreeRadius, this.KW <= 2 * this.maxTreeRadius + 1) throw new Error("Tree radius is too large for chunk si … [truncated]
-             if (this.KW <= this.maxTreeHeight) throw new Error("Max tree height is too large for chunk size");
+               }, this.deadWoodIds = ["Barkless Maple Log", "Barkless Maple Log", "Barkless Pine Log", "Barkless Cedar Log"].map((KK => AK[KK].id)), this.maxTreeRadius = KK.maxTreeRadius, this.TU <= 2 * this.maxTreeRadius + 1) throw new Error("Tree radius is too large for chunk si … [truncated]
+             if (this.TU <= this.maxTreeHeight) throw new Error("Max tree height is too large for chunk size");
```

#### 1043. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10528` → after: `L10528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10528) · [Before (L10528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10528)

```diff
-               if (hh.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${hh.radius} for canopy type "${Vh}" is larger than tree radius ${this.maxTreeRadius}`)
+               if (KK.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${KK.radius} for canopy type "${aK}" is larger than tree radius ${this.maxTreeRadius}`)
```

#### 1044. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10532` → after: `L10532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10532) · [Before (L10532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10532)

```diff
-             for (const Vh of hh.biomeSelector.sb) Vh.biome.treeMinDist && (vh = Math.min(vh, Vh.biome.treeMinDist), Rh = Math.max(Rh, Vh.biome.treeMinDist));
+             for (const aK of KK.biomeSelector.Ow) aK.biome.treeMinDist && (VK = Math.min(VK, aK.biome.treeMinDist), QK = Math.max(QK, aK.biome.treeMinDist));
```

#### 1045. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10541-L10542` → after: `L10541-L10542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10541-L10542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10541-L10542) · [Before (L10541-L10542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10541-L10542)

```diff
-             for (let Wh = hh - this.maxTreeRadius; Wh < hh + this.KW + this.maxTreeRadius; Wh++)
-               for (let hh = bh - this.maxTreeRadius; hh < bh + this.KW + this.maxTreeRadius; hh++) {
+             for (let vK = KK - this.maxTreeRadius; vK < KK + this.TU + this.maxTreeRadius; vK++)
+               for (let KK = wK - this.maxTreeRadius; KK < wK + this.TU + this.maxTreeRadius; KK++) {
```

#### 1046. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10546-L10547` → after: `L10546-L10547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10546-L10547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10546-L10547) · [Before (L10546-L10547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10546-L10547)

```diff
-                   if (bh.getTotalTreeChance() <= 0 && console.error("Biome", bh, "has 0 total tree chance"), Bh.getOrGenerate(Wh, hh, kh.d.WaterHeight) !== Oh.u) continue;
-                   const xh = Bh.getOrGenerate(Wh, hh, kh.d.GroundHeight);
+                   if (wK.getTotalTreeChance() <= 0 && console.error("Biome", wK, "has 0 total tree chance"), iK.getOrGenerate(vK, KK, AK.h.WaterHeight) !== XK.p) continue;
+                   const pK = iK.getOrGenerate(vK, KK, AK.h.GroundHeight);
```

#### 1047. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10551` → after: `L10551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10551) · [Before (L10551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10551)

```diff
-                   const Th = new Rh.l(`${Wh}${hh}${this.seed}treeHeight`),
+                   const sK = new QK.j(`${vK}${KK}${this.seed}treeHeight`),
```

#### 1048. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10557` → after: `L10557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10557) · [Before (L10557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10557)

```diff
-                   if (Hh === Zh.w.FallenLog) {
+                   if (jK === rK.s.FallenLog) {
```

#### 1049. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10560` → after: `L10560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10560) · [Before (L10560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10560)

```diff
-                       if (Bh.getOrGenerate(0 === fh ? Wh + bh : Wh, 0 === fh ? hh : hh + bh, kh.d.GroundHeight) !== xh) {
+                       if (iK.getOrGenerate(0 === RK ? vK + wK : vK, 0 === RK ? KK : KK + wK, AK.h.GroundHeight) !== pK) {
```

#### 1050. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10581-L10582` → after: `L10581-L10582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10581-L10582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10581-L10582) · [Before (L10581-L10582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10581-L10582)

```diff
-               kh = null !== (Bh = Vh.minHeight) && void 0 !== Bh ? Bh : this.minTreeHeight,
-               Oh = null !== (xh = Vh.maxHeight) && void 0 !== xh ? xh : this.maxTreeHeight;
+               AK = null !== (iK = aK.minHeight) && void 0 !== iK ? iK : this.minTreeHeight,
+               XK = null !== (pK = aK.maxHeight) && void 0 !== pK ? pK : this.maxTreeHeight;
```

#### 1051. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10597-L10598` → after: `L10597-L10598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10597-L10598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10597-L10598) · [Before (L10597-L10598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10597-L10598)

```diff
-               const Vh = new Rh.l(`${kh.treeX}|${kh.treeZ}|${kh.trunkBase}|tree`);
-               if (kh.treeType === Zh.w.Dead || kh.treeType === Zh.w.FallenLog) {
+               const aK = new QK.j(`${AK.treeX}|${AK.treeZ}|${AK.trunkBase}|tree`);
+               if (AK.treeType === rK.s.Dead || AK.treeType === rK.s.FallenLog) {
```

#### 1052. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10615` → after: `L10615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10615) · [Before (L10615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10615)

```diff
-                 Vh >= bh && Vh < bh + this.KW && kh >= Bh && kh < Bh + this.KW && vh >= xh && vh < xh + this.KW && hh.set(Vh - bh, kh - Bh, vh - xh, Oh)
+                 aK >= wK && aK < wK + this.TU && AK >= iK && AK < iK + this.TU && VK >= pK && VK < pK + this.TU && KK.set(aK - wK, AK - iK, VK - pK, XK)
```

#### 1053. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10617` → after: `L10617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10617) · [Before (L10617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10617)

```diff
-             if (Vh.treeType === Zh.w.FallenLog) {
+             if (aK.treeType === rK.s.FallenLog) {
```

#### 1054. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10619` → after: `L10619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10619) · [Before (L10619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10619)

```diff
-               for (let hh = -1; hh < oh - 1; hh++) Wh(0 === Vh.vineDir ? vh + hh : vh, nh, 0 === Vh.vineDir ? Rh : Rh + hh);
+               for (let KK = -1; KK < UK - 1; KK++) vK(0 === aK.vineDir ? VK + KK : VK, WK, 0 === aK.vineDir ? QK : QK + KK);
```

#### 1055. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10644` → after: `L10644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10644) · [Before (L10644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10644)

```diff
-               th = Math.min(Th, Bh + this.KW - 1);
+               tK = Math.min(sK, iK + this.TU - 1);
```

#### 1056. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10647` → after: `L10647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10647) · [Before (L10647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10647)

```diff
-               Xh = Math.min(Oh + oh.radius, bh + this.KW - 1);
+               cK = Math.min(XK + UK.radius, wK + this.TU - 1);
```

#### 1057. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10650` → after: `L10650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10650) · [Before (L10650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10650)

```diff
-               mh = Math.min(vh + oh.radius, xh + this.KW - 1);
+               uK = Math.min(VK + UK.radius, pK + this.TU - 1);
```

#### 1058. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10725` → after: `L10725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10725) · [Before (L10725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10725)

```diff
-               if (th !== eB.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${th}`);
+               if (tK !== Ti.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${tK}`);
```

#### 1059. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10732-L10734` → after: `L10732-L10734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10732-L10734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10732-L10734) · [Before (L10732-L10734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10732-L10734)

```diff
-             const Oh = bh + this.KW,
-               vh = Bh + this.KW,
-               Zh = xh + this.KW,
+             const XK = wK + this.TU,
+               VK = iK + this.TU,
+               rK = pK + this.TU,
```

#### 1060. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10760` → after: `L10760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10760) · [Before (L10760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10760)

```diff
-             const bh = this.KW >> 1,
+             const wK = this.TU >> 1,
```

#### 1061. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10784` → after: `L10784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10784) · [Before (L10784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10784)

```diff
-             this.prefabGenerator = xh, this.seed = void 0, this.KW = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.nativeFill = null, this.bedrockId = void 0, … [truncated]
+             this.prefabGenerator = pK, this.seed = void 0, this.TU = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.nativeFill = null, this.bedrockId = void 0, … [truncated]
```

#### 1062. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10788` → after: `L10788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10788) · [Before (L10788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10788)

```diff
-             if (Bh + this.KW <= Oh.w.bedrockLevel) return {
+             if (iK + this.TU <= XK.s.bedrockLevel) return {
```

#### 1063. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10791` → after: `L10791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10791) · [Before (L10791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10791)

```diff
-             const Zh = null !== (kh = null === (vh = this.nativeFill) || void 0 === vh ? void 0 : vh.fill(hh, bh, Bh, xh, Vh)) && void 0 !== kh ? kh : "none";
+             const rK = null !== (AK = null === (VK = this.nativeFill) || void 0 === VK ? void 0 : VK.fill(KK, wK, iK, pK, aK)) && void 0 !== AK ? AK : "none";
```

#### 1064. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10822-L10824` → after: `L10822-L10824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10822-L10824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10822-L10824) · [Before (L10822-L10824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10822-L10824)

```diff
-             if (Hh >= Bh && Th < Bh + this.KW)
-               for (let fh = bh; fh < bh + this.KW; fh++)
-                 for (let Vh = xh; Vh < xh + this.KW; Vh++) {
+             if (jK >= iK && sK < iK + this.TU)
+               for (let RK = wK; RK < wK + this.TU; RK++)
+                 for (let aK = pK; aK < pK + this.TU; aK++) {
```

#### 1065. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10827-L10829` → after: `L10827-L10829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10827-L10829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10827-L10829) · [Before (L10827-L10829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10827-L10829)

```diff
-                     oh = vh.get(fh, Vh, kh.d.GroundHeight);
-                   if (oh >= Bh && oh < Bh + this.KW) {
-                     const Zh = vh.get(fh, Vh, kh.d.IsLake) === Oh.k ? Rh.getDryBedBlock(fh, oh, Vh) : Rh.getTopsoilBlock(fh, oh, Vh);
+                     UK = VK.get(RK, aK, AK.h.GroundHeight);
+                   if (UK >= iK && UK < iK + this.TU) {
+                     const rK = VK.get(RK, aK, AK.h.IsLake) === XK.g ? QK.getDryBedBlock(RK, UK, aK) : QK.getTopsoilBlock(RK, UK, aK);
```

#### 1066. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10833-L10835` → after: `L10833-L10835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10833-L10835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10833-L10835) · [Before (L10833-L10835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10833-L10835)

```diff
-             if (Hh + 1 >= Bh && Th - 4 < Bh + this.KW)
-               for (let Oh = bh; Oh < bh + this.KW; Oh++)
-                 for (let Vh = xh; Vh < xh + this.KW; Vh++) {
+             if (jK + 1 >= iK && sK - 4 < iK + this.TU)
+               for (let XK = wK; XK < wK + this.TU; XK++)
+                 for (let aK = pK; aK < pK + this.TU; aK++) {
```

#### 1067. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10838-L10839` → after: `L10838-L10839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10838-L10839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10838-L10839) · [Before (L10838-L10839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10838-L10839)

```diff
-                     oh = vh.get(Oh, Vh, kh.d.GroundHeight),
-                     Wh = Math.min(oh, Bh + this.KW);
+                     UK = VK.get(XK, aK, AK.h.GroundHeight),
+                     vK = Math.min(UK, iK + this.TU);
```

#### 1068. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10847-L10848` → after: `L10847-L10848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10847-L10848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10847-L10848) · [Before (L10847-L10848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10847-L10848)

```diff
-               for (let Bh = Math.max(xh - 4, 0); Bh < Math.min(xh, this.KW); Bh++) hh.set(bh, Bh, Vh, this.dirtId);
-               xh >= 0 && xh < this.KW && hh.set(bh, xh, Vh, this.grassBlockId)
+               for (let iK = Math.max(pK - 4, 0); iK < Math.min(pK, this.TU); iK++) KK.set(wK, iK, aK, this.dirtId);
+               pK >= 0 && pK < this.TU && KK.set(wK, pK, aK, this.grassBlockId)
```

#### 1069. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10852-L10853` → after: `L10852-L10853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10852-L10853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10852-L10853) · [Before (L10852-L10853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10852-L10853)

```diff
-               for (let Oh = bh; Oh < bh + this.KW; Oh++)
-                 for (let Zh = xh; Zh < xh + this.KW; Zh++) {
+               for (let XK = wK; XK < wK + this.TU; XK++)
+                 for (let rK = pK; rK < pK + this.TU; rK++) {
```

#### 1070. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10855-L10856` → after: `L10855-L10856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10855-L10856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10855-L10856) · [Before (L10855-L10856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10855-L10856)

```diff
-                     oh = vh.get(Oh, Zh, kh.d.GroundHeight),
-                     Wh = Math.min(oh - 4, Bh + this.KW),
+                     UK = VK.get(XK, rK, AK.h.GroundHeight),
+                     vK = Math.min(UK - 4, iK + this.TU),
```

#### 1071. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10861` → after: `L10861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10861) · [Before (L10861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10861)

```diff
-                     hh.set(Oh - bh, Vh - Bh, Zh - xh, 0 !== kh ? kh : Rh)
+                     KK.set(XK - wK, aK - iK, rK - pK, 0 !== AK ? AK : QK)
```

#### 1072. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10865-L10867` → after: `L10865-L10867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10865-L10867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10865-L10867) · [Before (L10865-L10867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10865-L10867)

```diff
-             if (Hh - 4 >= Bh && this.oreGenerator.addOresToChunk(hh, bh, Bh, xh, 4, vh, Rh), Hh >= Bh && (Kh.addCavesToChunk(hh, bh, Bh, xh, vh, Zh), mb.addCaveDecorationsToChunk(hh, bh, Bh, xh, this.KW, oh)), Oh.w.bedrockLevel >= Bh && Oh.w.bedrockLevel < Bh + this.KW)
-               for (let kh = bh; kh < bh + this.KW; kh++)
-                 for (let Vh = xh; Vh < xh + this.KW; Vh++) hh.set(kh - bh, Oh.w.bedrockLevel - Bh, Vh - xh, this.bedrockId);
+             if (jK - 4 >= iK && this.oreGenerator.addOresToChunk(KK, wK, iK, pK, 4, VK, QK), jK >= iK && (PK.addCavesToChunk(KK, wK, iK, pK, VK, rK), Yw.addCaveDecorationsToChunk(KK, wK, iK, pK, this.TU, UK)), XK.s.bedrockLevel >= iK && XK.s.bedrockLevel < iK + this.TU)
+               for (let AK = wK; AK < wK + this.TU; AK++)
+                 for (let aK = pK; aK < pK + this.TU; aK++) KK.set(AK - wK, XK.s.bedrockLevel - iK, aK - pK, this.bedrockId);
```

#### 1073. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10873-L10875` → after: `L10873-L10875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10873-L10875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10873-L10875) · [Before (L10873-L10875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10873-L10875)

```diff
-                 vh = Math.min(bh + this.KW - 1, Vh.maxX),
-                 Zh = Math.min(Bh + this.KW - 1, Vh.fb),
-                 Rh = Math.min(xh + this.KW - 1, Vh.maxZ),
+                 VK = Math.min(wK + this.TU - 1, aK.maxX),
+                 rK = Math.min(iK + this.TU - 1, aK.Uw),
+                 QK = Math.min(pK + this.TU - 1, aK.maxZ),
```

#### 1074. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10878` → after: `L10878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10878) · [Before (L10878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10878)

```diff
-                 for (let vh = Math.max(Bh, Vh.tb); vh <= Zh; vh++)
+                 for (let VK = Math.max(iK, aK.Ww); VK <= rK; VK++)
```

#### 1075. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10899-L10900` → after: `L10899-L10900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10899-L10900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10899-L10900) · [Before (L10899-L10900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10899-L10900)

```diff
-               for (let Bh = Math.max(kh, 0); Bh < Math.min(Oh, this.KW); Bh++) hh.set(bh, Bh, Vh, this.spanWaterId);
-               if (Oh >= 0 && Oh < this.KW) {
+               for (let iK = Math.max(AK, 0); iK < Math.min(XK, this.TU); iK++) KK.set(wK, iK, aK, this.spanWaterId);
+               if (XK >= 0 && XK < this.TU) {
```

#### 1076. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10906-L10911` → after: `L10906-L10911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10906-L10911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10906-L10911) · [Before (L10906-L10911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10906-L10911)

```diff
-             if (this.addSurfaceBlocks(hh, Bh, Wh.lilyPads), th && Hh >= Bh && Th < Bh + this.KW)
-               for (let wh = bh; wh < bh + this.KW; wh++)
-                 for (let vh = Vh; vh < Vh + this.KW; vh++) {
-                   const nh = Zh.get(wh, vh, kh.d.WaterHeight),
-                     Wh = Zh.get(wh, vh, kh.d.GroundHeight);
-                   if (nh !== Oh.u && Wh >= Bh && Wh < Bh + this.KW)
+             if (this.addSurfaceBlocks(KK, iK, vK.lilyPads), tK && jK >= iK && sK < iK + this.TU)
+               for (let YK = wK; YK < wK + this.TU; YK++)
+                 for (let VK = aK; VK < aK + this.TU; VK++) {
+                   const WK = rK.get(YK, VK, AK.h.WaterHeight),
+                     vK = rK.get(YK, VK, AK.h.GroundHeight);
+                   if (WK !== XK.p && vK >= iK && vK < iK + this.TU)
```

#### 1077. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10915` → after: `L10915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10915) · [Before (L10915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10915)

```diff
-                       if ((0, xh.P)(kh, wh, vh) < 100) Xh === kh[0] && Kh === kh[1] || (Xh = kh[0], Kh = kh[1], mh = new Rh.l(`${this.seed}${Xh}${Kh}`).next() < .3 ? this.chalkId : this.clayId), hh.set(wh - bh, Wh - Bh, vh - Vh, mh), Wh - 1 >= Bh && hh.set(wh - bh, Wh - 1 - Bh, v … [truncated]
+                       if ((0, pK.I)(AK, YK, VK) < 100) cK === AK[0] && PK === AK[1] || (cK = AK[0], PK = AK[1], uK = new QK.j(`${this.seed}${cK}${PK}`).next() < .3 ? this.chalkId : this.clayId), KK.set(YK - wK, vK - iK, VK - aK, uK), vK - 1 >= iK && KK.set(YK - wK, vK - 1 - iK, V … [truncated]
```

#### 1078. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10927-L10929` → after: `L10927-L10929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10927-L10929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10927-L10929) · [Before (L10927-L10929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10927-L10929)

```diff
-               for (let Oh = bh; Oh < bh + this.KW; Oh++)
-                 for (let vh = Bh; vh < Bh + this.KW; vh++)
-                   for (let Zh = xh; Zh < xh + this.KW; Zh++) {
+               for (let XK = wK; XK < wK + this.TU; XK++)
+                 for (let VK = iK; VK < iK + this.TU; VK++)
+                   for (let rK = pK; rK < pK + this.TU; rK++) {
```

#### 1079. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10938` → after: `L10938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10938) · [Before (L10938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10938)

```diff
-               Vh >= 0 && Vh < this.KW && hh.set(Bh[xh], Vh, Bh[xh + 2], Bh[xh + 3])
+               aK >= 0 && aK < this.TU && KK.set(iK[pK], aK, iK[pK + 2], iK[pK + 3])
```

#### 1080. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10942` → after: `L10942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10942) · [Before (L10942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10942)

```diff
-         var rB = Bh(66953);
+         var li = iK(66977);
```

#### 1081. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10971-L10972` → after: `L10971-L10972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10971-L10972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10971-L10972) · [Before (L10971-L10972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10971-L10972)

```diff
-         const MB = kh.d.NumFields,
-           EB = kh.d.NumFields + 1;
+         const Kp = AK.h.NumFields,
+           wp = AK.h.NumFields + 1;
```

#### 1082. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10980` → after: `L10980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10980) · [Before (L10980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10980)

```diff
-             Bh.set(hh, bh, kh.d.GroundHeight, xh[kh.d.GroundHeight]), Bh.set(hh, bh, kh.d.WaterHeight, xh[kh.d.WaterHeight]), Bh.set(hh, bh, kh.d.CavesAllowedBelowY, xh[kh.d.CavesAllowedBelowY]), Bh.set(hh, bh, kh.d.IsLake, xh[kh.d.IsLake])
+             iK.set(KK, wK, AK.h.GroundHeight, pK[AK.h.GroundHeight]), iK.set(KK, wK, AK.h.WaterHeight, pK[AK.h.WaterHeight]), iK.set(KK, wK, AK.h.CavesAllowedBelowY, pK[AK.h.CavesAllowedBelowY]), iK.set(KK, wK, AK.h.IsLake, pK[AK.h.IsLake])
```

#### 1083. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10985` → after: `L10985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10985) · [Before (L10985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10985)

```diff
-             this.biomeSelector = hh, this.chunkX = bh, this.chunkZ = Bh, this.KW = xh, this.biomeIds = Vh, this.stoneIds = kh, this.outer = Oh, this.js = vh
+             this.biomeSelector = KK, this.chunkX = wK, this.chunkZ = iK, this.TU = pK, this.biomeIds = aK, this.stoneIds = AK, this.outer = XK, this.js = VK
```

#### 1084. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10988` → after: `L10988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10988) · [Before (L10988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10988)

```diff
-             return hh >= this.chunkX && hh < this.chunkX + this.KW && bh >= this.chunkZ && bh < this.chunkZ + this.KW
+             return KK >= this.chunkX && KK < this.chunkX + this.TU && wK >= this.chunkZ && wK < this.chunkZ + this.TU
```

#### 1085. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11014` → after: `L11014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11014) · [Before (L11014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11014)

```diff
-             if (Vh.length > Wh.v) return null;
+             if (aK.length > vK.y) return null;
```

#### 1086. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11019-L11022` → after: `L11019-L11022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11019-L11022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11019-L11022) · [Before (L11019-L11022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11019-L11022)

```diff
-               Rh = new xh.h(Bh.KW, [hh, bh], vh.biomeIds.slice()),
-               nh = new xh.h(Bh.KW, [hh, bh], vh.stoneIds.slice()),
-               oh = null === vh.mb ? null : vh.mb.slice(),
-               Th = (this.native.hasSurface ? Wh.H : 0) | (null === this.native.placement ? 0 : Wh.D & this.native.placement.stages),
+               QK = new pK.f(iK.TU, [KK, wK], VK.biomeIds.slice()),
+               WK = new pK.f(iK.TU, [KK, wK], VK.stoneIds.slice()),
+               UK = null === VK.Rw ? null : VK.Rw.slice(),
+               sK = (this.native.hasSurface ? vK.I : 0) | (null === this.native.placement ? 0 : vK.G & this.native.placement.stages),
```

#### 1087. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11029` → after: `L11029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11029) · [Before (L11029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11029)

```diff
-               Kh = new xh.q(Bh.biomeSelector),
+               PK = new pK.p(iK.biomeSelector),
```

#### 1088. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11031` → after: `L11031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11031) · [Before (L11031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11031)

```diff
-               wh = xh.t.fromInner(Zh, Bh.KW, [hh, bh], kh.d.NumFields, mh),
+               YK = pK.r.fromInner(rK, iK.TU, [KK, wK], AK.h.NumFields, uK),
```

#### 1089. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11034` → after: `L11034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11034) · [Before (L11034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11034)

```diff
-               mainBiomes: new hx(Bh.biomeSelector, hh, bh, Bh.KW, Rh, nh, Xh, Kh),
+               mainBiomes: new pp(iK.biomeSelector, KK, wK, iK.TU, QK, WK, cK, PK),
```

#### 1090. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11050` → after: `L11050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11050) · [Before (L11050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11050)

```diff
-             if (null === (0, hb.e)(hh[bh])) return null;
+             if (null === (0, Kw.d)(KK[wK])) return null;
```

#### 1091. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11055` → after: `L11055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11055) · [Before (L11055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11055)

```diff
-           if (null === bh && hh.carveGround !== qb.d.prototype.carveGround) return null;
+           if (null === wK && KK.carveGround !== Fw.g.prototype.carveGround) return null;
```

#### 1092. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11058` → after: `L11058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11058) · [Before (L11058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11058)

```diff
-             const xh = (0, Cb.g)(hh, bh);
+             const pK = (0, Iw.i)(KK, wK);
```

#### 1093. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11063-L11064` → after: `L11063-L11064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11063-L11064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11063-L11064) · [Before (L11063-L11064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11063-L11064)

```diff
-           } else if (hh.getHeightmapVal === qb.d.prototype.getHeightmapVal) {
-             const bh = (0, hb.i)(hh._heightmapSimplex);
+           } else if (KK.getHeightmapVal === Fw.g.prototype.getHeightmapVal) {
+             const wK = (0, Kw.g)(KK._heightmapSimplex);
```

#### 1094. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11069-L11073` → after: `L11069-L11073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11069-L11073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11069-L11073) · [Before (L11069-L11073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11069-L11073)

```diff
-           } else if (hh instanceof qb.N && hh.getHeightmapVal === qb.N.prototype.getHeightmapVal) {
-             const bh = (0, hb.e)(hh.ridgedNoiseAmplitude),
-               xh = (0, hb.i)(hh.ridgedNoiseOctave1),
-               Vh = (0, hb.i)(hh.ridgedNoiseOctave2),
-               kh = (0, hb.i)(hh.nonRidgedNoise);
+           } else if (KK instanceof Fw.Y && KK.getHeightmapVal === Fw.Y.prototype.getHeightmapVal) {
+             const wK = (0, Kw.d)(KK.ridgedNoiseAmplitude),
+               pK = (0, Kw.g)(KK.ridgedNoiseOctave1),
+               aK = (0, Kw.g)(KK.ridgedNoiseOctave2),
+               AK = (0, Kw.g)(KK.nonRidgedNoise);
```

#### 1095. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11082-L11084` → after: `L11082-L11084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11082-L11084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11082-L11084) · [Before (L11082-L11084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11082-L11084)

```diff
-           const xh = (0, hb.e)(hh.offsettedHeight),
-             Vh = (0, hb.e)(hh.minDistanceFromOrigin),
-             kh = (0, hb.e)(hh.waterKept);
+           const pK = (0, Kw.d)(KK.offsettedHeight),
+             aK = (0, Kw.d)(KK.minDistanceFromOrigin),
+             AK = (0, Kw.d)(KK.waterKept);
```

#### 1096. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11100` → after: `L11100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11100) · [Before (L11100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11100)

```diff
-           if (32 !== hh.KW || bh.constructor !== bb.c || 32 !== bh.KW || Bh.getNoWaterHeightmapVal !== rB.e.prototype.getNoWaterHeightmapVal || "string" !== typeof bh.seed) return null;
+           if (32 !== KK.TU || wK.constructor !== ww.b || 32 !== wK.TU || iK.getNoWaterHeightmapVal !== li.f.prototype.getNoWaterHeightmapVal || "string" !== typeof wK.seed) return null;
```

#### 1097. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11105` → after: `L11105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11105) · [Before (L11105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11105)

```diff
-           const Zh = bh.sb;
+           const rK = wK.Ow;
```

#### 1098. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11110` → after: `L11110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11110) · [Before (L11110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11110)

```diff
-               Db: xh,
+               ow: pK,
```

#### 1099. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11126-L11127` → after: `L11126-L11127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11126-L11127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11126-L11127) · [Before (L11126-L11127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11126-L11127)

```diff
-             const Wh = (0, hb.e)(bh.biomeFrequencies[Kh]),
-               Th = (0, hb.e)(Zh[Kh].stonesTotalFrequency),
+             const vK = (0, Kw.d)(wK.biomeFrequencies[PK]),
+               sK = (0, Kw.d)(rK[PK].stonesTotalFrequency),
```

#### 1100. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11132` → after: `L11132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11132) · [Before (L11132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11132)

```diff
-                 return (0, hb.e)(bh)
+                 return (0, Kw.d)(wK)
```

#### 1101. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11134` → after: `L11134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11134) · [Before (L11134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11134)

```diff
-               th = Rh.map(hb.e);
+               tK = QK.map(Kw.d);
```

#### 1102. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11145-L11149` → after: `L11145-L11149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11145-L11149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11145-L11149) · [Before (L11145-L11149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11145-L11149)

```diff
-           const Rh = null === vh ? null : (0, Cb.k)(vh, bh.blockMetadata),
-             nh = (0, hb.m)(bh.biomePointGen),
-             oh = (0, hb.i)(bh.biomeOffsetSimplex),
-             Wh = (0, hb.i)(Bh.globalHeightmap),
-             Th = (0, hb.i)(hh.heightmapPerturb),
+           const QK = null === VK ? null : (0, Iw.l)(VK, wK.blockMetadata),
+             WK = (0, Kw.h)(wK.biomePointGen),
+             UK = (0, Kw.g)(wK.biomeOffsetSimplex),
+             vK = (0, Kw.g)(iK.globalHeightmap),
+             sK = (0, Kw.g)(KK.heightmapPerturb),
```

#### 1103. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11151` → after: `L11151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11151) · [Before (L11151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11151)

```diff
-               const bh = (0, hb.i)(hh.lakeRadiusNoiseModifier),
+               const wK = (0, Kw.g)(KK.lakeRadiusNoiseModifier),
```

#### 1104. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11178-L11179` → after: `L11178-L11179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11178-L11179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11178-L11179) · [Before (L11178-L11179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11178-L11179)

```diff
-               const bh = (0, hb.m)(hh.pointGenerator),
-                 Bh = (0, hb.i)(hh.lakeRadiusNoiseModifier),
+               const wK = (0, Kw.h)(KK.pointGenerator),
+                 iK = (0, Kw.g)(KK.lakeRadiusNoiseModifier),
```

#### 1105. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11200-L11201` → after: `L11200-L11201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11200-L11201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11200-L11201) · [Before (L11200-L11201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11200-L11201)

```diff
-             fh = (0, hb.e)(bh.biomesTotalFrequency),
-             Xh = (0, hb.e)(bh.biomeOffsetBound);
+             RK = (0, Kw.d)(wK.biomesTotalFrequency),
+             cK = (0, Kw.d)(wK.biomeOffsetBound);
```

#### 1106. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11204` → after: `L11204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11204) · [Before (L11204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11204)

```diff
-             sb: kh,
+             Ow: AK,
```

#### 1107. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11212` → after: `L11212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11212) · [Before (L11212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11212)

```diff
-             Kb: Boolean(xh.Kb),
+             tw: Boolean(pK.tw),
```

#### 1108. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11231` → after: `L11231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11231) · [Before (L11231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11231)

```diff
-             if (!Jb(hh, GB, Ox) || bh.KW !== pb || !Array.isArray(bh.deadWoodIds)) return null;
+             if (!Jw(KK, Gi, Qp) || wK.TU !== bw || !Array.isArray(wK.deadWoodIds)) return null;
```

#### 1109. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11246` → after: `L11246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11246) · [Before (L11246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11246)

```diff
-                 const hh = null !== (xh = Zh[bh]) && void 0 !== xh ? xh : null,
+                 const KK = null !== (pK = rK[wK]) && void 0 !== pK ? pK : null,
```

#### 1110. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11289-L11290` → after: `L11289-L11290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11289-L11290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11289-L11290) · [Before (L11289-L11290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11289-L11290)

```diff
-               dead: Zh.w.Dead,
-               fallenLog: Zh.w.FallenLog,
+               dead: rK.s.Dead,
+               fallenLog: rK.s.FallenLog,
```

#### 1111. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11318-L11321` → after: `L11318-L11321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11318-L11321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11318-L11321) · [Before (L11318-L11321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11318-L11321)

```diff
-                 for (let Oh = 0; Oh < bh.x; Oh += Zh.z)
-                   for (let kh = 0; kh < bh.y; kh += Zh.z)
-                     for (let vh = 0; vh < bh.z; vh += Zh.z) {
-                       const bh = hh.getRLEChunk((0, Zh.R)(Oh), (0, Zh.R)(kh), (0, Zh.R)(vh));
+                 for (let XK = 0; XK < wK.x; XK += rK.y)
+                   for (let AK = 0; AK < wK.y; AK += rK.y)
+                     for (let VK = 0; VK < wK.z; VK += rK.y) {
+                       const wK = KK.getRLEChunk((0, rK.S)(XK), (0, rK.S)(AK), (0, rK.S)(VK));
```

#### 1112. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11355` → after: `L11355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11355) · [Before (L11355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11355)

```diff
-             this.methods = bh, this.prefabGenerator = Bh, this.shared = null, this.backend = void 0, this.backend = null !== (xh = hh.prefabOwner) && void 0 !== xh ? xh : hh
+             this.methods = wK, this.prefabGenerator = iK, this.shared = null, this.backend = void 0, this.backend = null !== (pK = KK.prefabOwner) && void 0 !== pK ? pK : KK
```

#### 1113. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11375` → after: `L11375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11375) · [Before (L11375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11375)

```diff
-               } = this, vh = bh === ox ? nx : Bh.special, Zh = bh === ox || null === bh ? nx : bh;
+               } = this, VK = wK === jp ? sp : iK.special, rK = wK === jp || null === wK ? sp : wK;
```

#### 1114. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11402` → after: `L11402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11402) · [Before (L11402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11402)

```diff
-               Vh.push(oh, bh.minX, bh.tb, bh.minZ, Wh, xh.getNumItems(), Oh.getNumItems()), xh.forEachUnordered(((hh, bh, Bh, xh) => {
+               aK.push(UK, wK.minX, wK.Ww, wK.minZ, vK, pK.getNumItems(), XK.getNumItems()), pK.forEachUnordered(((KK, wK, iK, pK) => {
```

#### 1115. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11408` → after: `L11408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11408) · [Before (L11408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11408)

```diff
-                   const vh = null !== (Oh = null === Bh || void 0 === Bh ? void 0 : Bh[kh]) && void 0 !== Oh ? Oh : kh;
+                   const VK = null !== (XK = null === iK || void 0 === iK ? void 0 : iK[AK]) && void 0 !== XK ? XK : AK;
```

#### 1116. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11427` → after: `L11427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11427) · [Before (L11427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11427)

```diff
-             return Oh.every(((hh, bh) => hh === Vh[bh])) ? Oh : null
+             return XK.every(((KK, wK) => KK === aK[wK])) ? XK : null
```

#### 1117. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11433-L11434` → after: `L11433-L11434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11433-L11434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11433-L11434) · [Before (L11433-L11434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11433-L11434)

```diff
-           if (!(hh instanceof qb.d)) return null;
-           if ((0, Cb.d)(hh)) return {
+           if (!(KK instanceof Fw.g)) return null;
+           if ((0, Iw.h)(KK)) return {
```

#### 1118. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11437` → after: `L11437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11437) · [Before (L11437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11437)

```diff
-           const bh = qb.d.prototype;
+           const wK = Fw.g.prototype;
```

#### 1119. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11443` → after: `L11443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11443) · [Before (L11443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11443)

```diff
-           const Bh = qb.N.prototype;
+           const iK = Fw.Y.prototype;
```

#### 1120. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11468` → after: `L11468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11468) · [Before (L11468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11468)

```diff
-             this.methods = bh, this.tables = Bh, this.prefabGenerator = xh, this.caveFreeCentre = Vh, this.registration = void 0, this.prefabs = void 0, this.isWasteland = void 0, this.prefabs = null === Bh.spec.overlays ? null : new Hx(hh, bh, xh), this.isWasteland = Bh.spec.sb. … [truncated]
+             this.methods = wK, this.tables = iK, this.prefabGenerator = pK, this.caveFreeCentre = aK, this.registration = void 0, this.prefabs = void 0, this.isWasteland = void 0, this.prefabs = null === iK.spec.overlays ? null : new cp(KK, wK, pK), this.isWasteland = iK.spec.Ow. … [truncated]
```

#### 1121. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11478` → after: `L11478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11478) · [Before (L11478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11478)

```diff
-             return null !== (Vh = null === (kh = this.prefabs) || void 0 === kh ? void 0 : kh.columnValues(hh, bh, Bh, xh)) && void 0 !== Vh ? Vh : null
+             return null !== (aK = null === (AK = this.prefabs) || void 0 === AK ? void 0 : AK.columnValues(KK, wK, iK, pK)) && void 0 !== aK ? aK : null
```

#### 1122. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11491` → after: `L11491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11491) · [Before (L11491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11491)

```diff
-             if (nh === Wh.t) {
+             if (WK === vK.u) {
```

#### 1123. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11504-L11505` → after: `L11504-L11505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11504-L11505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11504-L11505) · [Before (L11504-L11505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11504-L11505)

```diff
-                   if (16 !== Rh.numCaveTypes || Rh.KW !== pb || Rh.caveTypeToBlockIds !== hh.caveTypeToBlockIds || Rh.caveTypePrioritization !== hh.caveTypePrioritization || !(nh instanceof Int32Array) || !(Wh.banks instanceof Int32Array) || !(Wh.flora instanceof Int32Array) || ! … [truncated]
-                   const Hh = null !== (kh = null === (Oh = vh.int16DataAt) || void 0 === Oh ? void 0 : Oh.call(vh, bh, Bh)) && void 0 !== kh ? kh : null,
+                   if (16 !== QK.numCaveTypes || QK.TU !== bw || QK.caveTypeToBlockIds !== KK.caveTypeToBlockIds || QK.caveTypePrioritization !== KK.caveTypePrioritization || !(WK instanceof Int32Array) || !(vK.banks instanceof Int32Array) || !(vK.flora instanceof Int32Array) || ! … [truncated]
+                   const jK = null !== (AK = null === (XK = VK.int16DataAt) || void 0 === XK ? void 0 : XK.call(VK, wK, iK)) && void 0 !== AK ? AK : null,
```

#### 1124. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11512` → after: `L11512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11512) · [Before (L11512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11512)

```diff
-                     Kh[4 * bh] = hh.x, Kh[4 * bh + 1] = hh.y, Kh[4 * bh + 2] = hh.z, Kh[4 * bh + 3] = hh.iZ
+                     PK[4 * wK] = KK.x, PK[4 * wK + 1] = KK.y, PK[4 * wK + 2] = KK.z, PK[4 * wK + 3] = KK.jr
```

#### 1125. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11532-L11534` → after: `L11532-L11534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11532-L11534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11532-L11534) · [Before (L11532-L11534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11532-L11534)

```diff
-                     mb: Xh,
-                     eb: nh,
-                     Cb: Kh,
+                     Rw: cK,
+                     Zw: WK,
+                     Yw: PK,
```

#### 1126. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11550` → after: `L11550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11550) · [Before (L11550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11550)

```diff
-             const oh = nh === Wh.k ? "base" : null !== (kh = this.specialBlocksOf(nh)) && void 0 !== kh ? kh : "none";
+             const UK = WK === vK.m ? "base" : null !== (AK = this.specialBlocksOf(WK)) && void 0 !== AK ? AK : "none";
```

#### 1127. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11554` → after: `L11554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11554) · [Before (L11554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11554)

```diff
-             return hh === Wh.g ? [] : (hh & Wh.j) === Wh.p ? this.lootChests(hh >> Wh.l) : null
+             return KK === vK.g ? [] : (KK & vK.k) === vK.q ? this.lootChests(KK >> vK.p) : null
```

#### 1128. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11618` → after: `L11618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11618) · [Before (L11618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11618)

```diff
-             if (kh.length > Wh.v) return null;
+             if (AK.length > vK.y) return null;
```

#### 1129. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11621` → after: `L11621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11621) · [Before (L11621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11621)

```diff
-             if (vh === Wh.f) {
+             if (VK === vK.e) {
```

#### 1130. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11634` → after: `L11634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11634) · [Before (L11634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11634)

```diff
-         var Yx = Bh(66966);
+         var bp = iK(66983);
```

#### 1131. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11639` → after: `L11639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11639) · [Before (L11639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11639)

```diff
-             if (this.KW = hh, this.hashChunkContents = nh, this.ub = Hh, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0 … [truncated]
+             if (this.TU = KK, this.hashChunkContents = WK, this.kw = jK, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0 … [truncated]
```

#### 1132. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11641` → after: `L11641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11641) · [Before (L11641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11641)

```diff
-               Qx = new oh.b("chunk columns", hh, 4e4)
+               Cp = new UK.c("chunk columns", KK, 4e4)
```

#### 1133. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11643-L11644` → after: `L11643-L11644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11643-L11644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11643-L11644) · [Before (L11643-L11644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11643-L11644)

```diff
-             this.chunkColumnInfos = Qx.partition(), this.cactusIds = new Set([bh.Cactus.id, bh["Fat Cactus"].id]), this.caveGenerator = new Kh(Vh, hh, bh, null !== (th = null === Zh || void 0 === Zh ? void 0 : Zh.mb.lb) && void 0 !== th ? th : "Lava");
-             const Qh = new Yb(bh, Vh, hh, null !== (fh = null === Zh || void 0 === Zh ? void 0 : Zh.eb) && void 0 !== fh ? fh : [...ib, ...null !== (Xh = null === Rh || void 0 === Rh ? void 0 : Rh.Eb) && void 0 !== Xh ? Xh : []]),
+             this.chunkColumnInfos = Cp.partition(), this.cactusIds = new Set([wK.Cactus.id, wK["Fat Cactus"].id]), this.caveGenerator = new PK(aK, KK, wK, null !== (tK = null === rK || void 0 === rK ? void 0 : rK.Rw.uw) && void 0 !== tK ? tK : "Lava");
+             const HK = new Hw(wK, aK, KK, null !== (RK = null === rK || void 0 === rK ? void 0 : rK.Zw) && void 0 !== RK ? RK : [...Lw, ...null !== (cK = null === QK || void 0 === QK ? void 0 : QK.Ew) && void 0 !== cK ? cK : []]),
```

#### 1134. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11646` → after: `L11646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11646) · [Before (L11646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11646)

```diff
-                 KW: hh,
+                 TU: KK,
```

#### 1135. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11654-L11657` → after: `L11654-L11657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11654-L11657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11654-L11657) · [Before (L11654-L11657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11654-L11657)

```diff
-               ph = null !== (mh = null === Zh || void 0 === Zh ? void 0 : Zh.sb) && void 0 !== mh ? mh : null,
-               dh = null !== (wh = null === Rh || void 0 === Rh ? void 0 : Rh.buildBiomes) && void 0 !== wh ? wh : null,
-               Ih = null !== ph ? (0, bb.e)(ph, Lh) : null !== dh ? this.buildTerrainBiomes(dh, Lh) : (0, bb.g)(Lh);
-             this.biomeSelector = new bb.c(this, Qh, Vh, hh, bh, Ih), this.treeGenerator = new GB(this, this.biomeSelector, hh, Vh, bh), this.fixedPointPrefabTracker = new uh.e(vh, hh), this.prefabGenerator = new aB({
+               NK = null !== (uK = null === rK || void 0 === rK ? void 0 : rK.Ow) && void 0 !== uK ? uK : null,
+               bK = null !== (YK = null === QK || void 0 === QK ? void 0 : QK.buildBiomes) && void 0 !== YK ? YK : null,
+               CK = null !== NK ? (0, ww.d)(NK, hK) : null !== bK ? this.buildTerrainBiomes(bK, hK) : (0, ww.g)(hK);
+             this.biomeSelector = new ww.b(this, HK, aK, KK, wK, CK), this.treeGenerator = new Gi(this, this.biomeSelector, KK, aK, wK), this.fixedPointPrefabTracker = new BK.e(VK, KK), this.prefabGenerator = new fi({
```

#### 1136. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11659` → after: `L11659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11659) · [Before (L11659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11659)

```diff
-               KW: hh,
+               TU: KK,
```

#### 1137. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11663` → after: `L11663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11663) · [Before (L11663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11663)

```diff
-                 [kh.i.SURFACE]: {
+                 [AK.q.SURFACE]: {
```

#### 1138. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11665` → after: `L11665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11665) · [Before (L11665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11665)

```diff
-                     [kh.h.MEDIUM]: {
+                     [AK.o.MEDIUM]: {
```

#### 1139. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11668` → after: `L11668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11668) · [Before (L11668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11668)

```diff
-                     [kh.h.HIGH]: {
+                     [AK.o.HIGH]: {
```

#### 1140. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11671` → after: `L11671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11671) · [Before (L11671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11671)

```diff
-                     [kh.h.VERY_HIGH]: {
+                     [AK.o.VERY_HIGH]: {
```

#### 1141. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11676` → after: `L11676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11676) · [Before (L11676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11676)

```diff
-                 [kh.i.UNDERGROUND]: {
+                 [AK.q.UNDERGROUND]: {
```

#### 1142. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11678` → after: `L11678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11678) · [Before (L11678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11678)

```diff
-                     [kh.h.MEDIUM]: {
+                     [AK.o.MEDIUM]: {
```

#### 1143. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11681-L11682` → after: `L11681-L11682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11681-L11682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11681-L11682) · [Before (L11681-L11682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11681-L11682)

```diff
-                     [kh.h.HIGH]: null,
-                     [kh.h.VERY_HIGH]: null
+                     [AK.o.HIGH]: null,
+                     [AK.o.VERY_HIGH]: null
```

#### 1144. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11687` → after: `L11687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11687) · [Before (L11687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11687)

```diff
-             }), this.noWaterHeightmapGenerator = new rB.e((0, rB.f)(Vh)), this.heightmapPerturb = new xh.l([{
+             }), this.noWaterHeightmapGenerator = new li.f((0, li.i)(aK)), this.heightmapPerturb = new pK.i([{
```

#### 1145. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11696` → after: `L11696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11696) · [Before (L11696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11696)

```diff
-             }], `${Vh}HeightmapPerturb`);
+             }], `${aK}HeightmapPerturb`);
```

#### 1146. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11702-L11703` → after: `L11702-L11703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11702-L11703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11702-L11703) · [Before (L11702-L11703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11702-L11703)

```diff
-             this.waterBodyGenerator = new eb(this.biomeSelector, this.noWaterHeightmapGenerator, Vh, hh, Jh, this.needOutsideWaterDist, Oh, null === (lh = null === Zh || void 0 === Zh ? void 0 : Zh.Kb) || void 0 === lh || lh), this.caveDecorationGenerator = new mb(bh, hh, Vh, nul … [truncated]
-               KW: hh,
+             this.waterBodyGenerator = new Sw(this.biomeSelector, this.noWaterHeightmapGenerator, aK, KK, DK, this.needOutsideWaterDist, XK, null === (qK = null === rK || void 0 === rK ? void 0 : rK.tw) || void 0 === qK || qK), this.caveDecorationGenerator = new Yw(wK, KK, aK, nul … [truncated]
+               TU: KK,
```

#### 1147. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11708-L11709` → after: `L11708-L11709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11708-L11709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11708-L11709) · [Before (L11708-L11709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11708-L11709)

```diff
-               heightmapGenerator: (hh, bh, Bh) => new rB.c(hh, bh, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator, Bh),
-               caveFreeCentre: (bh, Bh) => (0, Yx.c)(bh, Bh, hh, this.ub)
+               heightmapGenerator: (KK, wK, iK) => new li.d(KK, wK, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator, iK),
+               caveFreeCentre: (wK, iK) => (0, bp.c)(wK, iK, KK, this.kw)
```

#### 1148. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11711-L11713` → after: `L11711-L11713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11711-L11713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11711-L11713) · [Before (L11711-L11713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11711-L11713)

```diff
-             const Sh = (0, Wh.Y)((() => Vx(this)), this.caveGenerator.nativeCaves, (() => sb(this)), (() => Eb(this)));
-             this.nativeColumnTerrain = null === Sh ? null : new bx(Sh, this.terrainParts), this.nativePlacementLive = null !== (ih = null === Sh || void 0 === Sh || null === (Yh = Sh.placement) || void 0 === Yh ? void 0 : Yh.live) && void 0 !== ih ? ih : null, this.chunkFiller.na … [truncated]
-               const xh = (0, Wh.$)(),
+             const JK = (0, vK.gb)((() => Vp(this)), this.caveGenerator.nativeCaves, (() => ow(this)), (() => Bw(this)));
+             this.nativeColumnTerrain = null === JK ? null : new ap(JK, this.terrainParts), this.nativePlacementLive = null !== (IK = null === JK || void 0 === JK || null === (LK = JK.placement) || void 0 === LK ? void 0 : LK.live) && void 0 !== IK ? IK : null, this.chunkFiller.na … [truncated]
+               const pK = (0, vK.jb)(),
```

#### 1149. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11715` → after: `L11715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11715) · [Before (L11715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11715)

```diff
-               if (!Wh.w || void 0 === Vh) return null;
+               if (!vK.z || void 0 === aK) return null;
```

#### 1150. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11724` → after: `L11724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/2e2a1eda4a983b603cc0df441264a81f0de9cbf2...build/bloxd.io/49qi7v.a32b8f7a#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11724) · [Before (L11724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/2e2a1eda4a983b603cc0df441264a81f0de9cbf2/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11724)

```diff
-               if (hh.KW !== pb || !Jb(Bh, PB, ["fillChunk", "fillBaseJs", "addSurfaceBlocks"]) || Bh.KW !== pb || Bh.biomeSelector !== bh || !Jb(bh, bb.c, ["getBiomeFromId"]) || !Jb(Bh.oreGenerator, Yb, ["addOresToChunk"]) || Bh.oreGenerator.KW !== pb) return null;
+               if (KK.TU !== bw || !Jw(iK, ki, ["fillChunk", "fillBaseJs", "addSurfaceBlocks"]) || iK.TU !== bw || iK.biomeSelector !== wK || !Jw(wK, ww.b, ["getBiomeFromId"]) || !Jw(iK.oreGenerator, Hw, ["addOresToChunk"]) || iK.oreGenerator.TU !== bw) return null;
```
