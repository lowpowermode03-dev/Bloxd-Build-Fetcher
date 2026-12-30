# Changed — Bundle Modifications Report (Part 016 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `16 / 182` (**313** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/213.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/213.js` (82 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723)

#### 72. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L728-L731` → after: `L3782-L3787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3782-L3787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/213.js#L3782-L3787) · [Before (L728-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/213.js#L728-L731)

```diff
-       fishBite: {
-         pattern: null,
-         priority: 3,
-         minGapMs: 0
+       tm = ".Dropdown-root.is-open",
+       Jm = mm => {
+         const xm = mm.querySelector(".Dropdown-control");
+         return (0, Ym.g)((() => {
+           Pm(xm)
+         })), xm
```

#### 73. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L733-L736` → after: `L3789-L3795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3789-L3795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/213.js#L3789-L3795) · [Before (L733-L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/213.js#L733-L736)

```diff
-       death: {
-         pattern: [60, 70, 120],
-         priority: 4,
-         minGapMs: 0
+       Am = mm => {
+         var xm;
+         const Qm = null !== (xm = mm.closest(tm)) && void 0 !== xm ? xm : mm.querySelector(tm);
+         return Qm ? Jm(Qm) : null
+       },
+       Zm = mm => {
+         for (const xm of document.querySelectorAll(tm)) xm.contains(mm) || Jm(xm)
```

#### 74. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L738-L741` → after: `L3797-L3800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3797-L3800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/213.js#L3797-L3800) · [Before (L738-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/213.js#L738-L741)

```diff
-       lockReady: {
-         pattern: [8],
-         priority: 2,
-         minGapMs: 0
+       km = mm => null !== mm.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
+       om = mm => {
+         const xm = mm ? document.elementFromPoint(mm.x, mm.y) : null;
+         return !(null === xm || void 0 === xm || !xm.closest("[data-pad-repeat]"))
```

#### 75. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L743-L746` → after: `L3802-L3804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3802-L3804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/213.js#L3802-L3804) · [Before (L743-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/213.js#L743-L746)

```diff
-       lockLocked: {
-         pattern: [15, 50, 15],
-         priority: 2,
-         minGapMs: 0
+       Sm = mm => {
+         var xm;
+         return null !== (xm = [...mm.querySelectorAll("[data-pad-back]")].find(gm.q)) && void 0 !== xm ? xm : null
```

#### 76. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L748-L751` → after: `L3806-L3808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3806-L3808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/213.js#L3806-L3808) · [Before (L748-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/213.js#L748-L751)

```diff
-       autorunLedgeStop: {
-         pattern: [40],
-         priority: 3,
-         minGapMs: 0
+       Tm = mm => {
+         const xm = Sm(mm);
+         return !!xm && (Pm(xm), !0)
```

#### 77. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L753-L756` → after: `L3810-L3812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3810-L3812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/213.js#L3810-L3812) · [Before (L753-L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/213.js#L753-L756)

```diff
-       badgePickedUp: {
-         pattern: [10],
-         priority: 1,
-         minGapMs: 0
+       rm = mm => {
+         var xm, Qm, am, Xm;
+         return null !== (xm = null !== (Qm = null !== (am = mm.getAttribute("data-pad-key")) && void 0 !== am ? am : mm.getAttribute("href")) && void 0 !== Qm ? Qm : null === (Xm = mm.querySelector("a[href]")) || void 0 === Xm ? void 0 : Xm.getAttribute("href")) && void 0 !== xm  … [truncated]
```

#### 78. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L758` → after: `L3814-L3851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3814-L3851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/213.js#L3814-L3851) · [Before (L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/213.js#L758)

