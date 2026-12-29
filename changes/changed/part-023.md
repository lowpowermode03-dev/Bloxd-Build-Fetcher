# Changed — Bundle Modifications Report (Part 023 / 097)

- **Updated at**: `2026-12-30T02:01 JST`
- **Part**: `23 / 97` (**306** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 022](part-022.md) · [Part 024 →](part-024.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/307.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/chunks/js/307.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a)

#### 60. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1042-L1043` → after: `L634-L636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L634-L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L634-L636) · [Before (L1042-L1043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L1042-L1043)

```diff
-       update() {
-         void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, aZ.d)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
+       stop() {
+         var hh;
+         null === (hh = this.unlisten) || void 0 === hh || hh.call(this), this.unlisten = null
```

#### 61. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1045-L1060` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/307.js#L638) · [Before (L1045-L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/307.js#L1045-L1060)

```diff
-     }(sZ.e)
-   },
-   44789: ZZ => {
-     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
-   },
-   44772: ZZ => {
-     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
-   },
-   44779: ZZ => {
-     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
-   },
-   44769: ZZ => {
-     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
-   },
-   44784: ZZ => {
-     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/308.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/308.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e)

#### 1. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4-L6` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L4-L12) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L4-L6)

```diff
-   44747: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       return "string" === typeof ZZ ? ZZ : ZZ.key
+   42076: (hh, bh, Bh) => {
+     function xh(hh, bh, Bh) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(hh, bh).getContext("2d", Bh);
+       const xh = document.createElement("canvas");
+       return xh.width = hh, xh.height = bh, xh.getContext("2d", Bh)
+     }
+ 
+     function Vh(hh, bh) {
+       return hh.getContext("2d", bh)
```

#### 2. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L9-L10` → after: `L15-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L15-L21) · [Before (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L9-L10)

```diff
-       b: () => sZ,
-       d: () => aZ
+       e: () => Vh,
+       f: () => xh
+     })
+   },
+   42353: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => vh
```

#### 3. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L12-L39` → after: `L23-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L23-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L23-L32) · [Before (L12-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L12-L39)

```diff
-     class sZ {
-       constructor(ZZ, fZ) {
-         this.layout = fZ, this.layers = new Map;
-         const QZ = ZZ.split("\n"),
-           aZ = fZ.imagesPerAtlas.reduce(((ZZ, fZ) => ZZ + fZ), 0);
-         QZ.length === aZ && fZ.blockAtlasUrls.length === fZ.imagesPerAtlas.length ? QZ.forEach(((ZZ, fZ) => {
-           this.layers.set(ZZ, fZ)
-         })) : console.warn(`[blockIcon] icons draw from texture files: ${QZ.length} texture names for the built atlas's ${aZ} layers`)
-       }
-       cell(ZZ, fZ) {
-         const QZ = this.layers.get(ZZ);
-         if (void 0 === QZ) return null;
-         const {
-           blockAtlasUrls: aZ,
-           imagesPerAtlas: sZ,
-           blockAtlasWidth: GZ
- ... (12 more removed lines; see GitHub link above)
+     const xh = 1 << 20,
+       Vh = 1 << 21,
+       kh = 1024,
+       Oh = 2048;
+ 
+     function vh(hh, bh, Bh) {
+       const vh = hh + xh,
+         Zh = bh + kh,
+         Rh = Bh + xh;
+       return vh < 0 || vh >= Vh || Rh < 0 || Rh >= Vh || Zh < 0 || Zh >= Oh ? -1 : (vh * Vh + Rh) * Oh + Zh
```

#### 4. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L42` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L35) · [Before (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L42)

```diff
-   44752: (ZZ, fZ, QZ) => {
+   42348: (hh, bh, Bh) => {
```

#### 5. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L46-L47` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L38-L39) · [Before (L46-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L46-L47)

```diff
-       g: () => gZ,
-       j: () => IZ,
+       e: () => Oh,
+       i: () => Vh,
```

#### 6. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L49` → after: `L41-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L41-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L41-L43) · [Before (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L49)

```diff
-       n: () => NZ,
+       m: () => nh,
+       o: () => Rh,
+       p: () => Zh,
```

#### 7. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L52-L65` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L46-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L46-L47) · [Before (L52-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L52-L65)

```diff
-     var aZ = QZ(2275),
-       sZ = QZ(23);
-     const GZ = {
-       pageDraws: 0,
-       modelPageDraws: 0,
-       textureMs: 0,
-       rasterMs: 0,
-       encodeMs: 0,
-       modelMs: 0,
-       maxMs: 0,
-       workerDraws: 0,
-       workerAskedMs: -1,
-       workerStartedMs: -1
-     };
+     Bh(6290);
+     Bh(42353);
```

#### 8. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L67-L69` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L49) · [Before (L67-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L67-L69)

```diff
-     function pZ() {
-       return (0, aZ.l)("frame")
-     }
+     function xh(hh) {}
```

#### 9. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L71-L80` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L51) · [Before (L71-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L71-L80)

```diff
-     function yZ(ZZ, fZ) {
-       if (!pZ()) return fZ();
-       const QZ = performance.now();
-       try {
-         return fZ()
-       } finally {
-         const fZ = performance.now() - QZ;
-         GZ[ZZ] += fZ, GZ.maxMs = Math.max(GZ.maxMs, fZ)
-       }
-     }
+     function Vh(hh) {}
```

#### 10. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L82-L84` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L53) · [Before (L82-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L82-L84)

```diff
-     function rZ(ZZ) {
-       pZ() && (ZZ ? GZ.modelPageDraws++ : GZ.pageDraws++)
-     }
+     function kh(hh) {}
```

#### 11. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L86-L88` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L55) · [Before (L86-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L86-L88)

```diff
-     function NZ() {
-       pZ() && GZ.workerDraws++
-     }
+     function Oh(hh) {}
```

#### 12. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L90-L92` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L57) · [Before (L90-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L90-L92)

```diff
-     function gZ() {
-       pZ() && GZ.workerAskedMs < 0 && (GZ.workerAskedMs = performance.now())
-     }
+     function vh(hh) {}
```

#### 13. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L94-L97` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L59) · [Before (L94-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L94-L97)

```diff
-     function IZ() {
-       pZ() && GZ.workerStartedMs < 0 && (GZ.workerStartedMs = performance.now())
-     }
-     let CZ = null;
+     function Zh(hh, bh, Bh) {}
```

#### 14. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L99-L101` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L61) · [Before (L99-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L99-L101)

```diff
-     function KZ() {
-       return CZ
-     }
+     function Rh(hh) {}
```

#### 15. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L103-L113` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L63) · [Before (L103-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L103-L113)

```diff
-     function vZ() {
-       return {
-         ...GZ
-       }
-     }
-     sZ.l.subscribe("gameJoined", (() => {
-       pZ() && (GZ.maxMs = 0, CZ = {
-         atJoin: vZ(),
-         joinedMs: performance.now()
-       })
-     }))
+     function nh(hh) {}
```

#### 16. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L115` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L65) · [Before (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L115)

```diff
-   44742: (ZZ, fZ, QZ) => {
+   42337: (hh, bh, Bh) => {
```

#### 17. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L117` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L67) · [Before (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L117)

```diff
-       c: () => DZ,
+       e: () => ih,
```

#### 18. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L123-L129` → after: `L71-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L71-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L71-L81) · [Before (L123-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L123-L129)

```diff
-       o: () => XZ
-     });
-     var aZ = QZ(806),
-       sZ = QZ(116);
-     const GZ = new(QZ(42108).d)(new URL(QZ.p + QZ.u(2), QZ.b), {
-       name: "blockIconWorker",
-       type: "module"
+       p: () => Fh,
+       r: () => Ch,
+       t: () => wh,
+       x: () => lh,
+       z: () => Jh,
+       A: () => yh,
+       D: () => Lh,
+       G: () => Dh,
+       I: () => Mh,
+       M: () => sh,
+       P: () => zh
```

#### 19. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L131-L150` → after: `L83-L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L83-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L83-L181) · [Before (L131-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L131-L150)

```diff
-     var pZ = QZ(1149),
-       yZ = QZ(3071),
-       rZ = QZ(44747),
-       NZ = QZ(44752);
-     const gZ = 1e4,
-       IZ = 3e4,
-       CZ = 2e3,
-       KZ = 1e4;
-     let vZ = null,
-       uZ = null,
-       qZ = null,
-       zZ = 0,
-       hZ = !1,
-       oZ = 0;
-     const nZ = new Map;
-     let JZ = null;
- ... (4 more removed lines; see GitHub link above)
+     var xh = Bh(8389),
+       Vh = Bh(42340),
+       kh = (Bh(42348), Bh(6));
+     class Oh {
+       constructor(hh, bh) {
+         this.memory = hh, this.access = bh, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new kh.h(0), this.f32 = new kh.e(0), this.u8 = new kh.b(0), this.dataView = new kh.g(new ArrayBuffer(0)), this.refresh()
+       }
+       refresh() {
+         this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, kh.K)(this.memory()), this.u32 = new kh.h(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new kh.e(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new kh.b(this.buffer,  … [truncated]
+       }
+       ensureViews() {
+         (0, kh.K)(this.memory()) !== this.buffer && this.refresh()
+       }
+       get view() {
+         return this.ensureViews(), this.dataView
+       }
+ ... (83 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L153-L161` → after: `L184-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L184-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L184-L211) · [Before (L153-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L153-L161)

```diff
-       const fZ = new Promise(((fZ, QZ) => {
-         const aZ = new Image;
-         aZ.crossOrigin = "anonymous", aZ.fetchPriority = "high", aZ.onload = () => {
-           fZ(aZ)
-         }, aZ.onerror = () => {
-           QZ(new Error(`A block icon's texture did not load: ${ZZ.slice(0,100)}`))
-         }, aZ.src = ZZ
-       }));
-       return (0, yZ.f)(fZ)
+       if (0 === hh) return vh;
+       const bh = new kh.b(xh.oc);
+       for (let Bh = 0; Bh < xh.oc; Bh++) bh[Bh] = hh >>> 8 * Bh & 255;
+       return bh
+     }
+     class Rh {
+       constructor(hh, bh) {
+         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Oh(bh, {
+           ptr: () => hh.wH(),
+           capacity: () => hh.M_(),
+           reserve: bh => hh.Hhh(bh)
+         }), this.net = new Oh(bh, {
+           ptr: () => hh.bhh(),
+           capacity: () => hh.hhh(),
+           reserve: bh => hh.thh(bh)
+         }), this.worker = new Oh(bh, {
+ ... (12 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L164-L171` → after: `L240-L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L240-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L240-L263) · [Before (L164-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L164-L171)

```diff
-     function LZ(ZZ) {
-       let fZ = WZ.get(ZZ);
-       if (void 0 === fZ) {
-         fZ = (0, pZ.i)(SZ(ZZ), KZ, "the block atlas sheet timed out"), WZ.set(ZZ, fZ);
-         const QZ = () => {
-           WZ.delete(ZZ)
-         };
-         fZ.then(QZ, QZ)
+     function sh(hh, bh) {
+       hh.forEachWorkerOut(((Bh, Vh, kh) => {
+         if ((0, xh.se)(Bh)) try {
+           var Oh;
+           null === (Oh = bh.worldgen) || void 0 === Oh || Oh.take(Bh, kh)
+         } catch (Zh) {
+           hh.crash(Lh, Zh)
+         } else try {
+           var vh;
+           null === (vh = bh.mesh) || void 0 === vh || vh.take(Bh, Vh, kh)
+         } catch (Zh) {
+           hh.crash(Fh, Zh)
+         }
+       }))
+     }
+     const qh = 1048576;
+ ... (8 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L177-L180` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L269) · [Before (L177-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L177-L180)

```diff
-       var fZ, QZ;
-       hZ || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${ZZ}`), hZ = !0, null === (fZ = vZ) || void 0 === fZ || fZ.terminate(), vZ = null, uZ = null, cZ.clear(), AZ.clear(), bZ.clear();
-       for (const aZ of nZ.values()) aZ(null);
-       nZ.clear(), null === (QZ = JZ) || void 0 === QZ || QZ()
+       return Nh.has(hh.site) ? hh.error instanceof WebAssembly.RuntimeError || (0, Vh.k)(hh.error) : !ch.has(hh.site) && hh.error instanceof Error
```

#### 23. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L183-L184` → after: `L280-L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L280-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L280-L294) · [Before (L183-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L183-L184)

```diff
-     function MZ() {
-       return null !== uZ
+     function Mh(hh, bh) {
+       const {
+         site: Bh,
+         error: Vh,
+         header: kh
+       } = hh, Oh = kh ? (0, xh.oe)(kh.lastError) : "noFrame", vh = `CORE-${Bh===mh?Oh:Bh}`, Zh = null === Vh || void 0 === Vh ? "" : ` ${(0,Th.e)(Vh)}`, Rh = {
+         site: Bh,
+         wasmBuild: bh.wasm,
+         clientVersion: bh.client
+       };
+       return kh && (Rh.status = String(kh.status), Rh.lastError = Oh, Rh.lastErrorCode = String(kh.lastError), Rh.lastErrorDetail = String(kh.lastErrorDetail), Rh.errorCount = String(kh.errorCount), Rh.frameIndex = String(kh.frameIndex), Rh.tickIndex = String(kh.tickIndex)), {
+         code: vh,
+         message: `core ${Bh}, last error ${Oh};${Zh}`,
+         details: Rh
+       }
```

#### 24. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L186-L190` → after: `L296-L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L296-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L296-L333) · [Before (L186-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L186-L190)

```diff
- 
-     function XZ() {
-       return (0, NZ.g)(), qZ ??= async function() {
-         if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
-         if ("page" === aZ.c.ios_icon_worker_v1 && (0, sZ.isWebKit)()) return;
+     class Eh {
+       constructor(hh, bh, Bh) {
+         let xh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         this.core = hh, this.memory = bh, this.handlers = Bh, this.webGpu = xh, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.timesEvents = !1, this.eventsReadMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames =  … [truncated]
+           ptr: 0,
+           len: 0,
+           net: eh,
+           netOffsets: this.netOffsets,
+           kind: "none"
+         }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new Rh(hh, bh)
+       }
+       get netKeptFrames() {
+         return this.keptFrames
+       }
+       get netWrittenSinceFrame() {
+         return this.rings.net.cursor - this.netKept
+ ... (22 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L192-L194` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L335) · [Before (L192-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L192-L194)

```diff
-           vZ = await async function() {
-             return await GZ.ready(), GZ.start()
-           }()
+           return this.core.R0(hh)
```

#### 26. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L196` → after: `L337-L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L337-L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L337-L433) · [Before (L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L196)

```diff
-           return void eZ(`did not start (${String(yZ)})`)
+           return this.crash(Kh, bh), Xh
+         }
+       }
+       get isStopped() {
+         return this.stopped
+       }
+       frame(hh, bh) {
+         var Bh;
+         let kh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if (this.stopped) return !1;
+         if (!this.writePendingInput()) return !1;
+         const {
+           input: Oh,
+           net: vh,
+           worker: Zh,
+           cmd: Rh
+ ... (81 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L198-L211` → after: `L435-L475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L435-L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L435-L475) · [Before (L198-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L198-L211)

```diff
-         let ZZ = () => {};
-         const fZ = new Promise((fZ => {
-           ZZ = fZ
-         }));
-         vZ.onmessage = fZ => {
-           let {
-             data: QZ
-           } = fZ;
-           if ("started" === QZ.type) uZ = vZ, (0, NZ.j)(), ZZ();
-           else if ("failed" === QZ.type) eZ(`failed a draw (${QZ.message})`);
-           else {
-             var aZ;
-             const ZZ = nZ.get(QZ.id);
-             ZZ && ("drawn" === QZ.type && (0, NZ.n)(), ZZ(QZ), nZ.delete(QZ.id)), null === (aZ = JZ) || void 0 === aZ || aZ()
+         for (const kh of this.envEvents) {
+           if (this.stopped) return !1;
+           try {
+             var Bh, xh;
+             null === (Bh = (xh = this.handlers).onEnvEvent) || void 0 === Bh || Bh.call(xh, kh)
+           } catch (Vh) {
+             return this.crashOn(Ih, Vh), !1
+           }
+         }
+         return !this.stopped
+       }
+       setEventWalker(hh) {
+         this.eventWalker = hh
+       }
+       get afterWalkMs() {
+         var hh;
+ ... (25 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L213-L218` → after: `L477-L516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L477-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L477-L516) · [Before (L213-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L213-L218)

```diff
-         }, vZ.onerror = fZ => {
-           fZ.preventDefault(), eZ(`stopped (${fZ.message||"its script did not load or run"})`), ZZ()
-         };
-         const QZ = `did not start in ${IZ/1e3} s`;
-         await (0, pZ.i)(fZ, IZ, QZ).catch((() => {
-           eZ(QZ)
+           kh > 0 && this.unsentOptions.splice(0, kh)
+         } catch (bh) {
+           return this.crash(lh, bh), !1
+         }
+         return !0
+       }
+       setHoldDraws(hh) {
+         this.drawsHeld = hh
+       }
+       setUiPrefs(hh) {
+         this.unsentUiPrefs = {
+           ...hh
+         }
+       }
+       setEnvPrefs(hh) {
+         this.unsentEnvPrefs = {
+ ... (24 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L220-L233` → after: `L518-L890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L518-L890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L518-L890) · [Before (L220-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L220-L233)

```diff
-       }(), qZ
-     }
- 
-     function dZ() {
-       if (null !== JZ || 0 === nZ.size) return;
-       const ZZ = new Promise((ZZ => {
-           JZ = ZZ
-         })),
-         fZ = `did not answer in ${gZ/1e3} s`;
-       (0, pZ.i)(ZZ, gZ, fZ).then((() => {
-         JZ = null, dZ()
-       }), (() => {
-         JZ = null, eZ(fZ)
-       }))
+       }
+       addDistanceInUse() {
+         const hh = this.callCore("addDistanceInUse", null, (hh => hh.K9()));
+         return 0 === hh ? null : hh
+       }
+       setChunkAddDistance(hh, bh) {
+         return this.callCore("setChunkAddDistance", !1, (Bh => Bh.Yhh(hh, bh)))
+       }
+       setGameHost(hh) {
+         return this.callCore("setGameHost", !1, (bh => (bh.q_(hh), this.gameHost = hh, !0)))
+       }
+       setAntiCheatProbes(hh) {
+         return this.callCore("setAntiCheatProbes", !1, (bh => bh.lhh(hh)))
+       }
+       setAmbientOcclusion(hh) {
+         this.callCore("setAmbientOcclusion", void 0, (bh => {
+ ... (357 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L237-L238` → after: `L907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L907) · [Before (L237-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L237-L238)

```diff
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-       ZZ.postMessage(fZ, QZ)
+       hh !== kh.e.Joined ? (vh ??= bh, Rh ||= null !== Zh) : Zh = bh
```

#### 31. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L241-L245` → after: `L910-L944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L910-L944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L910-L944) · [Before (L241-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L241-L245)

```diff
-     function tZ(ZZ, fZ, QZ) {
-       let aZ = ZZ.get(fZ);
-       return void 0 === aZ && (aZ = QZ(), aZ.catch((() => {
-         ZZ.get(fZ) === aZ && ZZ.delete(fZ)
-       })), ZZ.set(fZ, aZ)), aZ
+     function oh(hh) {
+       const bh = hh.webGpu ? (0, Vh.i)() : null;
+       if (null === bh || null === vh || null === Zh) return;
+       const Bh = Zh - vh;
+       (0, xh.O)(Rh ? [{
+         value: "warm_rejoined",
+         amount: Bh
+       }] : function(hh, bh, Bh) {
+         if (!hh) return [{
+           value: "warm_app",
+           amount: Bh
+         }];
+         if (0 === bh.length) return [{
+           value: "warm_unstarted",
+           amount: Bh
+         }];
+ ... (19 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L247-L253` → after: `L946-L954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L946-L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L946-L954) · [Before (L247-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L247-L253)

```diff
-     async function iZ(ZZ, fZ, QZ) {
-       try {
-         const aZ = await createImageBitmap(fZ);
-         EZ(ZZ, QZ(aZ), [aZ])
-       } catch (aZ) {
-         eZ(`could not take an image (${String(aZ)})`)
-       }
+   },
+   42364: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => xh
+     });
+     const xh = {
+       Home: 0,
+       Play: 1,
+       Joined: 2
```

#### 33. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L256-L290` → after: `L965-L968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L965-L968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L965-L968) · [Before (L256-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L256-L290)

```diff
-     function HZ(ZZ, fZ) {
-       const QZ = (0, rZ.d)(fZ);
-       return tZ(cZ, QZ, (async () => {
-         if ("string" !== typeof fZ) try {
-           return void await
-           function(ZZ, fZ) {
-             let {
-               sheetUrl: QZ,
-               key: aZ,
-               top: sZ,
-               size: GZ
-             } = fZ, pZ = AZ.get(QZ);
-             if (void 0 === pZ) {
-               const fZ = [];
-               pZ = {
-                 cells: fZ,
- ... (19 more removed lines; see GitHub link above)
+     function kh(hh) {
+       Vh = {
+         scanned: !1
+       };
```

#### 34. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L292-L297` → after: `L970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L970) · [Before (L292-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L292-L297)

```diff
-         const aZ = await createImageBitmap(await LZ(fZ));
-         EZ(ZZ, {
-           type: "sheet",
-           bitmap: aZ,
-           cells: QZ
-         }, [aZ])
+         return hh()
```

#### 35. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L299` → after: `L972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L972) · [Before (L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L299)

```diff
-         AZ.delete(fZ)
+         Vh = null
```

#### 36. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L302-L303` → after: `L975-L976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L975-L976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L975-L976) · [Before (L302-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L302-L303)

```diff
-     async function UZ(ZZ, fZ) {
-       XZ();
+ 
+     function Oh() {
```

#### 37. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L305-L308` → after: `L978-L980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L978-L980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L978-L980) · [Before (L305-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L305-L308)

```diff
-       if (null === QZ) return null;
-       if (await ZZ(QZ), uZ !== QZ) return null;
-       const aZ = await kZ(QZ, fZ);
-       return "drawn" === (null === aZ || void 0 === aZ ? void 0 : aZ.type) ? aZ.url : null
+       if (null === hh) return (0, xh.b)();
+       const bh = (0, xh.b)(!hh.scanned);
+       return hh.scanned = !0, bh
```

#### 38. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L310-L315` → after: `L982-L990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L982-L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L982-L990) · [Before (L310-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L310-L315)

```diff
- 
-     function kZ(ZZ, fZ, QZ) {
-       const aZ = ++oZ;
-       return new Promise((sZ => {
-         nZ.set(aZ, sZ), EZ(ZZ, fZ(aZ), QZ), dZ()
-       }))
+   },
+   42500: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => xh
+     });
+     const xh = {
+       webgpu: "rust_webgpu",
+       webgl: "rust_webgl2",
+       webgl1: "rust_webgl1"
```

#### 39. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L317-L344` → after: `L992-L1004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L992-L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L992-L1004) · [Before (L317-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L317-L344)

```diff
-     async function VZ(ZZ, fZ, QZ) {
-       const aZ = XZ();
-       if (hZ) return "no_worker";
-       if (zZ > 0) return "late";
-       let sZ = !1;
-       const GZ = (async () => {
-         var GZ;
-         if (null === uZ && await aZ, null === uZ || sZ) return "no_worker";
-         const pZ = ZZ.slice(),
-           yZ = await kZ(uZ, (ZZ => ({
-             type: "levels",
-             id: ZZ,
-             png: pZ,
-             flipY: fZ,
-             bleed: QZ
-           })), [pZ.buffer]);
- ... (12 more removed lines; see GitHub link above)
+   },
+   42433: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => Rh,
+       e: () => Oh,
+       i: () => vh,
+       j: () => kh
+     });
+     var xh = Bh(6322),
+       Vh = Bh(6316);
+ 
+     function kh(hh) {
+       return null !== hh && void 0 !== hh && hh.sunShadow ? "all" : null !== hh && void 0 !== hh && hh.airShadow ? "air" : "none"
```

#### 40. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L347-L354` → after: `L1007-L1010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1007-L1010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L1007-L1010) · [Before (L347-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L347-L354)

```diff
-     function DZ(ZZ, fZ, QZ) {
-       return UZ((fZ => Promise.all([ZZ.top, ZZ.left, ZZ.right].map((ZZ => HZ(fZ, ZZ))))), (aZ => {
-         const {
-           top: sZ,
-           left: GZ,
-           right: pZ,
-           itemType: yZ
-         } = ZZ;
+     function Oh(hh, bh) {
+       if (void 0 === hh.builtIn) return function(hh, bh) {
+         const Bh = hh.filter((hh => (0, xh.p)([hh], bh))),
+           Vh = hh => Bh.some((bh => bh[hh]));
```

#### 41. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L356-L363` → after: `L1012-L1014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1012-L1014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L1012-L1014) · [Before (L356-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L356-L363)

```diff
-           type: "draw",
-           id: aZ,
-           top: (0, rZ.d)(sZ),
-           left: (0, rZ.d)(GZ),
-           right: (0, rZ.d)(pZ),
-           itemType: yZ,
-           size: fZ,
-           outlineWidth: QZ
+           sceneDepth: Vh("sceneDepth"),
+           sunShadow: Vh("sunShadow"),
+           airShadow: Vh("airShadow")
```

#### 42. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L365` → after: `L1016-L1021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1016-L1021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L1016-L1021) · [Before (L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L365)

```diff
-       }))
+       }(hh.variants, bh);
+       return {
+         sceneDepth: (0, Vh.i)(bh) && Vh.c[hh.builtIn].sceneDepth,
+         sunShadow: !1,
+         airShadow: !1
+       }
```

#### 43. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L368-L388` → after: `L1024-L1035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1024-L1035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L1024-L1035) · [Before (L368-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L368-L388)

```diff
-     function YZ(ZZ, fZ, QZ, aZ) {
-       return UZ((QZ => function(ZZ, fZ, QZ) {
-         return tZ(bZ, fZ, (async () => {
-           const {
-             texture: aZ,
-             ...sZ
-           } = await QZ();
-           await iZ(ZZ, await SZ(aZ), (ZZ => ({
-             type: "model",
-             name: fZ,
-             bitmap: ZZ,
-             geometry: sZ
-           })))
-         }))
-       }(QZ, ZZ, fZ)), (fZ => ({
-         type: "drawModel",
- ... (5 more removed lines; see GitHub link above)
+     function vh(hh, bh) {
+       return bh && function(hh) {
+         return Zh.test(hh)
+       }(hh) ? `${hh}_spot` : hh
+     }
+     const Zh = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);
+ 
+     function Rh(hh) {
+       if (void 0 === hh.builtIn) return "compiled";
+       const bh = hh.plantless ? "builtin_plantless" : "builtin",
+         Bh = (0, Vh.h)(hh.builtIn);
+       return 0 === Bh ? bh : `${bh}_levers${Bh}`
```

#### 44. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L391` → after: `L1038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L1038) · [Before (L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L391)

```diff
-   42108: (ZZ, fZ, QZ) => {
+   42001: (hh, bh, Bh) => {
```

#### 45. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L393` → after: `L1040-L1042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1040-L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L1040-L1042) · [Before (L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L393)

```diff
-       d: () => sZ
+       b: () => vh,
+       c: () => kh,
+       e: () => Rh
```

#### 46. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L395-L434` → after: `L1044-L1062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1044-L1062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L1044-L1062) · [Before (L395-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L395-L434)

```diff
-     const aZ = {
-       wait: function(ZZ) {
-         return new Promise((fZ => {
-           setTimeout(fZ, ZZ)
-         }))
-       },
-       stallMs: 2e4
-     };
-     class sZ {
-       constructor(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-           QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aZ;
-         this.url = ZZ, this.options = fZ, this.timing = QZ, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ZZ
-       }
-       ready() {
-         if (null === this.fetched) {
- ... (24 more removed lines; see GitHub link above)
+     var xh = Bh(6);
+     const Vh = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
+ 
+     function kh(hh) {
+       if (hh instanceof WebAssembly.RuntimeError) return !0;
+       const bh = hh instanceof Error ? hh.stack : void 0;
+       return "string" === typeof bh && Vh.test(bh)
+     }
+     const Oh = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
+ 
+     function vh(hh) {
+       var bh;
+       let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(hh instanceof Error) || !Oh.test(hh.message)) return {};
+       if (!("detached" in Bh)) return {
+         arrayBufferDetached: "absent"
+ ... (3 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L436-L469` → after: `L1064-L1077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1064-L1077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/308.js#L1064-L1077) · [Before (L436-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/308.js#L436-L469)

```diff
-       async fetchWhole(ZZ, fZ) {
-         const QZ = new AbortController;
-         let aZ;
-         const sZ = () => {
-             clearTimeout(aZ), aZ = setTimeout((() => {
-               QZ.abort()
-             }), this.timing.stallMs)
-           },
-           GZ = () => {
-             QZ.abort()
-           };
-         fZ.addEventListener("abort", GZ, {
-           once: !0
-         }), sZ();
-         try {
-           var pZ;
- ... (18 more removed lines; see GitHub link above)
+     }
+     const Zh = 500;
+ 
+     function Rh(hh) {
+       let bh = "[object Object]";
+       try {
+         bh = String(hh)
+       } catch {}
+       if ("[object Object]" !== bh) return bh;
+       try {
+         var Bh, xh;
+         return null !== (Bh = null === (xh = JSON.stringify(hh)) || void 0 === xh ? void 0 : xh.slice(0, Zh)) && void 0 !== Bh ? Bh : bh
+       } catch {
+         return bh
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/309.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/309.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868)

#### 1. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/309.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/309.js#L4)

```diff
-   42114: (ZZ, fZ, QZ) => {
+   42019: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/309.js#L6-L10) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/309.js#L6)

```diff
-       rasterNametag: () => pZ
+       ITEM_FILES_WITHOUT_SPRITE: () => vh,
+       ITEM_SPRITES: () => kh,
+       ITEM_SPRITES_WITHOUT_FILE: () => Oh,
+       ITEM_SPRITE_RUNS: () => Vh,
+       MAX_SPRITE_ITEM_ID: () => xh
```

#### 3. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L8-L50` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/309.js#L12-L16) · [Before (L8-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/309.js#L8-L50)

```diff
-     var aZ = QZ(42120),
-       sZ = QZ(42129),
-       GZ = QZ(42205);
-     async function pZ(ZZ) {
-       var fZ;
-       await GZ.l.load();
-       const QZ = {
-           name: ZZ.name,
-           info: null,
-           colour: null !== (fZ = ZZ.nameColour) && void 0 !== fZ ? fZ : "default",
-           ranks: ZZ.ranks,
-           effects: [],
-           health: null,
-           lg: null,
-           hideNameSeed: null,
-           player: !ZZ.isYou && void 0 === ZZ.relation
- ... (27 more removed lines; see GitHub link above)
+     const xh = 14758,
+       Vh = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       kh = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       Oh = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       vh = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/310.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/310.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d)

#### 1. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/310.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/310.js#L4-L6)

```diff
-   44970: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => yZ
+   42061: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       rasterNametag: () => Oh
```

#### 2. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L8-L26` → after: `L8-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/310.js#L8-L33) · [Before (L8-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/310.js#L8-L26)

```diff
-     var aZ = QZ(42589),
-       sZ = QZ(2662),
-       GZ = QZ(5046);
-     const pZ = 1e3;
- 
-     function yZ(ZZ) {
-       let fZ;
-       const QZ = () => {
-           clearTimeout(fZ);
-           const ZZ = (0, GZ.x)(),
-             QZ = (0, aZ.i)(ZZ);
-           null !== QZ && (fZ = setTimeout(yZ, Math.min(QZ - ZZ + pZ, sZ.c)))
-         },
-         yZ = () => {
-           ZZ(), QZ()
-         },
- ... (3 more removed lines; see GitHub link above)
+     var xh = Bh(42065),
+       Vh = Bh(42067),
+       kh = Bh(42162);
+     async function Oh(hh) {
+       var bh;
+       await kh.k.load();
+       const Bh = {
+           name: hh.name,
+           info: null,
+           colour: null !== (bh = hh.nameColour) && void 0 !== bh ? bh : "default",
+           ranks: hh.ranks,
+           effects: [],
+           health: null,
+           cv: null,
+           hideNameSeed: null,
+           player: !hh.isYou && void 0 === hh.relation
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L30-L34` → after: `L37-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L37-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/310.js#L37-L43) · [Before (L30-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/310.js#L30-L34)

```diff
-   44962: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => GZ,
-       g: () => pZ,
-       h: () => sZ
+   42022: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       holdPreviewsLow: () => kh.g,
+       openLiveFigure: () => Lh,
+       pageRenderBackend: () => wh.K,
+       rasterNametag: () => mh.rasterNametag,
+       yoursOnly: () => lh
```

#### 4. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L36-L75` → after: `L45-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L45-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/310.js#L45-L55) · [Before (L36-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/310.js#L36-L75)

```diff
-     var aZ = QZ(42144);
- 
-     function sZ(ZZ) {
-       const fZ = new Map;
-       for (const aZ of ZZ) {
-         var QZ;
-         if (aZ) fZ.set(aZ.currency, (null !== (QZ = fZ.get(aZ.currency)) && void 0 !== QZ ? QZ : 0) + aZ.amount)
-       }
-       return [...fZ].map((ZZ => {
-         let [fZ, QZ] = ZZ;
-         return {
-           currency: fZ,
-           amount: QZ
-         }
-       }))
-     }
- ... (24 more removed lines; see GitHub link above)
+     var xh = Bh(3675),
+       Vh = Bh(39863),
+       kh = Bh(42027),
+       Oh = Bh(42033),
+       vh = Bh(6147),
+       Zh = Bh(6950);
+     var Rh = Bh(42041),
+       nh = Bh(42048);
+     const oh = 16,
+       Wh = 40;
+     let Th = null;
```

#### 5. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L78-L83` → after: `L58-L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L58-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/310.js#L58-L73) · [Before (L78-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/310.js#L78-L83)

```diff
-       const QZ = [ZZ.newLevel, fZ.newLevel].filter((ZZ => null !== ZZ));
-       return {
-         keys: [...ZZ.keys, ...fZ.keys],
-         xp: ZZ.xp + fZ.xp,
-         rewards: sZ([...ZZ.rewards, ...fZ.rewards]),
-         newLevel: 0 === QZ.length ? null : Math.max(...QZ)
+       let {
+         canvas: Bh,
+         x: xh,
+         width: Vh
+       } = hh;
+       if (0 === Vh || 0 === Bh.height) return null;
+       if (Th ??= document.createElement("canvas").getContext("2d", {
+           willReadFrequently: !0
+         }), null === Th) return null;
+       const kh = Th.canvas;
+       kh.height = Math.min(Bh.height, bh), kh.width = Math.max(1, Math.round(Vh * kh.height / Bh.height));
+       const Oh = Th;
+       return Oh.imageSmoothingQuality = "high", Oh.drawImage(Bh, xh, 0, Vh, Bh.height, 0, 0, kh.width, kh.height), {
+         cols: kh.width,
+         rows: kh.height,
+         pixels: Oh.getImageData(0, 0, kh.width, kh.height).data
```

#### 6. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L86-L124` → after: `L76-L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L76-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/310.js#L76-L143) · [Before (L86-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/310.js#L86-L124)

```diff
-   },
-   44931: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => qZ
-     });
-     var aZ = QZ(4768),
-       sZ = QZ(4775),
-       GZ = QZ(42574),
-       pZ = QZ(42606),
-       yZ = QZ(44939),
-       rZ = QZ(39965),
-       NZ = QZ(42589),
-       gZ = QZ(42144),
-       IZ = QZ(44946),
-       CZ = QZ(4761);
-     class KZ {
- ... (23 more removed lines; see GitHub link above)
+     var th = Bh(747),
+       fh = Bh(5248);
+     const Xh = 30,
+       Kh = 1e4;
+     var mh = Bh(42061),
+       wh = Bh(42200);
+     const lh = !1,
+       Ch = (ih = {
+         joinedAt: kh.B,
+         playable: kh.F
+       }, {
+         minGapMs: () => {
+           const hh = ih.joinedAt();
+           return null !== hh && Yh() - hh >= 1500 && !ih.playable() ? 1e3 : 250
+         },
+         now: Yh = () => performance.now()
+ ... (52 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L126-L148` → after: `L145-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L145-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/310.js#L145-L207) · [Before (L126-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/310.js#L126-L148)

```diff
-           return this.isUnclaimed(fZ) && (null === ZZ || (null === (QZ = (0, aZ.i)(fZ)) || void 0 === QZ ? void 0 : QZ.scope) === ZZ)
-         })).sort(((ZZ, fZ) => this.record.unlocks[ZZ] - this.record.unlocks[fZ]))
-       }
-       getClaimableKeys(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         return this.getUnclaimedKeys(fZ).filter((fZ => this.pC.givesClaimAt(fZ, ZZ)))
-       }
-       getCounter(ZZ, fZ) {
-         var QZ;
-         return ZZ === sZ.pb && sZ.G.includes(fZ) ? this.getDerivedCounters()[fZ] : null !== (QZ = this.record.counters[(0, aZ.e)(ZZ, fZ)]) && void 0 !== QZ ? QZ : 0
-       }
-       getDerivedCounters() {
-         const {
-           shown: ZZ
-         } = this.release;
-         let fZ = 0;
- ... (7 more removed lines; see GitHub link above)
+           hh.setCosmetic(Oh, null !== (xh = bh.cosmetics[Oh]) && void 0 !== xh ? xh : (0, fh.c)(Oh))
+         }
+         const Vh = Promise.all(th.y.map((bh => hh.untilDrawn(bh)))).then((() => {
+             var bh;
+             return null === (bh = hh.untilShown) || void 0 === bh ? void 0 : bh.call(hh)
+           })).then((() => !0)),
+           kh = new Promise((hh => {
+             setTimeout((() => {
+               Bh((() => {
+                 hh(!1)
+               }))
+             }), Kh)
+           }));
+         return Promise.race([Vh, kh])
+       }(Th, bh, kh.c))).then((async hh => {
+         if (!mh && Th.isReady() && (ph = hh, await Ih() && hh)) return (0, Rh.f)(Th.dev.canvas(), (() => !mh && Th.isReady()), Zh, Xh, dh(!1))
+ ... (47 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L350-L353` → after: `L212-L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L212-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/310.js#L212-L216) · [Before (L350-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/310.js#L350-L353)

```diff
-   44959: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       AchievementClientState: () => hZ,
-       achievementClientState: () => JZ
+   42033: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => xh,
+       e: () => Vh,
+       g: () => Oh
```

#### 9. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L355-L847` → after: `L218-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L218-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/310.js#L218-L220) · [Before (L355-L847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/310.js#L355-L847)

```diff
-     var aZ = QZ(155),
-       sZ = QZ(23),
-       GZ = QZ(42574),
-       pZ = QZ(43044),
-       yZ = QZ(42606),
-       rZ = QZ(4768),
-       NZ = QZ(44946),
-       gZ = QZ(44944),
-       IZ = QZ(44962),
-       CZ = QZ(44970),
-       KZ = QZ(44931),
-       vZ = QZ(2637),
-       uZ = QZ(1756),
-       qZ = QZ(1764);
-     class zZ {
-       constructor() {
- ... (477 more removed lines; see GitHub link above)
+     const xh = 4e5,
+       Vh = 16e5,
+       kh = 2;
```

#### 10. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L850-L948` → after: `L223-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L223-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/310.js#L223-L225) · [Before (L850-L948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/310.js#L850-L948)

```diff
-       return rZ(ZZ).filter((aZ => {
-         const sZ = ZZ.achievements[aZ].progress;
-         return (null === sZ || void 0 === sZ ? void 0 : sZ.counter) === fZ && sZ.target > QZ
-       }))
-     }
- 
-     function IZ(ZZ) {
-       const fZ = fZ => (0, sZ.g)(ZZ.scope, fZ),
-         QZ = fZ => (0, sZ.g)(ZZ.scope, fZ, "counter");
-       return Object.keys(ZZ.achievements).every(fZ) && Object.keys(ZZ.counters).every(QZ) ? ZZ : {
-         ...ZZ,
-         achievements: (0, aZ.n)(ZZ.achievements, fZ),
-         counters: (0, aZ.n)(ZZ.counters, QZ)
-       }
-     }
-     class CZ {
- ... (83 more removed lines; see GitHub link above)
+       let [Vh, Oh] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [hh, bh], vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xh, Zh = Math.min(Number.isFinite(Bh) && Bh > 0 ? Bh : 1, kh);
+       const Rh = Math.max(0, Vh, hh) * Math.max(0, Oh, bh) * Zh * Zh;
+       return Rh > vh && (Zh *= Math.sqrt(vh / Rh)), [Math.max(1, Math.floor(Math.max(0, hh) * Zh)), Math.max(1, Math.floor(Math.max(0, bh) * Zh))]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/311.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/311.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab)

#### 1. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L4` → after: `L4-L785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L4-L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/311.js#L4-L785) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/311.js#L4)

```diff
-   42213: (ZZ, fZ, QZ) => {
+   44761: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => oh
+     });
+     var xh = Bh(1600),
+       Vh = Bh(1204);
+     const kh = "canvas gave no texture",
+       Oh = 8,
+       vh = 5,
+       Zh = "canvasTextureLines",
+       Rh = /^(game|preview) (missing|back|long) (none|threw|stuck) (\d+) (\d+)$/;
+ 
+     function nh(hh) {
+       try {
+         var bh;
+         const Bh = Number(null !== (bh = sessionStorage.getItem(Zh)) && void 0 !== bh ? bh : 0);
+ ... (766 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L6-L7` → after: `L787-L830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L787-L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/311.js#L787-L830) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/311.js#L6-L7)

```diff
-       return QZ(42221)
-     }
+       return (0, Vh.o)().catch((() => null))
+     }
+ 
+     function Zh(hh, bh, Bh) {
+       return Rh(hh, (async () => {
+         var hh;
+         const Bh = await vh(),
+           xh = null === Bh ? null : bh(Bh),
+           Vh = null !== (hh = null === xh || void 0 === xh ? void 0 : xh.slice(xh.lastIndexOf("/") + 1)) && void 0 !== hh ? hh : null;
+         return "Player_Atlas" === Vh ? null : Vh
+       }), Bh)
+     }
+     async function Rh(hh, bh, Bh) {
+       if (null !== hh) {
+         const Bh = await bh(),
+           xh = null === Bh ? null : hh.textureUrl(Bh);
+ ... (28 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L10-L15` → after: `L833-L875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L833-L875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/311.js#L833-L875) · [Before (L10-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/311.js#L10-L15)

```diff
-       return QZ(42230)
-     }
- 
-     function GZ(ZZ) {
-       return ["pl", "ru", "tr", "uk", "vi"].includes(ZZ)
-     }
+       Zh((() => {
+         window.location.reload()
+       }))
+     }
+ 
+     function kh() {
+       return new Promise((() => {}))
+     }
+ 
+     function Oh(hh) {
+       Zh((() => {
+         window.location.replace(hh(window.location.href))
+       }))
+     }
+ 
+     function vh(hh) {
+ ... (27 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L19-L26` → after: `L882-L1064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L882-L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/311.js#L882-L1064) · [Before (L19-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/311.js#L19-L26)

```diff
-       h: () => sZ
-     })
-   },
-   42221: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
-   },
-   42230: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+       j: () => Jh,
+       l: () => Qh,
+       n: () => lh,
+       q: () => ih,
+       s: () => wh,
+       t: () => ah,
+       w: () => Lh
+     });
+     var xh = Bh(7639);
+     const Vh = 30,
+       kh = 4,
+       Oh = 10,
+       vh = 5,
+       Zh = 3;
+     let Rh = 0,
+       nh = [],
+ ... (167 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/312.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/312.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986)

#### 1. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4-L918` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L4) · [Before (L4-L918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L4-L918)

```diff
-   42259: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => aZ,
-       d: () => sZ
-     });
-     const aZ = "renderer",
-       sZ = "bloxdRenderer"
-   },
-   42254: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => nQ,
-       f: () => hf,
-       h: () => Nf,
-       l: () => AQ,
-       n: () => Lf,
-       o: () => Vf,
- ... (899 more removed lines; see GitHub link above)
+   44696: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L920-L951` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L6) · [Before (L920-L951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L920-L951)

```diff
-       let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !KQ(),
-         QZ = arguments.length > 2 ? arguments[2] : void 0;
-       return fZ ? function(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yZ.e,
-           QZ = arguments.length > 2 ? arguments[2] : void 0;
-         try {
-           const aZ = "start_failed" === ZZ || "pipeline_failed" === ZZ,
-             sZ = (0, ff.f)(ZZ, QZ),
-             GZ = fZ.turnOffWebGpuAfterDeviceLoss(aZ ? "visible" : (0, hZ.l)((0, qZ.j)()), aZ, sZ);
-           return Yf && (0, NZ.r)("webgpuLoss"), fZ.isWebGpuOffAfterLoss() && "webgpu" === Hf(zZ.j.getItem(IZ.d)) && zZ.j.removeItem(IZ.d), (0, rZ.l)("webgpuloss") && (0, gZ.d)((fZ => {
-             var QZ;
-             fZ.noteWebGpuLoss(GZ ? ZZ : `${ZZ}, which storage didn't keep`, null !== (QZ = sZ.message) && void 0 !== QZ ? QZ : null)
-           })), GZ
-         } catch {
-           return !1
-         }
- ... (16 more removed lines; see GitHub link above)
+       return `hidden ${hh.changes} changes, ${Math.round(hh.hiddenMs)} ms`
```

#### 3. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1109-L1110` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L10) · [Before (L1109-L1110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1109-L1110)

```diff
-       h: () => sZ,
-       j: () => GZ
+       i: () => xh
```

#### 4. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1122-L1132` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L13-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L13-L14) · [Before (L1122-L1132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1122-L1132)

```diff
-       constructor(ZZ) {
-         var fZ, QZ;
-         this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = ZZ => {
-           var fZ;
-           ZZ.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (fZ = this.wake) || void 0 === fZ || fZ.call(this)
-         }, this.onRestored = () => {
-           var ZZ;
-           this.restoredSeen = !0, null === (ZZ = this.wake) || void 0 === ZZ || ZZ.call(this)
-         };
-         const aZ = ZZ;
-         this.target = "function" === typeof(null === aZ || void 0 === aZ ? void 0 : aZ.addEventListener) && "function" === typeof aZ.removeEventListener ? aZ : null, null === (fZ = this.target) || void 0 === fZ || fZ.addEventListener("webglcontextlost", this.onLost), null === (QZ … [truncated]
+       constructor() {
+         this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
```

#### 5. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1134-L1150` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L16-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L16-L17) · [Before (L1134-L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1134-L1150)

```diff
-       waitForRestore() {
-         if (null === this.target) return Promise.resolve("no_loss_event");
-         const ZZ = Date.now();
-         return new Promise((fZ => {
-           let QZ = null;
-           const sZ = ZZ => {
-               this.wake = null, null !== QZ && clearTimeout(QZ), fZ(ZZ)
-             },
-             GZ = () => {
-               if (this.restoredSeen) return void sZ("restored");
-               null !== QZ && clearTimeout(QZ);
-               const fZ = Date.now() - ZZ,
-                 pZ = this.lossSeen ? aZ : 1e3;
-               fZ >= pZ ? sZ(this.lossSeen ? "not_restored" : "no_loss_event") : QZ = setTimeout(GZ, pZ - fZ)
-             };
-           this.wake = GZ, GZ()
- ... (1 more removed lines; see GitHub link above)
+       changed(hh) {
+         this.changes++, document.hidden ? this.hiddenSinceMs = hh : this.hiddenSinceMs >= 0 && (this.hiddenMs += hh - this.hiddenSinceMs, this.hiddenSinceMs = -1)
```

#### 6. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1152-L1154` → after: `L19-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L19-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L19-L23) · [Before (L1152-L1154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1152-L1154)

```diff
-       stop() {
-         var ZZ, fZ;
-         this.wake = null, null === (ZZ = this.target) || void 0 === ZZ || ZZ.removeEventListener("webglcontextlost", this.onLost), null === (fZ = this.target) || void 0 === fZ || fZ.removeEventListener("webglcontextrestored", this.onRestored)
+       totals(hh) {
+         return {
+           changes: this.changes,
+           hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? hh - this.hiddenSinceMs : 0)
+         }
```

#### 7. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1157-L1218` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L26-L27) · [Before (L1157-L1218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1157-L1218)

```diff
-   },
-   42316: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => rZ,
-       g: () => gZ,
-       h: () => NZ
-     });
-     var aZ = QZ(1631),
-       sZ = QZ(1018);
-     const GZ = "wasmNoContextWaited",
-       pZ = "wasmNoContextBlockedAt",
-       yZ = sZ.c + 1e4;
- 
-     function rZ(ZZ, fZ) {
-       return ZZ && (0, aZ.f)(pZ, fZ, aZ.c), (0, aZ.f)(GZ, fZ, aZ.c) ? "full" : ZZ && NZ(fZ) > 0 ? "blockLeft" : null
-     }
- ... (46 more removed lines; see GitHub link above)
+   },
+   44698: (hh, bh, Bh) => {
```

#### 8. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1220-L1226` → after: `L29-L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L29-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L29-L62) · [Before (L1220-L1226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1220-L1226)

```diff
-       var fZ;
-       const QZ = (0, sZ.pageOperatingSystem)();
-       return null !== (fZ = function(ZZ, fZ, QZ) {
-         return "android" !== fZ || QZ || "webgl" !== ZZ ? void 0 : GZ
-       }(ZZ, QZ, (0, sZ.isMobileApp)())) && void 0 !== fZ ? fZ : function(ZZ, fZ, QZ) {
-         return "windows" !== fZ || "webgl" !== ZZ && "webgpu" !== ZZ || "capped" !== QZ ? void 0 : pZ
-       }(ZZ, QZ, aZ.c.cpu_warm_links_v1)
+       return "string" === typeof hh ? hh : hh.key
+     }
+     Bh.d(bh, {
+       c: () => Vh,
+       g: () => xh
+     });
+     class Vh {
+       constructor(hh, bh) {
+         this.layout = bh, this.layers = new Map;
+         const Bh = hh.split("\n"),
+           xh = bh.imagesPerAtlas.reduce(((hh, bh) => hh + bh), 0);
+         Bh.length === xh && bh.blockAtlasUrls.length === bh.imagesPerAtlas.length ? Bh.forEach(((hh, bh) => {
+           this.layers.set(hh, bh)
+         })) : console.warn(`[blockIcon] icons draw from texture files: ${Bh.length} texture names for the built atlas's ${xh} layers`)
+       }
+       cell(hh, bh) {
+ ... (18 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1229` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L65) · [Before (L1229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1229)

```diff
-   42249: (ZZ, fZ, QZ) => {
+   44703: (hh, bh, Bh) => {
```

#### 10. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1234-L1237` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R70) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L70-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L70-L71) · [Before (L1234-L1237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1234-L1237)

```diff
-       h: () => jZ,
-       j: () => qf,
-       l: () => Cf,
-       n: () => wZ,
+       i: () => oh,
+       k: () => Zh,
```

#### 11. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1239-L1253` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L73) · [Before (L1239-L1253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1239-L1253)

```diff
-       q: () => lZ,
-       u: () => sf,
-       x: () => pf,
-       z: () => Af,
-       A: () => bf,
-       C: () => If,
-       F: () => Qf,
-       H: () => Nf,
-       I: () => Sf,
-       L: () => Wf,
-       P: () => gf,
-       R: () => zf,
-       T: () => Kf,
-       U: () => yf,
-       W: () => Lf
+       r: () => vh
```

#### 12. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1255-L1323` → after: `L75-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L75-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L75-L88) · [Before (L1255-L1323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1255-L1323)

```diff
-     var aZ = QZ(155),
-       sZ = QZ(20),
-       GZ = QZ(6982),
-       pZ = QZ(116),
-       yZ = QZ(796),
-       rZ = QZ(6311),
-       NZ = QZ(2475),
-       gZ = QZ(1024),
-       IZ = QZ(1018),
-       CZ = QZ(34),
-       KZ = QZ(2466),
-       vZ = QZ(1003),
-       uZ = QZ(42254),
-       qZ = QZ(42310),
-       zZ = QZ(42316),
-       hZ = QZ(42282),
- ... (53 more removed lines; see GitHub link above)
+     var xh = Bh(2275),
+       Vh = Bh(23);
+     const kh = {
+       pageDraws: 0,
+       modelPageDraws: 0,
+       textureMs: 0,
+       rasterMs: 0,
+       encodeMs: 0,
+       modelMs: 0,
+       maxMs: 0,
+       workerDraws: 0,
+       workerAskedMs: -1,
+       workerStartedMs: -1
+     };
```

#### 13. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1326-L1346` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L91) · [Before (L1326-L1346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1326-L1346)

```diff
-       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           ...(0, uZ.n)(),
-           override: () => (0, uZ.Z)(!1)
-         },
-         fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PZ;
-       try {
-         const QZ = fZ();
-         if (null === QZ) return !1;
-         const aZ = (0, uZ.Vb)(ZZ);
-         if (!("gpu" in aZ) || aZ.heldBack && (!ZZ.windows() || !(0, uZ.x)(QZ.family))) return !1;
-         if ("windows" === QZ.os && "qualcomm" === QZ.vendor && void 0 === (0, uZ.o)(ZZ, aZ)) return !1;
-         const sZ = "windows" === QZ.os && "intel_gen9" === QZ.family,
-           GZ = {
-             intelGen9: sZ,
-             webGlArm: sZ ? null : (0, uZ.w)(QZ.gpuClass, QZ.family, tZ.siteUsed),
-             webGlDefaultFamily: (0, uZ.Qb)(QZ.os, QZ.family)
- ... (5 more removed lines; see GitHub link above)
+       return (0, xh.m)("frame")
```

#### 14. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1353-L1365` → after: `L95-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L95-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L95-L101) · [Before (L1353-L1365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1353-L1365)

```diff
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
-       switch (ZZ) {
-         case "override":
-           return `override:${null!==fZ&&void 0!==fZ?fZ:"unknown"}`;
-         case "setting":
-           return `setting:${(0,DZ.l)(!1,QZ)}`;
-         case "claim":
-           return "claim:diag";
-         case "pack":
-         case "default":
-           return ZZ;
-         default:
-           return ZZ
+       if (!Oh()) return bh();
+       const Bh = performance.now();
+       try {
+         return bh()
+       } finally {
+         const bh = performance.now() - Bh;
+         kh[hh] += bh, kh.maxMs = Math.max(kh.maxMs, bh)
```

#### 15. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1375` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L106) · [Before (L1375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1375)

```diff
-       mZ = ZZ
+       Oh() && (hh ? kh.modelPageDraws++ : kh.pageDraws++)
```

#### 16. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1380` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L110) · [Before (L1380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1380)

```diff
-       xZ = !0
+       Oh() && kh.workerDraws++
```

#### 17. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1384` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L114) · [Before (L1384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1384)

```diff
-       return xZ
+       Oh() && kh.workerAskedMs < 0 && (kh.workerAskedMs = performance.now())
```

#### 18. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1389` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L118) · [Before (L1389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1389)

```diff
-       BZ = !0
+       Oh() && kh.workerStartedMs < 0 && (kh.workerStartedMs = performance.now())
```

#### 19. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1397` → after: `L127-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L127-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L127-L129) · [Before (L1397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1397)

```diff
-       return mZ
+       return {
+         ...kh
+       }
```

#### 20. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1400-L1407` → after: `L174-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L174-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L174-L188) · [Before (L1400-L1407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1400-L1407)

```diff
- 
-     function sf(ZZ) {
-       af = ZZ, (0, gZ.e)(ZZ), KZ.b.noteOpened()
-     }
-     const Gf = "wasmClientRenderLost";
- 
-     function pf() {
-       CZ.m.setItem(Gf, !0)
+     const Qh = new Map,
+       Lh = new Map,
+       ph = new Map,
+       dh = new Map;
+ 
+     function Ih(hh) {
+       const bh = new Promise(((bh, Bh) => {
+         const xh = new Image;
+         xh.crossOrigin = "anonymous", xh.fetchPriority = "high", xh.onload = () => {
+           bh(xh)
+         }, xh.onerror = () => {
+           Bh(new Error(`A block icon's texture did not load: ${hh.slice(0,100)}`))
+         }, xh.src = hh
+       }));
+       return (0, Zh.d)(bh)
```

#### 21. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1410-L1411` → after: `L191-L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L191-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L191-L200) · [Before (L1410-L1411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1410-L1411)

```diff
-     function yf() {
-       return !0 === CZ.m.getItem(Gf)
+     function Jh(hh) {
+       let bh = dh.get(hh);
+       if (void 0 === bh) {
+         bh = (0, vh.k)(Ih(hh), Hh, "the block atlas sheet timed out"), dh.set(hh, bh);
+         const Bh = () => {
+           dh.delete(hh)
+         };
+         bh.then(Bh, Bh)
+       }
+       return bh
```

#### 22. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1414-L1415` → after: `L203-L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L203-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L203-L210) · [Before (L1414-L1415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1414-L1415)

```diff
-     function rf() {
-       af = null
+     function Sh(hh) {
+       var bh, Bh;
+       mh || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${hh}`), mh = !0, null === (bh = th) || void 0 === bh || bh.terminate(), th = null, fh = null, Qh.clear(), ph.clear(), Lh.clear();
+       for (const {
+           answer: xh
+         }
+         of ih.values()) xh(null);
+       ih.clear(), null === (Bh = Yh) || void 0 === Bh || Bh()
```

#### 23. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1419` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L214) · [Before (L1419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1419)

```diff
-       return af
+       return null !== fh
```

#### 24. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1423-L1424` → after: `L218-L222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L218-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L218-L222) · [Before (L1423-L1424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1423-L1424)

```diff
-       if (null === TZ) {
-         CZ.j.removeItem("wasmLastPick"), CZ.j.removeItem("wasmGuessVerdict");
+       return (0, nh.g)(), Xh ??= async function() {
+         if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
+         if ("page" === xh.d.ios_icon_worker_v1 && (0, Vh.isWebKit)()) return;
+         const hh = performance.now();
+         lh = hh;
```

#### 25. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1426-L1436` → after: `L224-L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L224-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L224-L234) · [Before (L1426-L1436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1426-L1436)

```diff
-           localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
-         } catch {}(0, gZ.m)(), TZ = (0, vZ.m)().then((() => (0, uZ.S)(MZ.f))).then((ZZ => (KZ.b.notePick(ZZ, (0, pZ.pageOperatingSystem)()), function(ZZ) {
-           if (null !== ZZ && !("missing" in ZZ) && "not_requested" === ZZ.reason) try {
-             (0, VZ.g)({
-               id: "device.webgpu_not_requested",
-               value: YZ(ZZ.source, (0, uZ.X)())
-             })
-           } catch (fZ) {
-             console.error("Failed to report device.webgpu_not_requested", fZ)
-           }
-         }(ZZ), QZ.e(353).then((() => QZ(45787))).then((ZZ => {
+           th = await async function() {
+             return await kh.ready(), kh.start()
+           }()
+         } catch (Rh) {
+           return void Sh(`did not start (${String(Rh)})`)
+         }
+         let bh = () => {};
+         const Bh = new Promise((hh => {
+           bh = hh
+         }));
+         th.onmessage = Bh => {
```

#### 26. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1438` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L236) · [Before (L1438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1438)

```diff
-             scheduleWebGpuOffReset: fZ
+             data: xh
```

#### 27. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1440-L1445` → after: `L238-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L238-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L238-L252) · [Before (L1440-L1445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1440-L1445)

```diff
-           fZ()
-         }), (ZZ => {
-           console.warn("The WebGPU setting's off reset didn't load", ZZ)
-         })), null === ZZ || (0, uZ.D)(ZZ) && (0, uZ.F)(ZZ) || (0, zZ.g)(), null === ZZ || (0, uZ.D)(ZZ) || (RZ = XZ.d[ZZ.backend], sZ.e.followGameGpu("webgpu" === ZZ.backend ? ZZ.adapter : null), "webgpu" === ZZ.backend && (0, kZ.f)()), ZZ)))
-       }
-       return TZ
+           if ("started" === xh.type) fh = th, Ch = performance.now() - hh, (0, nh.i)(), bh();
+           else if ("failed" === xh.type) Sh(`failed a draw (${xh.message})`);
+           else {
+             var Vh;
+             const hh = ih.get(xh.id);
+             hh && (hh.icon && ((0, Oh.g)(xh.id), (0, nh.o)()), hh.answer(xh), ih.delete(xh.id)), null === (Vh = Yh) || void 0 === Vh || Vh()
+           }
+         }, th.onerror = hh => {
+           hh.preventDefault(), Sh(`stopped (${hh.message||"its script did not load or run"})`), bh()
+         };
+         const Zh = `did not start in ${Wh/1e3} s`;
+         await (0, vh.k)(Bh, Wh, Zh).catch((() => {
+           Sh(Zh)
+         }))
+       }(), Xh
```

#### 28. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1449-L1460` → after: `L256-L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L256-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L256-L268) · [Before (L1449-L1460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1449-L1460)

```diff
-       return RZ
-     }
- 
-     function Cf(ZZ) {
-       return ZZ ? ZZ.load() : Promise.resolve().then((function() {
-         var ZZ = new Error("Cannot find module '@bloxd/wasm/client'");
-         throw ZZ.code = "MODULE_NOT_FOUND", ZZ
-       })).then((ZZ => ZZ.bloxdWasmClient))
-     }
- 
-     function Kf(ZZ) {
-       CZ.j.setItem(FZ, ZZ)
+       return mh ? {
+         worker: "stopped",
+         workerStartMs: Ch
+       } : null !== fh ? {
+         worker: "started",
+         workerStartMs: Ch
+       } : null !== lh ? {
+         worker: "starting",
+         workerStartMs: performance.now() - lh
+       } : {
+         worker: "none",
+         workerStartMs: Ch
+       }
```

#### 29. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1464` → after: `L272-L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L272-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L272-L281) · [Before (L1464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1464)

```diff
-       return null !== CZ.j.getItem(FZ)
+       if (null !== Yh || 0 === ih.size) return;
+       const hh = new Promise((hh => {
+           Yh = hh
+         })),
+         bh = `did not answer in ${oh/1e3} s`;
+       (0, vh.k)(hh, oh, bh).then((() => {
+         Yh = null, Fh()
+       }), (() => {
+         Yh = null, Sh(bh)
+       }))
```

#### 30. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1468-L1490` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L285-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L285-L286) · [Before (L1468-L1490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1468-L1490)

```diff
-       const QZ = CZ.j.getItem(FZ);
-       return null === QZ ? function(ZZ) {
-         if (!1 === (0, yZ.v)()) return "webgl1";
-         if (void 0 !== (0, aZ.e)(ZZ, "webgpu") && UZ()) return "webgpu";
-         return function() {
-           try {
-             return (0, uZ.Rb)((0, pZ.getOperatingSystem)(), yZ.n)
-           } catch (ZZ) {
-             return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", ZZ), !1
-           }
-         }() ? "webgl1" : "webgl"
-       }(ZZ) : "none" === QZ ? null : "string" === typeof QZ && void 0 !== (0, aZ.e)(ZZ, QZ) ? QZ : (fZ && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(QZ)}, is none of this client's: guessing WebGL2's`), "webgl")
-     }
-     async function qf() {
-       if (null === MZ.f) return Cf(null);
-       const ZZ = uf(MZ.f, !0);
- ... (7 more removed lines; see GitHub link above)
+       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+       hh.postMessage(bh, Bh)
```

#### 31. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1497-L1526` → after: `L289-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L289-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L289-L293) · [Before (L1497-L1526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1497-L1526)

```diff
-     function bf() {
-       return hf ??= gf().then((async ZZ => {
-         const fZ = null !== ZZ && !(0, uZ.D)(ZZ),
-           QZ = fZ ? LZ(ZZ) : void 0,
-           aZ = fZ && (0, NZ.b)(),
-           sZ = {
-             indirectHangs: fZ && await (0, uZ.hb)(ZZ, window.location.search),
-             storagePullBreaks: fZ && (0, uZ.Bb)(ZZ, window.location.search),
-             firstInstanceBreaks: fZ && (0, uZ.gb)(ZZ, window.location.search),
-             splitPassBreaks: fZ && (0, uZ.Ab)(ZZ, window.location.search),
-             earlySky: fZ && (0, uZ.cb)(ZZ, window.location.search),
-             instancedTerrain: fZ ? (0, uZ.kb)(ZZ, window.location.search) : null,
-             cellLight: fZ && await (0, GZ.i)("cellLight"),
-             framesAhead: (0, uZ.s)(window.location.search, fZ ? ZZ : null),
-             webGpuRestores: !fZ || (0, uZ.Fb)(ZZ, (0, oZ.d)()),
-             bufferCopiesCrash: fZ && (0, uZ._)(ZZ, window.location.search),
- ... (14 more removed lines; see GitHub link above)
+     function qh(hh, bh, Bh) {
+       let xh = hh.get(bh);
+       return void 0 === xh && (xh = Bh(), xh.catch((() => {
+         hh.get(bh) === xh && hh.delete(bh)
+       })), hh.set(bh, xh)), xh
```

#### 32. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1528-L1530` → after: `L295-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L295-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L295-L301) · [Before (L1528-L1530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1528-L1530)

```diff
- 
-     function Af() {
-       return of
+     async function zh(hh, bh, Bh) {
+       try {
+         const xh = await createImageBitmap(bh);
+         sh(hh, Bh(xh), [xh])
+       } catch (xh) {
+         Sh(`could not take an image (${String(xh)})`)
+       }
```

#### 33. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1533-L1534` → after: `L304-L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L304-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L304-L336) · [Before (L1533-L1534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1533-L1534)

```diff
-     function Wf() {
-       return nf
+     function ch(hh, bh) {
+       const Bh = (0, Rh.g)(bh);
+       return qh(Qh, Bh, (async () => {
+         if ("string" !== typeof bh) try {
+           return void await
+           function(hh, bh) {
+             let {
+               sheetUrl: Bh,
+               key: xh,
+               top: Vh,
+               size: kh
+             } = bh, Oh = ph.get(Bh);
+             if (void 0 === Oh) {
+               const bh = [];
+               Oh = {
+                 cells: bh,
+ ... (17 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1536-L1538` → after: `L338-L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L338-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L338-L348) · [Before (L1536-L1538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1536-L1538)

```diff
- 
-     function Sf() {
-       return Jf
+     async function Dh(hh, bh, Bh) {
+       try {
+         const xh = await createImageBitmap(await Jh(bh));
+         sh(hh, {
+           type: "sheet",
+           bitmap: xh,
+           cells: Bh
+         }, [xh])
+       } finally {
+         ph.delete(bh)
+       }
```

#### 35. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1540-L1542` → after: `L350-L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L350-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L350-L356) · [Before (L1540-L1542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1540-L1542)

```diff
-     async function Lf() {
-       const ZZ = null === TZ ? null : await TZ;
-       return null !== ZZ && (0, uZ.D)(ZZ) && (TZ = null, hf = null, of = null, nf = null), gf()
+     async function jh(hh, bh) {
+       Nh();
+       const Bh = fh;
+       if (null === Bh) return null;
+       if (await hh(Bh), fh !== Bh) return null;
+       const xh = await eh(Bh, bh);
+       return "drawn" === (null === xh || void 0 === xh ? void 0 : xh.type) ? xh.url : null
```

#### 36. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1553-L1556` → after: `L359-L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L359-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L359-L367) · [Before (L1553-L1556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1553-L1556)

```diff
-     function GZ(ZZ, fZ) {
-       if ("webgl" !== ZZ) return;
-       const QZ = new URLSearchParams(fZ).get(sZ);
-       return "first" === QZ || "last" !== QZ && null
+     function eh(hh, bh, Bh) {
+       const xh = ++wh;
+       return new Promise((Vh => {
+         const kh = bh(xh);
+         ih.set(xh, {
+           icon: "draw" === kh.type || "drawModel" === kh.type,
+           answer: Vh
+         }), sh(hh, kh, Bh), Fh()
+       }))
```

#### 37. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1558-L1562` → after: `L369-L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L369-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L369-L396) · [Before (L1558-L1562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1558-L1562)

```diff
-     const pZ = new WeakSet;
- 
-     function yZ(ZZ, fZ) {
-       var QZ, sZ;
-       let GZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (QZ = null === (sZ = globalThis.navigator) || void 0 === sZ ? void 0 : sZ.userAgent) && void 0 !== QZ ? QZ : "";
+     async function Gh(hh, bh, Bh) {
+       let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+       const Vh = Nh();
+       if (mh) return "no_worker";
+       if (Kh > 0) return "late";
+       let kh = !1;
+       const Zh = (async () => {
+         var vh;
+         if (null === fh && await Vh, null === fh || kh) return "no_worker";
+         const Zh = hh.slice();
+         if ((0, Oh.h)(), null !== xh) {
+           const hh = [...ih.values()].filter((hh => {
+             let {
+               icon: bh
+             } = hh;
+             return bh
+ ... (12 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1564-L1578` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L398) · [Before (L1564-L1578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1564-L1578)

```diff
-         !1 === fZ || pZ.has(ZZ) || (pZ.add(ZZ), ZZ.addEventListener("webglcontextrestored", (() => {
-           yZ(ZZ, fZ, GZ)
-         })));
-         const QZ = ZZ.getContext("webgl2");
-         if (null === QZ || QZ.isContextLost()) return !1;
-         if (!(null !== fZ && void 0 !== fZ ? fZ : function(ZZ, fZ) {
-             var QZ, sZ;
-             const GZ = ZZ.getExtension("WEBGL_debug_renderer_info");
-             if (null === GZ) return !1;
-             return function(ZZ, fZ, QZ) {
-               return QZ.includes("Windows") && "adreno_6" === (0, aZ.l)(ZZ, fZ)
-             }(String(null !== (QZ = ZZ.getParameter(GZ.UNMASKED_VENDOR_WEBGL)) && void 0 !== QZ ? QZ : ""), String(null !== (sZ = ZZ.getParameter(GZ.UNMASKED_RENDERER_WEBGL)) && void 0 !== sZ ? sZ : ""), fZ)
-           }(QZ, GZ))) return !1;
-         const sZ = QZ.getExtension("WEBGL_provoking_vertex");
-         return null !== sZ && (sZ.provokingVertexWEBGL(sZ.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
+         return await (0, vh.k)(Zh, Th, `no levels in ${Th/1e3} s`)
```

#### 39. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1580` → after: `L400-L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L400-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L400-L405) · [Before (L1580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1580)

```diff
-         return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", rZ), !1
+         if (!(Rh instanceof vh.f)) throw null === xh || void 0 === xh || xh.markUnsent(), Rh;
+         kh = !0, Kh++;
+         const hh = () => {
+           Kh--
+         };
+         return Zh.then(hh, hh), "late"
```

#### 40. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1584` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L453) · [Before (L1584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1584)

```diff
-   42302: (ZZ, fZ, QZ) => {
+   44694: (hh, bh, Bh) => {
```

#### 41. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1586-L1588` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L455-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L455-L456) · [Before (L1586-L1588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1586-L1588)

```diff
-       c: () => NZ,
-       e: () => yZ,
-       f: () => gZ,
+       d: () => Th,
+       g: () => nh,
```

#### 42. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1591-L1593` → after: `L459-L463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L459-L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L459-L463) · [Before (L1591-L1593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1591-L1593)

```diff
-     var aZ = QZ(1030),
-       sZ = QZ(1043);
-     let GZ;
+     var xh = Bh(1681),
+       Vh = Bh(44696);
+     const kh = -1,
+       Oh = new Set;
+     let vh = null;
```

#### 43. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1596-L1598` → after: `L466-L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L466-L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L466-L470) · [Before (L1596-L1598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1596-L1598)

```diff
-       var fZ;
-       const QZ = GZ;
-       return GZ = void 0, null !== (fZ = rZ(ZZ)) && void 0 !== fZ ? fZ : QZ
+       let {
+         startTime: bh,
+         duration: Bh
+       } = hh;
+       for (const xh of Oh) xh.addLongTask(bh, bh + Bh)
```

#### 44. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1601-L1608` → after: `L473-L474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L473-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L473-L474) · [Before (L1601-L1608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1601-L1608)

```diff
-     function yZ(ZZ) {
-       let fZ;
-       try {
-         fZ = rZ(ZZ), void 0 !== fZ && (GZ = fZ, (0, sZ.g)((0, aZ.r)(fZ.reason, fZ.message)))
-       } catch (QZ) {
-         console.warn("Couldn't keep the WebGPU loss's cause", QZ)
-       }
-       return fZ
+     function Rh() {
+       for (const hh of Oh) hh.noteVisibility()
```

#### 45. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1612-L1617` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L478) · [Before (L1612-L1617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1612-L1617)

```diff
-       var fZ;
-       const QZ = null === ZZ || void 0 === ZZ || null === (fZ = ZZ.bR) || void 0 === fZ ? void 0 : fZ.call(ZZ),
-         aZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.JR();
-       if (void 0 === aZ) return;
-       const sZ = new Error(aZ);
-       return void 0 !== QZ && (sZ.reason = QZ), sZ
+       for (const bh of Oh) bh.addIconAnswered(hh)
```

#### 46. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1620-L1621` → after: `L481-L482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L481-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L481-L482) · [Before (L1620-L1621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1620-L1621)

```diff
-     function NZ(ZZ) {
-       return ZZ instanceof Error ? ZZ : void 0
+     function oh() {
+       for (const hh of Oh) hh.addPictureSent()
```

#### 47. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1624-L1625` → after: `L485-L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L485-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L485-L567) · [Before (L1624-L1625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1624-L1625)

```diff
-     function gZ(ZZ, fZ) {
-       return "lost" !== ZZ && "frames_refused" !== ZZ ? {} : (0, aZ.r)("frames_refused" === ZZ ? ZZ : null === fZ || void 0 === fZ ? void 0 : fZ.reason, null === fZ || void 0 === fZ ? void 0 : fZ.message)
+     function Wh() {
+       var hh;
+       Oh.clear(), document.removeEventListener("visibilitychange", Rh), null === (hh = vh) || void 0 === hh || hh.disconnect(), vh = null
+     }
+     class Th {
+       constructor() {
+         this.hidden = new Vh.e, this.askedMs = performance.now(), this.stallMs = 0, this.sent = null, 0 === Oh.size && (document.addEventListener("visibilitychange", Rh), vh = (0, xh.e)("longtask", Zh)), Oh.add(this)
+       }
+       markSent(hh, bh, Bh) {
+         this.sent = {
+           atMs: performance.now(),
+           lastId: hh,
+           iconsAhead: bh,
+           iconsAheadLeft: bh,
+           iconsAheadMs: kh,
+           iconsDrawn: 0,
+ ... (67 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1628` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L570) · [Before (L1628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1628)

```diff
-   42356: (ZZ, fZ, QZ) => {
+   42054: (hh, bh, Bh) => {
```

#### 49. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1630-L1631` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L572) · [Before (L1630-L1631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1630-L1631)

```diff
-       b: () => pZ,
-       f: () => GZ
+       b: () => Vh
```

#### 50. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1636-L1657` → after: `L575-L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L575-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L575-L578) · [Before (L1636-L1657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1636-L1657)

```diff
-         webgpu: async () => (function() {
-           let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
-           if (void 0 === ZZ || sZ.has(ZZ.prototype)) return;
-           sZ.add(ZZ.prototype);
-           const fZ = ZZ.prototype.requestDevice;
-           ZZ.prototype.requestDevice = function(ZZ) {
-             var QZ;
-             const sZ = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.requiredLimits) && void 0 !== QZ ? QZ : {},
-               GZ = Object.keys(sZ).filter((ZZ => !(ZZ in this.limits)));
-             if (0 === GZ.length) return fZ.call(this, ZZ);
-             const pZ = Object.fromEntries(Object.entries(sZ).filter((ZZ => {
-               let [fZ] = ZZ;
-               return fZ in this.limits
-             })));
-             return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${GZ.join(", ")}`), (0, aZ.reportDroppedRequiredLimits)(GZ), fZ.call(this, {
-               ...ZZ,
- ... (6 more removed lines; see GitHub link above)
+       wait: function(hh) {
+         return new Promise((bh => {
+           setTimeout(bh, hh)
+         }))
```

#### 51. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1659-L1673` → after: `L580-L628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L580-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L580-L628) · [Before (L1659-L1673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1659-L1673)

```diff
-       pZ = async () => (await QZ.e(4).then((() => QZ(45848)))).compileAnimationPackInWasm
-   },
-   42347: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => NZ
-     });
-     var aZ = QZ(965),
-       sZ = QZ(116),
-       GZ = QZ(796);
-     const pZ = new Set(["android", "ios"]);
-     let yZ = null;
- 
-     function rZ() {
-       return yZ ??= function() {
-         let ZZ = null;
+       stallMs: 2e4
+     };
+     class Vh {
+       constructor(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+           Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xh;
+         this.url = hh, this.options = bh, this.timing = Bh, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = hh
+       }
+       ready() {
+         if (null === this.fetched) {
+           const hh = new AbortController;
+           this.fetchAbort = hh, this.fetched = this.fetchWithRetries(hh.signal).then((bh => (this.fetchAbort === hh && (this.fetchAbort = null), bh)))
+         }
+         return this.fetched
+       }
+       cancel() {
+ ... (33 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1675-L1684` → after: `L630-L643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L630-L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L630-L643) · [Before (L1675-L1684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1675-L1684)

```diff
-           var fZ, QZ, sZ;
-           const pZ = document.createElement("canvas"),
-             yZ = {
-               powerPreference: GZ.d
-             };
-           if (ZZ = null !== (fZ = pZ.getContext("webgl2", yZ)) && void 0 !== fZ ? fZ : pZ.getContext("webgl", yZ), !ZZ) return null;
-           const rZ = ZZ.getExtension("WEBGL_debug_renderer_info");
-           if (!rZ) return "unknown";
-           const NZ = String(null !== (QZ = ZZ.getParameter(rZ.UNMASKED_RENDERER_WEBGL)) && void 0 !== QZ ? QZ : "");
-           return "" === NZ ? "unknown" : (0, aZ.l)(String(null !== (sZ = ZZ.getParameter(rZ.UNMASKED_VENDOR_WEBGL)) && void 0 !== sZ ? sZ : ""), NZ)
+           var Oh;
+           const bh = await fetch(hh, {
+             signal: Bh.signal
+           });
+           if (!bh.ok) return !1;
+           const xh = null === (Oh = bh.body) || void 0 === Oh ? void 0 : Oh.getReader();
+           if (!xh) return !1;
+           for (;;) {
+             const {
+               done: hh
+             } = await xh.read();
+             if (hh) return !0;
+             Vh()
+           }
```

#### 53. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1686` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L645) · [Before (L1686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1686)

```diff
-           return null
+           return !1
```

#### 54. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1688-L1691` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/312.js#L647) · [Before (L1688-L1691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/312.js#L1688-L1691)

```diff
-           try {
-             var pZ, yZ;
-             null === (pZ = ZZ) || void 0 === pZ || null === (yZ = pZ.getExtension("WEBGL_lose_context")) || void 0 === yZ || yZ.loseContext()
-           } catch {}
+           clearTimeout(xh), bh.removeEventListener("abort", kh)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/313.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/313.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333)

#### 1. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/313.js#L4-L6) · [Before (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/313.js#L4-L12)

```diff
-   42321: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => MZ,
-       e: () => mZ,
-       i: () => RZ,
-       j: () => TZ,
-       k: () => UZ,
-       l: () => FZ,
-       m: () => YZ
+   42061: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       rasterNametag: () => Oh
```

#### 2. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L14-L77` → after: `L8-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/313.js#L8-L33) · [Before (L14-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/313.js#L14-L77)

```diff
-     var aZ = QZ(913),
-       sZ = QZ(116),
-       GZ = QZ(826),
-       pZ = QZ(977),
-       yZ = QZ(6341),
-       rZ = QZ(7295),
-       NZ = QZ(1224),
-       gZ = QZ(1631),
-       IZ = QZ(7301),
-       CZ = QZ(3180),
-       KZ = QZ(7313),
-       vZ = QZ(42326),
-       uZ = QZ(42335),
-       qZ = QZ(42338);
-     const zZ = 1048576,
-       hZ = 1024 * zZ,
- ... (48 more removed lines; see GitHub link above)
+     var xh = Bh(42065),
+       Vh = Bh(42067),
+       kh = Bh(42162);
+     async function Oh(hh) {
+       var bh;
+       await kh.k.load();
+       const Bh = {
+           name: hh.name,
+           info: null,
+           colour: null !== (bh = hh.nameColour) && void 0 !== bh ? bh : "default",
+           ranks: hh.ranks,
+           effects: [],
+           health: null,
+           cv: null,
+           hideNameSeed: null,
+           player: !hh.isYou && void 0 === hh.relation
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L80-L98` → after: `L36-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L36-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/313.js#L36-L41) · [Before (L80-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/313.js#L80-L98)

```diff
- 
-     function LZ(ZZ) {
-       var fZ;
-       return oZ + (0, uZ.f)(null !== (fZ = ZZ.jsFloor) && void 0 !== fZ ? fZ : null) - uZ.e
-     }
- 
-     function eZ(ZZ) {
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oZ) + ZZ * nZ
-     }
- 
-     function MZ() {
-       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HZ(),
-         fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GZ.siteUsed;
-       if ("android" !== ZZ.os || "mobileAndroid" === fZ) return !0;
-       const {
-         footprintBytes: QZ,
- ... (3 more removed lines; see GitHub link above)
+   },
+   42076: (hh, bh, Bh) => {
+     function xh(hh, bh, Bh) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(hh, bh).getContext("2d", Bh);
+       const xh = document.createElement("canvas");
+       return xh.width = hh, xh.height = bh, xh.getContext("2d", Bh)
```

#### 4. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L102-L103` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/313.js#L45) · [Before (L102-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/313.js#L102-L103)

```diff
-       const QZ = Math.min(ZZ, eZ(vZ.c, fZ));
-       return fZ + Math.max(0, QZ - fZ) / 2
+       return hh.getContext("2d", bh)
```

#### 5. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L228-L297` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L49-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/313.js#L49-L50) · [Before (L228-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/313.js#L228-L297)

```diff
-       f: () => gZ,
-       h: () => NZ
-     });
-     var aZ = QZ(42048);
-     const sZ = 216 * aZ.f,
-       GZ = 92 * aZ.e,
-       pZ = 64 * aZ.f,
-       yZ = 136 * aZ.f,
-       rZ = 16 * aZ.f;
- 
-     function NZ() {
-       var ZZ, fZ;
-       return null !== (ZZ = null === (fZ = performance.memory) || void 0 === fZ ? void 0 : fZ.mJ) && void 0 !== ZZ ? ZZ : null
-     }
- 
-     function gZ(ZZ) {
- ... (54 more removed lines; see GitHub link above)
+       f: () => xh
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/314.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/314.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65)

#### 1. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L4)

```diff
-   42560: (ZZ, fZ, QZ) => {
+   44898: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L6)

```diff
-       d: () => uZ
+       e: () => vh
```

#### 3. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L8-L18` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L8-L11) · [Before (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L8-L18)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1360),
-       GZ = QZ.n(sZ),
-       pZ = QZ(42574),
-       yZ = QZ(4768),
-       rZ = QZ(42565),
-       NZ = QZ(1829),
-       gZ = QZ(1395);
-     const IZ = new Map;
-     const CZ = 128;
-     let KZ = 0;
+     var xh = Bh(42555),
+       Vh = Bh(2669),
+       kh = Bh(5157);
+     const Oh = 1e3;
```

#### 4. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L21-L76` → after: `L14-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L14-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L14-L27) · [Before (L21-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L21-L76)

```diff
-       let {
-         src: fZ,
-         silhouette: QZ
-       } = ZZ;
-       const [sZ] = (0, aZ.useState)((() => KZ++)), [GZ, pZ] = (0, aZ.useState)(!1);
-       if (GZ) return null;
-       const yZ = `AchievementArtOutline${sZ}${QZ?"Silhouette":""}`;
-       return (0, gZ.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, gZ.jsxs)("filter", {
-           id: yZ,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, gZ.jsx)("feComponentTransfer", {
-             in: QZ ? "SourceAlpha" : "SourceGraphic",
-             result: "art",
- ... (40 more removed lines; see GitHub link above)
+       let bh;
+       const Bh = () => {
+           clearTimeout(bh);
+           const hh = (0, kh.C)(),
+             Bh = (0, xh.h)(hh);
+           null !== Bh && (bh = setTimeout(vh, Math.min(Bh - hh + Oh, Vh.c)))
+         },
+         vh = () => {
+           hh(), Bh()
+         },
+         Zh = (0, kh.u)(vh);
+       return Bh(), () => {
+         clearTimeout(bh), Zh()
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L131` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L30) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L131)

```diff
-   42565: (ZZ, fZ, QZ) => {
+   44892: (hh, bh, Bh) => {
```

#### 6. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L136-L139` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L36) · [Before (L136-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L136-L139)

```diff
-     var aZ = QZ(4775);
-     const sZ = new Map([
-       [aZ.pb, () => QZ.e(355).then((() => QZ(54719))).then((ZZ => ZZ.default))]
-     ]);
+     var xh = Bh(42090);
```

#### 7. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L142` → after: `L39-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L39-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L39-L50) · [Before (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L142)

```diff
-       return sZ.has(ZZ)
+       const bh = new Map;
+       for (const xh of hh) {
+         var Bh;
+         if (xh) bh.set(xh.currency, (null !== (Bh = bh.get(xh.currency)) && void 0 !== Bh ? Bh : 0) + xh.amount)
+       }
+       return [...bh].map((hh => {
+         let [bh, Bh] = hh;
+         return {
+           currency: bh,
+           amount: Bh
+         }
+       }))
```

#### 8. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L144-L146` → after: `L52-L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L52-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L52-L84) · [Before (L144-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L144-L146)

```diff
-     async function pZ(ZZ) {
-       const fZ = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sZ).get(ZZ);
-       return fZ ? fZ().catch((fZ => (console.error(`Failed to load achievement art for ${ZZ}`, fZ), null))) : null
+ 
+     function kh(hh) {
+       let bh = 0;
+       for (const Bh of hh.achClaims) bh += Bh.achXp;
+       return {
+         keys: hh.achClaims.map((hh => {
+           let {
+             achKey: bh
+           } = hh;
+           return bh
+         })),
+         xp: bh,
+         rewards: Vh(hh.achClaims.map((hh => {
+           let {
+             achReward: bh
+           } = hh;
+ ... (17 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L149` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L87) · [Before (L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L149)

```diff
-   42598: (ZZ, fZ, QZ) => {
+   44869: (hh, bh, Bh) => {
```

#### 10. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L151-L169` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L89) · [Before (L151-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L151-L169)

```diff
-       B: () => JZ,
-       C: () => LZ,
-       D: () => nZ,
-       H: () => gZ,
-       J: () => qZ,
-       L: () => hZ,
-       P: () => KZ,
-       Q: () => zZ,
-       R: () => MZ,
-       V: () => CZ,
-       c: () => WZ,
-       g: () => SZ,
-       j: () => NZ,
-       m: () => cZ,
-       n: () => oZ,
-       q: () => eZ,
- ... (3 more removed lines; see GitHub link above)
+       e: () => fh
```

#### 11. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L171-L177` → after: `L91-L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L91-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L91-L300) · [Before (L171-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L171-L177)

```diff
-     var aZ = QZ(4775),
-       sZ = QZ(4768),
-       GZ = QZ(42589),
-       pZ = QZ(5046);
- 
-     function yZ(ZZ, fZ) {
-       return ZZ(`achievements:set_${fZ}`)
+     var xh = Bh(5049),
+       Vh = Bh(5052),
+       kh = Bh(42542),
+       Oh = Bh(42566),
+       vh = Bh(44872),
+       Zh = Bh(39936),
+       Rh = Bh(42555),
+       nh = Bh(42090),
+       oh = Bh(44885),
+       Wh = Bh(5042);
+     class Th {
+       constructor(hh, bh) {
+         let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
+           xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, vh.c)(bh, "all");
+         this.record = hh, this.TW = bh, this.isScopeUnlockable = Bh, this.releaseNow = xh
+       }
+ ... (194 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L179-L187` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L302-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L302-L303) · [Before (L179-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L179-L187)

```diff
-     const rZ = {
-       anyLobby: "achievements:countsInAnyLobby",
-       publicLobbies: "achievements:countsInPublicLobbies",
-       publicGames: "achievements:countsInPublicGames",
-       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
-       publicGameVisits: "achievements:countsInPublicGameVisits",
-       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
-       everywhere: "achievements:countsEverywhere"
-     };
+     var Hh = Bh(5157);
+     const th = (0, xh.i)(Vh.qb, "modes_played");
```

#### 13. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L189-L198` → after: `L305-L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L305-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L305-L347) · [Before (L189-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L189-L198)

```diff
-     function NZ(ZZ, fZ, QZ) {
-       let sZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       const GZ = ZZ(rZ[fZ], {
-         game: yZ(ZZ, QZ),
-         minutes: aZ.n
-       });
-       return null === sZ ? GZ : ZZ("achievements:countsInWithMaxPerMinute", {
-         where: GZ,
-         max: sZ
-       })
+     function fh(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kh.e,
+         Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Hh.C)();
+       const xh = {
+           ...(0, Oh.g)(),
+           unlocks: {
+             ...hh.unlocks
+           },
+           claims: {
+             ...hh.claims
+           },
+           counters: {
+             ...hh.counters
+           }
+         },
+         Vh = (0, vh.c)(bh, hh.releasedScopes),
+ ... (27 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L200-L202` → after: `L349-L600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L349-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L349-L600) · [Before (L200-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L200-L202)

```diff
- 
-     function gZ(ZZ, fZ, QZ, GZ) {
-       const pZ = GZ.filter((ZZ => {
+   },
+   44890: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       AchievementClientState: () => Kh,
+       achievementClientState: () => lh
+     });
+     var xh = Bh(119),
+       Vh = Bh(23),
+       kh = Bh(42542),
+       Oh = Bh(42963),
+       vh = Bh(42566),
+       Zh = Bh(5049),
+       Rh = Bh(44885),
+       nh = Bh(44881),
+       oh = Bh(44892),
+       Wh = Bh(44898),
+ ... (236 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L204-L215` → after: `L602-L619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L602-L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L602-L619) · [Before (L204-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L204-L215)

```diff
-         return (null === (fZ = (0, sZ.i)(ZZ)) || void 0 === fZ ? void 0 : fZ.scope) === QZ
-       })).length;
-       if (QZ === aZ.pb) return 1 === pZ ? ZZ("achievements:toastBackfillAccountOne") : ZZ("achievements:toastBackfillAccountMany", {
-         count: pZ.toLocaleString(fZ)
-       });
-       const rZ = yZ(ZZ, QZ);
-       return 1 === pZ ? ZZ("achievements:toastBackfillOne", {
-         game: rZ
-       }) : ZZ("achievements:toastBackfillMany", {
-         count: pZ.toLocaleString(fZ),
-         game: rZ
-       })
+         const {
+           creatorGames: xh,
+           creatorSet: Vh
+         } = this.snapshot, kh = null === (Bh = (0, Zh.q)(hh)) || void 0 === Bh ? void 0 : Bh.scope;
+         if (!Vh || kh !== Vh.game.scope) return xh;
+         const Oh = xh.filter((hh => hh.scope !== kh));
+         return [{
+           scope: kh,
+           name: Vh.game.name,
+           playedAt: bh
+         }, ...Oh].slice(0, vh.h)
+       }
+       buildSnapshot(hh) {
+         return (0, Th.e)(hh, this.TW)
+       }
+       notify() {
+ ... (2 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L218-L224` → after: `L622-L635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L622-L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L622-L635) · [Before (L218-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L218-L224)

```diff
-     function IZ(ZZ, fZ, QZ) {
-       const aZ = QZ.amount.toLocaleString(fZ);
-       return 1 === QZ.amount ? ZZ(`achievements:reward_${QZ.currency}_one`, {
-         count: aZ
-       }) : ZZ(`achievements:reward_${QZ.currency}_many`, {
-         count: aZ
-       })
+     function mh() {
+       return {
+         hasRecord: !1,
+         releasedScopes: nh.d.releasedSets,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: (0, xh.f)(),
+         claims: (0, xh.f)(),
+         counters: (0, xh.f)(),
+         showcase: [],
+         creatorGames: [],
+         creatorSet: null,
+         companions: (0, xh.f)()
+       }
```

#### 17. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L227-L229` → after: `L638-L641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L638-L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L638-L641) · [Before (L227-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L227-L229)

```diff
-     function CZ() {
-       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
-       return (0, GZ.l)((0, pZ.x)(ZZ))
+     function wh(hh) {
+       const bh = (0, xh.f)();
+       for (const Bh in hh) bh[Bh] = hh[Bh];
+       return bh
```

#### 18. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L232-L233` → after: `L691-L692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L691-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L691-L692) · [Before (L232-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L232-L233)

```diff
-     function KZ(ZZ, fZ, QZ) {
-       return CZ(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? vZ(ZZ, fZ, QZ) : null
+     function vh(hh) {
+       return (0, Vh.d)() || xh.h.includes(hh)
```

#### 19. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L236-L239` → after: `L695-L697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L695-L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L695-L697) · [Before (L236-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L236-L239)

```diff
-     function vZ(ZZ, fZ, QZ) {
-       return QZ > 0 ? ZZ("achievements:seasonPassXp", {
-         xp: QZ.toLocaleString(fZ)
-       }) : null
+     function Zh(hh, bh) {
+       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+       return (0, Vh.d)() || (0, xh.e)(hh, bh, Bh)
```

#### 20. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L242-L245` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L700-L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L700-L701) · [Before (L242-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L242-L245)

```diff
-     function uZ(ZZ, fZ, QZ, aZ) {
-       const sZ = null === QZ ? [] : [QZ];
-       for (const GZ of aZ) sZ.push(IZ(ZZ, fZ, GZ));
-       return sZ
+     function Rh(hh, bh) {
+       return bh === Oh.qb || (0, kh.m)(bh) || ("all" === hh || hh.includes(bh)) && vh(bh)
```

#### 21. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L248-L249` → after: `L734-L735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L734-L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L734-L735) · [Before (L248-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L248-L249)

```diff
-     function qZ(ZZ, fZ, QZ, aZ) {
-       return uZ(ZZ, fZ, KZ(ZZ, fZ, QZ), aZ)
+     function Rh(hh) {
+       return hh < Oh ? Zh[hh + 1] - Zh[hh] : kh
```

#### 22. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L252-L253` → after: `L738-L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L738-L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L738-L739) · [Before (L252-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L252-L253)

```diff
-     function zZ(ZZ, fZ, QZ, aZ) {
-       return uZ(ZZ, fZ, vZ(ZZ, fZ, QZ), aZ)
+     function nh(hh) {
+       return hh <= Oh ? Zh[Math.max(hh, 1)] : Zh[Oh] + (hh - Oh) * kh
```

#### 23. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L256-L266` → after: `L742-L751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L742-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L742-L751) · [Before (L256-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L256-L266)

```diff
-     function hZ(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = qZ(ZZ, fZ, QZ, aZ);
-       if (0 === GZ.length) return null;
-       const pZ = 1 === GZ.length ? GZ[0] : ZZ("achievements:claimAnd", {
-         first: GZ.slice(0, -1).join(", "),
-         last: GZ.at(-1)
-       });
-       return null === sZ ? pZ : ZZ("achievements:toastClaimIn", {
-         what: pZ,
-         game: yZ(ZZ, sZ)
-       })
+     function oh(hh) {
+       let bh;
+       if (hh >= Zh[Oh]) bh = Oh + Math.floor((hh - Zh[Oh]) / kh);
+       else
+         for (bh = 1; Zh[bh + 1] <= hh;) bh++;
+       return {
+         level: bh,
+         xpIntoLevel: hh - nh(bh),
+         xpForNextLevel: Rh(bh)
+       }
```

#### 24. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L269-L270` → after: `L774-L781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L774-L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L774-L781) · [Before (L269-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L269-L270)

```diff
-     function oZ(ZZ, fZ) {
-       return ZZ(`achievements:difficulty_${fZ}`)
+     function Hh(hh) {
+       return Th[function(hh) {
+         var bh;
+         return (null !== (bh = Wh.findLast((bh => {
+           let [, Bh] = bh;
+           return hh >= Bh
+         }))) && void 0 !== bh ? bh : Wh[0])[0]
+       }(hh)]
```

#### 25. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L273-L274` → after: `L804-L819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L804-L819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L804-L819) · [Before (L273-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L273-L274)

```diff
-     function nZ(ZZ, fZ) {
-       return fZ.hidden ? ZZ("achievements:secretTitle") : fZ.definition.title
+     function Wh() {
+       return {
+         unlocks: (0, xh.f)(),
+         claims: (0, xh.f)(),
+         counters: (0, xh.f)(),
+         modesPlayed: [],
+         showcase: [],
+         showcaseChosenAt: 0,
+         creatorGames: [],
+         seeds: (0, xh.f)(),
+         companions: (0, xh.f)(),
+         announcedOutOfGame: [],
+         allowanceFullAt: (0, xh.f)(),
+         schema: oh,
+         unknownFields: (0, xh.f)()
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L277-L280` → after: `L822-L828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L822-L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L822-L828) · [Before (L277-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L277-L280)

```diff
-     function JZ(ZZ, fZ) {
-       return ZZ("achievements:tier", {
-         tier: `${fZ.index}/${fZ.count}`
-       })
+     function Th(hh) {
+       const bh = new Set(hh.filter((hh => {
+           var bh;
+           return "string" === typeof hh && (null === (bh = (0, Vh.q)(hh)) || void 0 === bh ? void 0 : bh.scope) === kh.qb
+         }))),
+         Bh = Oh.f.filter((hh => bh.has(hh)));
+       return [...new Set([...Bh, ...bh])].slice(0, nh)
```

#### 27. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L283-L286` → after: `L841-L842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L841-L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L841-L842) · [Before (L283-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L283-L286)

```diff
-     function cZ(ZZ, fZ) {
-       return fZ.hidden ? fZ.definition.hint ? ZZ("achievements:secretHint", {
-         hint: fZ.definition.hint
-       }) : "" : fZ.definition.description
+     function Zh(hh) {
+       return (0, vh.ob)(hh, Number.POSITIVE_INFINITY)
```

#### 28. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L289-L290` → after: `L845-L846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L845-L846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L845-L846) · [Before (L289-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L289-L290)

```diff
-     function bZ(ZZ, fZ) {
-       return null !== fZ.unlockedAt || fZ.hidden || null === fZ.progressLimit ? null : ZZ(`achievements:progressLimit_${fZ.progressLimit}`)
+     function Rh(hh) {
+       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zh(hh)).reduce(((bh, Bh) => bh + (0, vh.mb)(hh.achievements[Bh])), 0)
```

#### 29. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L294-L304` → after: `L850-L853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L850-L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L850-L853) · [Before (L294-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L294-L304)

```diff
-       const aZ = ZZ(`achievements:rarity_${QZ.tier}`);
-       if (QZ.percent > 0 && QZ.percent < .1) return ZZ("achievements:rarityUnderTenth", {
-         tier: aZ
-       });
-       const sZ = QZ.percent < 1 ? 1 : 0;
-       return ZZ("achievements:rarityLine", {
-         tier: aZ,
-         percent: (Math.floor(QZ.percent * 10 ** sZ) / 10 ** sZ).toLocaleString(fZ, {
-           maximumFractionDigits: sZ
-         })
-       })
+       return Zh(hh).filter((xh => {
+         const Vh = hh.achievements[xh].progress;
+         return (null === Vh || void 0 === Vh ? void 0 : Vh.counter) === bh && Vh.target > Bh
+       }))
```

#### 30. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L307-L312` → after: `L856-L912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L856-L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L856-L912) · [Before (L307-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L307-L312)

```diff
-     function WZ(ZZ, fZ) {
-       return new Date(1e3 * fZ).toLocaleDateString(ZZ, {
-         day: "numeric",
-         month: "short",
-         year: "numeric"
-       })
+     function oh(hh) {
+       const bh = bh => (0, Vh.f)(hh.scope, bh),
+         Bh = bh => (0, Vh.f)(hh.scope, bh, "counter");
+       return Object.keys(hh.achievements).every(bh) && Object.keys(hh.counters).every(Bh) ? hh : {
+         ...hh,
+         achievements: (0, xh.h)(hh.achievements, bh),
+         counters: (0, xh.h)(hh.counters, Bh)
+       }
+     }
+     class Wh {
+       constructor(hh, bh) {
+         this.shown = void 0, this.scopes = void 0, this.isScopeShown = hh => (0, kh.m)(hh) || null !== this.shown.getAchievementSet(hh), this.isKeyShown = hh => {
+           var bh;
+           const Bh = null === (bh = (0, kh.q)(hh)) || void 0 === bh ? void 0 : bh.scope;
+           return void 0 !== Bh && ((0, kh.m)(Bh) || null !== this.shown.getDefinition(hh))
+         }, this.isCounterShown = hh => {
+ ... (41 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L316-L320` → after: `L918-L922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L918-L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L918-L922) · [Before (L316-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L316-L320)

```diff
-       return new Date(fZ).toLocaleDateString(ZZ, {
-         month: "short",
-         year: "numeric",
-         timeZone: "UTC"
-       })
+       const Bh = "all" === bh ? "*" : [...bh].sort().join(",");
+       let xh = Th.get(hh);
+       xh || (xh = new Map, Th.set(hh, xh));
+       let Vh = xh.get(Bh);
+       return Vh || (xh.size >= Hh && xh.clear(), Vh = new Wh(hh, bh), xh.set(Bh, Vh)), Vh
```

#### 32. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L323-L326` → after: `L932-L937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L932-L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L932-L937) · [Before (L323-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L323-L326)

```diff
-     function LZ(ZZ, fZ, QZ) {
-       return ZZ(`achievements:timeLeft_${QZ.unit}`, {
-         count: QZ.count.toLocaleString(fZ)
-       })
+     function kh(hh, bh) {
+       var Bh, kh;
+       const Oh = (0, xh.q)(bh),
+         vh = Oh && hh.getAchievementSet(Oh.scope),
+         Zh = null === (Bh = hh.getDefinition(bh)) || void 0 === Bh || null === (kh = Bh.progress) || void 0 === kh ? void 0 : kh.counter;
+       return vh && void 0 !== Zh ? (0, Vh.eb)(vh, Zh).map((hh => (0, xh.i)(vh.scope, hh))) : []
```

#### 33. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L330-L332` → after: `L941-L942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L941-L942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L941-L942) · [Before (L330-L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L330-L332)

```diff
-       return ZZ("achievements:endsIn", {
-         time: LZ(ZZ, fZ, QZ)
-       })
+       const xh = hh.indexOf(bh);
+       return xh >= 0 && xh < hh.indexOf(Bh) ? Bh : bh
```

#### 34. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L336-L340` → after: `L946-L948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L946-L948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/314.js#L946-L948) · [Before (L336-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/314.js#L336-L340)

```diff
-       return ZZ("achievements:levelProgress", {
-         value: QZ.xpIntoLevel.toLocaleString(fZ),
-         target: QZ.xpForNextLevel.toLocaleString(fZ),
-         next: (QZ.level + 1).toLocaleString(fZ)
-       })
+       const xh = kh(hh, bh),
+         Vh = Bh.map((hh => Oh(xh, hh, bh)));
+       return [...new Set(Vh)]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/315.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/315.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b)

#### 1. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L4-L18` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/315.js#L4-L7) · [Before (L4-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/315.js#L4-L18)

```diff
-   42560: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => uZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(1360),
-       GZ = QZ.n(sZ),
-       pZ = QZ(42574),
-       yZ = QZ(4768),
-       rZ = QZ(42565),
-       NZ = QZ(1829),
-       gZ = QZ(1395);
-     const IZ = new Map;
-     const CZ = 128;
-     let KZ = 0;
+   42176: (hh, bh, Bh) => {
+     function xh() {
+       return Bh(42179)
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L20-L164` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/315.js#L9-L10) · [Before (L20-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/315.js#L20-L164)

```diff
-     function vZ(ZZ) {
-       let {
-         src: fZ,
-         silhouette: QZ
-       } = ZZ;
-       const [sZ] = (0, aZ.useState)((() => KZ++)), [GZ, pZ] = (0, aZ.useState)(!1);
-       if (GZ) return null;
-       const yZ = `AchievementArtOutline${sZ}${QZ?"Silhouette":""}`;
-       return (0, gZ.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, gZ.jsxs)("filter", {
-           id: yZ,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, gZ.jsx)("feComponentTransfer", {
-             in: QZ ? "SourceAlpha" : "SourceGraphic",
- ... (129 more removed lines; see GitHub link above)
+     function Vh() {
+       return Bh(42181)
```

#### 3. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L168-L169` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/315.js#L14) · [Before (L168-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/315.js#L168-L169)

```diff
-       var fZ, QZ;
-       return null !== (fZ = null === (QZ = aZ.e.getDefinition(ZZ)) || void 0 === QZ ? void 0 : QZ.description) && void 0 !== fZ ? fZ : null
+       return ["pl", "ru", "tr", "uk", "vi"].includes(hh)
```

#### 4. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L171-L187` → after: `L16-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L16-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/315.js#L16-L26) · [Before (L171-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/315.js#L171-L187)

```diff
- 
-     function gZ(ZZ) {
-       const fZ = (0, sZ.i)(ZZ);
-       return null !== fZ && void 0 !== aZ.e.getDefinition(ZZ) && (0, pZ.e)(fZ.scope)
-     }
- 
-     function IZ(ZZ) {
-       let {
-         achievementKey: fZ
-       } = ZZ;
-       const QZ = (0, sZ.i)(fZ);
-       return QZ && aZ.e.getDefinition(fZ) ? (0, yZ.jsx)(GZ.d, {
-         scope: QZ.scope,
-         id: QZ.name,
-         locked: !1
-       }) : null
- ... (1 more removed lines; see GitHub link above)
+     Bh.d(bh, {
+       c: () => kh,
+       d: () => xh,
+       f: () => Vh
+     })
+   },
+   42179: (hh, bh, Bh) => {
+     hh.exports = Bh.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
+   },
+   42181: (hh, bh, Bh) => {
+     hh.exports = Bh.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/316.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/316.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064)

#### 1. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/316.js#L4)

```diff
-   42582: (ZZ, fZ, QZ) => {
+   42340: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/316.js#L6)

```diff
-       d: () => gZ,
+       c: () => xh,
+       f: () => nh,
```

#### 3. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L8` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L9-L11) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/316.js#L8)

```diff
-       k: () => IZ
+       k: () => Vh,
+       m: () => vh,
+       q: () => Rh
```

#### 4. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L10-L13` → after: `L13-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L13-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L13-L16) · [Before (L10-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/316.js#L10-L13)

```diff
-     var aZ = QZ(4775);
- 
-     function sZ(ZZ) {
-       return Number.isInteger(ZZ) && ZZ > 0 && ZZ <= aZ.v
+     class xh extends Error {
+       constructor() {
+         super(...arguments), this.name = "CoreCorruption"
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L16-L18` → after: `L19-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L19-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L19-L20) · [Before (L16-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/316.js#L16-L18)

```diff
-     function GZ(ZZ, fZ, QZ, GZ) {
-       const rZ = (0, aZ.Ab)(fZ);
-       return void 0 === fZ.reward || GZ && sZ(fZ.reward) || rZ.push(`reward must be an integer 1-${aZ.v}, in a set with a reward`), (0, aZ.tb)(ZZ) || rZ.push(`id must match ${aZ.j} and not be a prototype key`), fZ.progress && (Object.hasOwn(QZ, fZ.progress.counter) || rZ.push(`pr … [truncated]
+     function Vh(hh) {
+       return hh instanceof RangeError && /call stack/i.test(hh.message) || hh instanceof Error && "InternalError" === hh.name && /recursion/i.test(hh.message)
```

#### 6. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L20` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L22) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/316.js#L20)

```diff
-     const pZ = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
+     const kh = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
```

#### 7. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L23` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L25-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L25-L26) · [Before (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/316.js#L23)

```diff
-       return void 0 === ZZ || /(Z|[+-]\d\d:\d\d)$/.test(ZZ) && !Number.isNaN(Date.parse(ZZ))
+       var bh;
+       return hh instanceof WebAssembly.RuntimeError || hh instanceof xh || Vh(hh) && kh.test(null !== (bh = hh.stack) && void 0 !== bh ? bh : "")
```

#### 8. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L27-L696` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L30-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L30-L32) · [Before (L27-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/316.js#L27-L696)

```diff
-       return void 0 === fZ || void 0 !== ZZ.retiresAt && Date.parse(ZZ.retiresAt) <= Date.parse(fZ) ? ZZ : {
-         ...ZZ,
-         retiresAt: fZ
-       }
-     }
-     const NZ = function(ZZ) {
-         var fZ, QZ, NZ, gZ, IZ;
-         const CZ = null !== (fZ = ZZ.counters) && void 0 !== fZ ? fZ : {},
-           KZ = function(ZZ) {
-             const fZ = [],
-               QZ = ZZ.scope === aZ.pb;
-             (0, aZ.tb)(ZZ.scope) || fZ.push(`scope must match ${aZ.j} and not be a prototype key`), QZ !== (ZZ.games === aZ.D) ? fZ.push(`games is "${aZ.D}" exactly for the ${aZ.pb} set`) : 0 === ZZ.games.length && fZ.push("games must list at least one analytics id"), Number.isNa … [truncated]
-             const {
-               seedVersion: sZ = null
-             } = ZZ;
-             null === sZ || Number.isInteger(sZ) && sZ > 0 || fZ.push("seedVersion must be a positive integer");
- ... (654 more removed lines; see GitHub link above)
+       if (Oh(hh)) throw hh;
+       console.error(bh, hh)
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L698-L702` → after: `L34-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L34-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L34-L43) · [Before (L698-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/316.js#L698-L702)

```diff
-     function CZ(ZZ, fZ) {
-       var QZ;
-       let aZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
-       const sZ = null === (QZ = gZ.find((fZ => fZ.set.scope === ZZ))) || void 0 === QZ ? void 0 : QZ.set;
-       return void 0 !== sZ && Object.hasOwn("achievement" === aZ ? sZ.achievements : sZ.counters, fZ)
+     function Zh(hh, bh, Bh, Vh, kh) {
+       if (bh % Vh !== 0 || bh + Bh > hh.byteLength) throw new xh(`${kh}: ${Bh} bytes at ${bh}, ${Vh}-aligned, outside ${hh.byteLength} bytes of memory`)
+     }
+ 
+     function Rh(hh, bh, Bh, xh, Vh) {
+       return 0 === Bh ? null : (Zh(bh, Bh, xh * hh.BYTES_PER_ELEMENT, hh.BYTES_PER_ELEMENT, Vh), new hh(bh, Bh, xh))
+     }
+ 
+     function nh(hh, bh, Bh, xh, Vh) {
+       return 0 === bh ? null : (Zh(hh, bh, Bh, xh, Vh), new DataView(hh, bh, Bh))
```

#### 10. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L705` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L46) · [Before (L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/316.js#L705)

```diff
-   42589: (ZZ, fZ, QZ) => {
+   42209: (hh, bh, Bh) => {
```

#### 11. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L707-L708` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L48-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L48-L50) · [Before (L707-L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/316.js#L707-L708)

```diff
-       d: () => yZ,
-       h: () => pZ,
+       e: () => wB,
+       f: () => Wb,
+       g: () => YB,
```

#### 12. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L710` → after: `L52-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L52-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L52-L89) · [Before (L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/316.js#L710)

```diff
-       l: () => GZ
+       m: () => cb,
+       o: () => zb,
+       s: () => WB,
+       v: () => Qb,
+       w: () => Yb,
+       x: () => KB,
+       y: () => ZB,
+       A: () => RB,
+       C: () => fB,
+       D: () => HB,
+       G: () => iB,
+       I: () => eb,
+       K: () => sb,
+       N: () => Sb,
+       O: () => Ib,
+       Q: () => Eb,
+ ... (22 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L712-L713` → after: `L91-L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L91-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L91-L376) · [Before (L712-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/316.js#L712-L713)

```diff
-     var aZ = QZ(2023),
-       sZ = QZ(4775);
+     var xh = Bh(805),
+       Vh = Bh(429),
+       kh = Bh(925),
+       Oh = Bh(933),
+       vh = Bh(19),
+       Zh = Bh(2275),
+       Rh = Bh(1604),
+       nh = Bh(7463),
+       oh = Bh(987),
+       Wh = Bh(985),
+       Th = Bh(6288),
+       Hh = Bh(87),
+       th = Bh(790),
+       fh = Bh(810),
+       Xh = Bh(981),
+       Kh = Bh(34),
+ ... (270 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L716-L718` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L379) · [Before (L716-L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/316.js#L716-L718)

```diff
-       return null !== function(ZZ) {
-         return (0, aZ.e)(ZZ)
-       }(ZZ)
+       return hh.includes("Web page caused context loss and was blocked")
```

#### 15. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L721-L722` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L382-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L382-L383) · [Before (L721-L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/316.js#L721-L722)

```diff
-     function pZ(ZZ, fZ) {
-       return GZ(fZ) ? (0, sZ.ib)(ZZ) : 0
+     function Rb(hh) {
+       return /\bGL_(?:VENDOR|RENDERER) = Disabled\b/.test(hh) || hh.includes("disabled by enterprise policy or commandline switch") || hh.includes("WebGL is currently disabled")
```

#### 16. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L725-L726` → after: `L386-L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L386-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L386-L398) · [Before (L725-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/316.js#L725-L726)

```diff
-     function yZ(ZZ, fZ, QZ) {
-       return null !== fZ || pZ(ZZ, QZ) > 0
+     function nb() {
+       const hh = document.createElement("canvas");
+       let bh = "";
+       hh.addEventListener("webglcontextcreationerror", (hh => {
+         bh = hh.statusMessage
+       }));
+       try {
+         var Bh, xh;
+         null === (Bh = hh.getContext("webgl")) || void 0 === Bh || null === (xh = Bh.getExtension("WEBGL_lose_context")) || void 0 === xh || xh.loseContext()
+       } catch (Vh) {
+         return String(Vh)
+       }
+       return bh
```

#### 17. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L731-L765` → after: `L412-L416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L412-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L412-L416) · [Before (L731-L765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/316.js#L731-L765)

```diff
-       for (const {
-           startsAtMs: QZ,
-           endsAtMs: sZ
-         }
-         of aZ.l)
-         for (const aZ of [QZ, sZ]) aZ > ZZ && (null === fZ || aZ < fZ) && (fZ = aZ);
-       return fZ
-     }
-   },
-   42574: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => yZ,
-       e: () => rZ
-     });
-     var aZ = QZ(4768),
-       sZ = QZ(4775),
- ... (19 more removed lines; see GitHub link above)
+       try {
+         const hh = bh.getParameter(bh.MAX_TEXTURE_SIZE);
+         Bh = "number" === typeof hh && hh > 0 ? hh : null
+       } catch {
+         Bh = null
```

#### 18. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L767` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L418) · [Before (L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/316.js#L767)

```diff
-       getAchievementSet(ZZ) {
+       try {
```

#### 19. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L769-L771` → after: `L420-L474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L420-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L420-L474) · [Before (L769-L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/316.js#L769-L771)

```diff
-         return null !== (fZ = this.setByScope.get(ZZ)) && void 0 !== fZ ? fZ : null
-       }
-       getAchievementSetsForGame(ZZ) {
+         null === (xh = bh.getExtension("WEBGL_lose_context")) || void 0 === xh || xh.loseContext()
+       } catch {}
+       return Bh
+     }
+     const Wb = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
+       Tb = "mali_valhall",
+       Hb = "mali_bifrost",
+       tb = "adreno_6",
+       fb = new Map([
+         ["intel_gen11", "gen11_low_webgl2"],
+         ["intel_xe_lp", "n100_webgl2"]
+       ]);
+     const Xb = new Set(["nvidia_pre_turing"]),
+       Kb = new Set(["intel_gen7_8"]),
+       mb = new Set(["intel_gen11"]);
+ 
+ ... (39 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L773-L782` → after: `L476-L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L476-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L476-L604) · [Before (L773-L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/316.js#L773-L782)

```diff
-         return null !== (fZ = this.setsByGame.get(ZZ)) && void 0 !== fZ ? fZ : []
-       }
-       getModeKey(ZZ) {
-         var fZ, QZ;
-         return null !== (fZ = null === (QZ = this.getAchievementSetsForGame(ZZ)[0]) || void 0 === QZ ? void 0 : QZ.scope) && void 0 !== fZ ? fZ : ZZ
-       }
-       getDefinition(ZZ) {
-         const fZ = (0, aZ.i)(ZZ),
-           QZ = fZ && this.getAchievementSet(fZ.scope);
-         return QZ && Object.hasOwn(QZ.achievements, fZ.name) ? QZ.achievements[fZ.name] : null
+         let Bh = !1,
+           Vh = null;
+         const vh = function(hh, bh, Bh) {
+           const xh = bh.architecture.toLowerCase(),
+             Vh = hh => "" === xh || hh.includes(xh);
+           if ("windows" !== hh || "amd" !== (0, Hh.normaliseGpuVendor)(bh.vendor) || ![...lh.e.values()].some(Vh)) return !1;
+           const Oh = Bh(),
+             vh = null === Oh ? void 0 : (0, kh.m)(Oh.renderer),
+             Zh = void 0 === vh ? void 0 : lh.e.get(vh);
+           return void 0 !== Zh && Vh(Zh)
+         }(null !== (bh = (0, Hh.pageOperatingSystem)()) && void 0 !== bh ? bh : "other", hh, (() => {
+           var hh;
+           return Bh = !0, Vh = null !== (hh = (0, Ih.o)()) && void 0 !== hh ? hh : (0, Ih.D)(), Vh
+         }));
+         if ((0, lh.s)(vh, Bh ? function(hh, bh, Bh) {
+             const xh = null === Bh ? "unknown" : (0, lh.h)(Bh.renderer);
+ ... (113 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L784-L787` → after: `L606-L640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L606-L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L606-L640) · [Before (L784-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/316.js#L784-L787)

```diff
-       getReward(ZZ) {
-         const fZ = (0, aZ.i)(ZZ),
-           QZ = fZ && this.getAchievementSet(fZ.scope);
-         return QZ ? (0, sZ.cb)(QZ, fZ.name) : null
+     }
+ 
+     function Ib() {
+       var hh, bh;
+       return null !== (hh = null === (bh = ab(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === bh ? void 0 : bh.asked) && void 0 !== hh ? hh : null
+     }
+     let Jb = null;
+ 
+     function Sb() {
+       return Jb
+     }
+ 
+     function ab() {
+       let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       if ((0, Zh.m)("render") && "webgl1" === (0, Zh.i)("renderer")) return {
+         asked: "webgl1",
+ ... (19 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L789-L791` → after: `L642-L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L642-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L642-L649) · [Before (L789-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/316.js#L789-L791)

```diff
-       givesClaimAt(ZZ, fZ) {
-         const QZ = this.getDefinition(ZZ);
-         return null !== QZ && (0, pZ.d)(QZ, this.getReward(ZZ), fZ)
+       return null
+     }
+ 
+     function Nb(hh) {
+       try {
+         return hh()
+       } catch {
+         return null
```

#### 23. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L793-L797` → after: `L651-L657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L651-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L651-L657) · [Before (L793-L797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/316.js#L793-L797)

```diff
-       isClaimableIn(ZZ, fZ) {
-         var QZ;
-         if (null === this.getReward(ZZ)) return !0;
-         const sZ = null === (QZ = (0, aZ.i)(ZZ)) || void 0 === QZ ? void 0 : QZ.scope;
-         return void 0 !== sZ && fZ.includes(sZ)
+     }
+ 
+     function gb(hh) {
+       try {
+         return hh()
+       } catch {
+         return !1
```

#### 24. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L799-L800` → after: `L659-L768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L659-L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L659-L768) · [Before (L799-L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/316.js#L799-L800)

```diff
-       getKnownKeys(ZZ) {
-         return ZZ.filter((ZZ => null !== this.getDefinition(ZZ)))
+     }
+ 
+     function Fb(hh) {
+       return "lite" === hh ? "webgpu" : "webgl2" === hh || "babylon" === hh ? "webgl" : null
+     }
+ 
+     function sb(hh) {
+       return "none" === hh || "compatibility_mode" === hh
+     }
+     async function qb() {
+       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : db();
+       const bh = await async function(hh) {
+         var bh, Bh, xh, Vh, kh, vh, Zh, Rh, nh, oh;
+         const Wh = Db(hh),
+           {
+             source: Th
+ ... (94 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L803` → after: `L771-L772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L771-L772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L771-L772) · [Before (L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/316.js#L803)

```diff
-     const rZ = new yZ(GZ.d.map((ZZ => {
+ 
+     function zb(hh, bh, Bh) {
```

#### 26. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L805` → after: `L774-L776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L774-L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L774-L776) · [Before (L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/316.js#L805)

```diff
-         set: fZ
+         intelGen9: xh,
+         webGlArm: Vh,
+         webGlDefaultFamily: kh
```

#### 27. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L807-L808` → after: `L778-L1837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L778-L1837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/316.js#L778-L1837) · [Before (L807-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/316.js#L807-L808)

```diff
-       return fZ
-     })).sort(((ZZ, fZ) => Number(fZ.games === sZ.D) - Number(ZZ.games === sZ.D) || (ZZ.scope < fZ.scope ? -1 : ZZ.scope > fZ.scope ? 1 : 0))))
+       return "default" !== hh ? null : xh && Bh.intelGen9OnWebGl() ? "intel_gen9" : null !== Vh && Bh.gpuClassOnWebGl(Vh) ? "gpu_class_webgl" : kh ? "gpu_wasm_arm" : null
+     }
+ 
+     function cb(hh, bh) {
+       let {
+         source: Bh
+       } = bh;
+       return "pack" === Bh || "claim" === Bh ? void 0 : (0, ch.j)(Bh, hh.defaultCompatibility)
+     }
+ 
+     function Db(hh) {
+       const bh = hh.override(),
+         Bh = hh.webGpuSetting(),
+         xh = null === bh && !0 !== Bh && hh.oH(),
+         Vh = null !== bh || null !== Bh || xh ? null : hh.claimed(),
+         kh = null !== bh ? "override" : !0 === Bh ? "setting" : xh ? "pack" : !1 === Bh ? "setting" : null !== Vh ? "claim" : "default",
+ ... (1044 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/317.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/317.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9)

#### 1. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/317.js#L4-L6) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/317.js#L4-L9)

```diff
-   42612: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       getPlayerAchievementsRequest: () => JZ,
-       invalidatePlayerAchievements: () => uZ,
-       prefetchPlayerAchievements: () => cZ,
-       usePlayerAchievements: () => bZ
+   42527: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => th
```

#### 2. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L11-L12` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/317.js#L8-L9) · [Before (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/317.js#L11-L12)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(2174),
+     var xh = Bh(52),
+       Vh = Bh(1326),
```

#### 3. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L14-L25` → after: `L11-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L11-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/317.js#L11-L225) · [Before (L14-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/317.js#L14-L25)

```diff
-       pZ = QZ(459),
-       yZ = QZ(472),
-       rZ = QZ(2379),
-       NZ = QZ(1957),
-       gZ = QZ(2195),
-       IZ = QZ(2188),
-       CZ = QZ(1422);
-     const KZ = new(GZ())({
-         ttl: 6e4,
-         max: 100
-       }),
-       vZ = new Set;
+       Oh = Bh(42542),
+       vh = Bh(5049),
+       Zh = Bh(42535),
+       Rh = Bh(1835),
+       nh = Bh(1364);
+     const oh = new Map;
+     const Wh = 128;
+     let Th = 0;
+ 
+     function Hh(hh) {
+       let {
+         src: bh,
+         silhouette: Bh
+       } = hh;
+       const [Vh] = (0, xh.useState)((() => Th++)), [kh, Oh] = (0, xh.useState)(!1);
+       if (kh) return null;
+ ... (199 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L28-L142` → after: `L228-L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L228-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/317.js#L228-L345) · [Before (L28-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/317.js#L28-L142)

```diff
-       KZ.clear();
-       for (const ZZ of vZ) ZZ()
-     }
- 
-     function qZ(ZZ) {
-       var fZ, QZ, aZ;
-       return `${null!==(fZ=ZZ.playerUrlId)&&void 0!==fZ?fZ:""}|${null!==(QZ=ZZ.playerLowerCaseName)&&void 0!==QZ?QZ:""}|${null!==(aZ=ZZ.achScope)&&void 0!==aZ?aZ:""}|${!0===ZZ.achAll}`
-     }
-     const zZ = new Set([420, 435]),
-       hZ = new WeakSet;
-     const oZ = 1500;
- 
-     function nZ(ZZ, fZ) {
-       const QZ = qZ(fZ),
-         aZ = KZ.get(QZ);
-       if ((null === aZ || void 0 === aZ ? void 0 : aZ.userContext) === ZZ) return aZ.response;
- ... (99 more removed lines; see GitHub link above)
+       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+       return (0, kh.i)((0, Oh.C)(hh))
+     }
+ 
+     function Th(hh, bh, Bh) {
+       return Wh(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? Hh(hh, bh, Bh) : null
+     }
+ 
+     function Hh(hh, bh, Bh) {
+       return Bh > 0 ? hh("achievements:seasonPassXp", {
+         xp: Bh.toLocaleString(bh)
+       }) : null
+     }
+ 
+     function th(hh, bh, Bh, xh) {
+       const Vh = null === Bh ? [] : [Bh];
+ ... (102 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/318.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/318.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c)

#### 1. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/318.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/318.js#L2)

```diff
- export const ids = [317, 318];
+ export const ids = [318];
```

#### 2. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/318.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/318.js#L4)

```diff
-   44994: (ZZ, fZ, QZ) => {
+   42527: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/318.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/318.js#L6-L7)

```diff
-       e: () => rZ,
-       f: () => yZ
+       e: () => th
```

#### 4. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L9-L12` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/318.js#L8-L18) · [Before (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/318.js#L9-L12)

```diff
-     var aZ = QZ(4775),
-       sZ = QZ(1509),
-       GZ = QZ(42598),
-       pZ = QZ(1395);
+     var xh = Bh(52),
+       Vh = Bh(1326),
+       kh = Bh.n(Vh),
+       Oh = Bh(42542),
+       vh = Bh(5049),
+       Zh = Bh(42535),
+       Rh = Bh(1835),
+       nh = Bh(1364);
+     const oh = new Map;
+     const Wh = 128;
+     let Th = 0;
```

#### 5. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L15` → after: `L21-L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L21-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/318.js#L21-L174) · [Before (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/318.js#L15)

```diff
-       return `AchievementDifficulty-${ZZ}`
+       let {
+         src: bh,
+         silhouette: Bh
+       } = hh;
+       const [Vh] = (0, xh.useState)((() => Th++)), [kh, Oh] = (0, xh.useState)(!1);
+       if (kh) return null;
+       const vh = `AchievementArtOutline${Vh}${Bh?"Silhouette":""}`;
+       return (0, nh.jsxs)("svg", {
+         className: "AchievementIconArt",
+         viewBox: "-8 -8 144 144",
+         children: [(0, nh.jsxs)("filter", {
+           id: vh,
+           colorInterpolationFilters: "sRGB",
+           children: [(0, nh.jsx)("feComponentTransfer", {
+             in: Bh ? "SourceAlpha" : "SourceGraphic",
+             result: "art",
+ ... (138 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L20-L21` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/318.js#L179) · [Before (L20-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/318.js#L20-L21)

```diff
-         difficulty: fZ,
-         labelShown: QZ = !0
+         achievementKey: bh
```

#### 7. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L23-L38` → after: `L181-L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L181-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/318.js#L181-L186) · [Before (L23-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/318.js#L23-L38)

```diff
-       const {
-         t: rZ
-       } = (0, sZ.J)(), NZ = aZ.f.indexOf(fZ) + 1;
-       return (0, pZ.jsxs)("span", {
-         className: `AchievementDifficultyPips ${yZ(fZ)}`,
-         children: [(0, pZ.jsx)("span", {
-           className: "AchievementDifficultyPipRow",
-           "aria-hidden": !0,
-           children: aZ.f.map(((ZZ, fZ) => (0, pZ.jsx)("span", {
-             className: fZ < NZ ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
-           }, ZZ)))
-         }), (0, pZ.jsx)("span", {
-           className: QZ ? "AchievementDifficultyLabel" : "VisuallyHidden",
-           children: (0, GZ.n)(rZ, fZ)
-         })]
-       })
+       const Bh = (0, Vh.q)(bh);
+       return Bh && xh.e.getDefinition(bh) ? (0, vh.jsx)(kh.e, {
+         scope: Bh.scope,
+         id: Bh.name,
+         locked: !1
+       }) : null
```

#### 8. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L40-L839` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/318.js#L188) · [Before (L40-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/318.js#L40-L839)

```diff
-   },
-   44979: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => yZ
-     });
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(1509),
-       pZ = QZ(1395);
- 
-     function yZ(ZZ) {
-       let {
-         value: fZ,
-         target: QZ,
-         compact: aZ = !1
-       } = ZZ;
- ... (784 more removed lines; see GitHub link above)
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/319.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/319.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9)

#### 1. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4-L96` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L4) · [Before (L4-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/319.js#L4-L96)

```diff
-   44679: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => pZ
-     });
-     var aZ = QZ(1866),
-       sZ = QZ(859);
- 
-     function GZ() {
-       return Date.now() - performance.now()
-     }
-     class pZ {
-       constructor() {
-         this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = GZ(), this.focused = !0, this.blurred = !1, this.resumed = !1, this.viewChanges = [], this.viewObserver = null, this.viewSentinel = null … [truncated]
-           for (const fZ of ZZ) this.viewChanges.push([fZ.time, fZ.isIntersecting]);
-           this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
-         }, this.onHeartbeat = () => {
- ... (77 more removed lines; see GitHub link above)
+   42551: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L99-L102` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L7-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L7-L8) · [Before (L99-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/319.js#L99-L102)

```diff
-       f: () => yZ,
-       h: () => NZ,
-       i: () => rZ,
-       j: () => oZ
+       e: () => Wh,
+       h: () => oh
```

#### 3. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L104-L166` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L10) · [Before (L104-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/319.js#L104-L166)

```diff
-     var aZ = QZ(475),
-       sZ = QZ(2341),
-       GZ = QZ(8385);
-     class pZ {
-       constructor(ZZ, fZ) {
-         this.width = ZZ, this.capacity = fZ, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ZZ * fZ)
-       }
-       push(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const QZ = this.data,
-           aZ = this.next * this.width;
-         for (let sZ = 0; sZ < this.width; sZ++) QZ[aZ + sZ] = ZZ[fZ + sZ];
-         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
-       }
-       rows() {
-         let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
- ... (47 more removed lines; see GitHub link above)
+     var xh = Bh(5052);
```

#### 4. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L169-L280` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L13-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L13-L14) · [Before (L169-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/319.js#L169-L280)

```diff
-       return "js" === ZZ ? gZ.jsClient : gZ.wasmClient
-     }
-     class hZ {
-       constructor() {
-         this.steps = new pZ(yZ, IZ), this.events = new pZ(KZ.length, IZ), this.frames = new pZ(vZ.length, IZ), this.cameraSets = new pZ(GZ.t, 256), this.changes = new pZ(qZ.length, 256)
-       }
-     }
-     const oZ = new class {
-       constructor() {
-         this.rings = null, this.sample = new Float64Array(KZ.length), this.startedClient = null, this.startedAtMs = 0
-       }
-       get client() {
-         return this.startedClient
-       }
-       start(ZZ, fZ) {
-         this.startedClient = ZZ, this.startedAtMs = performance.now(), null !== this.rings ? this.change(zZ(ZZ)) : fZ && this.allocate()
- ... (96 more removed lines; see GitHub link above)
+       return Number.isInteger(hh) && hh > 0 && hh <= xh.x
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L282-L283` → after: `L16-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L16-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L16-L23) · [Before (L282-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/319.js#L282-L283)

```diff
-     function sZ() {
-       aZ = performance.now()
+     function kh(hh, bh, Bh, kh) {
+       const Zh = (0, xh.Bb)(bh);
+       return void 0 === bh.reward || kh && Vh(bh.reward) || Zh.push(`reward must be an integer 1-${xh.x}, in a set with a reward`), (0, xh.xb)(hh) || Zh.push(`id must match ${xh.k} and not be a prototype key`), bh.progress && (Object.hasOwn(Bh, bh.progress.counter) || Zh.push(`pr … [truncated]
+     }
+     const Oh = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
+ 
+     function vh(hh) {
+       return void 0 === hh || /(Z|[+-]\d\d:\d\d)$/.test(hh) && !Number.isNaN(Date.parse(hh))
```

#### 6. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L287-L471` → after: `L27-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L27-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L27-L71) · [Before (L287-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/319.js#L287-L471)

```diff
-       return fZ - aZ <= ZZ
-     }
-   },
-   44672: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => aZ
-     });
-     const aZ = {
-       stop: () => aZ,
-       fade: () => aZ,
-       rate: () => aZ,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => aZ,
-       setPannerAttr: () => aZ,
-       setPosition: () => aZ,
- ... (169 more removed lines; see GitHub link above)
+       return void 0 === bh || void 0 !== hh.retiresAt && Date.parse(hh.retiresAt) <= Date.parse(bh) ? hh : {
+         ...hh,
+         retiresAt: bh
+       }
+     }
+     const Rh = function(hh) {
+         var bh, Bh, Rh, nh, oh;
+         const Wh = null !== (bh = hh.counters) && void 0 !== bh ? bh : {},
+           Th = function(hh) {
+             const bh = [],
+               Bh = hh.scope === xh.qb;
+             (0, xh.xb)(hh.scope) || bh.push(`scope must match ${xh.k} and not be a prototype key`), Bh !== (hh.games === xh.G) ? bh.push(`games is "${xh.G}" exactly for the ${xh.qb} set`) : 0 === hh.games.length && bh.push("games must list at least one analytics id"), Number.isNa … [truncated]
+             const {
+               seedVersion: Vh = null
+             } = hh;
+             null === Vh || Number.isInteger(Vh) && Vh > 0 || bh.push("seedVersion must be a positive integer");
+ ... (29 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L473-L482` → after: `L73-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L73-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L73-L152) · [Before (L473-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/319.js#L473-L482)

```diff
-       },
-       KZ = {
-         states: {
-           ...NZ("states"),
-           localPlayerAlive: CZ
-         },
-         events: {
-           ...NZ("events"),
-           localPlayerAliveSet: {
-             watch: CZ.watch
+         if (Th.length > 0) {
+           const bh = `Invalid achievement set "${hh.scope}":\n${Th.join("\n")}`;
+           0, console.error(bh)
+         }
+         return {
+           scope: hh.scope,
+           games: hh.games,
+           earnIn: null !== (Rh = hh.earnIn) && void 0 !== Rh ? Rh : "publicLobbies",
+           seedVersion: null !== (nh = hh.seedVersion) && void 0 !== nh ? nh : null,
+           killsPerVictim: null !== (oh = hh.killsPerVictim) && void 0 !== oh ? oh : 3,
+           reward: th,
+           launchedAt: hh.launchedAt,
+           counters: Wh,
+           achievements: Xh
+         }
+       }({
+ ... (64 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L485-L541` → after: `L155-L684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L155-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L155-L684) · [Before (L485-L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/319.js#L485-L541)

```diff
-         commands: {
-           ...NZ("commands"),
-           respawn: () => {
-             var ZZ;
-             null === (ZZ = (0, GZ.h)()) || void 0 === ZZ || ZZ.respawn()
-           },
-           playEmote: ZZ => {
-             var fZ;
-             null === (fZ = (0, GZ.h)()) || void 0 === fZ || fZ.send(yZ.b.PlayEmote, (0, yZ.K)({
-               Xy: ZZ
-             }))
-           },
-           applyTemporaryThirdPerson: ZZ => {
-             var fZ;
-             let {
-               durationMs: QZ
- ... (41 more removed lines; see GitHub link above)
+         achievements: {
+           welcome: {
+             title: "Welcome to Bloxd",
+             description: "Join your first game",
+             category: "general"
+           },
+           games_10: {
+             title: "Regular",
+             description: "Play 10 games",
+             category: "general",
+             progress: {
+               counter: "games_played",
+               target: 10
+             }
+           },
+           games_25: {
+ ... (514 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L544-L565` → after: `L687-L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L687-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L687-L696) · [Before (L544-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/319.js#L544-L565)

```diff
-       }
-   },
-   44718: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => gZ,
-       f: () => NZ,
-       h: () => rZ
-     });
-     var aZ = QZ(8385),
-       sZ = QZ(4543),
-       GZ = QZ(8169);
-     let pZ = !1,
-       yZ = !1;
- 
-     function rZ(ZZ) {
-       pZ = !0;
- ... (6 more removed lines; see GitHub link above)
+       }),
+       nh = [{
+         set: Rh
+       }],
+       oh = nh.map((hh => {
+         let {
+           set: bh
+         } = hh;
+         return bh.scope
+       }));
```

#### 10. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L568-L588` → after: `L699-L702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L699-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L699-L702) · [Before (L568-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/319.js#L568-L588)

```diff
-       if (pZ) return !1;
-       switch (ZZ) {
-         case aZ.hb.MouseDown:
-         case aZ.hb.MouseUp:
-         case aZ.hb.TouchStart:
-         case aZ.hb.TouchEnd:
-         case aZ.hb.TouchCancel:
-         case aZ.hb.TouchButton:
-           return !0;
-         case aZ.hb.KeyDown:
-         case aZ.hb.KeyUp:
-           return 0 === (fZ & sZ.h.Repeat) && !(0, GZ.d)(document.activeElement);
-         default:
-           return !1
-       }
-     }
- ... (5 more removed lines; see GitHub link above)
+       var Bh;
+       let xh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+       const Vh = null === (Bh = nh.find((bh => bh.set.scope === hh))) || void 0 === Bh ? void 0 : Bh.set;
+       return void 0 !== Vh && Object.hasOwn("achievement" === xh ? Vh.achievements : Vh.counters, bh)
```

#### 11. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L591` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L705) · [Before (L591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/319.js#L591)

```diff
-   44838: (ZZ, fZ, QZ) => {
+   42555: (hh, bh, Bh) => {
```

#### 12. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L593-L599` → after: `L707-L708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L707-L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L707-L708) · [Before (L593-L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/319.js#L593-L599)

```diff
-       d: () => aZ
-     });
-     const aZ = 2e3
-   },
-   44843: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => pZ,
+       c: () => vh,
+       g: () => Oh,
```

#### 13. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L603` → after: `L712-L713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L712-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L712-L713) · [Before (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/319.js#L603)

```diff
-     let aZ = null;
+     var xh = Bh(2038),
+       Vh = Bh(5052);
```

#### 14. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L606` → after: `L716-L726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L716-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L716-L726) · [Before (L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/319.js#L606)

```diff
-       aZ = ZZ
+       return null !== function(hh) {
+         return (0, xh.e)(hh)
+       }(hh)
+     }
+ 
+     function Oh(hh, bh) {
+       return kh(bh) ? (0, Vh.mb)(hh) : 0
+     }
+ 
+     function vh(hh, bh, Bh) {
+       return null !== bh || Oh(hh, Bh) > 0
```

#### 15. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L610-L615` → after: `L730-L737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L730-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L730-L737) · [Before (L610-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/319.js#L610-L615)

```diff
-       aZ === ZZ && (aZ = null)
-     }
- 
-     function pZ() {
-       var ZZ;
-       null === (ZZ = aZ) || void 0 === ZZ || ZZ()
+       let bh = null;
+       for (const {
+           startsAtMs: Bh,
+           endsAtMs: Vh
+         }
+         of xh.m)
+         for (const xh of [Bh, Vh]) xh > hh && (null === bh || xh < bh) && (bh = xh);
+       return bh
```

#### 16. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L618-L620` → after: `L740-L806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L740-L806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L740-L806) · [Before (L618-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/319.js#L618-L620)

```diff
-   44684: (ZZ, fZ, QZ) => {
-     function aZ(ZZ, fZ) {
-       if (!Object.prototype.hasOwnProperty.call(ZZ, fZ)) throw new TypeError("attempted to use private field on non-instance");
+   42542: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => vh,
+       e: () => Zh
+     });
+     var xh = Bh(5049),
+       Vh = Bh(5052),
+       kh = Bh(42551),
+       Oh = Bh(42555);
+     class vh {
+       constructor(hh) {
+         this.sets = hh, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
+         const bh = hh.filter((hh => hh.games === Vh.G));
+         if (1 !== bh.length) throw new Error(`Expected one global achievement set, got ${bh.length}`);
+         this.globalSet = bh[0];
+         for (const Bh of hh) this.add(Bh);
+ ... (51 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L622-L635` → after: `L808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/319.js#L808) · [Before (L622-L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/319.js#L622-L635)

```diff
-     }
-     QZ.d(fZ, {
-       b: () => aZ
-     })
-   },
-   44693: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => sZ
-     });
-     var aZ = 0;
- 
-     function sZ(ZZ) {
-       return "__private_" + aZ++ + "_" + ZZ
-     }
+     })).sort(((hh, bh) => Number(bh.games === Vh.G) - Number(hh.games === Vh.G) || (hh.scope < bh.scope ? -1 : hh.scope > bh.scope ? 1 : 0))))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/320.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/320.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d)

#### 1. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/320.js#L4-L9) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/320.js#L4-L6)

```diff
-   42640: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       showInterestPopup: () => rZ
+   42568: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       getPlayerAchievementsRequest: () => lh,
+       invalidatePlayerAchievements: () => th,
+       prefetchPlayerAchievements: () => Ch,
+       usePlayerAchievements: () => ih
```

#### 2. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L8-L13` → after: `L11-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L11-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/320.js#L11-L25) · [Before (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/320.js#L8-L13)

```diff
-     QZ(7550);
-     var aZ = QZ(74),
-       sZ = QZ(1782),
-       GZ = QZ(7555),
-       pZ = QZ(7175),
-       yZ = QZ(1395);
+     var xh = Bh(52),
+       Vh = Bh(2185),
+       kh = Bh.n(Vh),
+       Oh = Bh(395),
+       vh = Bh(419),
+       Zh = Bh(2419),
+       Rh = Bh(1965),
+       nh = Bh(2198),
+       oh = Bh(2192),
+       Wh = Bh(1388);
+     const Th = new(kh())({
+         ttl: 6e4,
+         max: 100
+       }),
+       Hh = new Set;
```

#### 3. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L16-L32` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/320.js#L28-L29) · [Before (L16-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/320.js#L16-L32)

```diff
-       const ZZ = {
-         saved: !1
-       };
-       return sZ.NotificationProvider.showCustomPopup({
-         body: fZ => (0, yZ.jsx)(NZ, {
-           onSave: QZ => {
-             ZZ.saved = !0, (0, pZ.m)(QZ), fZ()
-           },
-           onSkip: fZ
-         }),
-         middleScreenPopupClassName: "InterestPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         onClose: () => {
-           ZZ.saved || (0, pZ.q)("popup")
-         }
- ... (1 more removed lines; see GitHub link above)
+       Th.clear();
+       for (const hh of Hh) hh()
```

#### 4. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L36-L39` → after: `L33-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L33-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/320.js#L33-L97) · [Before (L36-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/320.js#L36-L39)

```diff
-       let {
-         onSave: fZ,
-         onSkip: QZ
-       } = ZZ;
+       var bh, Bh, xh;
+       return `${null!==(bh=hh.playerUrlId)&&void 0!==bh?bh:""}|${null!==(Bh=hh.playerLowerCaseName)&&void 0!==Bh?Bh:""}|${null!==(xh=hh.achScope)&&void 0!==xh?xh:""}|${!0===hh.achAll}`
+     }
+     const Xh = new Set([420, 435]),
+       Kh = new WeakSet;
+     const mh = 1500;
+ 
+     function wh(hh, bh) {
+       const Bh = fh(bh),
+         xh = Th.get(Bh);
+       if ((null === xh || void 0 === xh ? void 0 : xh.userContext) === hh) return xh.response;
+       const Vh = async function(hh, bh) {
+         try {
+           return await hh()
+         } catch (xh) {
+           var Bh;
+ ... (49 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L41-L46` → after: `L99-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L99-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/320.js#L99-L141) · [Before (L41-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/320.js#L41-L46)

```diff
-         (0, pZ.l)()
-       }), []), (0, yZ.jsx)(GZ.b, {
-         onSave: fZ,
-         onSkip: QZ,
-         padDefaultFocus: !0
-       })
+         const hh = () => {
+           Th((hh => hh + 1))
+         };
+         return Hh.add(hh), () => {
+           Hh.delete(hh)
+         }
+       }), []), (0, xh.useEffect)((() => {
+         if (null === Zh || Bh) return;
+         let hh = !0;
+         return nh((hh => hh.key === Zh && hh.userContext === bh && "loaded" === hh.state.status ? hh : {
+           key: Zh,
+           userContext: bh,
+           state: {
+             status: "loading"
+           }
+         })), wh(bh, {
+ ... (27 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/321.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/321.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49)

#### 1. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/321.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/321.js#L2)

```diff
- export const ids = [321];
+ export const ids = [320, 321];
```

#### 2. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/321.js#L4-L7) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/321.js#L4-L6)

```diff
-   42678: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       PartyStripFigures: () => nZ
+   44911: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => Zh,
+       f: () => vh
```

#### 3. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L8-L128` → after: `L9-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L9-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/321.js#L9-L18) · [Before (L8-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/321.js#L8-L128)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(7618),
-       GZ = QZ(39895),
-       pZ = QZ(42682),
-       yZ = QZ(42698),
-       rZ = QZ(7610),
-       NZ = QZ(42087),
-       gZ = QZ(42100),
-       IZ = QZ(7615);
- 
-     function CZ(ZZ) {
-       return (0, NZ.d)(ZZ)
-     }
-     class KZ {
-       constructor(ZZ, fZ, QZ) {
-         this.container = ZZ, this.onDone = QZ, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.oC = () => {
- ... (105 more removed lines; see GitHub link above)
+     var xh = Bh(5052),
+       Vh = Bh(1467),
+       kh = Bh(42561),
+       Oh = Bh(1364);
+ 
+     function vh(hh) {
+       return `AchievementDifficulty-${hh}`
+     }
+ 
+     function Zh(hh) {
```

#### 4. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L130-L132` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L20-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/321.js#L20-L21) · [Before (L130-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/321.js#L130-L132)

```diff
-         people: fZ,
-         onShown: QZ,
-         onStills: NZ
+         difficulty: bh,
+         labelShown: Bh = !0
```

#### 5. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L134-L175` → after: `L23-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L23-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/321.js#L23-L37) · [Before (L134-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/321.js#L134-L175)

```diff
-       const gZ = (0, aZ.useRef)(null),
-         IZ = (0, aZ.useRef)(QZ);
-       IZ.current = QZ;
-       const CZ = (0, aZ.useRef)(!1),
-         vZ = (0, aZ.useRef)(null),
-         uZ = fZ.map((ZZ => Object.entries((0, sZ.m)(ZZ.cosmetics)))),
-         qZ = JSON.stringify(uZ),
-         zZ = (0, aZ.useMemo)((() => {
-           const ZZ = uZ.map(((ZZ, fZ) => ({
-             cosmetics: ZZ,
-             size: 0 === fZ ? rZ.h : rZ.i,
-             WH: null,
-             animation: pZ.g,
-             lift: rZ.d
-           })));
-           return {
- ... (26 more removed lines; see GitHub link above)
+       const {
+         t: Zh
+       } = (0, Vh.D)(), Rh = xh.g.indexOf(bh) + 1;
+       return (0, Oh.jsxs)("span", {
+         className: `AchievementDifficultyPips ${vh(bh)}`,
+         children: [(0, Oh.jsx)("span", {
+           className: "AchievementDifficultyPipRow",
+           "aria-hidden": !0,
+           children: xh.g.map(((hh, bh) => (0, Oh.jsx)("span", {
+             className: bh < Rh ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
+           }, hh)))
+         }), (0, Oh.jsx)("span", {
+           className: Bh ? "AchievementDifficultyLabel" : "VisuallyHidden",
+           children: (0, kh.j)(Zh, bh)
+         })]
```

#### 6. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L177` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/321.js#L39) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/321.js#L177)

```diff
-     }))
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L179` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/321.js#L41) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/321.js#L179)

```diff
-   42698: (ZZ, fZ, QZ) => {
+   44902: (hh, bh, Bh) => {
```

#### 8. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L183-L184` → after: `L45-L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L45-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/321.js#L45-L441) · [Before (L183-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/321.js#L183-L184)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(6141);
+     var xh = Bh(1326),
+       Vh = Bh.n(xh),
+       kh = Bh(1467),
+       Oh = Bh(1364);
+ 
+     function vh(hh) {
+       let {
+         value: bh,
+         target: Bh,
+         compact: xh = !1
+       } = hh;
+       const {
+         t: vh,
+         selectedLanguage: Zh
+       } = (0, kh.D)(), Rh = vh("achievements:progress", {
+         value: bh.toLocaleString(Zh.code),
+ ... (381 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L187-L201` → after: `L444-L484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L444-L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/321.js#L444-L484) · [Before (L187-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/321.js#L187-L201)

```diff
-       const GZ = (0, aZ.useRef)(null),
-         {
-           width: pZ,
-           height: yZ
-         } = (0, sZ.b)(ZZ);
-       (0, aZ.useEffect)((() => {
-         const QZ = fZ(ZZ.current);
-         return GZ.current = QZ, () => {
-           QZ.close(), GZ.current = null
-         }
-       }), [ZZ, fZ]), (0, aZ.useEffect)((() => {
-         pZ <= 0 || yZ <= 0 || GZ.current.resize(pZ, yZ)
-       }), [pZ, yZ]), (0, aZ.useEffect)((() => {
-         GZ.current.show(QZ)
-       }), [QZ])
+       const xh = Object.keys(bh.achievements).filter((hh => (0, Vh.ub)(bh.achievements[hh], Bh))).map((Bh => (0, vh.l)(hh, bh, Bh))).filter((hh => null !== hh.unlockedAt)),
+         Oh = Object.keys(bh.counters).map((hh => ({
+           counter: hh,
+           ids: (0, Vh.T)(bh, hh)
+         })));
+       return (0, kh.g)(xh, Oh)
+     }
+ 
+     function wh(hh, bh) {
+       const Bh = [],
+         xh = [];
+       for (const Vh of hh.shown.sets) {
+         const Oh = mh(hh, Vh, bh);
+         0 !== Oh.length && ((0, kh.B)(Vh, bh) ? Bh.push(...Oh) : xh.push({
+           set: Vh,
+           badges: Oh
+ ... (25 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L204` → after: `L487-L821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L487-L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/321.js#L487-L821) · [Before (L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/321.js#L204)

```diff
-   42682: (ZZ, fZ, QZ) => {
+   44923: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       A: () => Qh,
+       c: () => Hh,
+       f: () => ih,
+       j: () => Xh,
+       l: () => Th,
+       m: () => fh,
+       o: () => mh,
+       s: () => th,
+       w: () => Ch,
+       y: () => wh
+     });
+     var xh = Bh(119),
+       Vh = Bh(5052),
+       kh = Bh(5049),
+ ... (319 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L210-L262` → after: `L827-L839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L827-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/321.js#L827-L839) · [Before (L210-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/321.js#L210-L262)

```diff
-     var aZ = QZ(42695),
-       sZ = QZ(42688);
- 
-     function GZ(ZZ, fZ) {
-       let [QZ, aZ, sZ] = ZZ;
-       return [0, .5, 1].map((ZZ => ({
-         timeFraction: ZZ,
-         rotation: {
-           hG: "catmull-rom-spline",
-           point: [QZ, aZ, sZ + (.5 === ZZ ? fZ : 0)]
-         }
-       })))
-     }
- 
-     function pZ(ZZ, fZ, QZ) {
-       return {
- ... (37 more removed lines; see GitHub link above)
+     const xh = "Plugin|Achievements",
+       Vh = 8,
+       kh = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
+ 
+     function Oh(hh) {
+       return "object" === typeof hh && null !== hh && !Array.isArray(hh)
+     }
+ 
+     function vh(hh) {
+       return Oh(hh) && kh.includes(hh.achKind) ? hh : (console.warn("Ignored a malformed achievements message"), null)
+     }
+   },
+   44905: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/322.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/322.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c)

#### 1. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L4-L18` → after: `L4-L453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L4-L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/322.js#L4-L453) · [Before (L4-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/322.js#L4-L18)

```diff
-   55088: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       PostMatchWinners: () => KZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(1360),
-       GZ = QZ.n(sZ),
-       pZ = QZ(39895),
-       yZ = QZ(42682),
-       rZ = QZ(42698),
-       NZ = QZ(2696),
-       gZ = QZ(10630),
-       IZ = QZ(10621),
-       CZ = QZ(1395);
-     const KZ = (0, aZ.memo)((function(ZZ) {
+   44616: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Oh
+     });
+     var xh = Bh(1876),
+       Vh = Bh(845);
+ 
+     function kh() {
+       return Date.now() - performance.now()
+     }
+     class Oh {
+       constructor() {
+         this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = kh(), this.focused = !0, this.blurred = !1, this.resumed = !1, this.viewChanges = [], this.viewObserver = null, this.viewSentinel = null … [truncated]
+           for (const bh of hh) this.viewChanges.push([bh.time, bh.isIntersecting]);
+           this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
+         }, this.onHeartbeat = () => {
+ ... (434 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L20-L41` → after: `L455-L478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L455-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/322.js#L455-L478) · [Before (L20-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/322.js#L20-L41)

```diff
-       let {
-         view: sZ
-       } = ZZ;
-       const KZ = (0, NZ.i)("players"),
-         vZ = (0, aZ.useRef)(null),
-         uZ = sZ.winners.slice(0, (0, gZ.s)(sZ)),
-         qZ = sZ.winners.length - uZ.length,
-         zZ = (0, aZ.useMemo)((() => uZ.map((ZZ => ({
-           cosmetics: (0, gZ.f)(ZZ, KZ.byId),
-           size: 1.15,
-           WH: null,
-           animation: yZ.g
-         })))), [sZ.report]),
-         hZ = (0, aZ.useMemo)((() => ({
-           figures: zZ,
-           shown: zZ.map((() => !0))
- ... (6 more removed lines; see GitHub link above)
+       return null === (hh = null === (bh = (0, kh.h)()) || void 0 === bh ? void 0 : bh.localPlayerAlive()) || void 0 === hh || hh
+     }
+ 
+     function oh() {
+       var hh, bh;
+       return null !== (hh = null === (bh = (0, kh.h)()) || void 0 === bh ? void 0 : bh.localDeaths()) && void 0 !== hh ? hh : null
+     }
+     const Wh = {
+         current: nh,
+         watch: hh => {
+           let bh = nh(),
+             Bh = oh();
+           return (0, Vh.r)((() => {
+             const xh = nh(),
+               Vh = oh(),
+               kh = null !== Vh && null !== Bh && Vh !== Bh;
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L43-L69` → after: `L480-L623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L480-L623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/322.js#L480-L623) · [Before (L43-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/322.js#L43-L69)

```diff
-         children: [(0, CZ.jsx)("div", {
-           className: "PostMatchWinnersStage",
-           children: (0, CZ.jsx)("div", {
-             className: "PostMatchWinnersFigures MobPreview",
-             ref: vZ
-           })
-         }), (0, CZ.jsx)("div", {
-           className: "PostMatchWinnersNames",
-           children: uZ.map((ZZ => (0, CZ.jsxs)("div", {
-             className: GZ()("PostMatchWinnersName", {
-               IsLocal: ZZ.isLocal
-             }),
-             children: [(0, CZ.jsx)("span", {
-               className: "PostMatchWinnersNameText SmallTextBold",
-               children: ZZ.name
-             }), (0, CZ.jsx)(IZ.b, {
- ... (11 more removed lines; see GitHub link above)
+         events: {
+           ...Rh("events"),
+           localPlayerAliveSet: {
+             watch: Wh.watch
+           }
+         },
+         commands: {
+           ...Rh("commands"),
+           respawn: () => {
+             var hh;
+             null === (hh = (0, kh.h)()) || void 0 === hh || hh.respawn()
+           },
+           playEmote: hh => {
+             var bh;
+             null === (bh = (0, kh.h)()) || void 0 === bh || bh.send(vh.c.PlayEmote, (0, vh.J)({
+               EZ: hh
+ ... (128 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L72-L151` → after: `L626-L636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L626-L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/322.js#L626-L636) · [Before (L72-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/322.js#L72-L151)

```diff
-     });
-     var aZ = QZ(74),
-       sZ = QZ(6141);
- 
-     function GZ(ZZ, fZ, QZ) {
-       const GZ = (0, aZ.useRef)(null),
-         {
-           width: pZ,
-           height: yZ
-         } = (0, sZ.b)(ZZ);
-       (0, aZ.useEffect)((() => {
-         const QZ = fZ(ZZ.current);
-         return GZ.current = QZ, () => {
-           QZ.close(), GZ.current = null
-         }
-       }), [ZZ, fZ]), (0, aZ.useEffect)((() => {
- ... (64 more removed lines; see GitHub link above)
+     })
+   },
+   44625: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Vh
+     });
+     var xh = 0;
+ 
+     function Vh(hh) {
+       return "__private_" + xh++ + "_" + hh
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/323.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/323.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3)

#### 1. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/323.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/323.js#L4)

```diff
-   42688: (ZZ, fZ, QZ) => {
+   42603: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/323.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/323.js#L6-L7)

```diff
-       c: () => sZ,
-       g: () => GZ
+       showInterestPopup: () => Zh
```

#### 3. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L9` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/323.js#L8-L13) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/323.js#L9)

```diff
-     const aZ = new WeakMap;
+     Bh(7593);
+     var xh = Bh(52),
+       Vh = Bh(1804),
+       kh = Bh(7597),
+       Oh = Bh(7236),
+       vh = Bh(1364);
```

#### 4. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L11-L12` → after: `L15-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L15-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/323.js#L15-L32) · [Before (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/323.js#L11-L12)

```diff
-     function sZ(ZZ, fZ) {
-       return aZ.set(ZZ, fZ), ZZ
+     function Zh() {
+       const hh = {
+         saved: !1
+       };
+       return Vh.NotificationProvider.showCustomPopup({
+         body: bh => (0, vh.jsx)(Rh, {
+           onSave: Bh => {
+             hh.saved = !0, (0, Oh.l)(Bh), bh()
+           },
+           onSkip: bh
+         }),
+         middleScreenPopupClassName: "InterestPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         onClose: () => {
+           hh.saved || (0, Oh.n)("popup")
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L16-L17` → after: `L36-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L36-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/323.js#L36-L46) · [Before (L16-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/323.js#L16-L17)

```diff
-       var fZ;
-       return null !== (fZ = aZ.get(ZZ)) && void 0 !== fZ ? fZ : null
+       let {
+         onSave: bh,
+         onSkip: Bh
+       } = hh;
+       return (0, xh.useEffect)((() => {
+         (0, Oh.k)()
+       }), []), (0, vh.jsx)(kh.b, {
+         onSave: bh,
+         onSkip: Bh,
+         padDefaultFocus: !0
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/324.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/324.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2)

#### 1. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L4` → after: `L4-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L4-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/324.js#L4-L179) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/324.js#L4)

```diff
-   42716: (ZZ, fZ, QZ) => {
+   42638: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       PartyStripFigures: () => wh
+     });
+     var xh = Bh(52),
+       Vh = Bh(7659),
+       kh = Bh(39863),
+       Oh = Bh(42646),
+       vh = Bh(42665),
+       Zh = Bh(7650),
+       Rh = Bh(42027),
+       nh = Bh(42041),
+       oh = Bh(7655);
+ 
+     function Wh(hh) {
+       return (0, Rh.c)(hh)
+ ... (160 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L6` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/324.js#L181) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/324.js#L6)

```diff
-       settleGuestBackupConflict: () => KZ
+       d: () => kh
```

#### 3. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L8-L39` → after: `L183-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L183-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/324.js#L183-L251) · [Before (L8-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/324.js#L8-L39)

```diff
-     var aZ = QZ(1203),
-       sZ = QZ(2559),
-       GZ = QZ(1621),
-       pZ = QZ(2497),
-       yZ = QZ(20),
-       rZ = QZ(3020),
-       NZ = QZ(1514),
-       gZ = QZ(1138),
-       IZ = QZ(1428),
-       CZ = QZ(3031);
-     async function KZ() {
-       try {
-         await pZ.b;
-         const fZ = await IZ.userContextManager.getCurrentUserContext(),
-           QZ = gZ.b.heldConflict();
-         if (null === QZ) return;
- ... (16 more removed lines; see GitHub link above)
+     var xh = Bh(52),
+       Vh = Bh(6195);
+ 
+     function kh(hh, bh, Bh) {
+       const kh = (0, xh.useRef)(null),
+         {
+           width: Oh,
+           height: vh
+         } = (0, Vh.d)(hh);
+       (0, xh.useEffect)((() => {
+         const Bh = bh(hh.current);
+         return kh.current = Bh, () => {
+           Bh.close(), kh.current = null
+         }
+       }), [hh, bh]), (0, xh.useEffect)((() => {
+         Oh <= 0 || vh <= 0 || kh.current.resize(Oh, vh)
+ ... (53 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L41-L80` → after: `L253-L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L253-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/324.js#L253-L261) · [Before (L41-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/324.js#L41-L80)

```diff
-           if (!vZ(await IZ.userContextManager.getCurrentUserContext(), ZZ)) return void uZ("held", ZZ);
-           const {
-             backup: aZ
-           } = ZZ;
-           uZ("yielded", ZZ);
-           const {
-             gameAccountReleased: sZ
-           } = fZ, GZ = await (0, CZ.g)(aZ, {
-             leftKeepsGameAccount: !sZ,
-             gameAccountReleased: sZ
-           });
-           if (GZ !== aZ.accountId) return void console.error(`The app's guest backup gave the device ${aZ.accountId}, but it signed in as ${GZ}`);
-           (0, rZ.i)(await IZ.userContextManager.getCurrentUserContext(), "welcomeBack")
-         }(QZ, aZ)
-       } catch (ZZ) {
-         console.error("Failed to settle the app's guest backup's conflict:", ZZ)
- ... (24 more removed lines; see GitHub link above)
+         }
+       }
+     }
+     const vh = Oh([0, 0, 0], [0, 0, 0], .07),
+       Zh = (0, Vh.c)((0, xh.c)(vh), "mobIdle"),
+       Rh = Oh([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       nh = Oh([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       oh = (0, Vh.c)((0, xh.c)(Rh), "gunReady"),
+       Wh = (0, Vh.c)((0, xh.c)(nh), "gunAimed")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/325.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/325.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5)

#### 1. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/325.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/325.js#L4)

```diff
-   44609: (ZZ, fZ, QZ) => {
+   55232: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/325.js#L6) · [Before (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/325.js#L6-L9)

```diff
-       reportLowDroppedToClassic: () => KZ,
-       reportShaderPackCouldntRun: () => IZ,
-       reportShaderPackFailedInGame: () => CZ,
-       reportShaderPackSession: () => vZ
+       PostMatchWinners: () => Th
```

#### 3. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L11-L18` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L8-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/325.js#L8-L74) · [Before (L11-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/325.js#L11-L18)

```diff
-     var aZ = QZ(459),
-       sZ = QZ(904),
-       GZ = QZ(1946),
-       pZ = QZ(2379),
-       yZ = QZ(1957),
-       rZ = QZ(42741),
-       NZ = QZ(1230),
-       gZ = QZ(42725);
+     var xh = Bh(52),
+       Vh = Bh(1326),
+       kh = Bh.n(Vh),
+       Oh = Bh(39863),
+       vh = Bh(42646),
+       Zh = Bh(42665),
+       Rh = Bh(2706),
+       nh = Bh(10657),
+       oh = Bh(10654),
+       Wh = Bh(1364);
+     const Th = (0, xh.memo)((function(hh) {
+       var bh, Bh;
+       let {
+         view: Vh
+       } = hh;
+       const Th = (0, Rh.m)("players"),
+ ... (51 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L20-L21` → after: `L76-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L76-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/325.js#L76-L111) · [Before (L20-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/325.js#L20-L21)

```diff
-     function IZ(ZZ) {
-       (0, pZ.reportClientError)("matchmake_failed", ZZ, aZ.n[aZ.n.SHADER_PACK])
+     function kh(hh, bh, Bh) {
+       const kh = (0, xh.useRef)(null),
+         {
+           width: Oh,
+           height: vh
+         } = (0, Vh.d)(hh);
+       (0, xh.useEffect)((() => {
+         const Bh = bh(hh.current);
+         return kh.current = Bh, () => {
+           Bh.close(), kh.current = null
+         }
+       }), [hh, bh]), (0, xh.useEffect)((() => {
+         Oh <= 0 || vh <= 0 || kh.current.resize(Oh, vh)
+       }), [Oh, vh]), (0, xh.useEffect)((() => {
+         kh.current.show(Bh)
+       }), [Bh])
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L24-L35` → after: `L114-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L114-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/325.js#L114-L142) · [Before (L24-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/325.js#L24-L35)

```diff
-     function CZ() {
-       IZ("shaderPack:failedToCompile"), gZ.shaderPackPage.loadActivePreset().then((async ZZ => {
-         if (null !== ZZ && void 0 !== ZZ && ZZ.presetCopy) {
-           const {
-             turnOffFailedPreset: fZ
-           } = await QZ.e(201).then((() => QZ(10884)));
-           await fZ(ZZ.presetCopy)
-         } else if (null !== ZZ && void 0 !== ZZ && ZZ.fromTestArm) {
-           const {
-             noteShaderPackPresetV2LowFailed: ZZ
-           } = await Promise.resolve().then((() => QZ(6261)));
-           ZZ()
+     function Oh(hh, bh, Bh) {
+       return {
+         qx: 3200,
+         loop: !0,
+         Dx: {
+           Root: {
+             timeline: [0, .5, 1].map((hh => ({
+               timeFraction: hh,
+               position: {
+                 yx: "catmull-rom-spline",
+                 point: [0, .5 === hh ? .18 : 0, 0]
+               }
+             })))
+           },
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((hh => ({
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L37-L39` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/325.js#L144) · [Before (L37-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/325.js#L37-L39)

```diff
-       })).catch((ZZ => {
-         console.error("Failed to turn off the shader pack preset", ZZ)
-       }))
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L41-L126` → after: `L146-L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L146-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/325.js#L146-L151) · [Before (L41-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/325.js#L41-L126)

```diff
- 
-     function KZ() {
-       IZ("shaderPack:lowDroppedToClassic"), gZ.shaderPackPage.loadActivePreset().then((async ZZ => {
-         if (null !== ZZ && void 0 !== ZZ && ZZ.presetCopy) {
-           const {
-             turnOffFailedPreset: fZ
-           } = await QZ.e(201).then((() => QZ(10884)));
-           await fZ(ZZ.presetCopy)
-         } else if (null !== ZZ && void 0 !== ZZ && ZZ.fromTestArm) {
-           const {
-             noteShaderPackPresetV2LowDroppedOnGl: ZZ
-           } = await Promise.resolve().then((() => QZ(6261)));
-           ZZ()
-         }
-       })).catch((ZZ => {
-         console.error("Failed to turn off the Low WebGL2 dropped", ZZ)
- ... (70 more removed lines; see GitHub link above)
+     const vh = Oh([0, 0, 0], [0, 0, 0], .07),
+       Zh = (0, Vh.c)((0, xh.c)(vh), "mobIdle"),
+       Rh = Oh([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       nh = Oh([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       oh = (0, Vh.c)((0, xh.c)(Rh), "gunReady"),
+       Wh = (0, Vh.c)((0, xh.c)(nh), "gunAimed")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/326.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/326.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a)

#### 1. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L4-L138` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/326.js#L4-L7) · [Before (L4-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/326.js#L4-L138)

```diff
-   54711: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       CLASSIC_MAX_PLAYERS: () => tZ.b,
-       DOCS_AGENT_PART_CHARS: () => Df.c,
-       DOCS_LLMS_FULL_TXT_PATH: () => Df.g,
-       DOCS_LLMS_TXT_PATH: () => Df.j,
-       DOCS_LLMS_TXT_URL: () => Df.k,
-       DOCS_SLUG_PATTERN: () => Df.m,
-       ROOT_LLMS_TXT_PATH: () => Df.n,
-       allGamemodeSettings: () => aZ.e,
-       arcadeModeStaticConfig: () => qZ.b,
-       arenaStaticConfig: () => yf,
-       backroomsStaticConfig: () => pf.d,
-       battleBoxStaticConfig: () => If,
-       bedwarsStaticConfig: () => XZ.c,
-       bloxdAggregatorConfig: () => rZ.d,
- ... (119 more removed lines; see GitHub link above)
+   42648: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Vh,
+       e: () => kh
```

#### 2. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L140-L409` → after: `L9-L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L9-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/326.js#L9-L270) · [Before (L140-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/326.js#L140-L409)

```diff
-     var aZ = QZ(143),
-       sZ = QZ(1306),
-       GZ = QZ(42753),
-       pZ = QZ(1323),
-       yZ = QZ(1343),
-       rZ = QZ(1317),
-       NZ = QZ(1299),
-       gZ = QZ(1312),
-       IZ = QZ(1291),
-       CZ = QZ(1286),
-       KZ = QZ(502),
-       vZ = QZ(526),
-       uZ = QZ(504),
-       qZ = QZ(511),
-       zZ = QZ(519),
-       hZ = QZ(522),
- ... (254 more removed lines; see GitHub link above)
+     const xh = new WeakMap;
+ 
+     function Vh(hh, bh) {
+       return xh.set(hh, bh), hh
+     }
+ 
+     function kh(hh) {
+       var bh;
+       return null !== (bh = xh.get(hh)) && void 0 !== bh ? bh : null
+     }
+   },
+   42657: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => vh
+     });
+     let xh = function(hh) {
+ ... (246 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L411-L470` → after: `L272-L316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L272-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/326.js#L272-L316) · [Before (L411-L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/326.js#L411-L470)

```diff
-     var bf = QZ(2027),
-       Af = QZ(2044),
-       Wf = QZ(6932),
-       Sf = QZ(6940),
-       Lf = QZ(2036),
-       ef = QZ(5600),
-       Mf = QZ(2003),
-       Xf = QZ(2062);
- 
-     function df(ZZ, fZ, QZ) {
-       return `<${ZZ}><h2>${(0,Mf.e)(fZ)}</h2>${QZ}</${ZZ}>`
-     }
- 
-     function Ef(ZZ) {
-       return ZZ.map((ZZ => `<p>${(0,Mf.e)(ZZ)}</p>`)).join("")
-     }
- ... (44 more removed lines; see GitHub link above)
+       return {
+         Px: Rh,
+         Ux: oh
+       }
+     }
+ 
+     function th(hh) {
+       return fh("number" === typeof hh ? [hh, hh, hh] : hh)
+     }
+ 
+     function fh(hh) {
+       return [Xh(hh[0]), Xh(hh[1]), Xh(hh[2])]
+     }
+ 
+     function Xh(hh) {
+       return Number.isFinite(hh) ? Math.min(16, Math.max(-16, hh)) : hh
+ ... (29 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/327.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/327.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042)

#### 1. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/327.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/327.js#L4-L6)

```diff
-   43806: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       default: () => mZ
+   42681: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       settleGuestBackupConflict: () => Th
```

#### 2. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8-L194` → after: `L8-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/327.js#L8-L24) · [Before (L8-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/327.js#L8-L194)

```diff
-     QZ(10049);
-     var aZ = QZ(74),
-       sZ = QZ(43811),
-       GZ = QZ(44100),
-       pZ = QZ(44194),
-       yZ = QZ(44229),
-       rZ = QZ(44238),
-       NZ = QZ(44310),
-       gZ = QZ(44319),
-       IZ = QZ(44325),
-       CZ = QZ(44362),
-       KZ = (QZ(44371), QZ(746)),
-       vZ = QZ(913),
-       uZ = QZ(1509),
-       qZ = QZ(20),
-       zZ = QZ(6141),
- ... (171 more removed lines; see GitHub link above)
+     var xh = Bh(1167),
+       Vh = Bh(2576),
+       kh = Bh(1600),
+       Oh = Bh(2324),
+       vh = Bh(19),
+       Zh = Bh(2996),
+       Rh = Bh(1473),
+       nh = Bh(1086),
+       oh = Bh(1391),
+       Wh = Bh(3014);
+     async function Th() {
+       try {
+         await Oh.b;
+         const bh = await oh.userContextManager.getCurrentUserContext(),
+           Bh = nh.e.heldConflict();
+         if (null === Bh) return;
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L197-L247` → after: `L27-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L27-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/327.js#L27-L32) · [Before (L197-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/327.js#L197-L247)

```diff
-           fZ = function(ZZ, fZ) {
-             const QZ = new sZ.d(ZZ, !0, {
-                 stencil: !1
-               }, !0),
-               aZ = new GZ.b(QZ),
-               [KZ, vZ, uZ] = nZ.T;
-             aZ.clearColor = new NZ.e(KZ / 255, vZ / 255, uZ / 255, 1);
-             const qZ = new pZ.e("Heatmap3DCamera", gZ.c.Zero(), aZ);
-             qZ.fov = fZ, qZ.minZ = .05;
-             const zZ = new yZ.e("Heatmap3DLight", new gZ.c(.4, 1, -.6), aZ);
-             zZ.diffuse = NZ.c.White(), zZ.groundColor = NZ.c.Black(), zZ.specular = NZ.c.Black();
-             const hZ = new rZ.d("Heatmap3DCellMaterial", aZ);
-             hZ.diffuseColor = new NZ.c(.4, .4, .4), hZ.emissiveColor = new NZ.c(.62, .62, .62), hZ.specularColor = NZ.c.Black();
-             const oZ = (0, IZ.c)("Heatmap3DCells", {
-               size: 1
-             }, aZ);
- ... (35 more removed lines; see GitHub link above)
+           xh = await (0, oh.postJsonWithMetricsCookiesAndJsonResponse)(`${Rh.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
+             token: Bh.backup.token,
+             unread: Bh.unread
+           }, {
+             retries: 2
+           }, bh.getMetricsCookies())
```

#### 4. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L249` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/327.js#L34) · [Before (L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/327.js#L249)

```diff
-           return console.error("Failed to start the 3D heatmap", QZ), void Kf(!0)
+           return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", hh), void th("held", Bh)
```

#### 5. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L251-L300` → after: `L36-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L36-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/327.js#L36-L39) · [Before (L251-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/327.js#L251-L300)

```diff
-         return gf.current = fZ, fZ.engine.runRenderLoop((() => {
-           const ZZ = fZ.camera;
-           ZZ.fov !== fZ.targetFieldOfView && (ZZ.fov += (fZ.targetFieldOfView - ZZ.fov) * (ZZ.fov > fZ.targetFieldOfView ? .3 : .2), Math.abs(fZ.targetFieldOfView - ZZ.fov) < 5e-4 && (ZZ.fov = fZ.targetFieldOfView), fZ.needsRender = !0), fZ.needsRender && (fZ.ip.render(), fZ.need … [truncated]
-         })), () => {
-           gf.current = null, fZ.engine.dispose()
-         }
-       }), []), (0, aZ.useEffect)((() => {
-         const ZZ = Nf.current;
-         if (!ZZ) return;
-         const fZ = () => {
-             hf.current = !1, uf(document.pointerLockElement === ZZ)
-           },
-           QZ = () => {
-             hf.current && (hf.current = !1, zf(!1))
-           },
-           aZ = fZ => {
- ... (34 more removed lines; see GitHub link above)
+         await async function(hh, bh) {
+           if ("reason" in bh) {
+             var Bh;
+             return "hasProgress" === bh.reason && (null === (Bh = nh.e.heldConflict()) || void 0 === Bh ? void 0 : Bh.pageAccountId) !== hh.pageAccountId ? void th("held", hh) : (await nh.e.settle(), void th("hasProgress" === bh.reason ? "ZW" : bh.reason, hh))
```

#### 6. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L302-L336` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/327.js#L41) · [Before (L302-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/327.js#L302-L336)

```diff
-           wZ(ZZ.cells, Float32Array.from(sZ), Float32Array.from(GZ), GZ.length / 4), ZZ.translucent = {
-             RP: Float32Array.from(pZ),
-             colours: Float32Array.from(yZ),
-             count: yZ.length / 4
-           }, ZZ.translucentSortedFrom = null, jZ(ZZ), ZZ.needsRender = !0
-         }(ZZ, tf, QZ, EZ)
-       }), [tf, QZ, EZ]), (0, aZ.useEffect)((() => {
-         const ZZ = gf.current;
-         null !== ZZ && function(ZZ, fZ) {
-           ZZ.chunkGridOrigin = fZ, ZZ.chunkGridCentre = null, xZ(ZZ)
-         }(ZZ, UZ.min)
-       }), [UZ]), (0, aZ.useEffect)((() => {
-         const ZZ = gf.current;
-         null !== ZZ && function(ZZ, fZ, QZ) {
-           const aZ = [],
-             sZ = [];
- ... (19 more removed lines; see GitHub link above)
+           if (!Hh(await oh.userContextManager.getCurrentUserContext(), hh)) return void th("held", hh);
```

#### 7. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L338` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/327.js#L43) · [Before (L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/327.js#L338)

```diff
-             camera: aZ
+             backup: xh
```

#### 8. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L340-L609` → after: `L45-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L45-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/327.js#L45-L56) · [Before (L340-L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/327.js#L340-L609)

```diff
-           aZ.position.set(fZ.position[0], fZ.position[1], fZ.position[2]), aZ.rotation.set(fZ.pitch, fZ.heading, 0);
-           const sZ = (tZ + 1) * vZ.h.IC * Math.sqrt(3);
-           aZ.maxZ = Math.max(sZ, Math.hypot(...pf(fZ.position, yf(sf({
-             min: [0, 0, 0],
-             max: QZ
-           }), -1))) + 2 * Math.hypot(...QZ)), xZ(ZZ), jZ(ZZ), ZZ.needsRender = !0
-         }(ZZ, Vf, Ef)
-       }), [Vf, Ef]), (0, aZ.useEffect)((() => {
-         const ZZ = gf.current;
-         null !== ZZ && (ZZ.targetOutline.isVisible = null !== Yf, null !== Yf && ZZ.targetOutline.position.set(Yf.x - Mf[0] + .5, Yf.y - Mf[1] + .5, Yf.z - Mf[2] + .5), ZZ.needsRender = !0)
-       }), [Yf, Mf]);
-       return (0, AZ.jsxs)("div", {
-         className: "StudioHeatmapMap StudioHeatmap3D",
-         ref: rf,
-         children: [(0, AZ.jsx)("canvas", {
-           className: "StudioHeatmapMapCanvas",
- ... (254 more removed lines; see GitHub link above)
+           th("yielded", hh);
+           const {
+             gameAccountReleased: Vh
+           } = bh, kh = await (0, Wh.f)(xh, {
+             leftKeepsGameAccount: !Vh,
+             gameAccountReleased: Vh
+           });
+           if (kh !== xh.accountId) return void console.error(`The app's guest backup gave the device ${xh.accountId}, but it signed in as ${kh}`);
+           (0, Zh.e)(await oh.userContextManager.getCurrentUserContext(), "welcomeBack")
+         }(Bh, xh)
+       } catch (hh) {
+         console.error("Failed to settle the app's guest backup's conflict:", hh)
```

#### 9. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L620-L680` → after: `L61-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L61-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/327.js#L61-L65) · [Before (L620-L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/327.js#L620-L680)

```diff
-       const QZ = (QZ, aZ, sZ) => new gZ.c(0 === QZ ? ZZ[0] : fZ[0], 0 === aZ ? ZZ[1] : fZ[1], 0 === sZ ? ZZ[2] : fZ[2]),
-         aZ = [];
-       for (const sZ of [0, 1])
-         for (const ZZ of [0, 1]) aZ.push([QZ(0, sZ, ZZ), QZ(1, sZ, ZZ)], [QZ(sZ, 0, ZZ), QZ(sZ, 1, ZZ)], [QZ(sZ, ZZ, 0), QZ(sZ, ZZ, 1)]);
-       return aZ
-     }
- 
-     function Zf(ZZ) {
-       return [Math.sin(ZZ.heading) * Math.cos(ZZ.pitch), -Math.sin(ZZ.pitch), Math.cos(ZZ.heading) * Math.cos(ZZ.pitch)]
-     }
- 
-     function ff(ZZ) {
-       return [Math.cos(ZZ), 0, -Math.sin(ZZ)]
-     }
- 
-     function Qf(ZZ, fZ, QZ) {
- ... (45 more removed lines; see GitHub link above)
+       let {
+         whamm: Bh,
+         type: kh
+       } = hh;
+       return Bh === bh.pageAccountId && null !== kh && (kh === xh.c.ANONYMOUS || (0, Vh.c)(kh)) && !(0, vh.f)(vh.d.get("gameState"))
```

#### 10. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L684-L771` → after: `L69-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L69-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/327.js#L69-L79) · [Before (L684-L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/327.js#L684-L771)

```diff
-       return [ZZ[0] + fZ[0], ZZ[1] + fZ[1], ZZ[2] + fZ[2]]
-     }
- 
-     function yf(ZZ, fZ) {
-       return [ZZ[0] * fZ, ZZ[1] * fZ, ZZ[2] * fZ]
-     }
- 
-     function rf(ZZ, fZ) {
-       return ZZ[0] * fZ[0] + ZZ[1] * fZ[1] + ZZ[2] * fZ[2]
-     }
- 
-     function Nf(ZZ, fZ) {
-       return [ZZ[1] * fZ[2] - ZZ[2] * fZ[1], ZZ[2] * fZ[0] - ZZ[0] * fZ[2], ZZ[0] * fZ[1] - ZZ[1] * fZ[0]]
-     }
-   },
-   42924: (ZZ, fZ, QZ) => {
- ... (72 more removed lines; see GitHub link above)
+       let {
+         unread: Bh,
+         pageAccountId: xh,
+         backup: Vh
+       } = bh;
+       (0, kh.logClientLineFromEveryPage)("guest_backup_conflict", {
+         outcome: hh,
+         unread: Bh ? "1" : "0",
+         page: xh,
+         backup: Vh.accountId
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/328.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/328.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81)

#### 1. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L4-L177` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/328.js#L4) · [Before (L4-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/328.js#L4-L177)

```diff
-   44519: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => aZ,
-       g: () => sZ
-     });
-     const aZ = "The world isn't loaded, so no blocks can be seen.",
-       sZ = "The world isn't loaded, so nothing in it can be seen."
-   },
-   43167: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => cZ,
-       g: () => JZ
-     });
-     var aZ = QZ(4022),
-       sZ = QZ(1900),
-       GZ = QZ(74),
- ... (158 more removed lines; see GitHub link above)
+   44544: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L179` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/328.js#L6-L9) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/328.js#L179)

```diff
-       startWasmPadGameplay: () => lf
+       reportLowDroppedToClassic: () => Th,
+       reportShaderPackCouldntRun: () => oh,
+       reportShaderPackFailedInGame: () => Wh,
+       reportShaderPackSession: () => Hh
```

#### 3. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L181-L935` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L11-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/328.js#L11-L18) · [Before (L181-L935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/328.js#L181-L935)

```diff
-     var aZ = QZ(13510);
-     var sZ = QZ(23),
-       GZ = QZ(13416),
-       pZ = QZ(13428),
-       yZ = QZ(12800),
-       rZ = QZ(12829),
-       NZ = QZ(12812),
-       gZ = QZ(12772);
-     class IZ {
-       constructor() {
-         this.fullTiltSinceMs = null
-       }
-       update(ZZ, fZ, QZ) {
-         const aZ = (0, gZ.j)(ZZ, fZ.lookDeadzone);
-         if (Math.hypot(aZ.x, aZ.y) < .9 || Math.abs(aZ.x) < Math.abs(aZ.y)) return this.fullTiltSinceMs = null, 1;
-         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = QZ);
- ... (739 more removed lines; see GitHub link above)
+     var xh = Bh(395),
+       Vh = Bh(886),
+       kh = Bh(1958),
+       Oh = Bh(2419),
+       vh = Bh(1965),
+       Zh = Bh(42704),
+       Rh = Bh(1189),
+       nh = Bh(42699);
```

#### 4. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L938-L941` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/328.js#L21) · [Before (L938-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/328.js#L938-L941)

```diff
-       return {
-         current: () => ZZ,
-         watch: () => () => {}
-       }
+       (0, Oh.reportClientError)("matchmake_failed", hh, xh.j[xh.j.SHADER_PACK])
```

#### 5. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L944-L1178` → after: `L24-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L24-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/328.js#L24-L35) · [Before (L944-L1178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/328.js#L944-L1178)

```diff
-     function pZ() {}
-     const yZ = Object.freeze([0, 0, 0]),
-       rZ = {
-         states: {
-           health: GZ({
-             health: null,
-             maxHealth: null,
-             shield: null,
-             maxShield: null
-           }),
-           inventory: GZ({
-             player: [],
-             chestOrCreative: [],
-             chest: null,
-             creative: !1,
-             selectedSlot: 0,
- ... (219 more removed lines; see GitHub link above)
+     function Wh() {
+       oh("shaderPack:failedToCompile"), nh.shaderPackPage.loadActivePreset().then((async hh => {
+         if (null !== hh && void 0 !== hh && hh.presetCopy) {
+           const {
+             turnOffFailedPreset: bh
+           } = await Bh.e(202).then((() => Bh(10911)));
+           await bh(hh.presetCopy)
+         } else if (null !== hh && void 0 !== hh && hh.fromTestArm) {
+           const {
+             noteShaderPackPresetV2LowFailed: hh
+           } = await Promise.resolve().then((() => Bh(6304)));
+           hh()
```

#### 6. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L1180-L1195` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L37-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/328.js#L37-L39) · [Before (L1180-L1195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/328.js#L1180-L1195)

```diff
-       }
-   },
-   44534: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => pZ,
-       g: () => GZ,
-       k: () => sZ
-     });
-     let aZ = null;
- 
-     function sZ(ZZ) {
-       aZ = ZZ
-     }
- 
-     function GZ(ZZ) {
-       aZ === ZZ && (aZ = null)
+       })).catch((hh => {
+         console.error("Failed to turn off the shader pack preset", hh)
+       }))
```

#### 7. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L1200` → after: `L61-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L61-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/328.js#L61-L69) · [Before (L1200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/328.js#L1200)

```diff
-       null === (ZZ = aZ) || void 0 === ZZ || ZZ()
+       const xh = null === (Bh = await nh.shaderPackPage.preload()) || void 0 === Bh ? void 0 : Bh.listing,
+         Oh = (0, Zh.c)();
+       xh && null !== Oh && await vh.c.reportShaderPackSession(hh, {
+         packId: xh.packId,
+         sourceHash: xh.sourceHash,
+         game: (0, kh.e)(bh, Vh.K, "other"),
+         playSessionId: Oh,
+         visitSessionId: (0, Rh.m)()
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L1203` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/328.js#L72) · [Before (L1203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/328.js#L1203)

```diff
-   44466: (ZZ, fZ, QZ) => {
+   42704: (hh, bh, Bh) => {
```

#### 9. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L1222-L1229` → after: `L75-L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L75-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/328.js#L75-L77) · [Before (L1222-L1229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/328.js#L1222-L1229)

```diff
-       g: () => EZ,
-       j: () => XZ,
-       m: () => KZ,
-       n: () => uZ,
-       r: () => eZ,
-       t: () => HZ,
-       w: () => AZ,
-       z: () => iZ
+       d: () => nh,
+       f: () => Th,
+       i: () => oh
```

#### 10. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L1231` → after: `L79-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L79-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/328.js#L79-L82) · [Before (L1231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/328.js#L1231)

```diff
-     var aZ = QZ(3957);
+     var xh = Bh(133),
+       Vh = Bh(1088),
+       kh = Bh(1194),
+       Oh = Bh(34);
```

#### 11. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L1233-L1424` → after: `L84-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L84-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/328.js#L84-L89) · [Before (L1233-L1424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/328.js#L1233-L1424)

```diff
-       Chat: 49,
-       UiRequestResponded: 91,
-       CodeCollab: 89,
-       SetCustomLobbyBlock: 60,
-       UpdateBook: 56,
-       UpdateBoard: 33,
-       UpdateMyCosmetic: 45,
-       PlayEmote: 90,
-       ReqDiscordReportKey: 9,
-       UserReport: 11,
-       LobbyReport: 12,
-       CustomGameReport: 13,
-       IgnoreUser: 34,
-       ShopMenuChanged: 26,
-       GeneralCookieSet: 72,
-       CompleteTask: 69,
- ... (176 more removed lines; see GitHub link above)
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
+       },
+       Zh = "playSessionGameNameWithVariation",
+       Rh = "wasMatchmakePlayer";
```

#### 12. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L1426-L1427` → after: `L91-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L91-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/328.js#L91-L93) · [Before (L1426-L1427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/328.js#L1426-L1427)

```diff
-     function GZ(ZZ) {
-       return ZZ.includes(" Strongbed")
+     function nh() {
+       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g;
+       (0, kh.i)(hh, vh)
```

#### 13. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L1430-L1431` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L96-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/328.js#L96-L97) · [Before (L1430-L1431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/328.js#L1430-L1431)

```diff
-     function pZ(ZZ) {
-       return aZ(ZZ) || sZ(ZZ) || GZ(ZZ)
+     function oh() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g).setItem(Rh, !0)
```

#### 14. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L1449-L1461` → after: `L101-L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L101-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/328.js#L101-L125) · [Before (L1449-L1461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/328.js#L1449-L1461)

```diff
-       if (null !== GZ) return GZ;
-       const ZZ = [],
-         fZ = [],
-         QZ = [],
-         pZ = [];
-       for (const GZ of Object.keys(sZ.l))(0, aZ.h)(GZ) ? ZZ.push(GZ) : (0, aZ.p)(GZ) && fZ.push(GZ), (0, aZ.l)(GZ) && QZ.push(GZ), (GZ.includes(" Bed Head") || GZ.includes(" Strongbed Head")) && pZ.push(GZ);
-       return GZ = {
-         leafBeds: ZZ,
-         woolBeds: fZ,
-         strongBeds: QZ,
-         beds: [...ZZ, ...fZ, ...QZ],
-         bedHeads: pZ
-       }, GZ
+       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g;
+       return (0, kh.d)(hh, vh)
+     }
+ 
+     function Th(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Oh.g;
+       const Bh = (0, kh.d)(bh, vh),
+         nh = function(hh) {
+           const bh = hh.getItem(Zh);
+           return "string" !== typeof bh ? null : bh
+         }(bh),
+         oh = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g).getItem(Rh)
+         }(bh);
+       let Wh;
+       return Wh = null !== Bh && null !== nh && (0, kh.e)(bh, vh) && function(hh, bh, Bh) {
+ ... (9 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/329.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/329.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab)

#### 1. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L4-L7` → after: `L4-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L4-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L4-L138) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/329.js#L4-L7)

```diff
-   43203: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => qa,
-       ungzip: () => ua
+   54832: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       CLASSIC_MAX_PLAYERS: () => Nh.e,
+       DOCS_AGENT_PART_CHARS: () => zb.d,
+       DOCS_LLMS_FULL_TXT_PATH: () => zb.f,
+       DOCS_LLMS_TXT_PATH: () => zb.g,
+       DOCS_LLMS_TXT_URL: () => zb.k,
+       DOCS_SLUG_PATTERN: () => zb.m,
+       ROOT_LLMS_TXT_PATH: () => zb.q,
+       allGamemodeSettings: () => xh.e,
+       arcadeModeStaticConfig: () => fh.c,
+       arenaStaticConfig: () => vb,
+       backroomsStaticConfig: () => Ob.e,
+       battleBoxStaticConfig: () => ob,
+       bedwarsStaticConfig: () => Jh.b,
+       bloxdAggregatorConfig: () => Zh.c,
+ ... (119 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L9-L96` → after: `L140-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L140-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L140-L207) · [Before (L9-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/329.js#L9-L96)

```diff
- 
-     function aZ(ZZ) {
-       let fZ = ZZ.length;
-       for (; --fZ >= 0;) ZZ[fZ] = 0
-     }
-     const sZ = 256,
-       GZ = 286,
-       pZ = 30,
-       yZ = 15,
-       rZ = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0]),
-       NZ = new Uint8Array([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13]),
-       gZ = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7]),
-       IZ = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
-       CZ = new Array(576);
-     aZ(CZ);
-     const KZ = new Array(60);
- ... (72 more removed lines; see GitHub link above)
+     var xh = Bh(104),
+       Vh = Bh(1275),
+       kh = Bh(42718),
+       Oh = Bh(1296),
+       vh = Bh(1313),
+       Zh = Bh(1293),
+       Rh = Bh(1272),
+       nh = Bh(1284),
+       oh = Bh(1265),
+       Wh = Bh(1257),
+       Th = Bh(443),
+       Hh = Bh(467),
+       th = Bh(450),
+       fh = Bh(454),
+       Xh = Bh(462),
+       Kh = Bh(465),
+ ... (52 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L98-L130` → after: `L209-L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L209-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L209-L221) · [Before (L98-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/329.js#L98-L130)

```diff
-       iZ = (ZZ, fZ) => {
-         const QZ = fZ.dyn_tree,
-           aZ = fZ.stat_desc.static_tree,
-           sZ = fZ.stat_desc.has_stree,
-           GZ = fZ.stat_desc.elems;
-         let pZ, rZ, NZ, gZ = -1;
-         for (ZZ.heap_len = 0, ZZ.heap_max = 573, pZ = 0; pZ < GZ; pZ++) 0 !== QZ[2 * pZ] ? (ZZ.heap[++ZZ.heap_len] = gZ = pZ, ZZ.depth[pZ] = 0) : QZ[2 * pZ + 1] = 0;
-         for (; ZZ.heap_len < 2;) NZ = ZZ.heap[++ZZ.heap_len] = gZ < 2 ? ++gZ : 0, QZ[2 * NZ] = 1, ZZ.depth[NZ] = 0, ZZ.opt_len--, sZ && (ZZ.static_len -= aZ[2 * NZ + 1]);
-         for (fZ.max_code = gZ, pZ = ZZ.heap_len >> 1; pZ >= 1; pZ--) EZ(ZZ, QZ, pZ);
-         NZ = GZ;
-         do {
-           pZ = ZZ.heap[1], ZZ.heap[1] = ZZ.heap[ZZ.heap_len--], EZ(ZZ, QZ, 1), rZ = ZZ.heap[1], ZZ.heap[--ZZ.heap_max] = pZ, ZZ.heap[--ZZ.heap_max] = rZ, QZ[2 * NZ] = QZ[2 * pZ] + QZ[2 * rZ], ZZ.depth[NZ] = (ZZ.depth[pZ] >= ZZ.depth[rZ] ? ZZ.depth[pZ] : ZZ.depth[rZ]) + 1, QZ[2 *  … [truncated]
-         } while (ZZ.heap_len >= 2);
-         ZZ.heap[--ZZ.heap_max] = ZZ.heap[1], ((ZZ, fZ) => {
-           const QZ = fZ.dyn_tree,
-             aZ = fZ.max_code,
- ... (17 more removed lines; see GitHub link above)
+       Zb = {
+         type: "Arena",
+         title: "Goldrush",
+         description: "Who is the best miner?\nMine gold and deposit it at your spawn, but beware of others killing you",
+         smallPicture: "goldrushThumbnail",
+         largePicture: "goldrushThumbnailLarge",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 4. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L132-L138` → after: `L223-L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L223-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L223-L232) · [Before (L132-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/329.js#L132-L138)

```diff
-       HZ = (ZZ, fZ, QZ) => {
-         let aZ, sZ, GZ = -1,
-           pZ = fZ[1],
-           yZ = 0,
-           rZ = 7,
-           NZ = 4;
-         for (0 === pZ && (rZ = 138, NZ = 3), fZ[2 * (QZ + 1) + 1] = 65535, aZ = 0; aZ <= QZ; aZ++) sZ = pZ, pZ = fZ[2 * (aZ + 1) + 1], ++yZ < rZ && sZ === pZ || (yZ < NZ ? ZZ.bl_tree[2 * sZ] += yZ : 0 !== sZ ? (sZ !== GZ && ZZ.bl_tree[2 * sZ]++, ZZ.bl_tree[32]++) : yZ <= 10 ? ZZ. … [truncated]
+       Rb = {
+         type: "Arena",
+         title: "Walls",
+         description: "Prepare with your team before the walls comes down and you need to fight to the death!",
+         smallPicture: "wallsThumbnail2",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 5. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L140-L180` → after: `L234-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L234-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L234-L251) · [Before (L140-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/329.js#L140-L180)

```diff
-       PZ = (ZZ, fZ, QZ) => {
-         let aZ, sZ, GZ = -1,
-           pZ = fZ[1],
-           yZ = 0,
-           rZ = 7,
-           NZ = 4;
-         for (0 === pZ && (rZ = 138, NZ = 3), aZ = 0; aZ <= QZ; aZ++)
-           if (sZ = pZ, pZ = fZ[2 * (aZ + 1) + 1], !(++yZ < rZ && sZ === pZ)) {
-             if (yZ < NZ)
-               do {
-                 SZ(ZZ, sZ, ZZ.bl_tree)
-               } while (0 !== --yZ);
-             else 0 !== sZ ? (sZ !== GZ && (SZ(ZZ, sZ, ZZ.bl_tree), yZ--), SZ(ZZ, 16, ZZ.bl_tree), WZ(ZZ, yZ - 3, 2)) : yZ <= 10 ? (SZ(ZZ, 17, ZZ.bl_tree), WZ(ZZ, yZ - 3, 3)) : (SZ(ZZ, 18, ZZ.bl_tree), WZ(ZZ, yZ - 11, 7));
-             yZ = 0, GZ = sZ, 0 === pZ ? (rZ = 138, NZ = 3) : sZ === pZ ? (rZ = 6, NZ = 3) : (rZ = 7, NZ = 4)
-           }
-       };
- ... (25 more removed lines; see GitHub link above)
+       nb = {
+         type: "Arena",
+         title: "Dodge Bow",
+         description: "Runners use speed and cover to survive until the timer ends. Hunters use bows, trying to eliminate all runners before time runs out.",
+         smallPicture: "image-c",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         firebaseConfig: {
+           apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+           projectId: "bloxd-ee1aa",
+           storageBucket: "bloxd-ee1aa.appspot.com",
+           messagingSenderId: "758847442742",
+           appId: "1:758847442742:web:65e726de81c0cd0bf02d97",
+           measurementId: "G-KYV287K7XD"
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L183-L200` → after: `L254-L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L254-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L254-L267) · [Before (L183-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/329.js#L183-L200)

```diff
-         _tr_init: ZZ => {
-           UZ || ((() => {
-             let ZZ, fZ, QZ, aZ, sZ;
-             const IZ = new Array(16);
-             for (QZ = 0, aZ = 0; aZ < 28; aZ++)
-               for (qZ[aZ] = QZ, ZZ = 0; ZZ < 1 << rZ[aZ]; ZZ++) uZ[QZ++] = aZ;
-             for (uZ[QZ - 1] = aZ, sZ = 0, aZ = 0; aZ < 16; aZ++)
-               for (zZ[aZ] = sZ, ZZ = 0; ZZ < 1 << NZ[aZ]; ZZ++) vZ[sZ++] = aZ;
-             for (sZ >>= 7; aZ < pZ; aZ++)
-               for (zZ[aZ] = sZ << 7, ZZ = 0; ZZ < 1 << NZ[aZ] - 7; ZZ++) vZ[256 + sZ++] = aZ;
-             for (fZ = 0; fZ <= yZ; fZ++) IZ[fZ] = 0;
-             for (ZZ = 0; ZZ <= 143;) CZ[2 * ZZ + 1] = 8, ZZ++, IZ[8]++;
-             for (; ZZ <= 255;) CZ[2 * ZZ + 1] = 9, ZZ++, IZ[9]++;
-             for (; ZZ <= 279;) CZ[2 * ZZ + 1] = 7, ZZ++, IZ[7]++;
-             for (; ZZ <= 287;) CZ[2 * ZZ + 1] = 8, ZZ++, IZ[8]++;
-             for (eZ(CZ, 287, IZ), ZZ = 0; ZZ < pZ; ZZ++) KZ[2 * ZZ + 1] = 5, KZ[2 * ZZ] = LZ(ZZ, 5);
- ... (2 more removed lines; see GitHub link above)
+         type: "Arena",
+         title: "BattleBox",
+         description: "Battle other teams in rounds!",
+         largePicture: "bloxd_battlebox_thumbnail_large",
+         smallPicture: "bloxd_battlebox_thumbnail_small",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         countdownInformation: {
+           type: "releaseCountdown",
+           previewText: "general:comingSoon",
+           countdownStartTime: new Date("2025-08-13T12:00:00Z"),
+           countdownToTime: new Date("2025-08-18T13:30:00Z")
```

#### 7. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L202-L238` → after: `L269-L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L269-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L269-L271) · [Before (L202-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/329.js#L202-L238)

```diff
-         _tr_stored_block: kZ,
-         _tr_flush_block: VZ,
-         _tr_tally: (ZZ, fZ, QZ) => (ZZ.pending_buf[ZZ.d_buf + 2 * ZZ.last_lit] = fZ >>> 8 & 255, ZZ.pending_buf[ZZ.d_buf + 2 * ZZ.last_lit + 1] = 255 & fZ, ZZ.pending_buf[ZZ.l_buf + ZZ.last_lit] = 255 & QZ, ZZ.last_lit++, 0 === fZ ? ZZ.dyn_ltree[2 * QZ]++ : (ZZ.matches++, fZ--, Z … [truncated]
-         _tr_align: ZZ => {
-           WZ(ZZ, 2, 3), SZ(ZZ, 256, CZ), (ZZ => {
-             16 === ZZ.bi_valid ? (AZ(ZZ, ZZ.bi_buf), ZZ.bi_buf = 0, ZZ.bi_valid = 0) : ZZ.bi_valid >= 8 && (ZZ.pending_buf[ZZ.pending++] = 255 & ZZ.bi_buf, ZZ.bi_buf >>= 8, ZZ.bi_valid -= 8)
-           })(ZZ)
-         }
-       };
-     var YZ = (ZZ, fZ, QZ, aZ) => {
-       let sZ = 65535 & ZZ,
-         GZ = ZZ >>> 16 & 65535,
-         pZ = 0;
-       for (; 0 !== QZ;) {
-         pZ = QZ > 2e3 ? 2e3 : QZ, QZ -= pZ;
-         do {
- ... (21 more removed lines; see GitHub link above)
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: ""
```

#### 8. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L241-L249` → after: `L274-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L274-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L274-L285) · [Before (L241-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/329.js#L241-L249)

```diff
-         2: "need dictionary",
-         1: "stream end",
-         0: "",
-         "-1": "file error",
-         "-2": "stream error",
-         "-3": "data error",
-         "-4": "insufficient memory",
-         "-5": "buffer error",
-         "-6": "incompatible version"
+         type: "Simulator",
+         title: "game:petSim",
+         description: "game:petSimDescription",
+         smallPicture: "bloxd_pet_sim_thumbnail_small_1",
+         largePicture: "bloxd_pet_sim_thumbnail_large_1",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 9. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L252-L314` → after: `L288-L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L288-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L288-L296) · [Before (L252-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/329.js#L252-L314)

```diff
-         Z_NO_FLUSH: 0,
-         Z_PARTIAL_FLUSH: 1,
-         Z_SYNC_FLUSH: 2,
-         Z_FULL_FLUSH: 3,
-         Z_FINISH: 4,
-         Z_BLOCK: 5,
-         Z_TREES: 6,
-         Z_OK: 0,
-         Z_STREAM_END: 1,
-         Z_NEED_DICT: 2,
-         Z_ERRNO: -1,
-         Z_STREAM_ERROR: -2,
-         Z_DATA_ERROR: -3,
-         Z_MEM_ERROR: -4,
-         Z_BUF_ERROR: -5,
-         Z_NO_COMPRESSION: 0,
- ... (47 more removed lines; see GitHub link above)
+         type: "Shooting",
+         title: "Defusal",
+         description: "Defuse or detonate the spike!",
+         smallPicture: "thumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 10. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L316-L317` → after: `L298-L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L298-L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L298-L306) · [Before (L316-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/329.js#L316-L317)

```diff
-       ef = (ZZ, fZ) => {
-         xZ(ZZ, ZZ.block_start >= 0 ? ZZ.block_start : -1, ZZ.strstart - ZZ.block_start, fZ), ZZ.block_start = ZZ.strstart, Lf(ZZ.strm)
+       Hb = {
+         type: "Arena",
+         title: "Capture the Flag",
+         description: "Classic 'Capture the Flag' with kits.",
+         smallPicture: "ctf",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: []
```

#### 11. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L319-L320` → after: `L308-L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L308-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L308-L325) · [Before (L319-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/329.js#L319-L320)

```diff
-       Mf = (ZZ, fZ) => {
-         ZZ.pending_buf[ZZ.pending++] = fZ
+       tb = {
+         type: "Arena",
+         title: "Conqueror",
+         description: "Make tactical choices to conquer your enemies!",
+         smallPicture: "duos_combined_pic",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         firebaseConfig: {
+           apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+           projectId: "bloxd-ee1aa",
+           storageBucket: "bloxd-ee1aa.appspot.com",
+           messagingSenderId: "758847442742",
+           appId: "1:758847442742:web:c3d095738f8bde05f02d97",
+           measurementId: "G-SCYFMGGGEW"
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L322-L323` → after: `L327-L338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L327-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L327-L338) · [Before (L322-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/329.js#L322-L323)

```diff
-       Xf = (ZZ, fZ) => {
-         ZZ.pending_buf[ZZ.pending++] = fZ >>> 8 & 255, ZZ.pending_buf[ZZ.pending++] = 255 & fZ
+       fb = {
+         type: "Arena",
+         title: "Capture the Flag",
+         description: "Capture the flag to win! It's that simple!",
+         smallPicture: "bloxd_capture_the_flag_thumbnail_small",
+         largePicture: "bloxd_capture_the_flag_thumbnail_large",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: []
```

#### 13. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L325-L327` → after: `L340-L349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L340-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L340-L349) · [Before (L325-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/329.js#L325-L327)

```diff
-       df = (ZZ, fZ, QZ, aZ) => {
-         let sZ = ZZ.avail_in;
-         return sZ > aZ && (sZ = aZ), 0 === sZ ? 0 : (ZZ.avail_in -= sZ, fZ.set(ZZ.input.subarray(ZZ.next_in, ZZ.next_in + sZ), QZ), 1 === ZZ.state.wrap ? ZZ.adler = YZ(ZZ.adler, fZ, sZ, QZ) : 2 === ZZ.state.wrap && (ZZ.adler = FZ(ZZ.adler, fZ, sZ, QZ)), ZZ.next_in += sZ, ZZ.total … [truncated]
+       Xb = {
+         type: "Survival",
+         title: "Survival Royale",
+         description: "Fortnite but way better ofc ;)",
+         smallPicture: "survivalRoyale",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 14. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L329-L352` → after: `L351-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L351-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L351-L366) · [Before (L329-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/329.js#L329-L352)

```diff
-       Ef = (ZZ, fZ) => {
-         let QZ, aZ, sZ = ZZ.max_chain_length,
-           GZ = ZZ.strstart,
-           pZ = ZZ.prev_length,
-           yZ = ZZ.nice_match;
-         const rZ = ZZ.strstart > ZZ.w_size - hf ? ZZ.strstart - (ZZ.w_size - hf) : 0,
-           NZ = ZZ.window,
-           gZ = ZZ.w_mask,
-           IZ = ZZ.prev,
-           CZ = ZZ.strstart + zf;
-         let KZ = NZ[GZ + pZ - 1],
-           vZ = NZ[GZ + pZ];
-         ZZ.prev_length >= ZZ.good_match && (sZ >>= 2), yZ > ZZ.lookahead && (yZ = ZZ.lookahead);
-         do {
-           if (QZ = fZ, NZ[QZ + pZ] === vZ && NZ[QZ + pZ - 1] === KZ && NZ[QZ] === NZ[GZ] && NZ[++QZ] === NZ[GZ + 1]) {
-             GZ += 2, QZ++;
- ... (8 more removed lines; see GitHub link above)
+       Kb = {
+         type: "Parkour",
+         title: "Parkour Builder",
+         description: "Race through a parkour map with a twist - each round, you get to add a new block to the course!",
+         smallPicture: "uchThumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         visibleBetweenDates: {
+           startDate: new Date("2025-10-24T14:00:00Z"),
+           endDate: new Date("2025-10-25T14:00:00Z")
+         },
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 15. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L354-L372` → after: `L368-L377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L368-L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L368-L377) · [Before (L354-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/329.js#L354-L372)

```diff
-       tf = ZZ => {
-         const fZ = ZZ.w_size;
-         let QZ, aZ, sZ, GZ, pZ;
-         do {
-           if (GZ = ZZ.window_size - ZZ.lookahead - ZZ.strstart, ZZ.strstart >= fZ + (fZ - hf)) {
-             ZZ.window.set(ZZ.window.subarray(fZ, fZ + fZ), 0), ZZ.match_start -= fZ, ZZ.strstart -= fZ, ZZ.block_start -= fZ, aZ = ZZ.hash_size, QZ = aZ;
-             do {
-               sZ = ZZ.head[--QZ], ZZ.head[QZ] = sZ >= fZ ? sZ - fZ : 0
-             } while (--aZ);
-             aZ = fZ, QZ = aZ;
-             do {
-               sZ = ZZ.prev[--QZ], ZZ.prev[QZ] = sZ >= fZ ? sZ - fZ : 0
-             } while (--aZ);
-             GZ += fZ
-           }
-           if (0 === ZZ.strm.avail_in) break;
- ... (3 more removed lines; see GitHub link above)
+       mb = {
+         type: "Arena",
+         title: "The Pit",
+         description: "Jump in the pit, beat everyone else!",
+         smallPicture: "thePitThumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 16. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L374-L392` → after: `L379-L390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L379-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L379-L390) · [Before (L374-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/329.js#L374-L392)

```diff
-       Hf = (ZZ, fZ) => {
-         let QZ, aZ;
-         for (;;) {
-           if (ZZ.lookahead < hf) {
-             if (tf(ZZ), ZZ.lookahead < hf && fZ === BZ) return 1;
-             if (0 === ZZ.lookahead) break
-           }
-           if (QZ = 0, ZZ.lookahead >= 3 && (ZZ.ins_h = Sf(ZZ, ZZ.ins_h, ZZ.window[ZZ.strstart + 3 - 1]), QZ = ZZ.prev[ZZ.strstart & ZZ.w_mask] = ZZ.head[ZZ.ins_h], ZZ.head[ZZ.ins_h] = ZZ.strstart), 0 !== QZ && ZZ.strstart - QZ <= ZZ.w_size - hf && (ZZ.match_length = Ef(ZZ, QZ)),  … [truncated]
-             if (aZ = wZ(ZZ, ZZ.strstart - ZZ.match_start, ZZ.match_length - 3), ZZ.lookahead -= ZZ.match_length, ZZ.match_length <= ZZ.max_lazy_match && ZZ.lookahead >= 3) {
-               ZZ.match_length--;
-               do {
-                 ZZ.strstart++, ZZ.ins_h = Sf(ZZ, ZZ.ins_h, ZZ.window[ZZ.strstart + 3 - 1]), QZ = ZZ.prev[ZZ.strstart & ZZ.w_mask] = ZZ.head[ZZ.ins_h], ZZ.head[ZZ.ins_h] = ZZ.strstart
-               } while (0 !== --ZZ.match_length);
-               ZZ.strstart++
-             } else ZZ.strstart += ZZ.match_length, ZZ.match_length = 0, ZZ.ins_h = ZZ.window[ZZ.strstart], ZZ.ins_h = Sf(ZZ, ZZ.ins_h, ZZ.window[ZZ.strstart + 1]);
-           else aZ = wZ(ZZ, 0, ZZ.window[ZZ.strstart]), ZZ.lookahead--, ZZ.strstart++;
- ... (3 more removed lines; see GitHub link above)
+       wb = {
+         type: "Racing",
+         title: "Rush Racing",
+         description: "Compete against other players in a fast-paced racing game!",
+         smallPicture: "racing_thumbnail_compressed",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 17. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L394-L411` → after: `L392-L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L392-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L392-L409) · [Before (L394-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/329.js#L394-L411)

```diff
-       Pf = (ZZ, fZ) => {
-         let QZ, aZ, sZ;
-         for (;;) {
-           if (ZZ.lookahead < hf) {
-             if (tf(ZZ), ZZ.lookahead < hf && fZ === BZ) return 1;
-             if (0 === ZZ.lookahead) break
-           }
-           if (QZ = 0, ZZ.lookahead >= 3 && (ZZ.ins_h = Sf(ZZ, ZZ.ins_h, ZZ.window[ZZ.strstart + 3 - 1]), QZ = ZZ.prev[ZZ.strstart & ZZ.w_mask] = ZZ.head[ZZ.ins_h], ZZ.head[ZZ.ins_h] = ZZ.strstart), ZZ.prev_length = ZZ.match_length, ZZ.prev_match = ZZ.match_start, ZZ.match_length  … [truncated]
-             sZ = ZZ.strstart + ZZ.lookahead - 3, aZ = wZ(ZZ, ZZ.strstart - 1 - ZZ.prev_match, ZZ.prev_length - 3), ZZ.lookahead -= ZZ.prev_length - 1, ZZ.prev_length -= 2;
-             do {
-               ++ZZ.strstart <= sZ && (ZZ.ins_h = Sf(ZZ, ZZ.ins_h, ZZ.window[ZZ.strstart + 3 - 1]), QZ = ZZ.prev[ZZ.strstart & ZZ.w_mask] = ZZ.head[ZZ.ins_h], ZZ.head[ZZ.ins_h] = ZZ.strstart)
-             } while (0 !== --ZZ.prev_length);
-             if (ZZ.match_available = 0, ZZ.match_length = 2, ZZ.strstart++, aZ && (ef(ZZ, !1), 0 === ZZ.strm.avail_out)) return 1
-           } else if (ZZ.match_available) {
-             if (aZ = wZ(ZZ, 0, ZZ.window[ZZ.strstart - 1]), aZ && ef(ZZ, !1), ZZ.strstart++, ZZ.lookahead--, 0 === ZZ.strm.avail_out) return 1
-           } else ZZ.match_available = 1, ZZ.strstart++, ZZ.lookahead--
- ... (2 more removed lines; see GitHub link above)
+       lb = {
+         title: "Prison",
+         type: "Roleplay",
+         description: "Survive in maximum security prison!",
+         smallPicture: "prison_thumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         firebaseConfig: {
+           apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+           projectId: "bloxd-ee1aa",
+           storageBucket: "bloxd-ee1aa.appspot.com",
+           messagingSenderId: "758847442742",
+           appId: "1:758847442742:web:bd6d1461bd147389f02d97",
+           measurementId: "G-3NHZG8TJSS"
+ ... (2 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L414-L415` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L420-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L420-L421) · [Before (L414-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/329.js#L414-L415)

```diff
-     function Uf(ZZ, fZ, QZ, aZ, sZ) {
-       this.good_length = ZZ, this.max_lazy = fZ, this.nice_length = QZ, this.max_chain = aZ, this.func = sZ
+     function Jb(hh, bh, Bh) {
+       return `<${hh}><h2>${(0,db.g)(bh)}</h2>${Bh}</${hh}>`
```

#### 19. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L432-L596` → after: `L424-L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L424-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L424-L425) · [Before (L432-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/329.js#L432-L596)

```diff
-     function Vf() {
-       this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = qf, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, thi … [truncated]
-     }
-     const Df = ZZ => {
-         if (!ZZ || !ZZ.state) return bf(ZZ, pf);
-         ZZ.total_in = ZZ.total_out = 0, ZZ.data_type = uf;
-         const fZ = ZZ.state;
-         return fZ.pending = 0, fZ.pending_out = 0, fZ.wrap < 0 && (fZ.wrap = -fZ.wrap), fZ.status = fZ.wrap ? 42 : nf, ZZ.adler = 2 === fZ.wrap ? 0 : 1, fZ.last_flush = BZ, mZ(fZ), sf
-       },
-       Yf = ZZ => {
-         const fZ = Df(ZZ);
-         var QZ;
-         return fZ === sf && ((QZ = ZZ.state).window_size = 2 * QZ.w_size, Wf(QZ.head), QZ.max_lazy_match = kf[QZ.level].max_lazy, QZ.good_match = kf[QZ.level].good_length, QZ.nice_match = kf[QZ.level].nice_length, QZ.max_chain_length = kf[QZ.level].max_chain, QZ.strstart = 0, QZ. … [truncated]
-       },
-       Of = (ZZ, fZ, QZ, aZ, sZ, GZ) => {
-         if (!ZZ) return pf;
- ... (149 more removed lines; see GitHub link above)
+     function Sb(hh) {
+       return hh.map((hh => `<p>${(0,db.g)(hh)}</p>`)).join("")
```

#### 20. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L657-L673` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L429) · [Before (L657-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/329.js#L657-L673)

```diff
-       this.options = Rf({
-         level: rQ,
-         method: gQ,
-         IC: 16384,
-         windowBits: 15,
-         memLevel: 8,
-         strategy: NQ
-       }, ZZ || {});
-       let fZ = this.options;
-       fZ.raw && fZ.windowBits > 0 ? fZ.windowBits = -fZ.windowBits : fZ.gzip && fZ.windowBits > 0 && fZ.windowBits < 16 && (fZ.windowBits += 16), this.err = 0, this.hg = "", this.ended = !1, this.chunks = [], this.strm = new ZQ, this.strm.avail_out = 0;
-       let QZ = Ff.deflateInit2(this.strm, fZ.level, fZ.method, fZ.windowBits, fZ.memLevel, fZ.strategy);
-       if (QZ !== pQ) throw new Error(TZ[QZ]);
-       if (fZ.header && Ff.deflateSetHeader(this.strm, fZ.header), fZ.dictionary) {
-         let ZZ;
-         if (ZZ = "string" === typeof fZ.dictionary ? wf(fZ.dictionary) : "[object ArrayBuffer]" === fQ.call(fZ.dictionary) ? new Uint8Array(fZ.dictionary) : fZ.dictionary, QZ = Ff.deflateSetDictionary(this.strm, ZZ), QZ !== pQ) throw new Error(TZ[QZ]);
-         this._dict_set = !0
- ... (1 more removed lines; see GitHub link above)
+       return `<ul>${hh.map((hh=>`<li>${hh}</li>`)).join("")}</ul>`
```

#### 21. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L676-L679` → after: `L432-L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L432-L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L432-L433) · [Before (L676-L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/329.js#L676-L679)

```diff
-     function CQ(ZZ, fZ) {
-       const QZ = new IQ(fZ);
-       if (QZ.push(ZZ, !0), QZ.err) throw QZ.hg || TZ[QZ.err];
-       return QZ.result
+     function Nb(hh) {
+       return ab(hh.map(db.g))
```

#### 22. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L863-L864` → after: `L436-L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L436-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L436-L441) · [Before (L863-L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/329.js#L863-L864)

```diff
-     function HQ() {
-       this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = … [truncated]
+     function gb(hh, bh) {
+       return ab(hh.similarGames.map((hh => {
+         var Bh, Vh;
+         const kh = null !== (Bh = null === (Vh = Ib.e[hh]) || void 0 === Vh ? void 0 : Vh.name) && void 0 !== Bh ? Bh : bh(xh.e[hh].title);
+         return `<a href="${(0,db.g)((0,db.y)(hh))}">${(0,db.g)(kh)}</a>`
+       })))
```

#### 23. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L866-L1336` → after: `L443-L455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L443-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L443-L455) · [Before (L866-L1336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/329.js#L866-L1336)

```diff
-     const PQ = ZZ => {
-         if (!ZZ || !ZZ.state) return LQ;
-         const fZ = ZZ.state;
-         return ZZ.total_in = ZZ.total_out = fZ.total = 0, ZZ.hg = "", fZ.wrap && (ZZ.adler = 1 & fZ.wrap), fZ.mode = 1, fZ.last = 0, fZ.havedict = 0, fZ.dmax = 32768, fZ.head = null, fZ.hold = 0, fZ.bits = 0, fZ.lencode = fZ.lendyn = new Int32Array(852), fZ.distcode = fZ.distdyn  … [truncated]
-       },
-       UQ = ZZ => {
-         if (!ZZ || !ZZ.state) return LQ;
-         const fZ = ZZ.state;
-         return fZ.wsize = 0, fZ.whave = 0, fZ.wnext = 0, PQ(ZZ)
-       },
-       kQ = (ZZ, fZ) => {
-         let QZ;
-         if (!ZZ || !ZZ.state) return LQ;
-         const aZ = ZZ.state;
-         return fZ < 0 ? (QZ = 0, fZ = -fZ) : (QZ = 1 + (fZ >> 4), fZ < 48 && (fZ &= 15)), fZ && (fZ < 8 || fZ > 15) ? LQ : (null !== aZ.window && aZ.wbits !== fZ && (aZ.window = null), aZ.wrap = QZ, aZ.wbits = fZ, UQ(ZZ))
-       },
- ... (455 more removed lines; see GitHub link above)
+     async function Fb(hh, bh) {
+       const Bh = (0, db.F)(hh);
+       if (!Bh) return null;
+       const xh = await (0, Ib.h)(Bh),
+         Vh = (0, Ib.g)(xh),
+         kh = xh.faq.map((hh => {
+           let {
+             question: bh,
+             answer: Bh
+           } = hh;
+           return `<h3>${(0,db.g)(bh)}</h3><p>${(0,db.g)(Bh)}</p>`
+         })).join("");
+       return `<main style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"><article>${[`<header><h1>${(0,db.g)(xh.name)}</h1><p>${(0,db.g)(xh.description)}</p></header>`,Jb("section",Vh.whatIs,Sb(xh.whatIs)),Jb("section",Vh.howToPlay,Sb(xh.howToPlay)) … [truncated]
```

#### 24. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L1339-L1342` → after: `L467-L469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L467-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/329.js#L467-L469) · [Before (L1339-L1342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/329.js#L1339-L1342)

```diff
-     function Ga(ZZ, fZ) {
-       const QZ = new sa(fZ);
-       if (QZ.push(ZZ), QZ.err) throw QZ.hg || TZ[QZ.err];
-       return QZ.result
+     function Vh(hh) {
+       var bh, Bh;
+       return null !== (bh = null === (Bh = (0, xh.q)(hh)) || void 0 === Bh ? void 0 : Bh.defaultListedVariation) && void 0 !== bh ? bh : hh
```