```diff
-     };
+   },
+   11124: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Om,
+       f: () => nm
+     });
+     var am = Qm(54);
+     const Xm = new WeakMap,
+       Om = mm => {
+         var xm;
+         const Qm = mm.closest("[data-pad-slider]");
+         return Qm && null !== (xm = Xm.get(Qm)) && void 0 !== xm ? xm : null
+       },
+       nm = (mm, xm) => {
+         const Qm = (0, am.useRef)(xm);
+         Qm.current = xm, (0, am.useEffect)((() => {
+ ... (22 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L761` → after: `L3854-L3858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3854-L3858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/213.js#L3854-L3858) · [Before (L761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/213.js#L761)

```diff
-       return (0, Am.isMobile)() && "function" === typeof navigator.vibrate
+       am = performance.now()
+     }
+ 
+     function Om() {
+       return am
```

#### 80. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L784` → after: `L3861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/213.js#L3861) · [Before (L784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/213.js#L784)

```diff
-   40201: (mm, Hm, Um) => {
+   13691: (mm, xm, Qm) => {
```

#### 81. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L786` → after: `L3863-L3866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3863-L3866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/213.js#L3863-L3866) · [Before (L786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/213.js#L786)

```diff
-       b: () => dm
+       d: () => Xm,
+       g: () => nm,
+       i: () => gm,
+       k: () => Ym
```

#### 82. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L788` → after: `L3868-L3882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R3868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L3868-L3882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/213.js#L3868-L3882) · [Before (L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/213.js#L788)

```diff
-     const dm = 10
+     var am = Qm(23);
+     const Xm = "touchSprintChanged";
+     let Om = !0;
+ 
+     function nm() {
+       return Om
+     }
+ 
+     function gm(mm) {
+       mm !== Om && (Om = mm, am.k.LK(Xm, mm))
+     }
+ 
+     function Ym(mm, xm) {
+       return null !== mm && null !== xm && mm > xm
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/214.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/214.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352)

#### 1. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/214.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/214.js#L2)

```diff
- export const ids = [214];
+ export const ids = [214, 298];
```

#### 2. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4-L12` → after: `L4-L788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L4-L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/214.js#L4-L788) · [Before (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/214.js#L4-L12)

```diff
-   11163: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       encodeBinaryMessageWithMetricsCookies: () => xm
-     });
-     var dm = Um(4221);
- 
-     function xm(mm) {
-       return dm.h.toBuffer(mm)
-     }
+   42408: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Dm,
+       h: () => Fm,
+       l: () => Vm
+     });
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(5261),
+       nm = Qm(42432),
+       gm = Qm(42465),
+       Ym = Qm(1469),
+       cm = Qm(42416),
+       Km = Qm(42456),
+       ym = Qm(1375);
+ 
+ ... (769 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/215.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/215.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17)

#### 1. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/215.js#L4-L6) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/215.js#L4-L8)

```diff
-   11186: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       BloxdDiscordSDK: () => lm,
-       DiscordLoginCancelledError: () => Rm,
-       discordPopupTimeoutMs: () => km
+   11170: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       encodeBinaryMessageWithMetricsCookies: () => Xm
```

#### 2. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L10-L141` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/215.js#L8) · [Before (L10-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/215.js#L10-L141)

```diff
-     var dm = Um(454),
-       xm = Um(782),
-       Am = Um(1385),
-       Dm = Um(1401),
-       Bm = Um.n(Dm),
-       Pm = Um(1478),
-       Lm = Um(25),
-       Fm = Um(469),
-       hm = Um(2575),
-       bm = Um(1814),
-       am = Um(1486);
-     const km = 6e5;
-     class Rm extends Error {
-       constructor() {
-         super(...arguments), this.name = Am.discordLoginCancelledErrorName
-       }
- ... (116 more removed lines; see GitHub link above)
+     var am = Qm(4226);
```

#### 3. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L144` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/215.js#L11) · [Before (L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/215.js#L144)

```diff
-       return mm instanceof dm.b && 435 === mm.httpCode && !(0, hm.d)(mm)
+       return am.k.toBuffer(mm)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/216.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/216.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc)

#### 1. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/216.js#L4-L8) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/216.js#L4-L7)

```diff
-   11200: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Bm,
-       c: () => Pm
+   11192: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       BloxdDiscordSDK: () => Dm,
+       DiscordLoginCancelledError: () => Vm,
+       discordPopupTimeoutMs: () => bm
```

#### 2. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L9-L15` → after: `L10-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L10-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/216.js#L10-L140) · [Before (L9-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/216.js#L9-L15)

```diff
-     var dm = Um(1777),
-       xm = Um(92);
-     const Am = "AW-16469618203",
-       Dm = !(0, xm.isMobileApp)() && !dm.c;
- 
-     function Bm() {
-       Dm && window.gtag("config", Am)
+     var am = Qm(433),
+       Xm = Qm(720),
+       Om = Qm(1397),
+       nm = Qm(1416),
+       gm = Qm.n(nm),
+       Ym = Qm(1485),
+       cm = Qm(32),
+       Km = Qm(447),
+       ym = Qm(2581),
+       em = Qm(1805),
+       Fm = Qm(1490);
+     const bm = 6e5;
+     class Vm extends Error {
+       constructor() {
+         super(...arguments), this.name = Om.discordLoginCancelledErrorName
+       }
+ ... (115 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L18-L193` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L143-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/216.js#L143-L144) · [Before (L18-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/216.js#L18-L193)

```diff
-     function Pm() {
-       Dm && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${Am}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
-     }
-   },
-   11192: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       BloxdFirebaseSdk: () => am
-     });
-     var dm = Um(1176),
-       xm = Um(6337),
-       Am = Um(11200),
-       Dm = Um(106),
-       Bm = Um(92),
-       Pm = Um(2347),
- ... (160 more removed lines; see GitHub link above)
+     function um(mm) {
+       return mm instanceof am.d && 435 === mm.httpCode && !(0, ym.c)(mm)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/217.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/217.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0)

#### 1. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L4` → after: `L4-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L4-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/217.js#L4-L24) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/217.js#L4)

```diff
-   11209: (mm, Hm, Um) => {
+   11204: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => gm,
+       h: () => Ym
+     });
+     var am = Qm(1770),
+       Xm = Qm(89);
+     const Om = "AW-16469618203",
+       nm = !(0, Xm.isMobileApp)() && !am.b;
+ 
+     function gm() {
+       nm && window.gtag("config", Om)
+     }
+ 
+     function Ym() {
+       nm && (window.gtag ? window.gtag("event", "conversion", {
+ ... (5 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L6` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/217.js#L26) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/217.js#L6)

```diff
-       BloxdDiscordActivitySdk: () => Qm
+       BloxdFirebaseSdk: () => Fm
```

#### 3. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L8-L18` → after: `L28-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L28-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/217.js#L28-L34) · [Before (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/217.js#L8-L18)

```diff
-     var dm = Um(11215),
-       xm = Um(782),
-       Am = Um(469),
-       Dm = Um(2438),
-       Bm = Um(1762),
-       Pm = Um(14),
-       Lm = Um(1486),
-       Fm = Um(121),
-       hm = Um(1471),
-       bm = Um(1511),
-       am = Um(3255);
+     var am = Qm(1165),
+       Xm = Qm(6423),
+       Om = Qm(11204),
+       nm = Qm(102),
+       gm = Qm(89),
+       Ym = Qm(2345),
+       cm = Qm(2929);
```

#### 4. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L20-L92` → after: `L36-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L36-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/217.js#L36-L44) · [Before (L20-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/217.js#L20-L92)

```diff
-         Minigames: "Playing",
-         Puzzle: "Solving",
-         Escape: "Escaping",
-         Parkour: "Parkouring",
-         "Cool Parkour": "Parkouring",
-         "Two Player Parkour": "Parkouring",
-         "Clutch Parkour": "Parkouring",
-         "Challenging Parkour": "Parkouring",
-         "Progressive Parkour": "Parkouring",
-         "Themed Parkour": "Parkouring",
-         Obby: "Parkouring",
-         Tower: "Climbing",
-         Roleplay: "Roleplaying",
-         Arena: "Battling",
-         Duels: "Duelling",
-         Shooting: "Shooting",
- ... (57 more removed lines; see GitHub link above)
+       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+       authDomain: "bloxd-ee1aa.firebaseapp.com",
+       projectId: "bloxd-ee1aa",
+       storageBucket: "bloxd-ee1aa.appspot.com",
+       messagingSenderId: "758847442742",
+       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
+     };
+     var ym = Qm(2469),
+       em = Qm(2358);
```

#### 5. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L94-L102` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L46-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/217.js#L46-L47) · [Before (L94-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/217.js#L94-L102)

```diff
-       constructor(mm, Hm, Um) {
-         this.fetchCount = mm, this.subscribeToCount = Hm, this.onChange = Um, this.count = null
-       }
-       async start() {
-         this.subscribeToCount((mm => {
-           this.set(mm)
-         })).catch((mm => {
-           console.error("Failed to follow the Discord Activity's participants:", mm)
-         }));
+       constructor() {}
+       static async setup() {
```

#### 6. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L104-L105` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/217.js#L49) · [Before (L104-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/217.js#L104-L105)

```diff
-           const mm = await this.fetchCount();
-           null === this.count && (this.count = mm)
+           return await Fm.setupInternal()
```

#### 7. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L107` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/217.js#L51) · [Before (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/217.js#L107)

```diff
-           console.error("Failed to get the Discord Activity's participants:", mm)
+           return console.error("Failed to setup Firebase SDK:", mm), null
```

#### 8. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L110-L133` → after: `L54-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L54-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/217.js#L54-L109) · [Before (L110-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/217.js#L110-L133)

```diff
-       getCount() {
-         return this.count
-       }
-       set(mm) {
-         mm !== this.count && (this.count = mm, this.onChange())
-       }
-     }
-     var sm = Um(2584);
-     class pm {
-       constructor(mm) {
-         this.discordSdk = mm
-       }
-       async getSkus() {
-         const {
-           skus: mm
-         } = await (0, sm.d)("getSkus", this.discordSdk.commands.getSkus()), Hm = bm.f.get().getCurrentLanguageCode();
- ... (8 more removed lines; see GitHub link above)
+       static async setupInternal() {
+         const mm = await Promise.all([Qm.e(345), Qm.e(344)]).then((() => Qm(44322))),
+           xm = await Promise.all([Qm.e(345), Qm.e(346)]).then((() => Qm(44352))),
+           bm = await Promise.all([Qm.e(345), Qm.e(347)]).then((() => Qm(44361))),
+           Vm = mm.initializeApp({
+             ...Km,
+             measurementId: Xm.bloxdGa4MeasurementId
+           });
+         (0, Xm.setUpGtag)(), window.gtag("config", Xm.bloxdGa4MeasurementId), (0, Xm.markBloxdGa4Configured)(), (0, Om.d)();
+         const Dm = xm.getAnalytics(Vm),
+           um = {
+             portal: nm.currentUrl.getSearchParam("portal") || "root",
+             loggedIn: !1
+           };
+         xm.setUserProperties(Dm, um);
+         const Pm = bm.initializeAuth(Vm, {
+ ... (40 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L152-L155` → after: `L112-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L112-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/217.js#L112-L138) · [Before (L152-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/217.js#L152-L155)

```diff
-         return await (0, sm.d)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", Hm)), () => {
-           (0, sm.d)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", Hm)).catch((mm => {
-             console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", mm)
-           }))
+         class Tm extends Fm {
+           setUserProperties(mm) {
+             xm.setUserProperties(Dm, mm)
+           }
+           onIdTokenChanged(mm) {
+             bm.onIdTokenChanged(Pm, mm)
+           }
+           canSignIn() {
+             return !0
+           }
+           async signInWithPopup(mm) {
+             var xm;
+             const Qm = await bm.signInWithPopup(Pm, Zm[mm]);
+             return null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.user) && void 0 !== xm ? xm : null
+           }
+           async getCurrentUser(mm) {
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L157-L202` → after: `L140-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L140-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/217.js#L140-L146) · [Before (L157-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/217.js#L157-L202)

```diff
-       }
-     }
-     var Mm = function(mm) {
-         return mm.APPLICATION_COMMANDS = "applications.commands", mm.IDENTIFY = "identify", mm.GUILDS = "guilds", mm.READ_DM_CHANNELS = "dm_channels.read", mm.WRITE_ACTIVITIES = "rpc.activities.write", mm
-       }(Mm || {}),
-       Km = function(mm) {
-         return mm[mm.PLAYING = 0] = "PLAYING", mm
-       }(Km || {});
-     class Qm {
-       constructor(mm) {
-         this.discordSdk = mm, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new Nm((async () => {
-           const {
-             participants: mm
-           } = await (0, sm.d)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
-           return mm.length
-         }), (mm => (0, sm.d)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (Hm => {
- ... (30 more removed lines; see GitHub link above)
+         async function rm(mm, xm) {
+           const Qm = await Ym.appBridge.request(`${mm}.${xm}`, {});
+           if (null === Qm) return null;
+           const am = "google" === mm ? bm.GoogleAuthProvider.credential(Qm.idToken) : Jm.credential({
+             idToken: Qm.idToken
+           });
+           return (await bm.signInWithCredential(Pm, am)).user
```

#### 11. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L204-L242` → after: `L148-L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L148-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/217.js#L148-L165) · [Before (L204-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/217.js#L204-L242)

```diff
-       }
-       async updateActivityDescription(mm) {
-         const Hm = ++this.activityUpdateId,
-           {
-             primary: Um,
-             secondary: dm
-           } = "homePage" === mm ? {
-             primary: "Chilling in the Main Menu",
-             secondary: void 0
-           } : await lm();
-         var xm, Am;
-         Hm === this.activityUpdateId && (this.presence = {
-           details: Um,
-           state: dm,
-           partyCap: (xm = "homePage" === mm, Am = (0, Bm.f)((0, Bm.b)()), xm || Am ? Im.e : null)
-         }, await this.sendPresence())
- ... (23 more removed lines; see GitHub link above)
+         class dm extends Fm {
+           setUserProperties(mm) {
+             xm.setUserProperties(Dm, mm)
+           }
+           onIdTokenChanged(mm) {
+             bm.onIdTokenChanged(Pm, mm)
+           }
+           canSignIn(mm) {
+             return null !== (0, cm.c)(mm)
+           }
+           async signInWithPopup(mm) {
+             const xm = (0, cm.c)(mm);
+             if (null === xm) return console.warn(`The app can't sign in with ${mm}; check canSignIn first`), null;
+             try {
+               return await rm(xm, "signIn")
+             } catch (Qm) {
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L245-L253` → after: `L168-L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L168-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/217.js#L168-L190) · [Before (L245-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/217.js#L245-L253)

```diff
-         })).catch((Hm => {
-           console.error(`Failed to update Discord activity rich presence with description="${mm}":`, Hm)
-         }))
-       }
-       async invite(mm, Hm) {
-         try {
-           return await (0, sm.d)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
-         } catch (dm) {
-           console.log("Discord's invite dialog didn't open, so sharing a link instead:", dm)
+           async getCurrentUser(mm) {
+             const xm = await km(mm);
+             if (null !== xm) return xm;
+             const Qm = (0, cm.c)(mm);
+             if (null === Qm) return null;
+             try {
+               return await rm(Qm, "getCurrentUser")
+             } catch (am) {
+               return console.error(`Failed to get the current ${mm} user from the app:`, am), null
+             }
+           }
+           rememberCurrentUser() {
+             return Sm()
+           }
+           async getCurrentUserEmail(mm) {
+             return await om(mm)
+ ... (7 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L255-L394` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/217.js#L192) · [Before (L255-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/217.js#L255-L394)

```diff
-         const {
-           success: Um
-         } = await (0, sm.d)("shareLink", this.discordSdk.commands.shareLink({
-           message: Hm,
-           custom_id: null !== mm && void 0 !== mm ? mm : void 0
-         }));
-         return Um ? "share_link" : "share_link_closed"
-       }
-       getLaunchCustomId() {
-         return this.discordSdk.customId
-       }
-       getCurrentChannelType() {
-         const {
-           channelId: mm,
-           guildId: Hm
-         } = this.getCurrentChannelAndGuild();
- ... (124 more removed lines; see GitHub link above)
+         return (0, gm.isMobileApp)() ? (await Ym.appBridge.ready, new dm) : new Tm
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/218.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/218.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b)

#### 1. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L4-L11` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L4) · [Before (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L4-L11)

```diff
-   11215: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => uA,
-       d: () => iU,
-       f: () => ND,
-       j: () => GU
-     });
-     var dm = {};
+   11210: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L13-L200` → after: `L6-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L6-L49) · [Before (L13-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L13-L200)

```diff
-       b: () => ed,
-       e: () => gd,
-       d: () => rd,
-       i: () => td,
-       j: () => Xd,
-       m: () => bx,
-       s: () => nd,
-       p: () => od,
-       u: () => Rx,
-       x: () => Dx,
-       z: () => kx,
-       C: () => jd,
-       D: () => Zd,
-       E: () => Px,
-       G: () => hx,
-       K: () => ax,
- ... (172 more removed lines; see GitHub link above)
+       BloxdDiscordActivitySdk: () => km
+     });
+     var am = Qm(11217),
+       Xm = Qm(720),
+       Om = Qm(447),
+       nm = Qm(2403),
+       gm = Qm(1747),
+       Ym = Qm(16),
+       cm = Qm(1490),
+       Km = Qm(110),
+       ym = Qm(1469),
+       em = Qm(1501),
+       Fm = Qm(3233);
+     const bm = {
+         Minigames: "Playing",
+         Puzzle: "Solving",
+ ... (28 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L202-L344` → after: `L51-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L51-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L51-L55) · [Before (L202-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L202-L344)

```diff
-       km = Pm.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_inters … [truncated]
-     class Rm extends Error {
-       constructor(mm) {
-         var Hm;
-         super(), Hm = this, this.issues = [], this.addIssue = mm => {
-           this.issues = [...this.issues, mm]
-         }, this.addIssues = function() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
-           Hm.issues = [...Hm.issues, ...mm]
-         };
-         const Um = new.target.prototype;
-         Object.setPrototypeOf ? Object.setPrototypeOf(this, Um) : this.__proto__ = Um, this.name = "ZodError", this.issues = mm
-       }
-       get errors() {
-         return this.issues
-       }
- ... (127 more removed lines; see GitHub link above)
+       Vm = {
+         goalRush: "Playing",
+         heroesvbrainrots: "Battling",
+         hideseek: "Playing",
+         bingo: "Playing"
```

#### 4. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L346-L349` → after: `L57-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L57-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L57-L82) · [Before (L346-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L346-L349)

```diff
-       if (void 0 !== xm.message) return {
-         ...xm,
-         path: Am,
-         message: xm.message
+     async function Dm() {
+       const mm = (0, gm.e)(),
+         {
+           verb: xm,
+           title: Qm
+         } = await async function(mm) {
+           var xm;
+           const Qm = "Playing";
+           if ((0, Om.F)(mm)) return {
+             verb: Qm,
+             title: "Bloxd"
+           };
+           const am = (0, Km.j)(mm);
+           var Xm;
+           if (null !== am) return {
+             verb: null !== (Xm = Vm[mm]) && void 0 !== Xm ? Xm : bm[am.type],
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L351-L360` → after: `L84-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L84-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L84-L89) · [Before (L351-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L351-L360)

```diff
-       let Bm = "";
-       const Pm = dm.filter((mm => !!mm)).slice().reverse();
-       for (const Lm of Pm) Bm = Lm(Dm, {
-         data: Hm,
-         defaultError: Bm
-       }).message;
-       return {
-         ...xm,
-         path: Am,
-         message: Bm
+       const am = `${xm} in ${Qm}`;
+       return (0, Om.F)(mm.lobbyName) ? {
+         primary: am
+       } : {
+         primary: am,
+         secondary: `Lobby ${mm.lobbyName}`
```

#### 6. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L375-L392` → after: `L94-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L94-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L94-L107) · [Before (L375-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L375-L392)

```diff
-       constructor() {
-         this.value = "valid"
-       }
-       rC() {
-         "valid" === this.value && (this.value = "rC")
-       }
-       abort() {
-         "aborted" !== this.value && (this.value = "aborted")
-       }
-       static mergeArray(mm, Hm) {
-         const Um = [];
-         for (const dm of Hm) {
-           if ("aborted" === dm.status) return Km;
-           "rC" === dm.status && mm.rC(), Um.push(dm.value)
-         }
-         return {
- ... (2 more removed lines; see GitHub link above)
+       constructor(mm, xm, Qm) {
+         this.fetchCount = mm, this.subscribeToCount = xm, this.onChange = Qm, this.count = null
+       }
+       async start() {
+         this.subscribeToCount((mm => {
+           this.set(mm)
+         })).catch((mm => {
+           console.error("Failed to follow the Discord Activity's participants:", mm)
+         }));
+         try {
+           const mm = await this.fetchCount();
+           null === this.count && (this.count = mm)
+         } catch (mm) {
+           console.error("Failed to get the Discord Activity's participants:", mm)
```

#### 7. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L395-L405` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L110-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L110-L111) · [Before (L395-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L395-L405)

```diff
-       static async mergeObjectAsync(mm, Hm) {
-         const Um = [];
-         for (const dm of Hm) {
-           const mm = await dm.key,
-             Hm = await dm.value;
-           Um.push({
-             key: mm,
-             value: Hm
-           })
-         }
-         return Mm.mergeObjectSync(mm, Um)
+       getCount() {
+         return this.count
```

#### 8. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L407-L421` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L113-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L113-L114) · [Before (L407-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L407-L421)

```diff
-       static mergeObjectSync(mm, Hm) {
-         const Um = {};
-         for (const dm of Hm) {
-           const {
-             key: Hm,
-             value: xm
-           } = dm;
-           if ("aborted" === Hm.status) return Km;
-           if ("aborted" === xm.status) return Km;
-           "rC" === Hm.status && mm.rC(), "rC" === xm.status && mm.rC(), "__proto__" === Hm.value || "undefined" === typeof xm.value && !dm.alwaysSet || (Um[Hm.value] = xm.value)
-         }
-         return {
-           status: mm.value,
-           value: Um
-         }
+       set(mm) {
+         mm !== this.count && (this.count = mm, this.onChange())
```

#### 9. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L424-L455` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L117) · [Before (L424-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L424-L455)

```diff
-     const Km = Object.freeze({
-         status: "aborted"
-       }),
-       Qm = mm => ({
-         status: "rC",
-         value: mm
-       }),
-       qm = mm => ({
-         status: "valid",
-         value: mm
-       }),
-       cm = mm => "aborted" === mm.status,
-       Xm = mm => "rC" === mm.status,
-       tm = mm => "valid" === mm.status,
-       jm = mm => "undefined" !== typeof Promise && mm instanceof Promise;
- 
- ... (16 more removed lines; see GitHub link above)
+     var tm = Qm(2594);
```

#### 10. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L457-L476` → after: `L119-L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L119-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L119-L120) · [Before (L457-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L457-L476)

```diff
-       constructor(mm, Hm, Um, dm) {
-         this._cachedPath = [], this.parent = mm, this.data = Hm, this._path = Um, this._key = dm
-       }
-       get path() {
-         return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
-       }
-     }
-     const um = (mm, Hm) => {
-       if (tm(Hm)) return {
-         success: !0,
-         data: Hm.value
-       };
-       if (!mm.common.issues.length) throw new Error("Validation failed but no issues detected.");
-       return {
-         success: !1,
-         get error() {
- ... (4 more removed lines; see GitHub link above)
+       constructor(mm) {
+         this.discordSdk = mm
```

#### 11. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L478-L497` → after: `L122-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L122-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L122-L129) · [Before (L478-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L478-L497)

```diff
-     };
- 
-     function Tm(mm) {
-       if (!mm) return {};
-       const {
-         errorMap: Hm,
-         invalid_type_error: Um,
-         required_error: dm,
-         description: xm
-       } = mm;
-       if (Hm && (Um || dm)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
-       if (Hm) return {
-         errorMap: Hm,
-         description: xm
-       };
-       return {
- ... (4 more removed lines; see GitHub link above)
+       async getSkus() {
+         const {
+           skus: mm
+         } = await (0, tm.i)("getSkus", this.discordSdk.commands.getSkus()), xm = em.g.get().getCurrentLanguageCode();
+         return mm.map((mm => {
+           let {
+             id: Qm,
+             price: Xm
```

#### 12. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L499-L506` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L131-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L131-L133) · [Before (L499-L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L499-L506)

```diff
-           return "invalid_enum_value" === Hm.code ? {
-             message: null !== Bm && void 0 !== Bm ? Bm : xm.defaultError
-           } : "undefined" === typeof xm.data ? {
-             message: null !== (Am = null !== Bm && void 0 !== Bm ? Bm : dm) && void 0 !== Am ? Am : xm.defaultError
-           } : "invalid_type" !== Hm.code ? {
-             message: xm.defaultError
-           } : {
-             message: null !== (Dm = null !== Bm && void 0 !== Bm ? Bm : Um) && void 0 !== Dm ? Dm : xm.defaultError
+           return {
+             id: Qm,
+             displayPrice: am.h.formatPrice(Xm, xm)
```

#### 13. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L508-L514` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L135) · [Before (L508-L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L508-L514)

```diff
-         },
-         description: xm
-       }
-     }
-     class em {
-       constructor(mm) {
-         this.spa = this.safeParseAsync, this._def = mm, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine  … [truncated]
+         }))
```

#### 14. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L516-L517` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L137-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L137-L138) · [Before (L516-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L516-L517)

```diff
-       get description() {
-         return this._def.description
+       async getEntitlements() {
+         return (await (0, tm.i)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
```

#### 15. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L519-L520` → after: `L140-L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L140-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L140-L143) · [Before (L519-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L519-L520)

```diff
-       _getType(mm) {
-         return am(mm.data)
+       startPurchase(mm) {
+         return (0, tm.i)("startPurchase", this.discordSdk.commands.startPurchase({
+           sku_id: mm
+         }))
```

#### 16. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L522-L529` → after: `L145-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L145-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L145-L155) · [Before (L522-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L522-L529)

```diff
-       _getOrReturnCtx(mm, Hm) {
-         return Hm || {
-           common: mm.parent.common,
-           data: mm.data,
-           parsedType: am(mm.data),
-           schemaErrorMap: this._def.errorMap,
-           path: mm.path,
-           parent: mm.parent
+       async onEntitlementCreated(mm) {
+         const xm = xm => {
+           let {
+             entitlement: Qm
+           } = xm;
+           mm(Qm)
+         };
+         return await (0, tm.i)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", xm)), () => {
+           (0, tm.i)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", xm)).catch((mm => {
+             console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", mm)
+           }))
```

#### 17. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L532-L542` → after: `L158-L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L158-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L158-L202) · [Before (L532-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L532-L542)

```diff
-       _processInputParams(mm) {
-         return {
-           status: new Mm,
-           ctx: {
-             common: mm.parent.common,
-             data: mm.data,
-             parsedType: am(mm.data),
-             schemaErrorMap: this._def.errorMap,
-             path: mm.path,
-             parent: mm.parent
-           }
+     }
+     var Am = function(mm) {
+         return mm.APPLICATION_COMMANDS = "applications.commands", mm.IDENTIFY = "identify", mm.GUILDS = "guilds", mm.READ_DM_CHANNELS = "dm_channels.read", mm.WRITE_ACTIVITIES = "rpc.activities.write", mm
+       }(Am || {}),
+       Zm = function(mm) {
+         return mm[mm.PLAYING = 0] = "PLAYING", mm
+       }(Zm || {});
+     class km {
+       constructor(mm) {
+         this.discordSdk = mm, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new Pm((async () => {
+           const {
+             participants: mm
+           } = await (0, tm.i)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
+           return mm.length
+         }), (mm => (0, tm.i)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (xm => {
+           let {
+ ... (29 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L545-L565` → after: `L205-L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L205-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L205-L236) · [Before (L545-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L545-L565)

```diff
-       _parseSync(mm) {
-         const Hm = this._parse(mm);
-         if (jm(Hm)) throw new Error("Synchronous parse encountered promise.");
-         return Hm
-       }
-       _parseAsync(mm) {
-         const Hm = this._parse(mm);
-         return Promise.resolve(Hm)
-       }
-       parse(mm, Hm) {
-         const Um = this.safeParse(mm, Hm);
-         if (Um.success) return Um.data;
-         throw Um.error
-       }
-       safeParse(mm, Hm) {
-         var Um;
- ... (5 more removed lines; see GitHub link above)
+       async updateActivityDescription(mm) {
+         const xm = ++this.activityUpdateId,
+           {
+             primary: Qm,
+             secondary: am
+           } = "homePage" === mm ? {
+             primary: "Chilling in the Main Menu",
+             secondary: void 0
+           } : await Dm();
+         var Xm, Om;
+         xm === this.activityUpdateId && (this.presence = {
+           details: Qm,
+           state: am,
+           partyCap: (Xm = "homePage" === mm, Om = (0, gm.h)((0, gm.e)()), Xm || Om ? um.e : null)
+         }, await this.sendPresence())
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L567-L590` → after: `L238-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L238-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L238-L239) · [Before (L567-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L567-L590)

```diff
-             path: (null === Hm || void 0 === Hm ? void 0 : Hm.path) || [],
-             schemaErrorMap: this._def.errorMap,
-             parent: null,
-             data: mm,
-             parsedType: am(mm)
-           },
-           xm = this._parseSync({
-             data: mm,
-             path: dm.path,
-             parent: dm
-           });
-         return um(dm, xm)
-       }
-       async parseAsync(mm, Hm) {
-         const Um = await this.safeParseAsync(mm, Hm);
-         if (Um.success) return Um.data;
- ... (8 more removed lines; see GitHub link above)
+             timestamps: {
+               start: this.startTime
```

#### 20. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L592-L663` → after: `L241-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L241-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L241-L243) · [Before (L592-L663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L592-L663)

```diff
-             path: (null === Hm || void 0 === Hm ? void 0 : Hm.path) || [],
-             schemaErrorMap: this._def.errorMap,
-             parent: null,
-             data: mm,
-             parsedType: am(mm)
-           },
-           dm = this._parse({
-             data: mm,
-             path: Um.path,
-             parent: Um
-           }),
-           xm = await (jm(dm) ? dm : Promise.resolve(dm));
-         return um(Um, xm)
-       }
-       refine(mm, Hm) {
-         const Um = mm => "string" === typeof Hm || "undefined" === typeof Hm ? {
- ... (56 more removed lines; see GitHub link above)
+             party: null === am ? void 0 : {
+               size: am
+             }
```

#### 21. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L665-L707` → after: `L245-L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L245-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L245-L247) · [Before (L665-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L665-L707)

```diff
-         })
-       }
-       default (mm) {
-         const Hm = "function" === typeof mm ? mm : () => mm;
-         return new eH({
-           ...Tm(this._def),
-           innerType: this,
-           defaultValue: Hm,
-           typeName: fH.ZodDefault
-         })
-       }
-       brand() {
-         return new yH({
-           typeName: fH.ZodBranded,
-           type: this,
-           ...Tm(this._def)
- ... (27 more removed lines; see GitHub link above)
+         })).catch((xm => {
+           console.error(`Failed to update Discord activity rich presence with description="${mm}":`, xm)
+         }))
```

#### 22. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L709-L822` → after: `L249-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L249-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L249-L251) · [Before (L709-L822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L709-L822)

```diff
-     }
-     const Sm = /^c[^\s-]{8,}$/i,
-       rm = /^[0-9a-z]+$/,
-       gm = /^[0-9A-HJKMNP-TV-Z]{26}$/,
-       ym = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
-       Em = /^[a-z0-9_-]{21}$/i,
-       Vm = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(? … [truncated]
-       Wm = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
-     let Om;
-     const fm = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
-       Gm = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1, … [truncated]
-       wm = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
-       Ym = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
-       im = new RegExp(`^${Ym}$`);
- 
-     function mH(mm) {
- ... (98 more removed lines; see GitHub link above)
+       async invite(mm, xm) {
+         try {
+           return await (0, tm.i)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
```

#### 23. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L824-L894` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L253) · [Before (L824-L894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L824-L894)

```diff
-           Um = this._getOrReturnCtx(mm, Um), pm(Um, {
-             validation: "url",
-             code: km.invalid_string,
-             message: xm.message
-           }), Hm.rC()
-         } else if ("regex" === xm.kind) {
-           xm.regex.lastIndex = 0;
-           xm.regex.test(mm.data) || (Um = this._getOrReturnCtx(mm, Um), pm(Um, {
-             validation: "regex",
-             code: km.invalid_string,
-             message: xm.message
-           }), Hm.rC())
-         } else if ("trim" === xm.kind) mm.data = mm.data.trim();
-         else if ("includes" === xm.kind) mm.data.includes(xm.value, xm.position) || (Um = this._getOrReturnCtx(mm, Um), pm(Um, {
-           code: km.invalid_string,
-           validation: {
- ... (55 more removed lines; see GitHub link above)
+           console.log("Discord's invite dialog didn't open, so sharing a link instead:", am)
```

#### 24. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L897-L1157` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L263-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L263-L264) · [Before (L897-L1157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L897-L1157)

```diff
-       _regex(mm, Hm, Um) {
-         return this.refinement((Hm => mm.test(Hm)), {
-           validation: Hm,
-           code: km.invalid_string,
-           ...nm.errToObj(Um)
-         })
-       }
-       _addCheck(mm) {
-         return new dH({
-           ...this._def,
-           checks: [...this._def.checks, mm]
-         })
-       }
-       email(mm) {
-         return this._addCheck({
-           kind: "email",
- ... (245 more removed lines; see GitHub link above)
+       getLaunchCustomId() {
+         return this.discordSdk.customId
```

#### 25. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1159-L1167` → after: `L266-L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L266-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L266-L281) · [Before (L1159-L1167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L1159-L1167)

```diff
-       _parse(mm) {
-         this._def.coerce && (mm.data = Number(mm.data));
-         if (this._getType(mm) !== bm.number) {
-           const Hm = this._getOrReturnCtx(mm);
-           return pm(Hm, {
-             code: km.invalid_type,
-             expected: bm.number,
-             received: Hm.parsedType
-           }), Km
+       getCurrentChannelType() {
+         const {
+           channelId: mm,
+           guildId: xm
+         } = this.getCurrentChannelAndGuild();
+         return null !== xm ? Xm.d.GUILD : null !== mm ? Xm.d.DM : null
+       }
+       getRequiredScopeForCurrentChannel() {
+         const mm = this.getCurrentChannelType(),
+           xm = [Am.APPLICATION_COMMANDS, Am.IDENTIFY, Am.GUILDS, Am.WRITE_ACTIVITIES];
+         switch (mm) {
+           case Xm.d.DM:
+           case Xm.d.GUILD:
+             return [...xm];
+           default:
+             throw new Error(`Unknown Discord channel type: ${mm}`)
```

#### 26. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1169-L1203` → after: `L283-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L283-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L283-L288) · [Before (L1169-L1203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L1169-L1203)

```diff
-         let Hm;
-         const Um = new Mm;
-         for (const dm of this._def.checks)
-           if ("int" === dm.kind) Pm.isInteger(mm.data) || (Hm = this._getOrReturnCtx(mm, Hm), pm(Hm, {
-             code: km.invalid_type,
-             expected: "integer",
-             received: "float",
-             message: dm.message
-           }), Um.rC());
-           else if ("min" === dm.kind) {
-           (dm.inclusive ? mm.data < dm.value : mm.data <= dm.value) && (Hm = this._getOrReturnCtx(mm, Hm), pm(Hm, {
-             code: km.too_small,
-             minimum: dm.value,
-             type: "number",
-             inclusive: dm.inclusive,
-             exact: !1,
- ... (19 more removed lines; see GitHub link above)
+       }
+       getCurrentChannelAndGuild() {
+         const {
+           channelId: mm,
+           guildId: xm
+         } = this.discordSdk;
```

#### 27. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1205-L1206` → after: `L290-L291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L290-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L290-L291) · [Before (L1205-L1206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L1205-L1206)

```diff
-           status: Um.value,
-           value: mm.data
+           channelId: null !== mm && void 0 !== mm ? mm : null,
+           guildId: null !== xm && void 0 !== xm ? xm : null
```

#### 28. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1209-L1210` → after: `L294-L305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L294-L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L294-L305) · [Before (L1209-L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L1209-L1210)

```diff
-       gte(mm, Hm) {
-         return this.setLimit("min", mm, !0, nm.toString(Hm))
+       async askDiscordUserForAuthorization() {
+         const mm = this.getRequiredScopeForCurrentChannel(),
+           {
+             code: xm
+           } = await (0, tm.i)("authorize", this.discordSdk.commands.authorize({
+             client_id: cm.b.discordClientID,
+             response_type: "code",
+             state: "",
+             prompt: "none",
+             scope: mm
+           }));
+         return xm
```

#### 29. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1212-L1213` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L307-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L307-L308) · [Before (L1212-L1213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L1212-L1213)

```diff
-       gt(mm, Hm) {
-         return this.setLimit("min", mm, !1, nm.toString(Hm))
+       getCachedAccessToken() {
+         return this.cachedAccessToken
```

#### 30. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1215-L1216` → after: `L310-L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L310-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L310-L311) · [Before (L1215-L1216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L1215-L1216)

```diff
-       lte(mm, Hm) {
-         return this.setLimit("max", mm, !0, nm.toString(Hm))
+       setCachedAccessToken(mm) {
+         this.cachedAccessToken = mm
```

#### 31. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1218-L1219` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L313-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L313-L314) · [Before (L1218-L1219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L1218-L1219)

```diff
-       lt(mm, Hm) {
-         return this.setLimit("max", mm, !1, nm.toString(Hm))
+       isAuthenticatedWith(mm) {
+         return this.authenticatedAccessToken === mm
```

#### 32. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1221-L1230` → after: `L316-L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L316-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L316-L323) · [Before (L1221-L1230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L1221-L1230)

```diff
-       setLimit(mm, Hm, Um, dm) {
-         return new AH({
-           ...this._def,
-           checks: [...this._def.checks, {
-             kind: mm,
-             value: Hm,
-             inclusive: Um,
-             message: nm.toString(dm)
-           }]
-         })
+       setGuilds(mm) {
+         this.guildNameCache = Object.fromEntries(mm.map((mm => {
+           let {
+             id: xm,
+             name: Qm
+           } = mm;
+           return [xm, Qm]
+         })))
```

#### 33. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1232-L1236` → after: `L325-L330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L325-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L325-L330) · [Before (L1232-L1236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L1232-L1236)

```diff
-       _addCheck(mm) {
-         return new AH({
-           ...this._def,
-           checks: [...this._def.checks, mm]
-         })
+       async authenticate(mm) {
+         await (0, tm.i)("authenticate", this.discordSdk.commands.authenticate({
+           access_token: mm
+         }));
+         const xm = null === this.authenticatedAccessToken;
+         this.authenticatedAccessToken = mm, xm && this.participants.start().then((() => this.sendPresence()))
```

#### 34. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1238-L1242` → after: `L332-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L332-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L332-L340) · [Before (L1238-L1242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L1238-L1242)

```diff
-       int(mm) {
-         return this._addCheck({
-           kind: "int",
-           message: nm.toString(mm)
-         })
+       async getUserLocale() {
+         try {
+           const {
+             locale: mm
+           } = await (0, tm.i)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
+           return mm
+         } catch (mm) {
+           return console.error("Failed to get user locale from Discord:", mm), null
+         }
```

#### 35. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1244-L1250` → after: `L342-L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L342-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L342-L345) · [Before (L1244-L1250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L1244-L1250)

```diff
-       positive(mm) {
-         return this._addCheck({
-           kind: "min",
-           value: 0,
-           inclusive: !1,
-           message: nm.toString(mm)
-         })
+       async getChannelName(mm) {
+         return (0, tm.i)("getChannel", this.discordSdk.commands.getChannel({
+           channel_id: mm
+         })).then((mm => mm.name)).catch((() => "Your Current Discord Chat"))
```

#### 36. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1252-L1257` → after: `L347-L352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L347-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L347-L352) · [Before (L1252-L1257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L1252-L1257)

```diff
-       negative(mm) {
-         return this._addCheck({
-           kind: "max",
-           value: 0,
-           inclusive: !1,
-           message: nm.toString(mm)
+       async getDiscordContextFromChannelId(mm) {
+         const xm = await this.getChannelName(mm);
+         return Xm.i.from({
+           type: Xm.d.DM,
+           channelId: mm,
+           channelName: xm
```

#### 37. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1260-L1265` → after: `L355-L360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L355-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L355-L360) · [Before (L1260-L1265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L1260-L1265)

```diff
-       nonpositive(mm) {
-         return this._addCheck({
-           kind: "max",
-           value: 0,
-           inclusive: !0,
-           message: nm.toString(mm)
+       getDiscordContextFromGuildId(mm) {
+         const xm = this.guildNameCache[mm];
+         return (0, Om.F)(xm) ? null : Xm.f.from({
+           type: Xm.d.GUILD,
+           guildId: mm,
+           guildName: xm
```

#### 38. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1268-L1274` → after: `L363-L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L363-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L363-L373) · [Before (L1268-L1274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L1268-L1274)

```diff
-       nonnegative(mm) {
-         return this._addCheck({
-           kind: "min",
-           value: 0,
-           inclusive: !0,
-           message: nm.toString(mm)
-         })
+       async getCurrentDiscordContext() {
+         const {
+           channelId: mm,
+           guildId: xm
+         } = this.getCurrentChannelAndGuild();
+         return null !== xm ? this.getDiscordContextFromGuildId(xm) : null !== mm ? this.getDiscordContextFromChannelId(mm) : null
+       }
+       async openExternalLink(mm) {
+         await (0, tm.i)("openExternalLink", this.discordSdk.commands.openExternalLink({
+           url: mm
+         }))
```

#### 39. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1276-L1281` → after: `L375-L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L375-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L375-L376) · [Before (L1276-L1281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L1276-L1281)

```diff
-       multipleOf(mm, Hm) {
-         return this._addCheck({
-           kind: "multipleOf",
-           value: mm,
-           message: nm.toString(Hm)
-         })
+       exit(mm) {
+         console.log("Exiting Discord Activity:", mm), this.discordSdk.close(am.k.CLOSE_NORMAL, mm)
```

#### 40. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1283-L1287` → after: `L378-L379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L378-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L378-L379) · [Before (L1283-L1287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L1283-L1287)

```diff
-       finite(mm) {
-         return this._addCheck({
-           kind: "finite",
-           message: nm.toString(mm)
-         })
+       isMobilePlatform() {
+         return this.discordSdk.platform === am.f.MOBILE
```

#### 41. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L1289-L1299` → after: `L381-L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L381-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/218.js#L381-L393) · [Before (L1289-L1299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/218.js#L1289-L1299)

```diff
-       safe(mm) {
-         return this._addCheck({
-           kind: "min",
-           inclusive: !0,
-           value: Number.MIN_SAFE_INTEGER,
-           message: nm.toString(mm)
-         })._addCheck({
-           kind: "max",
-           inclusive: !0,
-           value: Number.MAX_SAFE_INTEGER,
-           message: nm.toString(mm)
+       applyDiscordSafeAreaNotch() {
+         const mm = getComputedStyle(document.documentElement),
+           xm = (xm, Qm) => {
+             const am = parseFloat(mm.getPropertyValue(`--discord-safe-area-inset-${xm}`));
+             return isNaN(am) || 0 === Qm ? 0 : am / Qm * 100
+           };
+         Ym.e.set({
+           notchSize: {
+             top: xm("top", window.innerHeight),
+             right: Math.max(xm("right", window.innerWidth), 7),
+             bottom: 0,
+             left: xm("left", window.innerWidth)
+           }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/219.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/219.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217)

#### 1. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L4` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/219.js#L4-L11) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/219.js#L4)

```diff
-   11219: (mm, Hm, Um) => {
+   11217: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => UO,
+       f: () => HQ,
+       h: () => Vn,
+       k: () => LQ
+     });
+     var am = {};
```

#### 2. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L6-L16` → after: `L13-L5166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L13-L5166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/219.js#L13-L5166) · [Before (L6-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/219.js#L6-L16)

```diff
-       BloxdMsnAccountSdk: () => bm,
-       MsnSdkAdaptor: () => lm
-     });
-     var dm = Um(1754),
-       xm = Um(1436),
-       Am = Um(2413),
-       Dm = Um(7100),
-       Bm = Um(469),
-       Pm = Um(2409);
-     const Lm = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
-     let Fm = null;
+       c: () => Ia,
+       g: () => pa,
+       f: () => Ba,
+       j: () => Ta,
+       l: () => Sa,
+       p: () => cX,
+       u: () => Ga,
+       s: () => fa,
+       v: () => eX,
+       z: () => XX,
+       D: () => yX,
+       F: () => ra,
+       H: () => da,
+       J: () => nX,
+       L: () => vX,
+       P: () => KX,
+ ... (5138 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L18-L22` → after: `L5168-L5400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R5168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L5168-L5400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/219.js#L5168-L5400) · [Before (L18-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/219.js#L18-L22)

```diff
-     function hm() {
-       return Fm ??= async function() {
-         await (0, xm.e)(Lm, {}, !1);
-         for (let mm = 0; mm < 50 && !window.$msstart; mm++) await (0, Bm.P)(100)
-       }(), Fm
+     function MX(mm) {
+       let {
+         cmd: xm,
+         data: Qm
+       } = mm;
+       switch (xm) {
+         case Ta.AUTHORIZE:
+           return AX.parse(Qm);
+         case Ta.CAPTURE_SHORTCUT:
+           return sX.parse(Qm);
+         case Ta.ENCOURAGE_HW_ACCELERATION:
+           return IX.parse(Qm);
+         case Ta.GET_CHANNEL:
+           return oX.parse(Qm);
+         case Ta.GET_CHANNELS:
+           return SX.parse(Qm);
+ ... (217 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L25-L31` → after: `L5433-L5558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R5433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L5433-L5558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/219.js#L5433-L5558) · [Before (L25-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/219.js#L25-L31)

```diff
-       constructor() {}
-       static async setup() {
-         if (null !== (0, Pm.c)()) return new bm;
-         try {
-           await Promise.race([hm(), (0, Bm.P)(1e4).then((() => {
-             throw new Error("Not loaded after 10000ms")
-           }))])
+       getTransfer(mm) {
+         var xm;
+         switch (mm.cmd) {
+           case Ta.SUBSCRIBE:
+           case Ta.UNSUBSCRIBE:
+             return;
+           default:
+             return null !== (xm = mm.transfer) && void 0 !== xm ? xm : void 0
+         }
+       }
+       constructor(mm, xm) {
+         var Qm;
+         if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new ym, this.pendingCommands = new Map, this.sendCommand = mm => {
+             var xm;
+             if (null == this.source) throw new Error("Attempting to send message before initialization");
+             const Qm = GO();
+ ... (110 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L33` → after: `L5560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R5560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L5560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/219.js#L5560) · [Before (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/219.js#L33)

```diff
-           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", mm), null
+           return -1
```

#### 6. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L35` → after: `L5562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R5562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L5562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/219.js#L5562) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/219.js#L35)

```diff
-         return window.$msstart ? new bm : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
+         return -1
```

#### 7. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L37-L39` → after: `L5564-L5606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R5564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L5564-L5606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/219.js#L5564-L5606) · [Before (L37-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/219.js#L37-L39)

```diff
-       async getSignedInUser() {
-         const mm = (0, Pm.c)();
-         if (null !== mm) return mm;
+       handshake() {
+         var mm;
+         const xm = {
+             v: 1,
+             encoding: "json",
+             client_id: this.clientId,
+             frame_id: this.frameId
+           },
+           Qm = this.parseMajorMobileVersion();
+         (this.platform === HQ.DESKTOP || Qm >= 250) && (xm.sdk_version = this.sdkVersion), null === (mm = this.source) || void 0 === mm || mm.postMessage([fO.HANDSHAKE, xm], this.sourceOrigin)
+       }
+       addOnReadyListener() {
+         this.eventBus.once(bX.READY, (() => {
+           this.overrideConsoleLogging(), this.isReady = !0
+         }))
+       }
+ ... (27 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L41-L43` → after: `L5608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R5608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L5608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/219.js#L5608) · [Before (L41-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/219.js#L41-L43)

```diff
-           return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, Bm.P)(1e4).then((() => {
-             throw new Error("No answer after 10000ms")
-           }))])
+           am = jX(mm)
```

#### 9. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L45` → after: `L5610-L5619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R5610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L5610-L5619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/219.js#L5610-L5619) · [Before (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/219.js#L45)

```diff
-           return "USER_NOT_CONSENTED" !== (null === Hm || void 0 === Hm ? void 0 : Hm.code) && console.error("Failed to get the signed-in MSN Play player:", Hm), null
+           return console.error("Failed to parse", mm), void console.error(Xm)
+         }
+         if ("DISPATCH" === am.cmd) this.eventBus.emit(am.evt, am.data);
+         else {
+           if (am.evt === FX) {
+             if (null != am.nonce) return null === (xm = this.pendingCommands.get(am.nonce)) || void 0 === xm || xm.reject(am.data), void this.pendingCommands.delete(am.nonce);
+             this.eventBus.emit("error", new oO(am.data.code, am.data.message))
+           }
+           if (null == am.nonce) return void console.error("Missing nonce", mm);
+           null === (Qm = this.pendingCommands.get(am.nonce)) || void 0 === Qm || Qm.resolve(am), this.pendingCommands.delete(am.nonce)
```

#### 10. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L48-L50` → after: `L5622-L5623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R5622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L5622-L5623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/219.js#L5622-L5623) · [Before (L48-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/219.js#L48-L50)

```diff
-       async signIn() {
-         var mm;
-         return null !== (mm = (0, Pm.c)()) && void 0 !== mm ? mm : await window.$msstart.signInAsync()
+       _getSearch() {
+         return "undefined" === typeof window ? "" : window.location.search
```

#### 11. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L52-L56` → after: `L5625-L5799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R5625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L5625-L5799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/219.js#L5625-L5799) · [Before (L52-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/219.js#L52-L56)

```diff
-       async iap() {
-         var mm;
-         await hm();
-         const Hm = null === (mm = window.$msstart) || void 0 === mm ? void 0 : mm.iap;
-         if (void 0 === Hm) throw new Error("MSN Play's SDK has no in-app purchases");
+     }
+     var NO, wO = 1e9,
+       IO = !0,
+       EO = "[DecimalError] ",
+       BO = EO + "Invalid argument: ",
+       pO = EO + "Exponent out of range: ",
+       lO = Math.floor,
+       MO = Math.pow,
+       iO = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
+       WO = 1e7,
+       jO = 9007199254740991,
+       qO = lO(1286742750677284.5),
+       zO = {};
+ 
+     function LO(mm, xm) {
+       var Qm, am, Xm, Om, nm, gm, Ym, cm, Km = mm.constructor,
+ ... (159 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L60-L97` → after: `L5886-L6243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R5886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L5886-L6243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/219.js#L5886-L6243) · [Before (L60-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/219.js#L60-L97)

```diff
-     const am = 20,
-       km = {
-         top: [{
-           width: 970,
-           height: 250
-         }, {
-           width: 728,
-           height: 90
-         }, {
-           width: 320,
-           height: 50
-         }],
-         right: [{
-           width: 300,
-           height: 600
-         }, {
- ... (22 more removed lines; see GitHub link above)
+ 
+     function xn(mm) {
+       for (var xm = 7 * mm.e, Qm = mm.d[0]; Qm >= 10; Qm /= 10) xm++;
+       return xm
+     }
+ 
+     function Qn(mm, xm, Qm) {
+       if (xm > mm.LN10.sd()) throw IO = !0, Qm && (mm.precision = Qm), Error(EO + "LN10 precision limit exceeded");
+       return nn(new mm(mm.LN10), xm)
+     }
+ 
+     function an(mm) {
+       for (var xm = ""; mm--;) xm += "0";
+       return xm
+     }
+ 
+ ... (342 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L100-L109` → after: `L6246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R6246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L6246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/219.js#L6246) · [Before (L100-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/219.js#L100-L109)

```diff
-         leaderboard: {
-           1: ["right", "left"],
-           5: ["top", "left"]
-         },
-         square: {
-           1: []
-         },
-         skyscraper: {
-           2: []
-         }
+         exports: {}
```

#### 14. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L111-L113` → after: `L6248-L6292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R6248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L6248-L6292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/219.js#L6248-L6292) · [Before (L111-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/219.js#L111-L113)

```diff
-     class lm extends dm.c {
-       constructor() {
-         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+     bn || (bn = 1, function(mm, xm) {
+       var Qm = "__lodash_hash_undefined__",
+         am = 9007199254740991,
+         Om = "[object Arguments]",
+         nm = "[object Array]",
+         gm = "[object Boolean]",
+         Ym = "[object Date]",
+         cm = "[object Error]",
+         Km = "[object Function]",
+         ym = "[object Map]",
+         em = "[object Number]",
+         Fm = "[object Object]",
+         bm = "[object Promise]",
+         Vm = "[object RegExp]",
+         Dm = "[object Set]",
+         um = "[object String]",
+ ... (29 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L115-L116` → after: `L6294-L6306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R6294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L6294-L6306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/219.js#L6294-L6306) · [Before (L115-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/219.js#L115-L116)

```diff
-       static async setup() {
-         return await hm(), new lm
+ 
+       function pm(mm, xm) {
+         for (var Qm = -1, am = mm ? mm.length : 0; ++Qm < am;)
+           if (xm(mm[Qm], Qm, mm)) return !0;
+         return !1
+       }
+ 
+       function lm(mm) {
+         var xm = !1;
+         if (null != mm && "function" != typeof mm.toString) try {
+           xm = !!(mm + "")
+         } catch (Qm) {}
+         return xm
```

#### 16. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L118-L119` → after: `L6308-L6314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R6308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L6308-L6314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/219.js#L6308-L6314) · [Before (L118-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/219.js#L118-L119)

```diff
-       playVideoAd(mm, Hm) {
-         this.playVideoOrRewarded("video", mm, mm)
+ 
+       function Mm(mm) {
+         var xm = -1,
+           Qm = Array(mm.size);
+         return mm.forEach((function(mm, am) {
+           Qm[++xm] = [am, mm]
+         })), Qm
```

#### 17. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L121-L122` → after: `L6316-L6320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R6316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L6316-L6320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/219.js#L6316-L6320) · [Before (L121-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/219.js#L121-L122)

```diff
-       playRewarded(mm, Hm) {
-         this.playVideoOrRewarded("rewarded", mm, Hm)
+ 
+       function im(mm, xm) {
+         return function(Qm) {
+           return mm(xm(Qm))
+         }
```

#### 18. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L124-L127` → after: `L6322-L6328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R6322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L6322-L6328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/219.js#L6322-L6328) · [Before (L124-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/219.js#L124-L127)

```diff
-       canShowBloxdAd(mm) {
-         for (const Hm in Rm)
-           if (mm.adId in Rm[Hm]) return !1;
-         return !0
+ 
+       function Wm(mm) {
+         var xm = -1,
+           Qm = Array(mm.size);
+         return mm.forEach((function(mm) {
+           Qm[++xm] = mm
+         })), Qm
```

#### 19. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L129-L143` → after: `L6330-L6575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R6330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L6330-L6575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/219.js#L6330-L6575) · [Before (L129-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/219.js#L129-L143)

```diff
-       async renderBanner(mm) {
-         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,Dm.d)(mm)}: msn placement is already showing so not requesting`);
-         const Hm = Rm[mm.adType][mm.adId];
-         if ((0, Bm.L)(Hm)) return void console.warn(`AD ${(0,Dm.d)(mm)}: no msn placement is configured for this bloxd placement so not showing any ad`);
-         const Um = [];
-         for (const dm of Hm)
-           for (const mm of km[dm])
-             if (mm.width <= window.innerWidth - 40 && mm.height <= window.innerHeight - 40) {
-               const Hm = {
-                 placement: dm,
-                 width: mm.width,
-                 height: mm.height
-               };
-               if (!Um.some((mm => Nm(Hm, mm)))) {
-                 Um.push(Hm);
+       var jm = Array.prototype,
+         qm = Function.prototype,
+         zm = Object.prototype,
+         Lm = hm["__core-js_shared__"],
+         Cm = function() {
+           var mm = /[^.]+$/.exec(Lm && Lm.keys && Lm.keys.IE_PROTO || "");
+           return mm ? "Symbol(src)_1." + mm : ""
+         }(),
+         Rm = qm.toString,
+         Hm = zm.hasOwnProperty,
+         mx = zm.toString,
+         xx = RegExp("^" + Rm.call(Hm).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
+         Qx = hm.Symbol,
+         ax = hm.Uint8Array,
+         Xx = im(Object.getPrototypeOf, Object),
+         Ox = Object.create,
+ ... (230 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L146-L161` → after: `L6578-L6639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R6578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L6578-L6639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/219.js#L6578-L6639) · [Before (L146-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/219.js#L146-L161)

```diff
-             } if (Um.length > 0) {
-           console.log(`AD ${(0,Dm.d)(mm)}: Attempting to show msn units: `, Um);
-           const Hm = Um.map((mm => `${mm.placement}:${mm.width}x${mm.height}`));
-           for (const xm of Um)(0, Am.e)(mm, "asked", xm);
-           const dm = {
-             isBeingCleared: !1
-           };
-           this.currentlyShowingBannerPlacement = {
-             placementId: (0, Dm.d)(mm),
-             request: dm,
-             renderPromise: window.$msstart.showDisplayAdsAsync(Hm).then((() => {
-               if (console.log(`AD ${(0,Dm.d)(mm)}: Successfully request msn banner ad`), !dm.isBeingCleared)
-                 for (const Hm of Um)(0, Am.e)(mm, "shown", Hm)
-             })).catch((Hm => {
-               console.log(`AD ${(0,Dm.d)(mm)}: Error while requesting msn banner ad`, Hm)
-             }))
+               Vm || (Vm = "constructor" == em)
+             }
+             if (bm && !Vm) {
+               var tm = mm.constructor,
+                 Jm = xm.constructor;
+               tm == Jm || !("constructor" in mm) || !("constructor" in xm) || "function" == typeof tm && tm instanceof tm && "function" == typeof Jm && Jm instanceof Jm || (bm = !1)
+             }
+             return Om.delete(mm), Om.delete(xm), bm
+           }(mm, xm, Qm, am, Xm, Km))
+         }(mm, xm, Ux, Qm, am, Xm))
+       }
+ 
+       function Nx(mm) {
+         return !(!OQ(mm) || (xm = mm, Cm && Cm in xm)) && (aQ(mm) || lm(mm) ? xx : rm).test(Cx(mm));
+         var xm
+       }
+ ... (46 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L163` → after: `L6641-L6651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R6641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L6641-L6651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/219.js#L6641-L6651) · [Before (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/219.js#L163)

```diff
-         } else console.warn(`AD ${(0,Dm.d)(mm)}: couldn't find an msn unit that fit screen size`)
+         }(mm) : function(mm) {
+           return Wx(mm) ? (xm = Lx(mm), function(mm) {
+             return null == mm ? void 0 : mm[xm]
+           }) : function(mm) {
+             return function(xm) {
+               return fx(xm, mm)
+             }
+           }(mm);
+           var xm
+         }(mm);
+         var xm, Qm
```

#### 22. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L165-L166` → after: `L6653-L6662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R6653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L6653-L6662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/219.js#L6653-L6662) · [Before (L165-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/219.js#L165-L166)

```diff
-       async clearBanner(mm) {
-         null !== this.currentlyShowingBannerPlacement && (0, Dm.d)(mm) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,Dm.d)(mm)}: Attempting to clear msn banner ads for banner`, mm), await this.clearAllBannerAds())
+ 
+       function Ix(mm) {
+         if (! function(mm) {
+             var xm = mm && mm.constructor,
+               Qm = "function" == typeof xm && xm.prototype || zm;
+             return mm === Qm
+           }(mm)) return Yx(mm);
+         var xm = [];
+         for (var Qm in Object(mm)) Hm.call(mm, Qm) && "constructor" != Qm && xm.push(Qm);
+         return xm
```

#### 23. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L168-L175` → after: `L6664-L6784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R6664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L6664-L6784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/219.js#L6664-L6784) · [Before (L168-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/219.js#L168-L175)

```diff
-       async clearAllBannerAds() {
-         try {
-           if (this.isCurrentlyClearingAllBanners) return;
-           this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && (this.currentlyShowingBannerPlacement.request.isBeingCleared = !0, await this.currentlyShowingBannerPlacement.renderPromise), await window.$msstart.hideDisplayAdsAsync(), console.l … [truncated]
-         } catch (mm) {
-           console.log("AD: Error while clearing all msn banner ads", mm)
-         } finally {
-           this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+ 
+       function Ex(mm) {
+         return xQ(mm) ? mm : zx(mm)
+       }
+ 
+       function Bx(mm, xm, Qm, am, Xm, Om) {
+         var nm = 2 & Xm,
+           gm = mm.length,
+           Ym = xm.length;
+         if (gm != Ym && !(nm && Ym > gm)) return !1;
+         var cm = Om.get(mm);
+         if (cm && Om.get(xm)) return cm == xm;
+         var Km = -1,
+           ym = !0,
+           em = 1 & Xm ? new Sx : void 0;
+         for (Om.set(mm, xm), Om.set(xm, mm); ++Km < gm;) {
+ ... (105 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L178-L180` → after: `L6788-L6797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R6788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L6788-L6797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/219.js#L6788-L6797) · [Before (L178-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/219.js#L178-L180)

```diff
-       playVideoOrRewarded(mm, Hm, Um) {
-         const dm = Hm => {
-           console.error(`AD: Error while playing MSN ${mm} ad: `, Hm), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Um()
+ 
+       function Rx(mm, xm) {
+         if ("function" != typeof mm || xm && "function" != typeof xm) throw new TypeError("Expected a function");
+         var Qm = function() {
+           var am = arguments,
+             Xm = xm ? xm.apply(this, am) : am[0],
+             Om = Qm.cache;
+           if (Om.has(Xm)) return Om.get(Xm);
+           var nm = mm.apply(this, am);
+           return Qm.cache = Om.set(Xm, nm), nm
```

#### 25. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L182-L196` → after: `L6799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R6799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L6799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/219.js#L6799) · [Before (L182-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/219.js#L182-L196)

```diff
-         if (window.$msstart) {
-           console.log(`AD: Attempting to play MSN ${mm} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
-           const Um = async () => {
-             try {
-               const Um = await window.$msstart.loadAdsAsync("rewarded" === mm),
-                 dm = await window.$msstart.showAdsAsync(Um.instanceId);
-               this.clearAllBannerAds(), await dm.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${mm} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Hm()
-             } catch (Um) {
-               dm(Um)
-             }
-           };
-           window.adStartSoPause(null, {
-             preventMovement: !0
-           }), Um()
-         } else dm(`AD: Can't play MSN ${mm} ad because sdk is not loaded`)
+         return Qm.cache = new(Rx.Cache || ox), Qm
```

#### 26. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L200-L210` → after: `L6802-L6803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R6802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L6802-L6803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/219.js#L6802-L6803) · [Before (L200-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/219.js#L200-L210)

```diff
-     function Im(mm) {
-       let Hm, Um;
-       switch (mm.placement) {
-         case "top":
-           Hm = (window.innerWidth - mm.width) / 2, Um = am;
-           break;
-         case "right":
-           Hm = window.innerWidth - mm.width - am, Um = window.innerHeight / 2 - mm.height / 2 - 10;
-           break;
-         case "left":
-           Hm = am, Um = window.innerHeight / 2 - mm.height / 2 - 10
+       function Hx(mm, xm) {
+         return mm === xm || mm !== mm && xm !== xm
```

#### 27. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L212-L216` → after: `L6805-L6809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R6805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L6805-L6809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/219.js#L6805-L6809) · [Before (L212-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/219.js#L212-L216)

```diff
-       return {
-         x1: Hm,
-         y1: Um,
-         x2: Hm + mm.width,
-         y2: Um + mm.height
+ 
+       function mQ(mm) {
+         return function(mm) {
+           return nQ(mm) && QQ(mm)
+         }(mm) && Hm.call(mm, "callee") && (!nx.call(mm, "callee") || mx.call(mm) == Om)
```

#### 28. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L218` → after: `L6811-L6812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R6811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L6811-L6812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/219.js#L6811-L6812) · [Before (L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/219.js#L218)

```diff
-     }
+       Rx.Cache = ox;
+       var xQ = Array.isArray;
```

#### 29. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L220-L224` → after: `L6814-L6867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R6814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L6814-L6867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/219.js#L6814-L6867) · [Before (L220-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/219.js#L220-L224)

```diff
-     function Nm(mm, Hm) {
-       const Um = Im(mm),
-         dm = Im(Hm);
-       return !(Um.x2 <= dm.x1 || dm.x2 <= Um.x1 || Um.y2 <= dm.y1 || dm.y2 <= Um.y1)
-     }
+       function QQ(mm) {
+         return null != mm && XQ(mm.length) && !aQ(mm)
+       }
+ 
+       function aQ(mm) {
+         var xm = OQ(mm) ? mx.call(mm) : "";
+         return xm == Km || "[object GeneratorFunction]" == xm
+       }
+ 
+       function XQ(mm) {
+         return "number" == typeof mm && mm > -1 && mm % 1 == 0 && mm <= am
+       }
+ 
+       function OQ(mm) {
+         var xm = typeof mm;
+         return !!mm && ("object" == xm || "function" == xm)
+ ... (38 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/220.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/220.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc)

#### 1. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/220.js#L4-L7) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/220.js#L4-L7)

```diff
-   11228: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       EmptyBannerSdkAdaptor: () => Am,
-       UnusedBannerSdkAdaptor: () => Dm
+   11219: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       BloxdMsnAccountSdk: () => Fm,
+       MsnSdkAdaptor: () => um
```

#### 2. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L9-L15` → after: `L9-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L9-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/220.js#L9-L49) · [Before (L9-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/220.js#L9-L15)

```diff
-     var dm = Um(2420),
-       xm = Um(1754);
-     class Am extends xm.c {
-       constructor(mm) {
-         super(), this.wrapperDepth = mm, this.name = "emptybanners", this.slots = new WeakMap
-       }
-       renderBanner(mm) {
+     var am = Qm(1741),
+       Xm = Qm(1438),
+       Om = Qm(2381),
+       nm = Qm(7129),
+       gm = Qm(447),
+       Ym = Qm(2374),
+       cm = Qm(1796);
+     const Km = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
+     let ym = null;
+ 
+     function em() {
+       return ym ??= async function() {
+         await (0, Xm.d)(Km, {}, !1);
+         for (let mm = 0; mm < 50 && !window.$msstart; mm++) await (0, gm.J)(100)
+       }(), ym
+     }
+ ... (25 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L17-L31` → after: `L51-L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L51-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/220.js#L51-L162) · [Before (L17-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/220.js#L17-L31)

```diff
-         const Um = document.getElementById(mm.divId);
-         if (null === Um) return void console.warn(`AD ${mm.divId}: no slot for the empty box`);
-         this.slots.set(mm, Um);
-         ! function(mm, Hm, Um) {
-           let {
-             width: dm,
-             height: xm
-           } = Hm, Am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-           const Dm = document.createElement("iframe");
-           Dm.style.cssText = `display:block;width:${dm}px;height:${xm}px;border:0`, Um(Dm);
-           let Bm = document.createElement("div");
-           Bm.append(Dm);
-           for (let Pm = 0; Pm < Am; Pm++) {
-             const mm = document.createElement("div");
-             mm.append(Bm), Bm = mm
+         return null !== (mm = (0, Ym.c)()) && void 0 !== mm ? mm : await window.$msstart.signInAsync()
+       }
+       async iap() {
+         var mm;
+         await em();
+         const xm = null === (mm = window.$msstart) || void 0 === mm ? void 0 : mm.iap;
+         if (void 0 === xm) throw new Error("MSN Play's SDK has no in-app purchases");
+         return xm
+       }
+     }
+     const bm = 20,
+       Vm = {
+         top: [{
+           width: 970,
+           height: 250
+         }, {
+ ... (96 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L33-L46` → after: `L164-L224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L164-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/220.js#L164-L224) · [Before (L33-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/220.js#L33-L46)

```diff
-           mm.replaceChildren(Bm)
-         }(Um, null !== (Hm = "responsive" === mm.dims ? (0, dm.j)(mm.width, mm.height) : null) && void 0 !== Hm ? Hm : mm, (mm => {
-           mm.title = "Empty ad place", mm.tabIndex = -1, mm.style.pointerEvents = "none", mm.style.background = "rgba(128, 128, 128, 0.35)"
-         }), this.wrapperDepth)
-       }
-       clearBanner(mm) {
-         var Hm;
-         null === (Hm = this.slots.get(mm)) || void 0 === Hm || Hm.replaceChildren()
-       }
-     }
-     class Dm extends xm.c {
-       canShowBloxdAd() {
-         return !1
-       }
+         } else console.warn(`AD ${(0,nm.e)(mm)}: couldn't find an msn unit that fit screen size`)
+       }
+       async clearBanner(mm) {
+         null !== this.currentlyShowingBannerPlacement && (0, nm.e)(mm) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,nm.e)(mm)}: Attempting to clear msn banner ads for banner`, mm), await this.clearAllBannerAds())
+       }
+       async clearAllBannerAds() {
+         try {
+           if (this.isCurrentlyClearingAllBanners) return;
+           this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && (this.currentlyShowingBannerPlacement.request.isBeingCleared = !0, await this.currentlyShowingBannerPlacement.renderPromise), await window.$msstart.hideDisplayAdsAsync(), console.l … [truncated]
+         } catch (mm) {
+           console.log("AD: Error while clearing all msn banner ads", mm)
+         } finally {
+           this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+         }
+       }
+       playVideoOrRewarded(mm, xm, Qm) {
+ ... (45 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/221.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/221.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928)

#### 1. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/221.js#L4-L7) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/221.js#L4-L6)

```diff
-   11230: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       GameDistributionSdkAdaptor: () => Am
+   11226: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       EmptyBannerSdkAdaptor: () => Om,
+       UnusedBannerSdkAdaptor: () => nm
```

#### 2. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L8-L10` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/221.js#L9-L11) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/221.js#L8-L10)

```diff
-     var dm = Um(1754),
-       xm = Um(1436);
-     class Am extends dm.c {
+     var am = Qm(2389),
+       Xm = Qm(1741);
+     class Om extends Xm.e {
```

#### 3. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L12-L59` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/221.js#L13) · [Before (L12-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/221.js#L12-L59)

```diff
-         super(), this.setOnEndCb = mm, this.name = "gamedistribution"
-       }
-       static async setup() {
-         let mm;
-         let Hm;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: Um => {
-             const dm = () => {
-               Hm && (window.adCompleteSoResume(), Hm = !1), mm && (mm(), mm = null)
-             };
-             switch (Um.name) {
-               case "SDK_GAME_START":
-                 console.log("Gamedis SDK_GAME_START"), Hm = !1, mm ? (mm(), mm = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
-                 break;
-               case "SDK_GAME_PAUSE":
- ... (32 more removed lines; see GitHub link above)
+         super(), this.wrapperDepth = mm, this.name = "emptybanners", this.slots = new WeakMap
```

#### 4. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L62-L64` → after: `L16-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L16-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/221.js#L16-L45) · [Before (L62-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/221.js#L62-L64)

```diff
-         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(mm.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, mm.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
-           containerId: mm.divId
-         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((mm => console.info(mm)))) : console.error("window.gdsdk.AdType.Display is undefined")
+         var xm;
+         const Qm = document.getElementById(mm.divId);
+         if (null === Qm) return void console.warn(`AD ${mm.divId}: no slot for the empty box`);
+         this.slots.set(mm, Qm);
+         ! function(mm, xm, Qm) {
+           let {
+             width: am,
+             height: Xm
+           } = xm, Om = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+           const nm = document.createElement("iframe");
+           nm.style.cssText = `display:block;width:${am}px;height:${Xm}px;border:0`, Qm(nm);
+           let gm = document.createElement("div");
+           gm.append(nm);
+           for (let Ym = 0; Ym < Om; Ym++) {
+             const mm = document.createElement("div");
+             mm.append(gm), gm = mm
+ ... (14 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/222.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/222.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783)

#### 1. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/222.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/222.js#L6)

```diff
-       CoolMathGamesSdkAdaptor: () => Am
+       GameDistributionSdkAdaptor: () => Om
```

#### 2. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L8-L24` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/222.js#L8-L12) · [Before (L8-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/222.js#L8-L24)

```diff
-     var dm = Um(1754),
-       xm = Um(1436);
-     class Am extends dm.c {
-       constructor() {
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
-       }
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const mm = document.getElementsByClassName("ads-popup");
-         for (const Hm of mm) Hm instanceof HTMLElement && (Hm.style.position = "fixed")
-       }
-       doAdBreakComplete() {
- ... (1 more removed lines; see GitHub link above)
+     var am = Qm(1741),
+       Xm = Qm(1438);
+     class Om extends am.e {
+       constructor(mm) {
+         super(), this.setOnEndCb = mm, this.name = "gamedistribution"
```

#### 3. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L27` → after: `L15-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L15-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/222.js#L15-L53) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/222.js#L27)

```diff
-         return await (0, xm.e)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, xm.e)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new Am
+         let mm;
+         let xm;
+         return window.GD_OPTIONS = {
+           gameId: "b35b336d21654aa5a378480d13ed7225",
+           onEvent: Qm => {
+             const am = () => {
+               xm && (window.adCompleteSoResume(), xm = !1), mm && (mm(), mm = null)
+             };
+             switch (Qm.name) {
+               case "SDK_GAME_START":
+                 console.log("Gamedis SDK_GAME_START"), xm = !1, mm ? (mm(), mm = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
+                 break;
+               case "SDK_GAME_PAUSE":
+                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
+                   preventMovement: !0
+                 }), xm = !0;
+ ... (23 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L30-L36` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/222.js#L56) · [Before (L30-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/222.js#L30-L36)

```diff
-         this.adBreakStartCallback = () => {
-           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
-             preventMovement: !0
-           })
-         }, this.adBreakCompleteCallback = () => {
-           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), mm()
-         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
+         this.setOnEndCb(mm), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
```

#### 5. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L38-L43` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L58-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/222.js#L58-L59) · [Before (L38-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/222.js#L38-L43)

```diff
-       onGameplayStart() {
-         try {
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
-         }
+       willRequestBanner() {
+         return void 0 !== window.gdsdk.AdType.Display
```

#### 6. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L45-L51` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L61-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/222.js#L61-L64) · [Before (L45-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/222.js#L45-L51)

```diff
-       onGameplayStop() {}
-       onGameEntered() {
-         try {
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
-         }
+       renderBanner(mm) {
+         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(mm.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, mm.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
+           containerId: mm.divId
+         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((mm => console.info(mm)))) : console.error("window.gdsdk.AdType.Display is undefined")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/223.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/223.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e)

#### 1. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/223.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/223.js#L4)

```diff
-   11242: (mm, Hm, Um) => {
+   11240: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/223.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/223.js#L6)

```diff
-       AdMobSdkAdaptor: () => zm
+       CoolMathGamesSdkAdaptor: () => Om
```

#### 3. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L8-L31` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L8-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/223.js#L8-L16) · [Before (L8-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/223.js#L8-L31)

```diff
-     var dm = Um(1754),
-       xm = Um(14),
-       Am = Um(7843),
-       Dm = Um(2347),
-       Bm = Um(2388),
-       Pm = Um(906),
-       Lm = Um(11249),
-       Fm = Um(1974),
-       hm = Um(1984),
-       bm = Um(1976);
- 
-     function am(mm, Hm, Um) {
-       try {
-         (0, hm.reportClientAnalyticsEvent)({
-           type: "milestone",
-           milestone: mm,
- ... (8 more removed lines; see GitHub link above)
+     var am = Qm(1741),
+       Xm = Qm(1438);
+     class Om extends am.e {
+       constructor() {
+         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
+           console.error("adBreakStartCallback not set")
+         }, this.adBreakCompleteCallback = () => {
+           console.error("adBreakCompleteCallback not set")
+         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
```

#### 4. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L33-L88` → after: `L18-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L18-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/223.js#L18-L21) · [Before (L33-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/223.js#L33-L88)

```diff
-     }
-     const km = new Set(["busy", "unsupported", "notInApp"]);
-     const Rm = [];
-     let lm = !1;
- 
-     function Im(mm) {
-       const Hm = Rm.find((Hm => Hm.requestName === mm));
-       void 0 === Hm || Hm.opened || (Hm.opened = !0, am("app_ad_opened", performance.now() - Hm.requestedAtMs))
-     }
- 
-     function Nm(mm, Hm, Um, dm, xm) {
-       const Am = performance.now();
-       queueMicrotask((() => {
-         ! function(mm, Hm, Um, dm, xm, Am) {
-           am("app_ad_requested", Um, mm), lm || (lm = !0, (0, Dm.observeAppRequestProgress)(Im));
-           const Pm = {
- ... (40 more removed lines; see GitHub link above)
+       doAdBreakStart() {
+         this.adBreakStartCallback();
+         const mm = document.getElementsByClassName("ads-popup");
+         for (const xm of mm) xm instanceof HTMLElement && (xm.style.position = "fixed")
```

#### 5. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L90-L91` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/223.js#L23-L24) · [Before (L90-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/223.js#L90-L91)

```diff
-       requested(mm, Hm) {
-         Hm ? this.report(mm, "load", "superseded", null) : this.lastEventAtMs.set(mm, performance.now())
+       doAdBreakComplete() {
+         this.adBreakCompleteCallback()
```

#### 6. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L93-L94` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/223.js#L26-L27) · [Before (L93-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/223.js#L93-L94)

```diff
-       closed(mm, Hm) {
-         Hm && this.report(mm, "load", "closed", null)
+       static async setup() {
+         return await (0, Xm.d)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, Xm.d)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new Om
```

#### 7. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L96-L113` → after: `L29-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L29-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/223.js#L29-L36) · [Before (L96-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/223.js#L96-L113)

```diff
-       answered(mm, Hm, Um, dm) {
-         let {
-           answersLoad: xm,
-           up: Am,
-           Gh: Dm
-         } = Hm;
-         if (!Am && !xm) return;
-         let Bm = "refresh";
-         Am ? xm ? Bm = "load" : Dm && (Bm = "hidden") : Bm = "late";
-         const Pm = function(mm, Hm) {
-           var Um, dm;
-           if (mm) return "filled";
-           if (null === Hm) return "other";
-           if (qm.has(Hm)) return "kept_dropped";
-           const xm = null === (Um = cm.exec(Hm)) || void 0 === Um || null === (dm = Um[1]) || void 0 === dm ? void 0 : dm.replaceAll("-", "_");
-           return void 0 !== xm && Xm.has(xm) ? xm : "other"
- ... (2 more removed lines; see GitHub link above)
+       playVideoAd(mm, xm) {
+         this.adBreakStartCallback = () => {
+           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
+             preventMovement: !0
+           })
+         }, this.adBreakCompleteCallback = () => {
+           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), mm()
+         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
```

#### 8. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L115-L136` → after: `L38-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L38-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/223.js#L38-L42) · [Before (L115-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/223.js#L115-L136)

```diff
-       report(mm, Hm, dm, xm) {
-         const Am = this.slotByPlacement.get(mm);
-         var Dm, Bm;
-         if (Qm && void 0 !== Am) try {
-           var Lm;
-           const am = performance.now();
-           (0, hm.reportClientAnalyticsEvent)({
-             type: "milestone",
-             milestone: "app_banner_answer",
-             durationMs: (0, bm.e)(am - (null !== (Lm = this.lastEventAtMs.get(mm)) && void 0 !== Lm ? Lm : am), Pm.yb),
-             elementValue: `${Am}:${Hm}:${dm}`,
-             ...(0, Fm.c)()
-           }), null !== xm && "kept_dropped" !== dm && (Dm = `${Am}_${dm}`, Bm = xm, Promise.resolve().then((() => Um(2483))).then((mm => {
-             let {
-               reportClientError: Hm
-             } = mm;
- ... (6 more removed lines; see GitHub link above)
+       onGameplayStart() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
```

#### 9. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L139-L172` → after: `L45-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L45-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/223.js#L45-L51) · [Before (L139-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/223.js#L139-L172)

```diff
-     }
-     var jm = Um(6320),
-       Zm = Um(151),
-       Cm = Um(6675);
- 
-     function nm(mm, Hm, Um, dm) {
-       const xm = (mm + Hm - Um) / 2,
-         Am = Um >= dm ? (dm - Um) / 2 : Zm.d.clamp(xm, 0, dm - Um);
-       return Zm.d.clamp(Am, Math.min(mm, Hm - Um), Math.max(mm, Hm - Um))
-     }
-     const om = {
-       mobileAndroid: {
-         banners: {
-           leaderboard_1: "ca-app-pub-5991928098122027/7081016880",
-           leaderboard_4: "ca-app-pub-5991928098122027/6301601920",
-           leaderboard_5: "ca-app-pub-5991928098122027/7592152779",
- ... (18 more removed lines; see GitHub link above)
+       onGameplayStop() {}
+       onGameEntered() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
+         }
```

#### 10. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L174-L386` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/223.js#L53) · [Before (L174-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/223.js#L174-L386)

```diff
-     };
-     class zm extends dm.c {
-       constructor(mm) {
-         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this … [truncated]
-           const Hm = this.unsettledInterstitials[0];
-           var Um;
-           "ads.showInterstitial" !== mm || void 0 === Hm || Hm.opened || (Hm.opened = !0, null === (Um = Hm.onCovers) || void 0 === Um || Um.call(Hm))
-         })), Dm.appBridge.on("ads.bannerStatus", (mm => {
-           let {
-             placementId: Hm,
-             shown: Um,
-             error: dm
-           } = mm;
-           const xm = this.loadsAwaitingAnswer.delete(Hm),
-             Am = this.isPlacementUp(Hm);
-           if (this.answers.answered(Hm, {
- ... (197 more removed lines; see GitHub link above)
+       onGameExited() {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/224.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/224.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a)

#### 1. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/224.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/224.js#L4)

```diff
-   11264: (mm, Hm, Um) => {
+   11247: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/224.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/224.js#L6)

```diff
-       AdsenseForGamesSdkAdaptor: () => Am
+       AdMobSdkAdaptor: () => Um
```

#### 3. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L8-L12` → after: `L8-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L8-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/224.js#L8-L196) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/224.js#L8-L12)

```diff
-     var dm = Um(1754),
-       xm = Um(1436);
-     class Am extends dm.c {
-       constructor() {
-         super(), this.name = "adsense"
+     var am = Qm(1741),
+       Xm = Qm(16),
+       Om = Qm(7852),
+       nm = Qm(2345),
+       gm = Qm(2358),
+       Ym = Qm(896),
+       cm = Qm(11249),
+       Km = Qm(1977),
+       ym = Qm(1989),
+       em = Qm(1985);
+ 
+     function Fm(mm, xm, Qm) {
+       try {
+         (0, ym.reportClientAnalyticsEvent)({
+           type: "milestone",
+           milestone: mm,
+ ... (173 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L15-L48` → after: `L199-L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L199-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/224.js#L199-L325) · [Before (L15-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/224.js#L15-L48)

```diff
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(mm) {
-           window.adsbygoogle.push(mm)
-         }, window.adConfig({
-           preloadAdBreaks: "on",
-           sound: "on",
-           onReady: () => {
-             console.log("adsense for games ready")
-           }
-         }), await (0, xm.e)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
-           "data-ad-client": "ca-pub-5991928098122027",
-           "data-ad-frequency-hint": "120s",
-           type: "text/javascript"
-         }), console.log("Loaded adsense for games"), new Am
-       }
-       playVideoAd(mm, Hm) {
-         console.log("playPreroll requested");
- ... (18 more removed lines; see GitHub link above)
+         const mm = "mobileIos" === Jm.siteUsed ? "mobileIos" : "mobileAndroid";
+         return console.log(`AD: AdMobSDK initialised for ${mm}`), new Um(mm)
+       }
+       muteGameDuring(mm) {
+         return this.fullScreenAdsInFlight++, Xm.e.set({
+           soundOnFromAd: !1
+         }), mm.finally((() => {
+           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (Xm.e.set({
+             soundOnFromAd: !0
+           }), Om.e.recoverAudio())
+         }))
+       }
+       playRewarded(mm, xm) {
+         const Qm = this.adUnitIds.rewarded,
+           am = nm.appBridge.request("ads.showRewarded", {
+             placementId: Qm
+ ... (111 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/225.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/225.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789)

#### 1. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/225.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/225.js#L4)

```diff
-   11272: (mm, Hm, Um) => {
+   11257: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/225.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/225.js#L6)

```diff
-       AditudeSdkAdaptor: () => Dm
+       AdsenseForGamesSdkAdaptor: () => Om
```

#### 3. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L8-L14` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/225.js#L8-L10) · [Before (L8-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/225.js#L8-L14)

```diff
-     var dm = Um(1754),
-       xm = Um(1436);
-     const Am = {
-       video: "pb-slot-interstitial-video",
-       rewarded: "pb-slot-rewarded-video"
-     };
-     class Dm extends dm.c {
+     var am = Qm(1741),
+       Xm = Qm(1438);
+     class Om extends am.e {
```

#### 4. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L16` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/225.js#L12) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/225.js#L16)

```diff
-         super(), this.name = "aditude"
+         super(), this.name = "adsense"
```

#### 5. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L19-L21` → after: `L15-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L15-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/225.js#L15-L27) · [Before (L19-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/225.js#L19-L21)

```diff
-         return window.tude = window.tude || {
-           cmd: []
-         }, await (0, xm.e)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new Dm
+         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(mm) {
+           window.adsbygoogle.push(mm)
+         }, window.adConfig({
+           preloadAdBreaks: "on",
+           sound: "on",
+           onReady: () => {
+             console.log("adsense for games ready")
+           }
+         }), await (0, Xm.d)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
+           "data-ad-client": "ca-pub-5991928098122027",
+           "data-ad-frequency-hint": "120s",
+           type: "text/javascript"
+         }), console.log("Loaded adsense for games"), new Om
```

#### 6. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L24-L42` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/225.js#L30) · [Before (L24-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/225.js#L24-L42)

```diff
-         this.playVideoOrRewarded("video", mm, mm)
-       }
-       playRewarded(mm, Hm) {
-         this.playVideoOrRewarded("rewarded", mm, Hm)
-       }
-       renderBanner(mm) {
-         const Hm = this.getBaseDivId(mm.adId, mm.width, mm.height);
-         window.tude.cmd.push((function() {
-           window.tude.refreshAdsViaDivMappings([{
-             divId: mm.divId,
-             baseDivId: Hm
-           }])
-         }))
-       }
-       getBaseDivId(mm, Hm, Um) {
-         return `pb-slot-bloxdio-${Hm}-${Um}${mm>1?`-${mm}`:""}`
- ... (3 more removed lines; see GitHub link above)
+         console.log("playPreroll requested");
```

#### 7. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L44-L45` → after: `L32-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L32-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/225.js#L32-L41) · [Before (L44-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/225.js#L44-L45)

```diff
-         const Dm = () => {
-             document.getElementById("GenericVideoWrapper").style.display = "none", xm = !0
+         const am = setTimeout((() => {
+           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), Qm = !0, mm()
+         }), 3e3);
+         window.adBreak({
+           type: "video_start" === xm ? "start" : "next",
+           name: xm,
+           beforeAd: () => {
+             console.log("beforeAd called"), clearTimeout(am), window.adStartSoPause(null, {
+               preventMovement: !0
+             })
```

#### 8. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L47-L76` → after: `L43-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L43-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/225.js#L43-L47) · [Before (L47-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/225.js#L47-L76)

```diff
-           Bm = (mm, Hm) => {
-             console.error(`AD: Error while playing Aditude video ad: ${mm}:`, Hm), Dm(), Um()
-           };
-         if (console.log(`AD: Requesting Aditude ${mm} ad`), void 0 === (null === (dm = window.tude) || void 0 === dm ? void 0 : dm.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${mm} ad playing`), void Bm("Aditude ad lib not loaded", null);
-         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
-           console.log("AD: Inside Aditude window.tude.cmd.push");
-           try {
-             window.tude.requestInstreamPlayer({
-               code: Am[mm],
-               divId: "GenericVideoInner",
-               mode: "adOnly"
-             }).then((Um => {
-               console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), Um.on("playerClose", ((Um, dm) => {
-                 console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${mm} ad`), Dm(), Hm()
-               })).on("adPrefetchError", ((mm, Hm) => {
-                 console.log("AD: Inside Aditude player.on adPrefetchError"), Bm("Prefetch error", Hm)
- ... (14 more removed lines; see GitHub link above)
+           afterAd: () => {
+             console.log("afterAd called"), window.adCompleteSoResume()
+           },
+           adBreakDone: xm => {
+             console.log("adBreakDone called", xm), clearTimeout(am), Qm || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), mm())
```

#### 9. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L78` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/225.js#L49) · [Before (L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/225.js#L78)

```diff
-         }))
+         })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/226.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/226.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65)

#### 1. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L5-L3063` → after: `L4-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L4-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/226.js#L4-L80) · [Before (L5-L3063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/226.js#L5-L3063)

```diff
-   11300: (mm, Hm, Um) => {
-     var dm = Um(11303);
-     Hm.c = {
-       prefix: dm.prefix,
-       iconName: dm.iconName,
-       icon: [dm.width, dm.height, dm.aliases, dm.unicode, dm.svgPathData]
-     }, Hm.e = Hm.c, dm.prefix, dm.iconName, dm.width, dm.height, dm.aliases, dm.unicode, dm.svgPathData, dm.aliases
-   },
-   11309: (mm, Hm) => {
-     var Um = "alarm-clock",
-       dm = [9200],
-       xm = "f34e",
-       Am = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
-     Hm.d = {
-       prefix: "fas",
-       iconName: Um,
- ... (3043 more removed lines; see GitHub link above)
+   11262: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       AditudeSdkAdaptor: () => nm
+     });
+     var am = Qm(1741),
+       Xm = Qm(1438);
+     const Om = {
+       video: "pb-slot-interstitial-video",
+       rewarded: "pb-slot-rewarded-video"
+     };
+     class nm extends am.e {
+       constructor() {
+         super(), this.name = "aditude"
+       }
+       static async setup() {
+         return window.tude = window.tude || {
+ ... (61 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/227.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/227.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c)

#### 1. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L4-L8` → after: `L5-L2602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L5-L2602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L5-L2602) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L4-L8)

```diff
-   12980: (mm, Hm) => {
-     var Um = "youtube",
-       dm = [61802],
-       xm = "f167",
-       Am = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
+   11283: (mm, xm, Qm) => {
+     var am = Qm(11292);
+     xm.c = {
+       prefix: am.prefix,
+       iconName: am.iconName,
+       icon: [am.width, am.height, am.aliases, am.unicode, am.svgPathData]
+     }, xm.e = xm.c, am.prefix, am.iconName, am.width, am.height, am.aliases, am.unicode, am.svgPathData, am.aliases
+   },
+   11298: (mm, xm) => {
+     var Qm = "alarm-clock",
+       am = [9200],
+       Xm = "f34e",
+       Om = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
+     xm.b = {
+       prefix: "fas",
+       iconName: Qm,
+ ... (2582 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L10` → after: `L2604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2604) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L10)

```diff
-       prefix: "fab",
+       prefix: "fas",
```

#### 3. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L12-L13` → after: `L2606-L2607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2606-L2607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2606-L2607) · [Before (L12-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L12-L13)

```diff
-       icon: [576, 512, dm, xm, Am]
-     }, Hm.i = Hm.e
+       icon: [512, 512, am, Xm, Om]
+     }, xm.g = xm.e
```

#### 4. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L15-L20` → after: `L2609-L2625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2609-L2625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2609-L2625) · [Before (L15-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L15-L20)

```diff
-   42424: (mm, Hm) => {
-     var Um = "anchor",
-       dm = [9875],
-       xm = "f13d",
-       Am = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     Hm.b = {
+   12540: (mm, xm) => {
+     var Qm = "thumbs-up",
+       am = [128077, 61575],
+       Xm = "f164",
+       Om = "M80 160c17.7 0 32 14.3 32 32l0 256c0 17.7-14.3 32-32 32l-48 0c-17.7 0-32-14.3-32-32L0 192c0-17.7 14.3-32 32-32l48 0zM270.6 16C297.9 16 320 38.1 320 65.4l0 4.2c0 6.8-1.3 13.6-3.8 19.9L288 160 448 160c26.5 0 48 21.5 48 48 0 19.7-11.9 36.6-28.9 44 17 7.4 28.9 24.3 28.9 4 … [truncated]
+     xm.e = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [512, 512, am, Xm, Om]
+     }, xm.g = xm.e
+   },
+   12546: (mm, xm) => {
+     var Qm = "ticket-perforated",
+       am = [],
+       Xm = "e63e",
+       Om = "M0 128C0 92.7 28.7 64 64 64l448 0c35.3 0 64 28.7 64 64l0 64c0 8.8-7.4 15.7-15.7 18.6-18.8 6.5-32.3 24.4-32.3 45.4s13.5 38.9 32.3 45.4c8.3 2.9 15.7 9.8 15.7 18.6l0 64c0 35.3-28.7 64-64 64L64 448c-35.3 0-64-28.7-64-64L0 128zm416 56a24 24 0 1 0 0-48 24 24 0 1 0 0 48zm0 9 … [truncated]
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L24` → after: `L2629-L2637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2629-L2637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2629-L2637) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L24)

```diff
-     }, Hm.d = Hm.b
+     }, xm.i = xm.e
+   },
+   12551: (mm, xm, Qm) => {
+     var am = Qm(12560);
+     xm.d = {
+       prefix: am.prefix,
+       iconName: am.iconName,
+       icon: [am.width, am.height, am.aliases, am.unicode, am.svgPathData]
+     }, xm.g = xm.d, am.prefix, am.iconName, am.width, am.height, am.aliases, am.unicode, am.svgPathData, am.aliases
```

#### 6. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L26` → after: `L2639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2639) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L26)

```diff
-   11470: (mm, Hm) => {
+   12560: (mm, xm) => {
```

#### 7. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L30-L33` → after: `L2643-L2646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2643-L2646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2643-L2646) · [Before (L30-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L30-L33)

```diff
-     var Um = "bolt",
-       dm = [9889, "zap"],
-       xm = "f0e7",
-       Am = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     var Qm = "trash-can",
+       am = [61460, "trash-alt"],
+       Xm = "f2ed",
+       Om = "M136.7 5.9C141.1-7.2 153.3-16 167.1-16l113.9 0c13.8 0 26 8.8 30.4 21.9L320 32 416 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l96 0 8.7-26.1zM32 144l384 0 0 304c0 35.3-28.7 64-64 64L96 512c-35.3 0-64-28.7-64-64l0-304zm88 64c-13.3 0-24 … [truncated]
```

#### 8. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L38` → after: `L2651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2651) · [Before (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L38)

```diff
-     }, Hm.faBolt = Hm.definition, Hm.prefix = "fas", Hm.iconName = Um, Hm.width = 448, Hm.height = 512, Hm.ligatures = dm, Hm.unicode = xm, Hm.svgPathData = Am, Hm.aliases = dm
+     }, xm.faTrashCan = xm.definition, xm.prefix = "fas", xm.iconName = Qm, xm.width = 448, xm.height = 512, xm.ligatures = am, xm.unicode = Xm, xm.svgPathData = Om, xm.aliases = am
```

#### 9. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L40-L45` → after: `L2653-L2658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2653-L2658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2653-L2658) · [Before (L40-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L40-L45)

```diff
-   11556: (mm, Hm) => {
-     var Um = "circle",
-       dm = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       xm = "f111",
-       Am = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     Hm.c = {
+   12565: (mm, xm) => {
+     var Qm = "tree-christmas",
+       am = [127876],
+       Xm = "f7db",
+       Om = "M403.8 170.2l1.8 2.6c3.7 6.2 4.2 13.9 1 20.6-3.6 7.6-11.3 12.5-19.7 12.5l-27.8 0 91.2 106.6c6.1 7.1 7.5 17.1 3.6 25.6-3.9 8.5-12.5 14-21.8 14l-53 0 103.2 120.4 2.1 2.8c4.3 6.8 5 15.4 1.5 22.8-3.9 8.5-12.5 14-21.8 14L48 512c-9.4 0-17.9-5.5-21.8-14-3.9-8.5-2.5-18.5 3.6- … [truncated]
+     xm.d = {
```

#### 10. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L49` → after: `L2662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2662) · [Before (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L49)

```diff
-     }, Hm.f = Hm.c
+     }, xm.h = xm.d
```

#### 11. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L51-L56` → after: `L2664-L2672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2664-L2672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2664-L2672) · [Before (L51-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L51-L56)

```diff
-   42426: (mm, Hm) => {
-     var Um = "cloud",
-       dm = [9729],
-       xm = "f0c2",
-       Am = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
-     Hm.e = {
+   11728: (mm, xm) => {
+     Object.defineProperty(xm, "__esModule", {
+       value: !0
+     });
+     var Qm = "triangle-exclamation",
+       am = [9888, "exclamation-triangle", "warning"],
+       Xm = "f071",
+       Om = "M256 0c14.7 0 28.2 8.1 35.2 21l216 400c6.7 12.4 6.4 27.4-.8 39.5S486.1 480 472 480L40 480c-14.1 0-27.2-7.4-34.4-19.5s-7.5-27.1-.8-39.5l216-400c7-12.9 20.5-21 35.2-21zm0 352a32 32 0 1 0 0 64 32 32 0 1 0 0-64zm0-192c-18.2 0-32.7 15.5-31.4 33.7l7.4 104c.9 12.5 11.4 22.3  … [truncated]
+     xm.definition = {
```

#### 12. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L59-L60` → after: `L2675-L2676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2675-L2676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2675-L2676) · [Before (L59-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L59-L60)

```diff
-       icon: [576, 512, dm, xm, Am]
-     }, Hm.h = Hm.e
+       icon: [512, 512, am, Xm, Om]
+     }, xm.faTriangleExclamation = xm.definition, xm.prefix = "fas", xm.iconName = Qm, xm.width = 512, xm.height = 512, xm.ligatures = am, xm.unicode = Xm, xm.svgPathData = Om, xm.aliases = am
```

#### 13. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L62-L67` → after: `L2678-L2683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2678-L2683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2678-L2683) · [Before (L62-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L62-L67)

```diff
-   42432: (mm, Hm) => {
-     var Um = "club",
-       dm = [9827],
-       xm = "f327",
-       Am = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
-     Hm.c = {
+   12570: (mm, xm) => {
+     var Qm = "trophy",
+       am = [127942],
+       Xm = "f091",
+       Om = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
+     xm.b = {
```

#### 14. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L71` → after: `L2687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2687) · [Before (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L71)

```diff
-     }, Hm.d = Hm.c
+     }, xm.d = xm.b
```

#### 15. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L73-L77` → after: `L2689-L2693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2689-L2693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2689-L2693) · [Before (L73-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L73-L77)

```diff
-   42434: (mm, Hm) => {
-     var Um = "diamond",
-       dm = [9830],
-       xm = "f219",
-       Am = "M17 215L215 17C225.9 6.1 240.6 0 256 0s30.1 6.1 41 17L495 215c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41L297 495c-10.9 10.9-25.6 17-41 17s-30.1-6.1-41-17L17 297C6.1 286.1 0 271.4 0 256s6.1-30.1 17-41z";
+   12574: (mm, xm) => {
+     var Qm = "truck",
+       am = [128666, 9951],
+       Xm = "f0d1",
+       Om = "M0 96C0 60.7 28.7 32 64 32l288 0c35.3 0 64 28.7 64 64l0 32 50.7 0c17 0 33.3 6.7 45.3 18.7L557.3 192c12 12 18.7 28.3 18.7 45.3L576 384c0 35.3-28.7 64-64 64l-3.3 0c-10.4 36.9-44.4 64-84.7 64s-74.2-27.1-84.7-64l-102.6 0c-10.4 36.9-44.4 64-84.7 64s-74.2-27.1-84.7-64L64 44 … [truncated]
```

#### 16. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L81-L82` → after: `L2697-L2698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2697-L2698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2697-L2698) · [Before (L81-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L81-L82)

```diff
-       icon: [512, 512, dm, xm, Am]
-     }, Hm.c = Hm.b
+       icon: [576, 512, am, Xm, Om]
+     }, xm.f = xm.b
```

#### 17. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L84-L89` → after: `L2700-L2705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2700-L2705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2700-L2705) · [Before (L84-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L84-L89)

```diff
-   11909: (mm, Hm) => {
-     var Um = "flag",
-       dm = [127988, 61725],
-       xm = "f024",
-       Am = "M64 32C64 14.3 49.7 0 32 0S0 14.3 0 32L0 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-121.6 62.7-18.8c41.9-12.6 87.1-8.7 126.2 10.9 42.7 21.4 92.5 24 137.2 7.2l37.1-13.9c12.5-4.7 20.8-16.6 20.8-30l0-247.7c0-23-24.2-38-44.8-27.7l-11.8 5.9c-44.9 22.5-97.8 22.5-142.8 0-36.4- … [truncated]
-     Hm.d = {
+   12577: (mm, xm) => {
+     var Qm = "up-from-bracket",
+       am = [],
+       Xm = "e590",
+       Om = "M241 7c-9.4-9.4-24.6-9.4-33.9 0L63 151c-6.9 6.9-8.9 17.2-5.2 26.2S70.3 192 80 192l80 0 0 112c0 26.5 21.5 48 48 48l32 0c26.5 0 48-21.5 48-48l0-112 80 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2L241 7zM64 352c0-17.7-14.3-32-32-32S0 334.3 0 352l0 64c0 53 43 96 96 96l256 … [truncated]
+     xm.c = {
```

#### 18. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L93` → after: `L2709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2709) · [Before (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L93)

```diff
-     }, Hm.f = Hm.d
+     }, xm.e = xm.c
```

#### 19. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L95-L99` → after: `L2711-L2715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2711-L2715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2711-L2715) · [Before (L95-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L95-L99)

```diff
-   12031: (mm, Hm) => {
-     var Um = "heart",
-       dm = [128153, 128154, 128155, 128156, 128420, 129293, 129294, 129505, 9829, 10084, 61578],
-       xm = "f004",
-       Am = "M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z";
+   12584: (mm, xm) => {
+     var Qm = "upload",
+       am = [],
+       Xm = "f093",
+       Om = "M256 109.3L256 320c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-210.7-41.4 41.4c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l96-96c12.5-12.5 32.8-12.5 45.3 0l96 96c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L256 109.3zM224 400c44.2 0 80-35.8 80-80l80 0c35.3 0 64 28.7 64 64 … [truncated]
```

#### 20. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L103` → after: `L2719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2719) · [Before (L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L103)

```diff
-       icon: [512, 512, dm, xm, Am]
+       icon: [448, 512, am, Xm, Om]
```

#### 21. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L106-L111` → after: `L2722-L2727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2722-L2727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2722-L2727) · [Before (L106-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L106-L111)

```diff
-   42441: (mm, Hm) => {
-     var Um = "hexagon",
-       dm = [11043],
-       xm = "f312",
-       Am = "M33.5 220.3c-12.7 22.2-12.7 49.4 0 71.5l96.2 168.1c12.8 22.4 36.7 36.2 62.5 36.2l191.6 0c25.8 0 49.7-13.8 62.5-36.2l96.2-168.1c12.7-22.2 12.7-49.4 0-71.5L446.3 52.2C433.5 29.8 409.6 16 383.8 16L192.2 16c-25.8 0-49.7 13.8-62.5 36.2L33.5 220.3z";
-     Hm.d = {
+   12592: (mm, xm) => {
+     var Qm = "user",
+       am = [128100, 62144, 62470, "user-alt", "user-large"],
+       Xm = "f007",
+       Om = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z";
+     xm.e = {
```

#### 22. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L114-L115` → after: `L2730-L2731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2730-L2731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2730-L2731) · [Before (L114-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L114-L115)

```diff
-       icon: [576, 512, dm, xm, Am]
-     }, Hm.h = Hm.d
+       icon: [448, 512, am, Xm, Om]
+     }, xm.i = xm.e
```

#### 23. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L117-L121` → after: `L2733-L2748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2733-L2748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2733-L2748) · [Before (L117-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L117-L121)

```diff
-   12258: (mm, Hm) => {
-     var Um = "moon",
-       dm = [127769, 9214],
-       xm = "f186",
-       Am = "M256 0C114.6 0 0 114.6 0 256S114.6 512 256 512c68.8 0 131.3-27.2 177.3-71.4 7.3-7 9.4-17.9 5.3-27.1s-13.7-14.9-23.8-14.1c-4.9 .4-9.8 .6-14.8 .6-101.6 0-184-82.4-184-184 0-72.1 41.5-134.6 102.1-164.8 9.1-4.5 14.3-14.3 13.1-24.4S322.6 8.5 312.7 6.3C294.4 2.2 275.4 0 256 … [truncated]
+   12595: (mm, xm) => {
+     var Qm = "user-astronaut",
+       am = [],
+       Xm = "f4fb",
+       Om = "M224 336c74.6 0 138.4-46.4 164-112l4 0c13.3 0 24-10.7 24-24l0-80c0-13.3-10.7-24-24-24l-4 0C362.4 30.4 298.6-16 224-16S85.6 30.4 60 96l-4 0c-13.3 0-24 10.7-24 24l0 80c0 13.3 10.7 24 24 24l4 0c25.6 65.6 89.4 112 164 112zM208 80l32 0c53 0 96 43 96 96s-43 96-96 96l-32 0c- … [truncated]
+     xm.c = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [448, 512, am, Xm, Om]
+     }, xm.f = xm.c
+   },
+   12604: (mm, xm) => {
+     var Qm = "user-check",
+       am = [],
+       Xm = "f4fc",
+       Om = "M286 304c98.5 0 178.3 79.8 178.3 178.3 0 16.4-13.3 29.7-29.7 29.7L78 512c-16.4 0-29.7-13.3-29.7-29.7 0-98.5 79.8-178.3 178.3-178.3l59.4 0zM585.7 105.9c7.8-10.7 22.8-13.1 33.5-5.3s13.1 22.8 5.3 33.5L522.1 274.9c-4.2 5.7-10.7 9.4-17.7 9.8s-14-2.2-18.9-7.3l-46.4-48c-9.2- … [truncated]
```

#### 24. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L125-L126` → after: `L2752-L2753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2752-L2753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2752-L2753) · [Before (L125-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L125-L126)

```diff
-       icon: [512, 512, dm, xm, Am]
-     }, Hm.h = Hm.e
+       icon: [640, 512, am, Xm, Om]
+     }, xm.f = xm.e
```

#### 25. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L128-L129` → after: `L2755-L2756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2755-L2756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2755-L2756) · [Before (L128-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L128-L129)

```diff
-   12352: (mm, Hm) => {
-     var Um = "person-military-pointing",
+   12609: (mm, xm) => {
+     var Qm = "user-clock",
```

#### 26. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L131-L132` → after: `L2758-L2759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2758-L2759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2758-L2759) · [Before (L131-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L131-L132)

```diff
-       xm = "e54a",
-       Am = "M214.9 14.1C202 15.2 192 26 192 39 192 52.8 203.2 64 217 64l151 0c8.8 0 16-7.2 16-16l0-30.6C384 8 376 .7 366.7 1.4L214.9 14.1zM208 112c0 44.2 35.8 80 80 80s80-35.8 80-80c0-5.5-.6-10.8-1.6-16L209.6 96c-1 5.2-1.6 10.5-1.6 16zM40 224c-22.1 0-40 17.9-40 40s17.9 40 40 40l1 … [truncated]
+       Xm = "f4fd",
+       Om = "M224 8a120 120 0 1 1 0 240 120 120 0 1 1 0-240zM194.3 304l59.4 0c3.9 0 7.9 .1 11.8 .4-16.2 28.2-25.5 60.8-25.5 95.6 0 41.8 13.4 80.5 36 112L45.7 512C29.3 512 16 498.7 16 482.3 16 383.8 95.8 304 194.3 304zM288 400a144 144 0 1 1 288 0 144 144 0 1 1 -288 0zm144-80c-8.8 0 … [truncated]
```

#### 27. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L136-L137` → after: `L2763-L2764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2763-L2764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2763-L2764) · [Before (L136-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L136-L137)

```diff
-       icon: [512, 512, dm, xm, Am]
-     }, Hm.g = Hm.e
+       icon: [576, 512, am, Xm, Om]
+     }, xm.f = xm.e
```

#### 28. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L139` → after: `L2766-L2774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2766-L2774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2766-L2774) · [Before (L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L139)

```diff
-   11303: (mm, Hm) => {
+   12615: (mm, xm, Qm) => {
+     var am = Qm(12620);
+     xm.c = {
+       prefix: am.prefix,
+       iconName: am.iconName,
+       icon: [am.width, am.height, am.aliases, am.unicode, am.svgPathData]
+     }, xm.f = xm.c, am.prefix, am.iconName, am.width, am.height, am.aliases, am.unicode, am.svgPathData, am.aliases
+   },
+   12620: (mm, xm) => {
```

#### 29. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L143-L145` → after: `L2778-L2781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2778-L2781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2778-L2781) · [Before (L143-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L143-L145)

```diff
-     var Um = "plus",
-       dm = [10133, 61543, "add"],
-       xm = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     var Qm = "user-group",
+       am = [128101, "user-friends"],
+       Xm = "f500",
+       Om = "M64 128a112 112 0 1 1 224 0 112 112 0 1 1 -224 0zM0 464c0-97.2 78.8-176 176-176s176 78.8 176 176l0 6c0 23.2-18.8 42-42 42L42 512c-23.2 0-42-18.8-42-42l0-6zM432 64a96 96 0 1 1 0 192 96 96 0 1 1 0-192zm0 240c79.5 0 144 64.5 144 144l0 22.4c0 23-18.6 41.6-41.6 41.6l-144.8 … [truncated]
```

#### 30. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L149-L150` → after: `L2785-L2786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2785-L2786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2785-L2786) · [Before (L149-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L149-L150)

```diff
-       icon: [448, 512, dm, "2b", xm]
-     }, Hm.faPlus = Hm.definition, Hm.prefix = "fas", Hm.iconName = Um, Hm.width = 448, Hm.height = 512, Hm.ligatures = dm, Hm.unicode = "2b", Hm.svgPathData = xm, Hm.aliases = dm
+       icon: [576, 512, am, Xm, Om]
+     }, xm.faUserGroup = xm.definition, xm.prefix = "fas", xm.iconName = Qm, xm.width = 576, xm.height = 512, xm.ligatures = am, xm.unicode = Xm, xm.svgPathData = Om, xm.aliases = am
```

#### 31. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L152-L157` → after: `L2788-L2796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2788-L2796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2788-L2796) · [Before (L152-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L152-L157)

```diff
-   12550: (mm, Hm) => {
-     var Um = "snowflake",
-       dm = [10052, 10054],
-       xm = "f2dc",
-       Am = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
-     Hm.e = {
+   12624: (mm, xm) => {
+     Object.defineProperty(xm, "__esModule", {
+       value: !0
+     });
+     var Qm = "user-group-crown",
+       am = ["users-crown"],
+       Xm = "f6a5",
+       Om = "M240 128c0 35.3-28.7 64-64 64s-64-28.7-64-64l128 0zM64 25.9L64 128c0 61.9 50.1 112 112 112s112-50.1 112-112l0-102.1c0-11.9-12.5-19.6-23.2-14.3L234.3 26.8c-6.2 3.1-13.6 1.9-18.5-3L187.3-4.7c-6.2-6.2-16.4-6.2-22.6 0L136.2 23.8c-4.9 4.9-12.3 6.1-18.5 3L87.2 11.6C76.5 6.3 … [truncated]
+     xm.definition = {
```

#### 32. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L160-L161` → after: `L2799-L2800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2799-L2800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2799-L2800) · [Before (L160-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L160-L161)

```diff
-       icon: [512, 512, dm, xm, Am]
-     }, Hm.f = Hm.e
+       icon: [576, 512, am, Xm, Om]
+     }, xm.faUserGroupCrown = xm.definition, xm.prefix = "fas", xm.iconName = Qm, xm.width = 576, xm.height = 512, xm.ligatures = am, xm.unicode = Xm, xm.svgPathData = Om, xm.aliases = am
```

#### 33. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L163-L168` → after: `L2802-L2807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2802-L2807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2802-L2807) · [Before (L163-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L163-L168)

```diff
-   42445: (mm, Hm) => {
-     var Um = "spade",
-       dm = [9824],
-       xm = "f2f4",
-       Am = "M220.6 14.9C230.1 5.3 243 0 256.5 0s26.4 5.3 35.9 14.9L475 197.5c50 50 50 131 0 181s-131 50-181 0l-5.5-5.5 0 75 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-75-5.5 5.5c-50 50-131 50-181 0s-50-131 0-181L220.6 14.9z";
-     Hm.b = {
+   12630: (mm, xm) => {
+     var Qm = "user-magnifying-glass",
+       am = [],
+       Xm = "e5c5",
+       Om = "M224 248c20.9 0 40.5-5.3 57.7-14.7 10.7-12.2 23.2-22.9 37.1-31.6 15.8-20.3 25.2-45.9 25.2-73.6 0-66.3-53.7-120-120-120S104 61.7 104 128 157.7 248 224 248zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c.6 0 1.1 0 1.7 0-90.9-2.1-164-76.5-164-168 … [truncated]
+     xm.c = {
```

#### 34. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L171-L172` → after: `L2810-L2811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2810-L2811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2810-L2811) · [Before (L171-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L171-L172)

```diff
-       icon: [512, 512, dm, xm, Am]
-     }, Hm.d = Hm.b
+       icon: [576, 512, am, Xm, Om]
+     }, xm.f = xm.c
```

#### 35. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L174-L175` → after: `L2813-L2814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2813-L2814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2813-L2814) · [Before (L174-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L174-L175)

```diff
-   12559: (mm, Hm) => {
-     var Um = "sparkle",
+   12633: (mm, xm) => {
+     var Qm = "user-minus",
```

#### 36. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L177-L179` → after: `L2816-L2818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2816-L2818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2816-L2818) · [Before (L177-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L177-L179)

```diff
-       xm = "e5d6",
-       Am = "M278.5 15.6C275 6.2 266 0 256 0s-19 6.2-22.5 15.6L174.2 174.2 15.6 233.5C6.2 237 0 246 0 256s6.2 19 15.6 22.5l158.6 59.4 59.4 158.6C237 505.8 246 512 256 512s19-6.2 22.5-15.6l59.4-158.6 158.6-59.4C505.8 275 512 266 512 256s-6.2-19-15.6-22.5L337.8 174.2 278.5 15.6z";
-     Hm.c = {
+       Xm = "f503",
+       Om = "M285.7 304c98.5 0 178.3 79.8 178.3 178.3 0 16.4-13.3 29.7-29.7 29.7L77.7 512C61.3 512 48 498.7 48 482.3 48 383.8 127.8 304 226.3 304l59.4 0zM256 248a120 120 0 1 1 0-240 120 120 0 1 1 0 240zm344-96c13.3 0 24 10.7 24 24s-10.7 24-24 24l-144 0c-13.3 0-24-10.7-24-24s10.7-2 … [truncated]
+     xm.e = {
```

#### 37. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L182-L183` → after: `L2821-L2822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2821-L2822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2821-L2822) · [Before (L182-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L182-L183)

```diff
-       icon: [512, 512, dm, xm, Am]
-     }, Hm.g = Hm.c
+       icon: [640, 512, am, Xm, Om]
+     }, xm.h = xm.e
```

#### 38. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L185-L189` → after: `L2824-L2828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2824-L2828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2824-L2828) · [Before (L185-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L185-L189)

```diff
-   42453: (mm, Hm) => {
-     var Um = "square",
-       dm = [9632, 9723, 9724, 61590],
-       xm = "f0c8",
-       Am = "M64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32z";
+   12638: (mm, xm) => {
+     var Qm = "user-plus",
+       am = [],
+       Xm = "f234",
+       Om = "M285.7 304c98.5 0 178.3 79.8 178.3 178.3 0 16.4-13.3 29.7-29.7 29.7L77.7 512C61.3 512 48 498.7 48 482.3 48 383.8 127.8 304 226.3 304l59.4 0zM528 80c13.3 0 24 10.7 24 24l0 48 48 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-48 0 0 48c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-48-4 … [truncated]
```

#### 39. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L194` → after: `L2844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2844) · [Before (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L194)

```diff
-     }, Hm.g = Hm.c
+     }, xm.e = xm.d
```

#### 40. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L196-L201` → after: `L2846-L2851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2846-L2851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2846-L2851) · [Before (L196-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L196-L201)

```diff
-   12575: (mm, Hm) => {
-     var Um = "star",
-       dm = [11088, 61446],
-       xm = "f005",
-       Am = "M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 1 … [truncated]
-     Hm.b = {
+   12651: (mm, xm) => {
+     var Qm = "user-slash",
+       am = [62714, "user-alt-slash", "user-large-slash"],
+       Xm = "f506",
+       Om = "M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L311.5 245.7c55-10.9 96.5-59.5 96.5-117.7 0-66.3-53.7-120-120-120-58.2 0-106.8 41.5-117.7 96.5L41-24.9zM235.6 305.4C147.9 316.6 80 391.5 80 482.3 80 498.7 93.3 512 109.7 512 … [truncated]
+     xm.d = {
```

#### 41. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L205` → after: `L2855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2855) · [Before (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L205)

```diff
-     }, Hm.e = Hm.b
+     }, xm.e = xm.d
```

#### 42. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L207-L211` → after: `L2857-L2862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2857-L2862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2857-L2862) · [Before (L207-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L207-L211)

```diff
-   42456: (mm, Hm) => {
-     var Um = [9728],
-       dm = "f185",
-       xm = "M288-32c8.4 0 16.3 4.4 20.6 11.7L364.1 72.3 468.9 46c8.2-2 16.9 .4 22.8 6.3S500 67 498 75.1l-26.3 104.7 92.7 55.5c7.2 4.3 11.7 12.2 11.7 20.6s-4.4 16.3-11.7 20.6L471.7 332.1 498 436.8c2 8.2-.4 16.9-6.3 22.8S477 468 468.9 466l-104.7-26.3-55.5 92.7c-4.3 7.2-12.2 11.7-20 … [truncated]
-     Hm.c = {
+   12660: (mm, xm) => {
+     var Qm = "user-unlock",
+       am = [],
+       Xm = "e058",
+       Om = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l259.6 0c-.9-5.2-1.3-10.6-1.3-16.1l0-96c0-28.5 12.4-54 32-71.5l0-4.3c-24.6-12.8-52.6-20.1-82.3-20.1l-59.4 0zM496 304l48 0c0-44.2-35.8-80-80-80s-80 35.8-80 8 … [truncated]
+     xm.e = {
```

#### 43. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L213` → after: `L2864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2864) · [Before (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L213)

```diff
-       iconName: "sun",
+       iconName: Qm,
```

#### 44. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L215` → after: `L2866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2866) · [Before (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L215)

```diff
-     }, Hm.e = Hm.c
+     }, xm.f = xm.e
```

#### 45. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L217-L221` → after: `L2868-L2869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2868-L2869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2868-L2869) · [Before (L217-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L217-L221)

```diff
-   42459: (mm, Hm) => {
-     var Um = "triangle",
-       dm = [9650],
-       xm = "f2ec",
-       Am = "M291.2 21C284.2 8.1 270.7 0 256 0s-28.2 8.1-35.2 21L4.8 421c-6.7 12.4-6.4 27.4 .8 39.5S25.9 480 40 480l432 0c14.1 0 27.1-7.4 34.4-19.5s7.5-27.1 .8-39.5L291.2 21z";
+   12667: (mm, xm, Qm) => {
+     var am = Qm(12624);
```

#### 46. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L225-L226` → after: `L2884-L2885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2884-L2885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2884-L2885) · [Before (L225-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L225-L226)

```diff
-       icon: [512, 512, dm, xm, Am]
-     }, Hm.g = Hm.e
+       icon: [640, 512, am, Xm, Om]
+     }, xm.g = xm.d
```

#### 47. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L228-L233` → after: `L2887-L2917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2887-L2917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2887-L2917) · [Before (L228-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L228-L233)

```diff
-   12658: (mm, Hm) => {
-     var Um = "trophy",
-       dm = [127942],
-       xm = "f091",
-       Am = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
-     Hm.d = {
+   12683: (mm, xm) => {
+     Object.defineProperty(xm, "__esModule", {
+       value: !0
+     });
+     var Qm = "video",
+       am = ["video-camera"],
+       Xm = "f03d",
+       Om = "M96 64c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64l256 0c35.3 0 64-28.7 64-64l0-256c0-35.3-28.7-64-64-64L96 64zM464 336l73.5 58.8c4.2 3.4 9.4 5.2 14.8 5.2 13.1 0 23.7-10.6 23.7-23.7l0-240.6c0-13.1-10.6-23.7-23.7-23.7-5.4 0-10.6 1.8-14.8 5.2L464 176 464 336z";
+     xm.definition = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [576, 512, am, Xm, Om]
+     }, xm.faVideo = xm.definition, xm.prefix = "fas", xm.iconName = Qm, xm.width = 576, xm.height = 512, xm.ligatures = am, xm.unicode = Xm, xm.svgPathData = Om, xm.aliases = am
+   },
+   12688: (mm, xm, Qm) => {
+     var am = Qm(12683);
+ ... (15 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L237` → after: `L2921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2921) · [Before (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L237)

```diff
-     }, Hm.e = Hm.d
+     }, xm.faVolume = xm.definition, xm.prefix = "fas", xm.iconName = Qm, xm.width = 512, xm.height = 512, xm.ligatures = am, xm.unicode = Xm, xm.svgPathData = Om, xm.aliases = am
```

#### 49. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L239-L243` → after: `L2923-L2924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2923-L2924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2923-L2924) · [Before (L239-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L239-L243)

```diff
-   12685: (mm, Hm) => {
-     var Um = "user",
-       dm = [128100, 62144, 62470, "user-alt", "user-large"],
-       xm = "f007",
-       Am = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z";
+   12700: (mm, xm, Qm) => {
+     var am = Qm(12708);
```

#### 50. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L248` → after: `L2943-L2981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2943-L2981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2943-L2981) · [Before (L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L248)

```diff
-     }, Hm.e = Hm.c
+     }, xm.faVolumeLow = xm.definition, xm.prefix = "fas", xm.iconName = Qm, xm.width = 448, xm.height = 512, xm.ligatures = am, xm.unicode = Xm, xm.svgPathData = Om, xm.aliases = am
+   },
+   12717: (mm, xm, Qm) => {
+     var am = Qm(12695);
+     xm.b = {
+       prefix: am.prefix,
+       iconName: am.iconName,
+       icon: [am.width, am.height, am.aliases, am.unicode, am.svgPathData]
+     }, xm.e = xm.b, am.prefix, am.iconName, am.width, am.height, am.aliases, am.unicode, am.svgPathData, am.aliases
+   },
+   12726: (mm, xm) => {
+     var Qm = "volume-slash",
+       am = [128263],
+       Xm = "f2e2",
+       Om = "M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-249-249 0-187.3c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L179.8 114 41-24.9zM90.2 160L80 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48l48 0 134.1 119.2c6.4  … [truncated]
+     xm.b = {
+ ... (23 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L250` → after: `L2983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2983) · [Before (L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L250)

```diff
-   12825: (mm, Hm) => {
+   12739: (mm, xm) => {
```

#### 52. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L264` → after: `L2997-L3013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR2997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L2997-L3013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L2997-L3013) · [Before (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L264)

```diff
-   12839: (mm, Hm) => {
+   12741: (mm, xm, Qm) => {
+     var am = Qm(12739);
+     xm.e = {
+       prefix: am.prefix,
+       iconName: am.iconName,
+       icon: [am.width, am.height, am.aliases, am.unicode, am.svgPathData]
+     }, xm.h = xm.e, am.prefix, am.iconName, am.width, am.height, am.aliases, am.unicode, am.svgPathData, am.aliases
+   },
+   12745: (mm, xm, Qm) => {
+     var am = Qm(12739);
+     xm.c = {
+       prefix: am.prefix,
+       iconName: am.iconName,
+       icon: [am.width, am.height, am.aliases, am.unicode, am.svgPathData]
+     }, xm.g = xm.c, am.prefix, am.iconName, am.width, am.height, am.aliases, am.unicode, am.svgPathData, am.aliases
+   },
+ ... (1 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L269` → after: `L3018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR3018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L3018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L3018) · [Before (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L269)

```diff
-     Hm.c = {
+     xm.b = {
```

#### 54. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L273` → after: `L3022-L3031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR3022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L3022-L3031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L3022-L3031) · [Before (L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L273)

```diff
-     }, Hm.f = Hm.c
+     }, xm.e = xm.b
+   },
+   12758: (mm, xm) => {
+     var Qm = [120],
+       am = "M376.6 84.5c11.3-13.6 9.5-33.8-4.1-45.1s-33.8-9.5-45.1 4.1L192 206 56.6 43.5C45.3 29.9 25.1 28.1 11.5 39.4S-3.9 70.9 7.4 84.5L150.3 256 7.4 427.5c-11.3 13.6-9.5 33.8 4.1 45.1s33.8 9.5 45.1-4.1L192 306 327.4 468.5c11.3 13.6 31.5 15.4 45.1 4.1s15.4-31.5 4.1-45.1L233.7 2 … [truncated]
+     xm.d = {
+       prefix: "fas",
+       iconName: "x",
+       icon: [384, 512, Qm, "58", am]
+     }, xm.h = xm.d
```

#### 55. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L275-L276` → after: `L3033-L3037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR3033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L3033-L3037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L3033-L3037) · [Before (L275-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L275-L276)

```diff
-   12860: (mm, Hm, Um) => {
-     var dm = Um(11470);
+   12767: (mm, xm) => {
+     var Qm = "xmark",
+       am = [128473, 10005, 10006, 10060, 215, "close", "multiply", "remove", "times"],
+       Xm = "f00d",
+       Om = "M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 … [truncated]
```

#### 56. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L281` → after: `L3050-L3063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR3050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L3050-L3063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/227.js#L3050-L3063) · [Before (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/227.js#L281)

```diff
-     }, Hm.d = Hm.c, dm.prefix, dm.iconName, dm.width, dm.height, dm.aliases, dm.unicode, dm.svgPathData, dm.aliases
+     }, xm.f = xm.e, am.prefix, am.iconName, am.width, am.height, am.aliases, am.unicode, am.svgPathData, am.aliases
+   },
+   12778: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Xm,
+       e: () => Om
+     });
+     var am = {
+         prefix: "fas",
+         iconName: "shirt",
+         icon: [640, 512, [128085, "t-shirt", "tshirt"], "f553", "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-4 … [truncated]
+       },
+       Xm = am,
+       Om = am
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/228.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/228.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba)

#### 1. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L4-L132` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/228.js#L4-L13) · [Before (L4-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/228.js#L4-L132)

```diff
-   13658: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Im,
-       h: () => Rm,
-       i: () => lm,
-       m: () => km,
-       o: () => am,
-       q: () => bm
-     });
-     Um(50);
-     var dm = Um(1319),
-       xm = Um.n(dm),
-       Am = Um(793),
-       Dm = Um(3750),
-       Bm = Um(1471),
-       Pm = Um(5682),
- ... (113 more removed lines; see GitHub link above)
+   12903: (mm, xm) => {
+     var Qm = "youtube",
+       am = [61802],
+       Xm = "f167",
+       Om = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
+     xm.e = {
+       prefix: "fab",
+       iconName: Qm,
+       icon: [576, 512, am, Xm, Om]
+     }, xm.f = xm.e
```

#### 2. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L134-L325` → after: `L15-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L15-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/228.js#L15-L24) · [Before (L134-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/228.js#L134-L325)

```diff
-   13655: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => Zm,
-       e: () => Xm,
-       g: () => tm
-     });
-     var dm = Um(50),
-       xm = Um(7636),
-       Am = Um(1376),
-       Dm = Um(1934),
-       Bm = Um(17),
-       Pm = Um(7053),
-       Lm = Um(3750),
-       Fm = Um(793),
-       hm = Um(2704),
-       bm = Um(2755),
- ... (176 more removed lines; see GitHub link above)
+   42015: (mm, xm) => {
+     var Qm = "anchor",
+       am = [9875],
+       Xm = "f13d",
+       Om = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     xm.e = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [576, 512, am, Xm, Om]
+     }, xm.h = xm.e
```

#### 3. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L327-L330` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L26-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/228.js#L26-L28) · [Before (L327-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/228.js#L327-L330)

```diff
-   13613: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Dm,
-       h: () => Am
+   11424: (mm, xm) => {
+     Object.defineProperty(xm, "__esModule", {
+       value: !0
```

#### 4. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L332-L335` → after: `L30-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L30-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/228.js#L30-L38) · [Before (L332-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/228.js#L332-L335)

```diff
-     var dm = Um(2678);
-     const xm = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
-       Am = mm => "string" === typeof mm.icon && "" !== mm.icon && "string" === typeof mm.keycode && xm.test(mm.keycode),
-       Dm = mm => "Space" === mm ? "_" : dm.e[mm]
+     var Qm = "bolt",
+       am = [9889, "zap"],
+       Xm = "f0e7",
+       Om = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     xm.definition = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [448, 512, am, Xm, Om]
+     }, xm.faBolt = xm.definition, xm.prefix = "fas", xm.iconName = Qm, xm.width = 448, xm.height = 512, xm.ligatures = am, xm.unicode = Xm, xm.svgPathData = Om, xm.aliases = am
```

#### 5. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L337-L345` → after: `L40-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L40-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/228.js#L40-L49) · [Before (L337-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/228.js#L337-L345)

```diff
-   13670: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => xm
-     });
-     var dm = Um(14);
- 
-     function xm() {
-       return !dm.d.get("isTouchScreen") && null !== document.pointerLockElement
-     }
+   11504: (mm, xm) => {
+     var Qm = "circle",
+       am = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       Xm = "f111",
+       Om = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     xm.c = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [512, 512, am, Xm, Om]
+     }, xm.e = xm.c
```

#### 6. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L347-L513` → after: `L51-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L51-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/228.js#L51-L60) · [Before (L347-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/228.js#L347-L513)

```diff
-   13705: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => hm,
-       f: () => Rm,
-       j: () => km,
-       m: () => sm,
-       n: () => lm,
-       r: () => Nm,
-       t: () => Im
-     });
-     var dm = Um(50),
-       xm = Um(4972),
-       Am = Um(17),
-       Dm = Um(14),
-       Bm = Um(13708),
-       Pm = Um(13697),
- ... (151 more removed lines; see GitHub link above)
+   42022: (mm, xm) => {
+     var Qm = "cloud",
+       am = [9729],
+       Xm = "f0c2",
+       Om = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
+     xm.c = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [576, 512, am, Xm, Om]
+     }, xm.f = xm.c
```

#### 7. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L515-L551` → after: `L62-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L62-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/228.js#L62-L71) · [Before (L515-L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/228.js#L515-L551)

```diff
-   13666: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       C: () => Fm,
-       G: () => bm,
-       H: () => am,
-       d: () => Am,
-       e: () => Bm,
-       g: () => Lm,
-       h: () => Pm,
-       l: () => Dm,
-       p: () => xm,
-       s: () => dm,
-       w: () => km,
-       y: () => hm
-     });
-     const dm = 14,
- ... (21 more removed lines; see GitHub link above)
+   42024: (mm, xm) => {
+     var Qm = "club",
+       am = [9827],
+       Xm = "f327",
+       Om = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
+     xm.d = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [512, 512, am, Xm, Om]
+     }, xm.g = xm.d
```

#### 8. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L553-L651` → after: `L73-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L73-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/228.js#L73-L82) · [Before (L553-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/228.js#L553-L651)

```diff
-   13690: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => hm,
-       c: () => am,
-       f: () => km
-     });
-     var dm = Um(50),
-       xm = Um(14),
-       Am = Um(13697),
-       Dm = Um(13705),
-       Bm = Um(5640),
-       Pm = Um(13658),
-       Lm = Um(13708),
-       Fm = Um(2342);
-     const hm = 150,
-       bm = 1e3;
- ... (83 more removed lines; see GitHub link above)
+   42032: (mm, xm) => {
+     var Qm = "diamond",
+       am = [9830],
+       Xm = "f219",
+       Om = "M17 215L215 17C225.9 6.1 240.6 0 256 0s30.1 6.1 41 17L495 215c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41L297 495c-10.9 10.9-25.6 17-41 17s-30.1-6.1-41-17L17 297C6.1 286.1 0 271.4 0 256s6.1-30.1 17-41z";
+     xm.e = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [512, 512, am, Xm, Om]
+     }, xm.i = xm.e
```

#### 9. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L653-L667` → after: `L84-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L84-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/228.js#L84-L93) · [Before (L653-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/228.js#L653-L667)

```diff
-   13742: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Dm
-     });
-     var dm = Um(50),
-       xm = Um(13639),
-       Am = Um(4965);
- 
-     function Dm() {
-       const mm = (0, Am.n)("shopInfo"),
-         [, Hm] = (0, dm.useState)((() => (0, xm.d)(mm)));
-       return (0, Am.l)("shopInfo", (mm => {
-         Hm((0, xm.d)(mm))
-       })), !(0, xm.d)(mm)
-     }
+   11834: (mm, xm) => {
+     var Qm = "flag",
+       am = [127988, 61725],
+       Xm = "f024",
+       Om = "M64 32C64 14.3 49.7 0 32 0S0 14.3 0 32L0 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-121.6 62.7-18.8c41.9-12.6 87.1-8.7 126.2 10.9 42.7 21.4 92.5 24 137.2 7.2l37.1-13.9c12.5-4.7 20.8-16.6 20.8-30l0-247.7c0-23-24.2-38-44.8-27.7l-11.8 5.9c-44.9 22.5-97.8 22.5-142.8 0-36.4- … [truncated]
+     xm.d = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [448, 512, am, Xm, Om]
+     }, xm.h = xm.d
```

#### 10. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L669-L711` → after: `L95-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L95-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/228.js#L95-L104) · [Before (L669-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/228.js#L669-L711)

```diff
-   13610: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Am,
-       f: () => Dm,
-       i: () => Bm,
-       m: () => xm
-     });
-     var dm = Um(13613);
-     const xm = mm => {
-         const Hm = [];
-         mm.holdingGun && Hm.push({
-           kind: "reload"
-         }), mm.touchscreenActionButton && Hm.push({
-           kind: "touchButton",
-           label: mm.touchscreenActionButton
-         });
- ... (27 more removed lines; see GitHub link above)
+   11960: (mm, xm) => {
+     var Qm = "heart",
+       am = [128153, 128154, 128155, 128156, 128420, 129293, 129294, 129505, 9829, 10084, 61578],
+       Xm = "f004",
+       Om = "M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z";
+     xm.d = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [512, 512, am, Xm, Om]
+     }, xm.e = xm.d
```

#### 11. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L713-L741` → after: `L106-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L106-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/228.js#L106-L115) · [Before (L713-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/228.js#L713-L741)

```diff
-   13606: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Fm,
-       e: () => am,
-       g: () => hm,
-       h: () => km
-     });
-     var dm = Um(50),
-       xm = Um(17),
-       Am = Um(1934),
-       Dm = Um(13610),
-       Bm = Um(13615);
-     let Pm = null;
-     const Lm = () => Pm,
-       Fm = mm => {
-         (0, Dm.i)(Pm, mm) || (Pm = mm, xm.l.Oh(Bm.c, Pm))
- ... (13 more removed lines; see GitHub link above)
+   42038: (mm, xm) => {
+     var Qm = "hexagon",
+       am = [11043],
+       Xm = "f312",
+       Om = "M33.5 220.3c-12.7 22.2-12.7 49.4 0 71.5l96.2 168.1c12.8 22.4 36.7 36.2 62.5 36.2l191.6 0c25.8 0 49.7-13.8 62.5-36.2l96.2-168.1c12.7-22.2 12.7-49.4 0-71.5L446.3 52.2C433.5 29.8 409.6 16 383.8 16L192.2 16c-25.8 0-49.7 13.8-62.5 36.2L33.5 220.3z";
+     xm.c = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [576, 512, am, Xm, Om]
+     }, xm.e = xm.c
```

#### 12. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L743-L759` → after: `L117-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L117-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/228.js#L117-L126) · [Before (L743-L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/228.js#L743-L759)

```diff
-   13615: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Am,
-       c: () => dm,
-       d: () => xm,
-       e: () => Bm,
-       f: () => Pm,
-       i: () => Lm,
-       k: () => Dm
-     });
-     const dm = "controllerActionHintChanged",
-       xm = "controllerActionWheelHintChanged",
-       Am = "controllerOpenChat",
-       Dm = "controllerSneakToggledChanged",
-       Bm = "controllerAttackLatchedChanged",
-       Pm = "controllerDropStackHoldChanged",
- ... (1 more removed lines; see GitHub link above)
+   12186: (mm, xm) => {
+     var Qm = "moon",
+       am = [127769, 9214],
+       Xm = "f186",
+       Om = "M256 0C114.6 0 0 114.6 0 256S114.6 512 256 512c68.8 0 131.3-27.2 177.3-71.4 7.3-7 9.4-17.9 5.3-27.1s-13.7-14.9-23.8-14.1c-4.9 .4-9.8 .6-14.8 .6-101.6 0-184-82.4-184-184 0-72.1 41.5-134.6 102.1-164.8 9.1-4.5 14.3-14.3 13.1-24.4S322.6 8.5 312.7 6.3C294.4 2.2 275.4 0 256 … [truncated]
+     xm.c = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [512, 512, am, Xm, Om]
+     }, xm.d = xm.c
```

#### 13. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L761-L792` → after: `L128-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L128-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/228.js#L128-L137) · [Before (L761-L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/228.js#L761-L792)

```diff
-   13551: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Dm,
-       e: () => Am,
-       g: () => Pm,
-       j: () => Bm
-     });
-     var dm = Um(1934),
-       xm = Um(1882);
-     const Am = "controllerInventoryCursorChanged",
-       Dm = {
-         showing: !1,
-         kind: null,
-         holding: !1,
-         slotHasItem: !1,
-         pressHints: null,
- ... (16 more removed lines; see GitHub link above)
+   12261: (mm, xm) => {
+     var Qm = "person-military-pointing",
+       am = [],
+       Xm = "e54a",
+       Om = "M214.9 14.1C202 15.2 192 26 192 39 192 52.8 203.2 64 217 64l151 0c8.8 0 16-7.2 16-16l0-30.6C384 8 376 .7 366.7 1.4L214.9 14.1zM208 112c0 44.2 35.8 80 80 80s80-35.8 80-80c0-5.5-.6-10.8-1.6-16L209.6 96c-1 5.2-1.6 10.5-1.6 16zM40 224c-22.1 0-40 17.9-40 40s17.9 40 40 40l1 … [truncated]
+     xm.d = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [512, 512, am, Xm, Om]
+     }, xm.h = xm.d
```

#### 14. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L794-L802` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L139-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/228.js#L139-L141) · [Before (L794-L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/228.js#L794-L802)

```diff
-   13542: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => bm,
-       d: () => Bm,
-       h: () => Pm,
-       j: () => Dm,
-       k: () => Am,
-       m: () => Fm,
-       o: () => hm
+   11292: (mm, xm) => {
+     Object.defineProperty(xm, "__esModule", {
+       value: !0
```

#### 15. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L804-L828` → after: `L143-L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L143-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/228.js#L143-L150) · [Before (L804-L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/228.js#L804-L828)

```diff
-     let dm = null;
-     const xm = new Set,
-       Am = mm => (dm = mm, () => {
-         if (dm === mm) {
-           dm = null;
-           for (const mm of xm) mm()
-         }
-       }),
-       Dm = mm => (xm.add(mm), () => {
-         xm.delete(mm)
-       }),
-       Bm = () => dm,
-       Pm = () => null !== dm;
-     let Lm = null;
-     const Fm = mm => {
-         Lm = mm
- ... (9 more removed lines; see GitHub link above)
+     var Qm = "plus",
+       am = [10133, 61543, "add"],
+       Xm = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     xm.definition = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [448, 512, am, "2b", Xm]
+     }, xm.faPlus = xm.definition, xm.prefix = "fas", xm.iconName = Qm, xm.width = 448, xm.height = 512, xm.ligatures = am, xm.unicode = "2b", xm.svgPathData = Xm, xm.aliases = am
```

#### 16. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L830-L853` → after: `L152-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L152-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/228.js#L152-L161) · [Before (L830-L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/228.js#L830-L853)

```diff
-   13557: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Am,
-       f: () => Dm
-     });
-     var dm = Um(50);
-     const xm = new WeakMap,
-       Am = mm => {
-         var Hm, Um;
-         return null !== (Hm = null === (Um = xm.get(mm)) || void 0 === Um ? void 0 : Um.current) && void 0 !== Hm ? Hm : null
-       },
-       Dm = (mm, Hm) => {
-         const Um = (0, dm.useRef)(Hm);
-         Um.current = Hm;
-         const Am = (0, dm.useRef)(null);
-         (0, dm.useEffect)((() => {
- ... (8 more removed lines; see GitHub link above)
+   12442: (mm, xm) => {
+     var Qm = "snowflake",
+       am = [10052, 10054],
+       Xm = "f2dc",
+       Om = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     xm.d = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [512, 512, am, Xm, Om]
+     }, xm.h = xm.d
```

#### 17. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L855-L871` → after: `L163-L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L163-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/228.js#L163-L172) · [Before (L855-L871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/228.js#L855-L871)

```diff
-   13735: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => Dm,
-       e: () => Pm,
-       g: () => Bm
-     });
-     Um(17);
-     var dm = Um(2699),
-       xm = Um(1882),
-       Am = Um(1867);
-     const Dm = mm => {
-         var Hm, Um;
-         return (0, Am.n)() && null !== (Hm = null === (Um = (0, xm.d)()) || void 0 === Um ? void 0 : Um.getGlyphForNoaAction(mm)) && void 0 !== Hm ? Hm : null
-       },
-       Bm = "controllerGlyph:",
-       Pm = mm => mm.startsWith(Bm);
- ... (1 more removed lines; see GitHub link above)
+   42047: (mm, xm) => {
+     var Qm = "spade",
+       am = [9824],
+       Xm = "f2f4",
+       Om = "M220.6 14.9C230.1 5.3 243 0 256.5 0s26.4 5.3 35.9 14.9L475 197.5c50 50 50 131 0 181s-131 50-181 0l-5.5-5.5 0 75 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-75-5.5 5.5c-50 50-131 50-181 0s-50-131 0-181L220.6 14.9z";
+     xm.c = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [512, 512, am, Xm, Om]
+     }, xm.g = xm.c
```

#### 18. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L873-L932` → after: `L174-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L174-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/228.js#L174-L183) · [Before (L873-L932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/228.js#L873-L932)

```diff
-   13005: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Dm,
-       f: () => Pm,
-       i: () => Am
-     });
-     const dm = (mm, Hm) => {
-         var Um, dm;
-         return null !== (Um = mm && (null === (dm = Object.getOwnPropertyDescriptor(mm, Hm)) || void 0 === dm ? void 0 : dm.get)) && void 0 !== Um ? Um : null
-       },
-       xm = mm => {
-         const Hm = mm.vendorName;
-         return "string" === typeof Hm ? Hm : void 0
-       },
-       Am = mm => {
-         const Hm = mm;
- ... (44 more removed lines; see GitHub link above)
+   12453: (mm, xm) => {
+     var Qm = "sparkle",
+       am = [],
+       Xm = "e5d6",
+       Om = "M278.5 15.6C275 6.2 266 0 256 0s-19 6.2-22.5 15.6L174.2 174.2 15.6 233.5C6.2 237 0 246 0 256s6.2 19 15.6 22.5l158.6 59.4 59.4 158.6C237 505.8 246 512 256 512s19-6.2 22.5-15.6l59.4-158.6 158.6-59.4C505.8 275 512 266 512 256s-6.2-19-15.6-22.5L337.8 174.2 278.5 15.6z";
+     xm.d = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [512, 512, am, Xm, Om]
+     }, xm.h = xm.d
```

#### 19. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L934-L975` → after: `L185-L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L185-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/228.js#L185-L194) · [Before (L934-L975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/228.js#L934-L975)

```diff
-   12998: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => Dm,
-       e: () => dm,
-       h: () => Am,
-       j: () => xm
-     });
-     const dm = {
-         min: .1,
-         max: .3
-       },
-       xm = 1e3,
-       Am = 100;
-     class Dm {
-       constructor() {
-         this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
- ... (26 more removed lines; see GitHub link above)
+   42050: (mm, xm) => {
+     var Qm = "square",
+       am = [9632, 9723, 9724, 61590],
+       Xm = "f0c8",
+       Om = "M64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32z";
+     xm.b = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [448, 512, am, Xm, Om]
+     }, xm.c = xm.b
```

#### 20. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L977-L1015` → after: `L196-L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L196-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/228.js#L196-L205) · [Before (L977-L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/228.js#L977-L1015)

```diff
-   13014: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => xm
-     });
-     const dm = mm => ({
-         pressed: mm,
-         value: mm ? 1 : 0
-       }),
-       xm = mm => {
-         const Hm = Hm => {
-             var Um;
-             return null !== (Um = mm.buttons[Hm]) && void 0 !== Um ? Um : dm(!1)
-           },
-           Um = Hm => {
-             var Um;
-             return null !== (Um = mm.axes[Hm]) && void 0 !== Um ? Um : 0
- ... (23 more removed lines; see GitHub link above)
+   12472: (mm, xm) => {
+     var Qm = "star",
+       am = [11088, 61446],
+       Xm = "f005",
+       Om = "M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 1 … [truncated]
+     xm.d = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [576, 512, am, Xm, Om]
+     }, xm.g = xm.d
```

#### 21. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1017-L1035` → after: `L207-L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L207-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/228.js#L207-L215) · [Before (L1017-L1035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/228.js#L1017-L1035)

```diff
-   13587: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Am,
-       f: () => xm
-     });
-     let dm = null;
-     const xm = function(mm) {
-         const Hm = {
-           cycle: mm,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
-         };
-         return dm = Hm, () => {
-           dm === Hm && (dm = null)
-         }
-       },
-       Am = () => {
- ... (3 more removed lines; see GitHub link above)
+   42056: (mm, xm) => {
+     var Qm = [9728],
+       am = "f185",
+       Xm = "M288-32c8.4 0 16.3 4.4 20.6 11.7L364.1 72.3 468.9 46c8.2-2 16.9 .4 22.8 6.3S500 67 498 75.1l-26.3 104.7 92.7 55.5c7.2 4.3 11.7 12.2 11.7 20.6s-4.4 16.3-11.7 20.6L471.7 332.1 498 436.8c2 8.2-.4 16.9-6.3 22.8S477 468 468.9 466l-104.7-26.3-55.5 92.7c-4.3 7.2-12.2 11.7-20 … [truncated]
+     xm.d = {
+       prefix: "fas",
+       iconName: "sun",
+       icon: [576, 512, Qm, am, Xm]
+     }, xm.g = xm.d
```

#### 22. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1037-L1056` → after: `L217-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L217-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/228.js#L217-L226) · [Before (L1037-L1056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/228.js#L1037-L1056)

```diff
-   13686: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => xm,
-       i: () => Dm,
-       k: () => Am,
-       m: () => dm,
-       n: () => Bm,
-       p: () => Lm,
-       r: () => Fm
-     });
-     const dm = "controllerActionWheelOpen",
-       xm = "controllerActionWheelAim",
-       Am = "controllerActionWheelCommit",
-       Dm = "controllerActionWheelClose",
-       Bm = "controllerActionWheelPick";
-     let Pm = !1;
- ... (4 more removed lines; see GitHub link above)
+   42065: (mm, xm) => {
+     var Qm = "triangle",
+       am = [9650],
+       Xm = "f2ec",
+       Om = "M291.2 21C284.2 8.1 270.7 0 256 0s-28.2 8.1-35.2 21L4.8 421c-6.7 12.4-6.4 27.4 .8 39.5S25.9 480 40 480l432 0c14.1 0 27.1-7.4 34.4-19.5s7.5-27.1 .8-39.5L291.2 21z";
+     xm.d = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [512, 512, am, Xm, Om]
+     }, xm.h = xm.d
```

#### 23. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1058-L1067` → after: `L228-L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L228-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/228.js#L228-L237) · [Before (L1058-L1067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/228.js#L1058-L1067)

```diff
-   13677: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Am,
-       i: () => xm
-     });
-     let dm = 0;
-     const xm = () => {
-         dm++
-       },
-       Am = () => dm
+   12570: (mm, xm) => {
+     var Qm = "trophy",
+       am = [127942],
+       Xm = "f091",
+       Om = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
+     xm.b = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [512, 512, am, Xm, Om]
+     }, xm.d = xm.b
```

#### 24. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1069-L1086` → after: `L239-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L239-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/228.js#L239-L248) · [Before (L1069-L1086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/228.js#L1069-L1086)

```diff
-   13582: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Pm,
-       c: () => xm,
-       e: () => Dm,
-       i: () => Am,
-       j: () => dm,
-       n: () => Lm
-     });
-     const dm = "controllerQuickChatWheelOpen",
-       xm = "controllerQuickChatWheelAim",
-       Am = "controllerQuickChatWheelCommit",
-       Dm = "controllerQuickChatWheelClose";
-     let Bm = !1;
-     const Pm = () => Bm,
-       Lm = mm => {
- ... (2 more removed lines; see GitHub link above)
+   12592: (mm, xm) => {
+     var Qm = "user",
+       am = [128100, 62144, 62470, "user-alt", "user-large"],
+       Xm = "f007",
+       Om = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z";
+     xm.e = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [448, 512, am, Xm, Om]
+     }, xm.i = xm.e
```

#### 25. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1088-L1090` → after: `L250-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L250-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/228.js#L250-L252) · [Before (L1088-L1090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/228.js#L1088-L1090)

```diff
-   13697: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => lm
+   12739: (mm, xm) => {
+     Object.defineProperty(xm, "__esModule", {
+       value: !0
```

#### 26. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1092-L1172` → after: `L254-L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L254-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/228.js#L254-L262) · [Before (L1092-L1172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/228.js#L1092-L1172)

```diff
-     var dm = Um(1592),
-       xm = Um(7555),
-       Am = Um(13005),
-       Dm = Um(1889),
-       Bm = Um(12998),
-       Pm = Um(1898),
-       Lm = Um(13014),
-       Fm = Um(1203);
-     const hm = 2e3,
-       bm = 300,
-       am = .25,
-       km = ["keydown", "keyup", "pointerdown", "pointerup", "pointercancel", "touchstart", "wheel"],
-       Rm = ["pointermove", "touchmove"];
- 
-     function lm() {
-       let mm = performance.now();
- ... (65 more removed lines; see GitHub link above)
+     var Qm = "wifi",
+       am = ["wifi-3", "wifi-strong"],
+       Xm = "f1eb",
+       Om = "M288 96c-90.9 0-173.2 36-233.7 94.6-12.7 12.3-33 12-45.2-.7s-12-33 .7-45.2C81.7 74.9 179.9 32 288 32S494.3 74.9 566.3 144.7c12.7 12.3 13 32.6 .7 45.2s-32.6 13-45.2 .7C461.2 132 378.9 96 288 96zM240 432a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM168 326.2c-11.7 13.3-31.9 14.5 … [truncated]
+     xm.definition = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [576, 512, am, Xm, Om]
+     }, xm.faWifi = xm.definition, xm.prefix = "fas", xm.iconName = Qm, xm.width = 576, xm.height = 512, xm.ligatures = am, xm.unicode = Xm, xm.svgPathData = Om, xm.aliases = am
```

#### 27. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1174-L1193` → after: `L264-L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L264-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/228.js#L264-L273) · [Before (L1174-L1193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/228.js#L1174-L1193)

```diff
-   13639: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Dm
-     });
-     var dm = Um(13645),
-       xm = Um(469),
-       Am = Um(843);
- 
-     function Dm(mm) {
-       var Hm, Um;
-       if ((0, xm.L)(mm)) return !0;
-       const Dm = null !== (Hm = null === (Um = Am.siteUsedData[Am.siteUsed]) || void 0 === Um ? void 0 : Um.adConfig.showRewardedAds) && void 0 !== Hm && Hm;
-       for (const xm in mm) {
-         const Hm = mm[xm];
-         if (null !== Hm && void 0 !== Hm && Hm.items)
-           for (const mm in Hm.items)
- ... (4 more removed lines; see GitHub link above)
+   12753: (mm, xm) => {
+     var Qm = "wrench",
+       am = [128295],
+       Xm = "f0ad",
+       Om = "M509.4 98.6c7.6-7.6 20.3-5.7 24.1 4.3 6.8 17.7 10.5 37 10.5 57.1 0 88.4-71.6 160-160 160-17.5 0-34.4-2.8-50.2-8L146.9 498.9c-28.1 28.1-73.7 28.1-101.8 0s-28.1-73.7 0-101.8L232 210.2c-5.2-15.8-8-32.6-8-50.2 0-88.4 71.6-160 160-160 20.1 0 39.4 3.7 57.1 10.5 10 3.8 11.8  … [truncated]
+     xm.b = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [576, 512, am, Xm, Om]
+     }, xm.e = xm.b
```

#### 28. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L1195` → after: `L275-L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L275-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/228.js#L275-L282) · [Before (L1195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/228.js#L1195)

```diff
-   13729: () => {}
+   12775: (mm, xm, Qm) => {
+     var am = Qm(11424);
+     xm.e = {
+       prefix: am.prefix,
+       iconName: am.iconName,
+       icon: [am.width, am.height, am.aliases, am.unicode, am.svgPathData]
+     }, xm.f = xm.e, am.prefix, am.iconName, am.width, am.height, am.aliases, am.unicode, am.svgPathData, am.aliases
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/229.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/229.js` (65 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0)

#### 1. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L4)

```diff
-   43162: (mm, Hm, Um) => {
+   13578: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L10-L12` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L8-L11) · [Before (L10-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L10-L12)

```diff
-       j: () => bm,
-       m: () => sm,
-       p: () => Im
+       g: () => Dm,
+       k: () => bm,
+       o: () => Fm,
+       s: () => em
```

#### 3. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L14-L22` → after: `L13-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L13-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L13-L21) · [Before (L14-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L14-L22)

```diff
-     var dm = Um(40010),
-       xm = Um(5e3),
-       Am = Um(5002),
-       Dm = Um(13587),
-       Bm = Um(1934),
-       Pm = Um(7287),
-       Lm = Um(50),
-       Fm = Um(65),
-       hm = Um(1361);
+     Qm(54);
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(729),
+       nm = Qm(3771),
+       gm = Qm(1469),
+       Ym = Qm(5862),
+       cm = Qm(13581),
+       Km = Qm(1375);
```

#### 4. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L24-L28` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L23-L24) · [Before (L24-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L24-L28)

```diff
-     function bm() {
-       var mm;
-       return (0, Bm.h)(xm.c, (0, xm.D)()), (0, hm.jsx)(hm.Fragment, {
-         children: null === (mm = (0, xm.D)()) || void 0 === mm ? void 0 : mm.content
-       })
+     function ym(mm) {
+       return (0, cm.y)(mm, Om.j, cm.h, cm.k, cm.n)
```

#### 5. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L32-L38` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L28-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L28-L29) · [Before (L32-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L32-L38)

```diff
-       var Hm;
-       let {
-         show: Um
-       } = mm;
-       (0, Bm.h)(xm.c, (0, xm.D)());
-       const Pm = null === (Hm = (0, xm.D)()) || void 0 === Hm ? void 0 : Hm.menu;
-       return (0, Lm.useEffect)((() => {
+       const xm = [];
+       for (let am = 0; am < Om.j; am++) {
```

#### 6. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L40-L45` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L31-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L31-L33) · [Before (L40-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L40-L45)

```diff
-         Um || (null === Pm || void 0 === Pm || null === (mm = Pm.onClose) || void 0 === mm || mm.call(Pm), (0, Am.s)())
-       }), [Um, Pm]), (0, Lm.useEffect)((() => Um ? (0, Dm.f)(Am.A, Am.g) : void 0), [Um]), (0, hm.jsx)(dm.b, {
-         showing: Um,
-         globallyUniqueKey: "clientGameMenu",
-         children: null === Pm || void 0 === Pm ? void 0 : Pm.content
-       })
+         xm.push(null !== (Qm = mm[am]) && void 0 !== Qm ? Qm : null)
+       }
+       return xm
```

#### 7. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L50-L51` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L37) · [Before (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L50-L51)

```diff
-       let Hm = km.get(mm);
-       return Hm || (Hm = new Pm.c, km.set(mm, Hm)), Hm
+       return mm.findIndex((mm => null !== mm))
```

#### 8. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L56` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L42-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L42-L45) · [Before (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L56)

```diff
-         placement: Hm = "bottom"
+         closed: xm,
+         closedDrawing: Qm,
+         closedHighlight: am,
+         pad: Om = !1
```

#### 9. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L58-L64` → after: `L47-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L47-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L47-L51) · [Before (L58-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L58-L64)

```diff
-       const Um = (0, Lm.useRef)(null);
-       return (0, Lm.useLayoutEffect)((() => Rm(Hm).claim(Um.current)), [Hm]), (0, hm.jsx)("div", {
-         ref: Um,
-         id: `clientGameHud-${Hm}`,
-         style: {
-           display: "contents"
-         }
+       return Xm()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
+         EmoteWheelOverlayPad: Om,
+         EmoteWheelOverlayClosed: xm,
+         EmoteWheelOverlayClosedDrawing: xm && Qm,
+         EmoteWheelOverlayClosedHighlight: xm && am
```

#### 10. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L69` → after: `L56-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L56-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L56-L64) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L69)

```diff
-       return (0, Pm.d)(Rm(mm))
+       return mm.flatMap((mm => {
+         const xm = null !== mm ? (0, Ym.e)("emote", mm) : null;
+         return null !== xm ? [xm] : []
+       }))
+     }
+ 
+     function Dm(mm, xm, Qm) {
+       const am = null !== xm ? mm[xm] : null;
+       return null !== am ? (0, nm.h)(am).displayName : Qm("emotes:pickEmote")
```

#### 11. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L74-L75` → after: `L69-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L69-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L69-L72) · [Before (L74-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L74-L75)

```diff
-         children: Hm,
-         placement: Um = "bottom"
+         slots: xm,
+         highlightedSlotIdx: Qm,
+         centreLabel: am,
+         onSelect: em
```

#### 12. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L77-L78` → after: `L74-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L74-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L74-L169) · [Before (L77-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L77-L78)

```diff
-       const dm = Im(Um);
-       return dm ? (0, Fm.createPortal)(Hm, dm) : null
+       const {
+         t: Fm
+       } = (0, gm.A)();
+       return (0, Km.jsxs)("div", {
+         className: "EmoteWheel",
+         style: {
+           width: 2 * cm.x + "rem",
+           height: 2 * cm.x + "rem"
+         },
+         children: [(0, Km.jsxs)("svg", {
+           className: "EmoteWheelSvg",
+           viewBox: `0 0 ${cm.p} ${cm.p}`,
+           children: [xm.map(((mm, xm) => (0, Km.jsx)("path", {
+             d: ym(xm),
+             "data-click-sound": em && null !== mm ? "on" : void 0,
+             className: Xm()("EmoteWheelWedge", {
+ ... (80 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L83` → after: `L173-L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L173-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L173-L303) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L83)

```diff
-       const mm = (0, Pm.d)(sm);
+       return "inGame" === bm.e.get("gameState") && !(0, Vm.s)()
+     }
+     const sm = (0, am.memo)((function() {
+       const {
+         t: mm
+       } = (0, Fm.A)(), {
+         userContext: xm
+       } = (0, Om.d)(), [Qm, bm] = (0, am.useState)(null), [rm, sm] = (0, am.useState)(null), Gm = (0, am.useRef)(null), fm = (0, am.useCallback)((mm => {
+         Gm.current = mm, sm(mm)
+       }), []), hm = (0, am.useRef)(0), Um = (0, am.useRef)(null), Nm = (0, am.useRef)({
+         x: 0,
+         y: 0
+       }), wm = (0, am.useRef)(null), [Im, Em] = (0, am.useState)(0), Bm = (0, am.useMemo)((() => {
+         const mm = (0, Zm.v)(xm);
+         return (0, Dm.s)(mm)
+       }), [xm, Im, xm.getOwnedCosmeticPacks(), xm.dailyDrop]), {
+ ... (115 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L85-L87` → after: `L305-L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L305-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L305-L314) · [Before (L85-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L85-L87)

```diff
-         className: "ClientGameTopCentre",
-         style: null === mm ? void 0 : {
-           "--top-hud-floor": `${mm}px`
+         ref: wm,
+         className: (0, Dm.k)({
+           closed: Hm,
+           closedDrawing: lm,
+           closedHighlight: null !== Mm,
+           pad: "pad" === Qm
+         }),
+         "aria-hidden": !!Hm || void 0,
+         onMouseDown: Hm ? void 0 : mm => {
+           mm.target === mm.currentTarget && Lm()
```

#### 15. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L89-L91` → after: `L316-L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L316-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L316-L323) · [Before (L89-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L89-L91)

```diff
-         children: (0, hm.jsx)(lm, {
-           placement: "topCentre"
-         })
+         children: (0, om.jsx)(Dm.c, {
+           slots: Bm,
+           highlightedSlotIdx: xx,
+           centreLabel: Qx,
+           onSelect: Hm ? void 0 : mm => {
+             Lm(), Cm(mm)
+           }
+         }, im)
```

#### 16. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L93` → after: `L325-L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L325-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L325-L335) · [Before (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L93)

```diff
-     }
+     }))
+   },
+   13519: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => nm,
+       f: () => Om
+     });
+     var am = Qm(2670);
+     const Xm = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
+       Om = mm => "string" === typeof mm.icon && "" !== mm.icon && "string" === typeof mm.keycode && Xm.test(mm.keycode),
+       nm = mm => "Space" === mm ? "_" : am.l[mm]
```

#### 17. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L95` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L337) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L95)

```diff
-   40010: (mm, Hm, Um) => {
+   13583: (mm, xm, Qm) => {
```

#### 18. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L97` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L339) · [Before (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L97)

```diff
-       b: () => Am
+       e: () => Xm
```

#### 19. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L99-L100` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L341) · [Before (L99-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L99-L100)

```diff
-     var dm = Um(7644),
-       xm = Um(7636);
+     var am = Qm(16);
```

#### 20. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L102-L111` → after: `L343-L344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L343-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L343-L344) · [Before (L102-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L102-L111)

```diff
-     function Am(mm) {
-       let {
-         children: Hm,
-         showing: Um,
-         globallyUniqueKey: Am,
-         alwaysMountChildren: Dm = !1,
-         doGameplayStartStopOnShow: Bm = !0,
-         keepsMovement: Pm = !1
-       } = mm;
-       return (0, xm.c)(!0, Um, Am, Pm), (0, dm.e)(Bm, Um), Um || Dm ? Hm : null
+     function Xm() {
+       return !am.e.get("isTouchScreen") && null !== document.pointerLockElement
```

#### 21. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L114` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L347) · [Before (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L114)

```diff
-   43173: (mm, Hm, Um) => {
+   13607: (mm, xm, Qm) => {
```

#### 22. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L118` → after: `L352-L355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L352-L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L352-L355) · [Before (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L118)

```diff
-       k: () => Am
+       k: () => tm,
+       n: () => Dm,
+       o: () => Pm,
+       p: () => um
```

#### 23. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L120` → after: `L357-L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L357-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L357-L367) · [Before (L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L120)

```diff
-     var dm = Um(50);
+     var am = Qm(54),
+       Xm = Qm(5072),
+       Om = Qm(23),
+       nm = Qm(16),
+       gm = Qm(13611),
+       Ym = Qm(13601),
+       cm = Qm(922),
+       Km = Qm(5820);
+     const ym = 2e3,
+       em = 2,
+       Fm = 8;
```

#### 24. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L122-L123` → after: `L369-L384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L369-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L369-L384) · [Before (L122-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L122-L123)

```diff
-     function xm(mm) {
-       return Bm(mm, Pm)
+     function bm(mm, xm) {
+       let {
+         lowPriority: Qm = !1
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const am = mm.map((mm => {
+         const xm = new Image;
+         return Qm && (xm.fetchPriority = "low"), xm.src = mm, xm.decode().catch((() => {}))
+       }));
+       return new Promise((mm => {
+         const Qm = setTimeout((() => {
+           mm("timed out")
+         }), xm);
+         Promise.all(am).then((() => {
+           clearTimeout(Qm), mm("decoded")
+         }))
+       }))
```

#### 25. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L127` → after: `L388-L395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L388-L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L388-L395) · [Before (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L127)

```diff
-       return Bm(mm, Lm)
+       let xm = 0,
+         Qm = 0;
+       const am = () => {
+         xm++, xm > em ? mm() : Qm = requestAnimationFrame(am)
+       };
+       return Qm = requestAnimationFrame(am), () => {
+         cancelAnimationFrame(Qm)
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L131` → after: `L399-L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L399-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L399-L407) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L131)

```diff
-       return `${Math.floor(mm/60)}:${String(mm%60).padStart(2,"0")}`
+       let xm = () => {};
+       const Qm = () => {
+         xm = (0, cm.d)((xm => {
+           xm.timeRemaining() < Fm ? Qm() : mm()
+         }))
+       };
+       return Qm(), () => {
+         xm()
+       }
```

#### 27. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L135-L148` → after: `L411-L422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L411-L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L411-L422) · [Before (L135-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L135-L148)

```diff
-       const [, Um] = (0, dm.useState)(null);
-       return (0, dm.useEffect)((() => {
-         if (0 === mm) return;
-         const dm = window.setInterval((() => {
-           const dm = Hm(mm);
-           Um((Hm => (null === Hm || void 0 === Hm ? void 0 : Hm.endsAt) === mm && Hm.value === dm ? Hm : {
-             endsAt: mm,
-             value: dm
-           }))
-         }), 250);
-         return () => {
-           window.clearInterval(dm)
-         }
-       }), [mm, Hm]), Hm(mm)
+       let Qm = () => {},
+         am = null;
+       const Xm = () => {
+         Qm = mm((() => {
+           const mm = (0, Km.e)();
+           null !== mm ? (am = mm, xm(mm)) : Qm = (0, Km.u)(Xm)
+         }))
+       };
+       return Xm(), () => {
+         var mm;
+         Qm(), null === (mm = am) || void 0 === mm || mm()
+       }
```

#### 28. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L151-L152` → after: `L425-L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L425-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L425-L439) · [Before (L151-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L151-L152)

```diff
-     function Pm(mm) {
-       return (mm - performance.now()) / 1e3
+     function Pm(mm, xm) {
+       return um((xm => function(mm, xm) {
+         let Qm, am = !1,
+           Xm = () => {};
+         const Om = () => {
+           if (am) return;
+           const nm = mm.pollMsUntilIdle();
+           nm > 0 ? Qm = setTimeout(Om, nm) : Xm = (0, cm.d)((Qm => {
+             am || (Qm.timeRemaining() < Fm || mm.pollMsUntilIdle() > 0 ? Om() : xm())
+           }))
+         };
+         return Om(), () => {
+           am = !0, clearTimeout(Qm), Xm()
+         }
+       }(mm, xm)), xm)
```

#### 29. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L155-L156` → after: `L442-L512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L442-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L442-L512) · [Before (L155-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L155-L156)

```diff
-     function Lm(mm) {
-       return Math.max(0, Math.ceil(Pm(mm)))
+     function tm(mm, xm) {
+       let {
+         drawsOnShow: Qm = !1,
+         keepsWatching: cm = !1
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const Km = Qm || cm,
+         ym = (0, Xm.h)(),
+         [em, Fm] = (0, am.useState)((() => ym.shown || !Km && nm.e.get("isAppSkipped"))),
+         [bm, Dm] = (0, am.useState)(!1);
+       return (0, am.useEffect)((() => {
+         if (em) return;
+         let Qm, am = !1,
+           Xm = () => {},
+           bm = performance.now(),
+           um = () => {},
+           tm = !Km,
+ ... (55 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L159` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L515) · [Before (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L159)

```diff
-   13587: (mm, Hm, Um) => {
+   13581: (mm, xm, Qm) => {
```

#### 31. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L161-L162` → after: `L517-L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L517-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L517-L528) · [Before (L161-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L161-L162)

```diff
-       d: () => Am,
-       f: () => xm
+       A: () => Km,
+       E: () => em,
+       G: () => Fm,
+       e: () => Om,
+       h: () => gm,
+       k: () => cm,
+       n: () => Ym,
+       p: () => nm,
+       t: () => Xm,
+       x: () => am,
+       y: () => bm,
+       z: () => ym
```

#### 32. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L164-L172` → after: `L530-L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L530-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L530-L540) · [Before (L164-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L164-L172)

```diff
-     let dm = null;
-     const xm = function(mm) {
-         const Hm = {
-           cycle: mm,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
-         };
-         return dm = Hm, () => {
-           dm === Hm && (dm = null)
-         }
+     const am = 14,
+       Xm = 6,
+       Om = (am + Xm) / 2,
+       nm = 200,
+       gm = nm / 2,
+       Ym = nm / 2 - 1,
+       cm = Xm / am * (nm / 2),
+       Km = (mm, xm) => -Math.PI / 2 + 2 * mm * Math.PI / xm,
+       ym = (mm, xm, Qm) => {
+         const am = 2 * Math.PI / Qm;
+         return (Math.round((Math.atan2(xm, mm) + Math.PI / 2) / am) % Qm + Qm) % Qm
```

#### 33. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L174-L176` → after: `L542-L550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L542-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L542-L550) · [Before (L174-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L174-L176)

```diff
-       Am = () => {
-         var mm;
-         return null !== (mm = dm) && void 0 !== mm && mm.canCycle() ? dm.cycle : null
+       em = .5,
+       Fm = (mm, xm, Qm) => Math.hypot(mm.x, mm.y) < em ? Qm : ym(mm.x, mm.y, xm),
+       bm = (mm, xm, Qm, am, Xm) => {
+         const Om = Math.PI / xm,
+           nm = Km(mm, xm),
+           gm = nm - Om,
+           Ym = nm + Om,
+           cm = (mm, xm) => `${Qm+mm*Math.cos(xm)} ${Qm+mm*Math.sin(xm)}`;
+         return [`M ${cm(am,gm)}`, `L ${cm(Xm,gm)}`, `A ${Xm} ${Xm} 0 0 1 ${cm(Xm,Ym)}`, `L ${cm(am,Ym)}`, `A ${am} ${am} 0 0 0 ${cm(am,gm)}`, "Z"].join(" ")
```

#### 34. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L179` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L553) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L179)

```diff
-   66143: (mm, Hm, Um) => {
+   13598: (mm, xm, Qm) => {
```

#### 35. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L181` → after: `L555-L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L555-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L555-L557) · [Before (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L181)

```diff
-       d: () => xm
+       d: () => ym,
+       f: () => Fm,
+       j: () => bm
```

#### 36. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L183` → after: `L559-L573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L559-L573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L559-L573) · [Before (L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L183)

```diff
-     const dm = 1e3;
+     var am = Qm(54),
+       Xm = Qm(16),
+       Om = Qm(13601),
+       nm = Qm(13607),
+       gm = Qm(5820),
+       Ym = Qm(13578),
+       cm = Qm(13611),
+       Km = Qm(2338);
+     const ym = 150,
+       em = 1e3;
+ 
+     function Fm() {
+       const mm = (0, Km.k)("wheelClosedDraw");
+       return "zero" === mm || "off" === mm ? mm : "nearZero"
+     }
```

#### 37. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L186-L187` → after: `L576-L650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L576-L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L576-L650) · [Before (L186-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L186-L187)

```diff
-       const Um = performance.now() + mm;
-       return 0 !== Hm && Math.abs(Um - Hm) < dm ? Hm : Um
+       const [Qm, Km] = (0, am.useState)(!1), [bm, Vm] = (0, am.useState)(!1), [Dm, um] = (0, am.useState)(null), [Pm, tm] = (0, am.useState)(0), Jm = (0, am.useRef)(null), Am = (0, am.useRef)(mm);
+       Am.current = mm;
+       const Zm = (0, am.useRef)(xm);
+       Zm.current = xm;
+       const km = (0, am.useRef)(!1),
+         om = (0, am.useCallback)((() => {
+           km.current && (km.current = !1, (0, cm.o)(Am.current))
+         }), []);
+       (0, am.useEffect)((() => om), [om]);
+       const Sm = (0, am.useCallback)((mm => {
+         const xm = Jm.current;
+         km.current = !0, (0, cm.z)(mm, Am.current, null !== xm), null !== xm && (xm(), tm((mm => mm + 1))), Km(!0)
+       }), []);
+       return (0, am.useEffect)((() => {
+         const mm = Fm();
+         if ("off" === mm) return void(0, cm.k)();
+ ... (59 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L190` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L653) · [Before (L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L190)

```diff
-   66149: (mm, Hm, Um) => {
+   13651: (mm, xm, Qm) => {
```

#### 39. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L194-L196` → after: `L657-L659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L657-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L657-L659) · [Before (L194-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L194-L196)

```diff
-     var dm = Um(2755),
-       xm = Um(66132),
-       Am = Um(1361);
+     var am = Qm(54),
+       Xm = Qm(13546),
+       Om = Qm(5067);
```

#### 40. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L198-L206` → after: `L661-L666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L661-L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L661-L666) · [Before (L198-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L198-L206)

```diff
-     function Dm(mm) {
-       let {
-         status: Hm,
-         cards: Um
-       } = mm;
-       const Dm = (0, dm.h)("localPlayerAlive");
-       return (0, xm.l)() ? null : (0, Am.jsxs)(Am.Fragment, {
-         children: [Hm, Dm && Um]
-       })
+     function nm() {
+       const mm = (0, Om.j)("shopInfo"),
+         [, xm] = (0, am.useState)((() => (0, Xm.c)(mm)));
+       return (0, Om.h)("shopInfo", (mm => {
+         xm((0, Xm.c)(mm))
+       })), !(0, Xm.c)(mm)
```

#### 41. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L209` → after: `L669-L713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L669-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L669-L713) · [Before (L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L209)

```diff
-   66155: (mm, Hm, Um) => {
+   13514: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Om,
+       i: () => nm,
+       k: () => gm,
+       m: () => Xm
+     });
+     var am = Qm(13519);
+     const Xm = mm => {
+         const xm = [];
+         mm.holdingGun && xm.push({
+           kind: "reload"
+         }), mm.touchscreenActionButton && xm.push({
+           kind: "touchButton",
+           label: mm.touchscreenActionButton
+         });
+ ... (29 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L214` → after: `L802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L802) · [Before (L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L214)

```diff
-       l: () => Km
+       j: () => ym
```

#### 43. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L216-L373` → after: `L804-L828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L804-L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L804-L828) · [Before (L216-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L216-L373)

```diff
-     var dm = Um(50),
-       xm = Um(1319),
-       Am = Um.n(xm),
-       Dm = Um(1844),
-       Bm = Um(1544),
-       Pm = Um(7279),
-       Lm = Um(1373),
-       Fm = Um(43173),
-       hm = Um(1140),
-       bm = Um(14),
-       am = Um(1471),
-       km = Um(17),
-       Rm = Um(66162),
-       lm = Um(66173),
-       Im = Um(1361);
-     const Nm = 10;
- ... (142 more removed lines; see GitHub link above)
+     let am = null;
+     const Xm = new Set,
+       Om = mm => (am = mm, () => {
+         if (am === mm) {
+           am = null;
+           for (const mm of Xm) mm()
+         }
+       }),
+       nm = mm => (Xm.add(mm), () => {
+         Xm.delete(mm)
+       }),
+       gm = () => am,
+       Ym = () => null !== am;
+     let cm = null;
+     const Km = mm => {
+         cm = mm
+ ... (9 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L375` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L830) · [Before (L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L375)

```diff
-   66173: (mm, Hm, Um) => {
+   13452: (mm, xm, Qm) => {
```

#### 45. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L378` → after: `L833-L877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L833-L877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L833-L877) · [Before (L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L378)

```diff
-       h: () => Nm
+       g: () => nm
+     });
+     var am = Qm(54);
+     const Xm = new WeakMap,
+       Om = mm => {
+         var xm, Qm;
+         return null !== (xm = null === (Qm = Xm.get(mm)) || void 0 === Qm ? void 0 : Qm.current) && void 0 !== xm ? xm : null
+       },
+       nm = (mm, xm) => {
+         const Qm = (0, am.useRef)(xm);
+         Qm.current = xm;
+         const Om = (0, am.useRef)(null);
+         (0, am.useEffect)((() => {
+           const xm = mm.current,
+             am = Om.current;
+           xm !== am && (am && Xm.get(am) === Qm && Xm.delete(am), Om.current = xm, xm && Xm.set(xm, Qm))
+ ... (29 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L380-L388` → after: `L879-L944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L879-L944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L879-L944) · [Before (L380-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L380-L388)

```diff
-     var dm = Um(50),
-       xm = Um(5096),
-       Am = Um(2911),
-       Dm = Um(7033),
-       Bm = Um(7279),
-       Pm = Um(1373),
-       Lm = Um(17);
-     const Fm = "lobbyStatusMoved",
-       hm = 4,
+     const am = (mm, xm) => {
+         var Qm, am;
+         return null !== (Qm = mm && (null === (am = Object.getOwnPropertyDescriptor(mm, xm)) || void 0 === am ? void 0 : am.get)) && void 0 !== Qm ? Qm : null
+       },
+       Xm = mm => {
+         const xm = mm.vendorName;
+         return "string" === typeof xm ? xm : void 0
+       },
+       Om = mm => {
+         const xm = mm;
+         return {
+           index: xm.index,
+           id: xm.id,
+           connected: xm.connected,
+           mapping: xm.mapping,
+           buttons: Array.from(xm.buttons, (mm => ({
+ ... (50 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L390-L438` → after: `L946-L992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L946-L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L946-L992) · [Before (L390-L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L390-L438)

```diff
-       am = [".LobbyStatus"],
-       km = [...am, ".ChatIconWrapper", ".ChatInputWrapper"],
-       Rm = [...km, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
-       lm = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
-       Im = [...lm, ".HotBarContainer.Touch .TouchInventoryKey"];
- 
-     function Nm(mm, Hm) {
-       const [Um, Nm] = (0, dm.useState)(null), sm = (0, dm.useRef)(!1);
-       sm.current = null !== Um;
-       const pm = (0, dm.useRef)(null);
-       return (0, dm.useLayoutEffect)((() => {
-         if (!mm) return;
-         let Um = !1;
-         const dm = () => {
-           const Hm = document.querySelector(Bm.m);
-           return sm.current && null !== Hm && (0, Bm.L)(Hm, mm.getBoundingClientRect(), hm)
- ... (33 more removed lines; see GitHub link above)
+       Om = 100;
+     class nm {
+       constructor() {
+         this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
+       }
+       observe(mm, xm) {
+         const Qm = null === this.lastMs ? 0 : Math.min(Math.max(0, xm - this.lastMs), Om);
+         this.lastMs = xm;
+         const nm = Math.hypot(mm.x, mm.y);
+         if (nm >= am.max) return this.anchor = null, void(this.returning = !0);
+         nm >= am.min || (this.returning = !1);
+         const gm = this.anchor;
+         if (!gm || Math.hypot(mm.x - gm.x, mm.y - gm.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
+           x: mm.x,
+           y: mm.y
+         }, this.steadyMs = 0, void(this.anchorLearned = !1);
+ ... (31 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L440-L442` → after: `L994-L1026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L994-L1026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L994-L1026) · [Before (L440-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L440-L442)

```diff
-           cm = new ResizeObserver(qm);
-         Km(), pm.current = () => {
-           !Um && dm() && Km()
+           Xm = mm.axes.length > 9,
+           Om = Xm ? (mm => {
+             const xm = 0 !== mm;
+             return {
+               up: xm && (mm >= -1 && mm < -.7 || mm >= .95 && mm <= 1),
+               right: xm && mm >= -.75 && mm < -.1,
+               down: xm && mm >= -.2 && mm < .45,
+               left: xm && mm >= .4 && mm <= 1
+             }
+           })(Qm(9)) : {
+             up: Qm(5) < -.5,
+             down: Qm(5) > .5,
+             left: Qm(4) < -.5,
+             right: Qm(4) > .5
+           };
+         return {
+ ... (17 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L444-L449` → after: `L1028-L1029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R1028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L1028-L1029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L1028-L1029) · [Before (L444-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L444-L449)

```diff
-         const Xm = setInterval(Km, bm);
-         window.addEventListener("resize", qm);
-         const tm = [(0, Lm.p)(xm.f, qm), (0, Lm.p)(Dm.e, qm), (0, Lm.p)(Fm, qm), (0, Lm.p)(Bm.f, qm)];
-         return () => {
-           pm.current = null, cm.disconnect(), clearInterval(Xm), cancelAnimationFrame(Qm), window.removeEventListener("resize", qm);
-           for (const mm of tm) mm()
+         return am = xm, () => {
+           am === xm && (am = null)
```

#### 50. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L451` → after: `L1031-L1032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R1031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L1031-L1032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L1031-L1032) · [Before (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L451)

```diff
-       }), [mm, Hm]), (0, dm.useLayoutEffect)((() => {
+       },
+       Om = () => {
```

#### 51. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L453-L455` → after: `L1034-L1035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R1034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L1034-L1035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L1034-L1035) · [Before (L453-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L453-L455)

```diff
-         null === (mm = pm.current) || void 0 === mm || mm.call(pm)
-       }), [Um]), Um
-     }
+         return null !== (mm = am) && void 0 !== mm && mm.canCycle() ? am.cycle : null
+       }
```

#### 52. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L457` → after: `L1037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R1037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L1037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L1037) · [Before (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L457)

```diff
-   66132: (mm, Hm, Um) => {
+   13593: (mm, xm, Qm) => {
```

#### 53. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L459` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R1039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L1039) · [Before (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L459)

```diff
-       e: () => bm,
+       d: () => Xm,
```

#### 54. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L464` → after: `L1076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R1076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L1076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L1076) · [Before (L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L464)

```diff
-       p: () => hm
+       m: () => cm
```

#### 55. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L466-L531` → after: `L1078-L1086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R1078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L1078-L1086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L1078-L1086) · [Before (L466-L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L466-L531)

```diff
-     var dm = Um(50),
-       xm = Um(1319),
-       Am = Um.n(xm),
-       Dm = Um(2755),
-       Bm = Um(3734),
-       Pm = Um(1544),
-       Lm = Um(1526),
-       Fm = Um(1361);
- 
-     function hm() {
-       const mm = (0, Dm.h)("hiddenPlayerNames");
-       return (0, dm.useCallback)((Hm => "" === Hm ? "" : (0, Lm.f)(Hm, mm)), [mm])
-     }
- 
-     function bm(mm) {
-       var Hm;
- ... (50 more removed lines; see GitHub link above)
+     const am = "controllerQuickChatWheelOpen",
+       Xm = "controllerQuickChatWheelAim",
+       Om = "controllerQuickChatWheelCommit",
+       nm = "controllerQuickChatWheelClose";
+     let gm = !1;
+     const Ym = () => gm,
+       cm = mm => {
+         gm = mm
+       }
```

#### 56. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L533` → after: `L1088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R1088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L1088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L1088) · [Before (L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L533)

```diff
-   66165: (mm, Hm, Um) => {
+   13601: (mm, xm, Qm) => {
```

#### 57. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L535` → after: `L1090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R1090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L1090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L1090) · [Before (L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L535)

```diff
-       d: () => Bm
+       e: () => Dm
```

#### 58. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L537-L540` → after: `L1092-L1104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R1092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L1092-L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L1092-L1104) · [Before (L537-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L537-L540)

```diff
-     var dm = Um(50),
-       xm = Um(7279),
-       Am = Um(17),
-       Dm = Um(2438);
+     var am = Qm(1582),
+       Xm = Qm(1557),
+       Om = Qm(12922),
+       nm = Qm(1878),
+       gm = Qm(12920),
+       Ym = Qm(1885),
+       cm = Qm(12928),
+       Km = Qm(1203);
+     const ym = 2e3,
+       em = 300,
+       Fm = .25,
+       bm = ["keydown", "keyup", "pointerdown", "pointerup", "pointercancel", "touchstart", "wheel"],
+       Vm = ["pointermove", "touchmove"];
```

#### 59. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L542-L573` → after: `L1106-L1152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R1106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L1106-L1152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L1106-L1152) · [Before (L542-L573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L542-L573)

```diff
-     function Bm(mm, Hm, Um, Bm) {
-       const Pm = (0, dm.useRef)(Bm);
-       Pm.current = Bm, (0, dm.useLayoutEffect)((() => {
-         if (!mm) return;
-         const {
-           offsetVar: Hm,
-           gapRem: dm,
-           find: Bm,
-           watch: Lm
-         } = Um, Fm = mm => {
-           const Um = null === mm ? "" : `${mm}px`;
-           document.body.style.getPropertyValue(Hm) !== Um && (document.body.style.setProperty(Hm, Um), Am.l.Oh(xm.f))
-         }, hm = new ResizeObserver((() => {
-           am()
-         }));
-         hm.observe(mm);
- ... (16 more removed lines; see GitHub link above)
+     function Dm() {
+       let mm = performance.now();
+       const xm = function(mm) {
+           const xm = new Map,
+             Qm = (Qm, am, Xm) => {
+               var Om;
+               if ("standard" === Qm.mapping) return Qm.axes.slice(0, 4);
+               if (!(0, nm.e)(Qm, mm)) return [];
+               const Ym = `${am}:${Qm.id}`,
+                 cm = null !== (Om = xm.get(Ym)) && void 0 !== Om ? Om : {
+                   sinceMs: [null, null, null, null],
+                   counts: [!1, !1, !1, !1]
+                 };
+               return xm.set(Ym, cm), Qm.axes.slice(0, 4).map(((mm, xm) => {
+                 if (!cm.counts[xm]) {
+                   var Qm;
+ ... (31 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L575-L579` → after: `L1154-L1169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R1154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L1154-L1169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L1154-L1169) · [Before (L575-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L575-L579)

```diff
-         am(), window.addEventListener("resize", am);
-         const km = setInterval(am, xm.b);
-         return () => {
-           var mm;
-           clearInterval(km), hm.disconnect(), window.removeEventListener("resize", am), Fm(null), null === (mm = Pm.current) || void 0 === mm || mm.call(Pm, null)
+       for (const am of bm) window.addEventListener(am, um, {
+         capture: !0,
+         passive: !0
+       });
+       const tm = Vm.map((mm => (0, Km.e)(mm, um)));
+       return window.addEventListener("blur", Pm), {
+         pollMsUntilIdle: () => {
+           const Om = performance.now();
+           return (Qm.size > 0 || Dm.size > 0 || "visible" !== document.visibilityState || (0, Xm.f)(document.activeElement) || xm()) && (mm = Om), Math.max(0, mm + ((0, am.m)() ? em : ym) - Om)
+         },
+         stop: () => {
+           for (const mm of bm) window.removeEventListener(mm, um, {
+             capture: !0
+           });
+           for (const mm of tm) mm();
+           window.removeEventListener("blur", Pm)
```

#### 61. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L581` → after: `L1171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R1171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L1171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L1171) · [Before (L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L581)

```diff
-       }), [mm, Hm, Um])
+       }
```

#### 62. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L584` → after: `L1174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R1174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L1174) · [Before (L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L584)

```diff
-   66162: (mm, Hm, Um) => {
+   13546: (mm, xm, Qm) => {
```

#### 63. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L588-L598` → after: `L1178-L1180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R1178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L1178-L1180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L1178-L1180) · [Before (L588-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L588-L598)

```diff
-     var dm = Um(7279),
-       xm = Um(66165);
-     const Am = {
-       offsetVar: "--clientGameToastsOffset",
-       gapRem: .6,
-       find: mm => {
-         const Hm = document.querySelector(dm.m);
-         return Hm && (0, dm.F)(Hm, mm) ? Hm : null
-       },
-       watch: dm.m
-     };
+     var am = Qm(13551),
+       Xm = Qm(447),
+       Om = Qm(822);
```

#### 64. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L600-L603` → after: `L1182-L1192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R1182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L1182-L1192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L1182-L1192) · [Before (L600-L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L600-L603)

```diff
-     function Dm(mm, Hm, Um) {
-       (0, xm.d)(mm, Hm, Am, Um && (mm => {
-         Um(null !== mm && (0, dm.O)(mm.part, mm.rect))
-       }))
+     function nm(mm) {
+       var xm, Qm;
+       if ((0, Xm.F)(mm)) return !0;
+       const nm = null !== (xm = null === (Qm = Om.siteUsedData[Om.siteUsed]) || void 0 === Qm ? void 0 : Qm.adConfig.showRewardedAds) && void 0 !== xm && xm;
+       for (const Xm in mm) {
+         const xm = mm[Xm];
+         if (null !== xm && void 0 !== xm && xm.items)
+           for (const mm in xm.items)
+             if ((0, am.n)(xm.items[mm], nm)) return !1
+       }
+       return !0
```

#### 65. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L605` → after: `L1194-L1195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R1194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L1194-L1195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/229.js#L1194-L1195) · [Before (L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/229.js#L605)

```diff
-   }
+   },
+   13631: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/230.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/230.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26)

#### 1. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/230.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/230.js#L4)

```diff
-   43162: (mm, Hm, Um) => {
+   42764: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L10-L22` → after: `L9-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L9-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/230.js#L9-L22) · [Before (L10-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/230.js#L10-L22)

```diff
-       j: () => bm,
-       m: () => sm,
-       p: () => Im
-     });
-     var dm = Um(40010),
-       xm = Um(5e3),
-       Am = Um(5002),
-       Dm = Um(13587),
-       Bm = Um(1934),
-       Pm = Um(7287),
-       Lm = Um(50),
-       Fm = Um(65),
-       hm = Um(1361);
+       h: () => Jm,
+       i: () => em,
+       l: () => tm,
+       o: () => um
+     });
+     var am = Qm(39728),
+       Xm = Qm(5094),
+       Om = Qm(5102),
+       nm = Qm(13482),
+       gm = Qm(1920),
+       Ym = Qm(7331),
+       cm = Qm(54),
+       Km = Qm(63),
+       ym = Qm(1375);
```

#### 3. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/230.js#L26) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/230.js#L26)

```diff
-       return (0, Bm.h)(xm.c, (0, xm.D)()), (0, hm.jsx)(hm.Fragment, {
+       return (0, gm.h)(Xm.f, (0, Xm.D)()), (0, ym.jsx)(ym.Fragment, {
```

#### 4. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/230.js#L36) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/230.js#L36)

```diff
-       (0, Bm.h)(xm.c, (0, xm.D)());
+       (0, gm.h)(Xm.f, (0, Xm.D)());
```

#### 5. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L40-L41` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L40-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/230.js#L40-L41) · [Before (L40-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/230.js#L40-L41)

```diff
-         Um || (null === Pm || void 0 === Pm || null === (mm = Pm.onClose) || void 0 === mm || mm.call(Pm), (0, Am.s)())
-       }), [Um, Pm]), (0, Lm.useEffect)((() => Um ? (0, Dm.f)(Am.A, Am.g) : void 0), [Um]), (0, hm.jsx)(dm.b, {
+         Qm || (null === Ym || void 0 === Ym || null === (mm = Ym.onClose) || void 0 === mm || mm.call(Ym), (0, Om.r)())
+       }), [Qm, Ym]), (0, cm.useEffect)((() => Qm ? (0, nm.i)(Om.A, Om.f) : void 0), [Qm]), (0, ym.jsx)(am.d, {
```

#### 6. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/230.js#L51) · [Before (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/230.js#L51)

```diff
-       return Hm || (Hm = new Pm.c, km.set(mm, Hm)), Hm
+       return xm || (xm = new Ym.b, bm.set(mm, xm)), xm
```

#### 7. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/230.js#L61) · [Before (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/230.js#L61)

```diff
-         id: `clientGameHud-${Hm}`,
+         id: `clientGameHud-${xm}`,
```

#### 8. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/230.js#L80) · [Before (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/230.js#L80)

```diff
-     const sm = new Pm.c;
+     const tm = new Ym.b;
```

#### 9. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L95-L100` → after: `L95-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L95-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/230.js#L95-L100) · [Before (L95-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/230.js#L95-L100)

```diff
-   40010: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Am
-     });
-     var dm = Um(7644),
-       xm = Um(7636);
+   39728: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Om
+     });
+     var am = Qm(7666),
+       Xm = Qm(7656);
```

#### 10. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L111-L117` → after: `L111-L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L111-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/230.js#L111-L162) · [Before (L111-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/230.js#L111-L117)

```diff
-       return (0, xm.c)(!0, Um, Am, Pm), (0, dm.e)(Bm, Um), Um || Dm ? Hm : null
-     }
-   },
-   13587: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Am,
-       f: () => xm
+       return (0, Xm.e)(!0, Qm, Om, Ym), (0, am.e)(gm, Qm), Qm || nm ? xm : null
+     }
+   },
+   42781: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => nm,
+       c: () => Xm,
+       e: () => Om
+     });
+     var am = Qm(54);
+ 
+     function Xm(mm) {
+       return gm(mm, Ym)
+     }
+ 
+     function Om(mm) {
+ ... (36 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L134-L233` → after: `L179-L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L179-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/230.js#L179-L190) · [Before (L134-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/230.js#L134-L233)

```diff
-   66069: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Pm,
-       h: () => Dm,
-       i: () => Bm,
-       j: () => Lm,
-       k: () => hm,
-       l: () => bm,
-       m: () => Fm
-     });
-     const dm = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
-       xm = [0, 1, 2, 0, 2, 3],
-       Am = [4, 5];
- 
-     function Dm(mm, Hm, Um, dm, xm) {
-       for (let Dm = 0; Dm < 6; Dm++) Am.includes(Dm) === xm && am(mm, Hm, Um, dm, Dm)
- ... (84 more removed lines; see GitHub link above)
+   65866: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Xm
+     });
+     const am = 1e3;
+ 
+     function Xm(mm, xm) {
+       const Qm = performance.now() + mm;
+       return 0 !== xm && Math.abs(Qm - xm) < am ? xm : Qm
+     }
+   },
+   65873: (mm, xm, Qm) => {
```

#### 12. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L237-L422` → after: `L194-L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L194-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/230.js#L194-L209) · [Before (L237-L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/230.js#L237-L422)

```diff
-     var dm = Um(66236);
-     const xm = 5,
-       Am = [0, 0, 0],
-       Dm = {
-         x: 0,
-         y: 0,
-         distSq: 0
-       };
- 
-     function Bm(mm, Hm, Um, Bm, Pm, Lm) {
-       let [Fm, hm, bm] = Bm;
-       const am = (Fm + .5 - Um[0]) ** 2 + (hm - Um[1]) ** 2 + (bm + .5 - Um[2]) ** 2;
-       let km = null;
-       am <= Lm ** 2 && (Am[0] = Fm + .5, Am[1] = hm + Pm, Am[2] = bm + .5, km = Hm.projectWorldPosToViewport(Am));
-       const Rm = null !== km && km.x > -xm && km.x < 100 + xm && km.y > -xm && km.y < 100 + xm;
-       return (0, dm.d)(mm, !Rm), Rm ? (Dm.x = km.x, Dm.y = km.y, Dm.distSq = am, Dm) : null
- ... (170 more removed lines; see GitHub link above)
+     var am = Qm(2762),
+       Xm = Qm(65855),
+       Om = Qm(1375);
+ 
+     function nm(mm) {
+       let {
+         status: xm,
+         cards: Qm
+       } = mm;
+       const nm = (0, am.k)("localPlayerAlive");
+       return (0, Xm.m)() ? null : (0, Om.jsxs)(Om.Fragment, {
+         children: [xm, nm && Qm]
+       })
+     }
+   },
+   65875: (mm, xm, Qm) => {
```

#### 13. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L428-L436` → after: `L216-L598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L216-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/230.js#L216-L598) · [Before (L428-L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/230.js#L428-L436)

```diff
-     var dm = Um(10466),
-       xm = Um(10487),
-       Am = Um(10557),
-       Dm = Um(66234),
-       Bm = Um(10545);
-     const Pm = (0, Dm.O)("pipe"),
-       Lm = (0, Dm.O)("tank"),
-       Fm = (0, Dm.O)("port"),
-       hm = "Reactor Port";
+     var am = Qm(54),
+       Xm = Qm(1349),
+       Om = Qm.n(Xm),
+       nm = Qm(1835),
+       gm = Qm(1523),
+       Ym = Qm(7309),
+       cm = Qm(1391),
+       Km = Qm(42781),
+       ym = Qm(1136),
+       em = Qm(16),
+       Fm = Qm(1469),
+       bm = Qm(23),
+       Vm = Qm(65877),
+       Dm = Qm(65885),
+       um = Qm(1375);
+     const Pm = 10;
+ ... (367 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L439-L490` → after: `L601-L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L601-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/230.js#L601-L602) · [Before (L439-L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/230.js#L439-L490)

```diff
-       const dm = new Set([Am.d, Am.b, hm, ...Hm, ...Um, ...mm ? [Dm.m] : []]);
-       return {
-         makers: new Set(Hm),
-         roots: dm
-       }
-     }
-     const am = {
-         water: bm(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Dm.d]),
-         cryo: bm(!1, [Dm.d], [])
-       },
-       km = new Set([...am.water.roots, ...am.cryo.roots]),
-       Rm = {
-         nx: [-1, 0, 0],
-         ny: [0, -1, 0],
-         nz: [0, 0, -1],
-         px: [1, 0, 0],
- ... (36 more removed lines; see GitHub link above)
+       (0, Xm.c)(mm, xm, Om, Qm && (mm => {
+         Qm(null !== mm && (0, am.I)(mm.part, mm.rect))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/231.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/231.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26)

#### 1. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/231.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/231.js#L4)

```diff
-   43162: (mm, Hm, Um) => {
+   42764: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L10-L22` → after: `L9-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L9-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/231.js#L9-L22) · [Before (L10-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/231.js#L10-L22)

```diff
-       j: () => bm,
-       m: () => sm,
-       p: () => Im
-     });
-     var dm = Um(40010),
-       xm = Um(5e3),
-       Am = Um(5002),
-       Dm = Um(13587),
-       Bm = Um(1934),
-       Pm = Um(7287),
-       Lm = Um(50),
-       Fm = Um(65),
-       hm = Um(1361);
+       h: () => Jm,
+       i: () => em,
+       l: () => tm,
+       o: () => um
+     });
+     var am = Qm(39728),
+       Xm = Qm(5094),
+       Om = Qm(5102),
+       nm = Qm(13482),
+       gm = Qm(1920),
+       Ym = Qm(7331),
+       cm = Qm(54),
+       Km = Qm(63),
+       ym = Qm(1375);
```

#### 3. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/231.js#L26) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/231.js#L26)

```diff
-       return (0, Bm.h)(xm.c, (0, xm.D)()), (0, hm.jsx)(hm.Fragment, {
+       return (0, gm.h)(Xm.f, (0, Xm.D)()), (0, ym.jsx)(ym.Fragment, {
```

#### 4. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/231.js#L36) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/231.js#L36)

```diff
-       (0, Bm.h)(xm.c, (0, xm.D)());
+       (0, gm.h)(Xm.f, (0, Xm.D)());
```

#### 5. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L40-L41` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L40-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/231.js#L40-L41) · [Before (L40-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/231.js#L40-L41)

```diff
-         Um || (null === Pm || void 0 === Pm || null === (mm = Pm.onClose) || void 0 === mm || mm.call(Pm), (0, Am.s)())
-       }), [Um, Pm]), (0, Lm.useEffect)((() => Um ? (0, Dm.f)(Am.A, Am.g) : void 0), [Um]), (0, hm.jsx)(dm.b, {
+         Qm || (null === Ym || void 0 === Ym || null === (mm = Ym.onClose) || void 0 === mm || mm.call(Ym), (0, Om.r)())
+       }), [Qm, Ym]), (0, cm.useEffect)((() => Qm ? (0, nm.i)(Om.A, Om.f) : void 0), [Qm]), (0, ym.jsx)(am.d, {
```

#### 6. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/231.js#L51) · [Before (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/231.js#L51)

```diff
-       return Hm || (Hm = new Pm.c, km.set(mm, Hm)), Hm
+       return xm || (xm = new Ym.b, bm.set(mm, xm)), xm
```

#### 7. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/231.js#L61) · [Before (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/231.js#L61)

```diff
-         id: `clientGameHud-${Hm}`,
+         id: `clientGameHud-${xm}`,
```

#### 8. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/231.js#L80) · [Before (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/231.js#L80)

```diff
-     const sm = new Pm.c;
+     const tm = new Ym.b;
```

#### 9. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L95-L100` → after: `L95-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L95-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/231.js#L95-L100) · [Before (L95-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/231.js#L95-L100)

```diff
-   40010: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Am
-     });
-     var dm = Um(7644),
-       xm = Um(7636);
+   39728: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Om
+     });
+     var am = Qm(7666),
+       Xm = Qm(7656);
```

#### 10. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L111-L117` → after: `L111-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L111-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/231.js#L111-L117) · [Before (L111-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/231.js#L111-L117)

```diff
-       return (0, xm.c)(!0, Um, Am, Pm), (0, dm.e)(Bm, Um), Um || Dm ? Hm : null
-     }
-   },
-   13587: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Am,
-       f: () => xm
+       return (0, Xm.e)(!0, Qm, Om, Ym), (0, am.e)(gm, Qm), Qm || nm ? xm : null
+     }
+   },
+   13482: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Om,
+       i: () => Xm
```
